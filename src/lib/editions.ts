import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { href, pick, ui, type Lang } from './i18n';

type Speakers = CollectionEntry<'speakers'>['data']['speakers'];
export type Speaker = Speakers[string] & { id: string };
type RawSession = CollectionEntry<'schedules'>['data']['sessions'][number];
type RawTalk = RawSession['presentations'][number];

export type Talk = Omit<RawTalk, 'speakers'> & { id: string; speakers: Speaker[] };
export type Session = Omit<RawSession, 'presentations' | 'moderators' | 'panelists'> & {
  id: string; presentations: Talk[]; moderators: Speaker[]; panelists: Speaker[];
};
export type Edition = {
  id: string;
  event: CollectionEntry<'events'>['data'];
  sessions: Session[];
  people: CollectionEntry<'organizers'>['data'];
};

const RESERVED = ['en', 'about', 'archive', '404'];

export async function getSite() {
  const site = await getEntry('site', 'site');
  if (!site) throw new Error('src/content/site.yaml is missing.');
  return site.data;
}

/** Every published edition, newest first, with speaker references resolved. */
export async function getEditions(): Promise<Edition[]> {
  const events = await getCollection('events');
  const editions = await Promise.all(events.map(async ({ id, data: event }): Promise<Edition> => {
    const folder = `src/content/events/${id}`;
    if (RESERVED.includes(id)) throw new Error(`${folder}: "${id}" is a reserved name. Rename the folder.`);
    const [schedule, speakers, organizers] = await Promise.all([
      getEntry('schedules', id), getEntry('speakers', id), getEntry('organizers', id),
    ]);
    const known: Speakers = speakers?.data.speakers ?? {};
    const find = (key: string): Speaker => {
      const person = known[key];
      if (!person) throw new Error(`${folder}/schedule.yaml uses speaker "${key}", which is not in speakers.yaml.`);
      return { ...person, id: key };
    };
    const sessions = (schedule?.data.sessions ?? []).map((s, i): Session => ({
      ...s,
      id: `session-${i + 1}`,
      moderators: s.moderators.map(find),
      panelists: s.panelists.map(find),
      presentations: s.presentations.map((p, j) => ({ ...p, id: `talk-${i + 1}-${j + 1}`, speakers: p.speakers.map(find) })),
    }));
    return {
      id, event, sessions,
      people: organizers?.data ?? { organizers: [], hosts: [], supporters: [] },
    };
  }));
  return editions.sort((a, b) => b.event.order - a.event.order);
}

export async function getCurrent() {
  const [{ currentEdition }, editions] = await Promise.all([getSite(), getEditions()]);
  const current = editions.find((e) => e.id === currentEdition);
  if (!current) throw new Error(`site.yaml: currentEdition "${currentEdition}" has no folder in src/content/events/.`);
  return current;
}

/** Registration is only ever offered while it is open and a link exists. */
export const registrationUrl = ({ event }: Edition) =>
  event.status === 'registration-open' ? event.registration?.url : undefined;

/** Every edition for the banner's event list, oldest first. */
export const editionLinks = async (lang: Lang, path: string): Promise<NavItem[]> =>
  (await getEditions()).reverse().map(({ id, event }) => {
    const name = pick(event.menuLabel ?? event.edition, lang);
    return { label: event.status === 'upcoming' ? ui[lang].comingSoon(name) : name, href: href(lang, id), current: id === path };
  });

export type NavItem = { label: string; href: string; current?: boolean };

/** Menu links for the parts of an edition that have content. */
export function sectionLinks(edition: Edition, lang: Lang): NavItem[] {
  const t = ui[lang];
  const { event, sessions, people } = edition;
  return [
    { show: true, label: t.about, href: '#about' },
    { show: Boolean(event.date || event.venue), label: t.info, href: '#info' },
    { show: sessions.length > 0, label: t.program, href: '#program' },
    { show: people.organizers.length > 0, label: t.organizers, href: '#organizers' },
  ].filter((i) => i.show).map(({ label, href }) => ({ label, href }));
}
