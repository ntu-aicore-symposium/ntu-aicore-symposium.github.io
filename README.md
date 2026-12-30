# NTU AI-CoRE ML Top Conference Symposium

Website for the symposium: https://ntu-aicore-symposium.github.io

Static site built with Astro, TypeScript and Tailwind CSS, and hosted on GitHub Pages. All event content lives in YAML files, so a new edition needs no code changes.

- [Updating the content](#updating-the-content-for-organizers)
- [Development](#development)
- [Deployment](#deployment)

## Updating the content (for organizers)

Everything is in `src/content/`, and no programming is needed:

```
src/content/
  site.yaml                which edition the homepage shows, text of the About page
  events/
    2026/                  one folder per edition; its name is the URL (/2026/)
    2027-spring/
      event.yaml           date, venue, registration, introduction, contact
      schedule.yaml        program and papers
      speakers.yaml        speaker details (shown in the program)
      organizers.yaml      organizing team and host institutions
      images/              photos for this edition
    _template/             starting point for a new edition; never published
```

**Empty fields and sections do not appear on the site**, so fill in each detail once it is confirmed. Do not write "TBD".

> [!IMPORTANT]
> This repository is public, and deleted content stays in its history.
> **Never add** registration lists, participants' phone numbers or email addresses, or personal details that are not yet public.
> Get consent from speakers and organizers before adding their photos or contact details.

### Making a change

1. Open the file on GitHub and click the pencil icon at the top right.
2. Click **Commit changes**, choose **Create a new branch**, and open a pull request.
3. Wait for the green check mark, then ask another organizer to review it and merge it into `main`.
4. The site updates automatically after the merge.

A red cross means something in the content is wrong, and the site will not update. Click **Details** to see which file and field caused it.

### YAML basics

- Indent with spaces, not tabs, and keep fields at the same level aligned.
- Put times in quotes: `"13:00"`.
- Put text containing a colon in quotes: `"CooT: Learning to Coordinate"`.
- Lines starting with `#` are comments and have no effect.

Write the Chinese and English text separately:

```yaml
summary:
  zh: Chinese text
  en: English text
```

If both languages use the same text, such as an English paper title, write it once. Without `en`, the English page shows the Chinese text. Ask people for their own English names; do not romanize them yourself.

### Announcing the date and venue

In the edition's `event.yaml`:

```yaml
date: 2027-01-01
start: "13:00"
end: "18:00"
venue:
  name: { zh: Chinese venue name, en: Venue name }
  room: "103"
  mapUrl: https://maps.app.goo.gl/...
```

### Adding speakers and papers

First add the person to `speakers.yaml`. `s01` is an ID you choose; it is never shown:

```yaml
speakers:
  s01:
    name: { zh: Chinese name, en: English name }
    position: { zh: Chinese position, en: "PhD student, GICE" }
    lab: Robot Learning Lab
    website: https://example.com   # optional; turns the name into a link
```

Then use that ID in `schedule.yaml`:

```yaml
sessions:
  - start: "13:00"
    end: "14:00"
    type: papers
    title: { zh: Chinese session title, en: "Paper Talks, Session 1" }
    presentations:
      - title: "Paper Title: With a Subtitle"
        speakers: [s01]
        conference: NeurIPS 2026   # optional; add once confirmed
        paper: https://arxiv.org/abs/...
```

`type` can be `registration`, `opening`, `papers`, `break`, `panel`, `closing`, `party` or `custom`. For a `panel`, name the people with `moderators: [s01]` and `panelists: [s02, s03]`.

### Opening and closing registration

```yaml
status: registration-open
registration:
  url: https://forms.gle/...
  deadline: 2027-01-01
```

The register button appears only when `status` is `registration-open` and `url` is set. Change `status` to `registration-closed` after the deadline.

### Photos and logos

Put photos in the edition's `images/` folder and refer to them as `./images/file-name.jpg`. Square JPGs of at least 600 px work best; the site resizes them. Remove location data from photos before uploading. Use only logo files the owner has approved.

### After the event

1. Set `status` to `completed`, which adds the edition to the past events page.
2. Add slides (`slides`) and video (`video`) links in `schedule.yaml`.

### Adding an edition

1. Copy `_template/` and rename it, for example to `2028-spring` (lowercase letters, digits and hyphens only).
2. Fill in `event.yaml`. `order` is the year plus the month; larger numbers are newer.
3. The edition appears automatically in the **Past events** menu, marked "Coming Soon" while its status is `upcoming`. Set `menuLabel` to change its name there.
4. When it is ready for the homepage, set `currentEdition` in `site.yaml` to the new folder name.

### Handover checklist

- [ ] Make at least two people from the new team Owners of the `ntu-aicore-symposium` GitHub organization
- [ ] Have the new team make one real change and see the site update
- [ ] Check that the last edition's `status` is `completed` and its links are filled in
- [ ] Update the contact details, and ask people who are leaving whether their personal details may stay
- [ ] Remove access for people who have left, once the new team has taken over

## Development

Requires Node.js 22.23.4 or newer (`.nvmrc` pins the version used in CI).

```sh
npm ci           # install exactly what the lockfile lists
npm run dev      # http://localhost:4321, updates as you edit
npm test         # type check, build, then check internal links
npm run preview  # serve the built site from dist/
```

| Path | Purpose |
|---|---|
| `src/content.config.ts` | Content schema. Unknown or malformed fields fail the build |
| `src/lib/editions.ts` | Loads editions, resolves speaker IDs, decides which menu items exist |
| `src/lib/i18n.ts` | Interface text in both languages |
| `src/components/`, `src/layouts/` | Page parts; `Header.astro` holds the banner effects |
| `src/pages/[...lang]/` | Each page once; Chinese at `/`, English at `/en/` |
| `src/styles/global.css` | Colours, typography, page and column widths |

To change wording such as menu labels, edit both `zh` and `en` in `src/lib/i18n.ts`.

## Deployment

`.github/workflows/deploy.yml` checks and builds every pull request, and deploys pushes to `main`.

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

### Custom domain

1. Set the domain under **Settings → Pages** and add the DNS records GitHub shows.
2. Replace `https://ntu-aicore-symposium.github.io` in `astro.config.mjs`, `public/robots.txt` and `scripts/check-links.mjs`.

## 2026 archive

Migrated on 2026-12-30 from the [original page](https://sites.google.com/view/ml-top-conference-meet-up/home). The event was then called "Meetup"; this site uses "Symposium" throughout.

Not stated on the original page, so left out here: the conference for each paper, links for six papers, the panel moderator, and official English names. English versions of the 2026 text were written for this site.
