# TravelPlan Destinations

One-page Edge Delivery Services experience for `/destinations`, authored through
Universal Editor. The current visual direction follows the TicketPlan travel
layout. Page content remains static; the local repository does not contain
CMS-authored page or fragment content.

## Local development

```sh
npm ci
npx -y @adobe/aem-cli up --no-open --forward-browser-logs
```

The local preview is available at `http://localhost:3000`. Use the AEM
authoring and publishing environments configured for this repository to edit,
preview, and publish CMS content.

## Page map

| Location | Block | Purpose |
| --- | --- | --- |
| Header | Header and nav fragment | Brand, navigation links, utility action |
| Main, first section | Hero | Destination image, eyebrow, heading, copy, CTAs |
| Main | Trip bar | Static quick-trip visual |
| Main | Columns | Destination story with landscape image and copy |
| Main | Hot deals | Static package cards |
| Main | Top destinations | Destination cards |
| Main | Why travel | Editorial benefits and supporting cards |
| Main | Newsletter banner | Static editorial callout |
| Footer | Footer fragment | Brand statement, grouped links, legal and copyright |

## Authorable fields

- **Hero:** image, alternative text, eyebrow, heading, supporting copy, primary
  CTA label/link, and optional secondary CTA label/link.
- **Cards:** image, alternative text, category/region, destination title,
  description, and destination link label/URL.
- **Columns:** image and story content are editable as standard EDS column
  content; image position is controlled by its authored column order.
- **Section styles:** trip bar, hot deals, top destinations, why travel, and
  newsletter banner are selectable in the Section model and activate their
  corresponding CSS layouts.
- **Header/navigation and footer:** authored in their EDS content fragments
  using the standard text, title, image, and link/button components. Use
  in-page hash targets for navigation links when applicable.

The aggregate component definitions, models, and filters are generated from
`models/` and each block's `_*.json` partials with `npm run build:json`.

## Known limitations and QA

- AEM author, preview, and publish URLs depend on environment configuration and
  are not recorded in this repository. Do not add credentials here.
- The `/destinations` page and its header/footer fragment content are CMS
  content, not local HTML. Universal Editor persistence and publish validation
  require access to the configured AEM environment.
- Keep the trip bar and newsletter callout static; do not connect them to
  search, forms, APIs, personalization, or commerce for this capstone.
- `npm run build:json` — passed.
- `npm run lint:css` — passed.
- `npx eslint blocks/hero/hero.js blocks/cards/cards.js blocks/header/header.js blocks/hero/_hero.json blocks/cards/_cards.json component-models.json component-definition.json component-filters.json` — passed.
- `git diff --check` — passed.
- `npm run lint` — failed on 1,200 repository-wide CRLF/LF ESLint errors; the
  full lint run does not reach its CSS phase.
