import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Text that is either the same in both languages, or given per language. */
const text = z.union([
  z.string().min(1),
  z.strictObject({ zh: z.string().min(1), en: z.string().min(1).optional() }),
]);

/** Organizers often leave a key empty in YAML; treat that the same as leaving it out. */
const opt = <T extends z.ZodType>(schema: T) => z.preprocess((v) => v ?? undefined, schema.optional());
const list = <T extends z.ZodType>(schema: T) => z.preprocess((v) => v ?? [], z.array(schema));

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Write times in quotes as "HH:MM", e.g. "09:30"');
const date = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Write dates as YYYY-MM-DD'),
);

/** One file of the given name per edition folder. Folders starting with "_" are never published. */
const perEdition = (file: string) =>
  glob({
    base: './src/content/events',
    pattern: `[!_]*/${file}.yaml`,
    generateId: ({ entry }) => entry.split('/')[0]!,
  });

const site = defineCollection({
  loader: glob({ base: './src/content', pattern: 'site.yaml' }),
  schema: z.strictObject({
    currentEdition: z.string(),
    description: text,
    about: list(text),
  }),
});

const events = defineCollection({
  loader: perEdition('event'),
  schema: z.strictObject({
    order: z.number().int(),
    edition: text,
    menuLabel: opt(text),
    status: z.enum(['upcoming', 'registration-open', 'registration-closed', 'completed']),
    summary: opt(text),
    intro: list(text),
    audience: opt(text),
    date: opt(date),
    start: opt(time),
    end: opt(time),
    venue: opt(
      z.strictObject({
        name: text,
        room: opt(text),
        directions: opt(text),
        mapUrl: opt(z.url()),
      }),
    ),
    registration: opt(z.strictObject({ url: opt(z.url()), deadline: opt(date) })),
    notes: list(text),
    contact: opt(z.strictObject({ name: opt(text), email: z.email() })),
    originalUrl: opt(z.url()),
  }),
});

const schedules = defineCollection({
  loader: perEdition('schedule'),
  schema: z.strictObject({
    sessions: list(
      z.strictObject({
        start: time,
        end: opt(time),
        type: z.enum(['registration', 'opening', 'papers', 'break', 'panel', 'closing', 'party', 'custom']),
        title: opt(text),
        location: opt(text),
        description: opt(text),
        moderators: list(z.string()),
        panelists: list(z.string()),
        presentations: list(
          z.strictObject({
            title: text,
            speakers: z.array(z.string()).min(1),
            conference: opt(z.string()),
            description: opt(text),
            paper: opt(z.url()),
            slides: opt(z.url()),
            video: opt(z.url()),
          }),
        ),
      }),
    ),
  }),
});

const speakers = defineCollection({
  loader: perEdition('speakers'),
  schema: z.strictObject({
    speakers: z.preprocess(
      (v) => v ?? {},
      z.record(
        z.string(),
        z.strictObject({
          name: text,
          position: opt(text),
          lab: opt(text),
          website: opt(z.url()),
        }),
      ),
    ),
  }),
});

const organizers = defineCollection({
  loader: perEdition('organizers'),
  schema: ({ image }) =>
    z.strictObject({
      organizers: list(
        z.strictObject({
          name: text,
          role: opt(text),
          position: opt(text),
          website: opt(z.url()),
          photo: opt(image()),
        }),
      ),
      hosts: list(z.strictObject({ name: text, url: opt(z.url()), logo: opt(image()) })),
      supporters: list(z.strictObject({ name: text, url: opt(z.url()), logo: opt(image()) })),
    }),
});

export const collections = { site, events, schedules, speakers, organizers };
