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
| Main, first section | Hero | Destination image and rich-text content |
| Main | Accent surface | Explore-by-region editorial callout |
| Main | Columns (`Image + Text Split`) | Destination story with landscape image and copy |
| Main | Cards (`Image Overlay Grid`) | Static package cards |
| Main | Cards (`Featured Grid`) | Destination cards |
| Footer | Footer fragment | Brand statement, grouped links, legal and copyright |

## Authorable fields

- **Hero:** default image, alt text, and rich-text fields, with eyebrow,
  description, and two optional button links.
- **Cards:** `Default Grid`, `Image Overlay Grid`, or `Featured Grid` block layout;
  image, alternative text, category/region, destination title, description,
  and destination link label/URL.
- **Columns:** image and story content are editable as standard EDS column
  content; `Default Columns` and `Image + Text Split` control its presentation.
- **Section styles:** `Default`, `Soft Surface`, `Accent Surface`, and `Dark
  Surface` control reusable section background and spacing themes.
- **Header/navigation and footer:** authored in their EDS content fragments
  using the standard text, title, image, and link/button components. Use
  in-page hash targets for navigation links when applicable.

The aggregate component definitions, models, and filters are generated from
`models/` and each block's `_*.json` partials with `npm run build:json`.

When deploying the new models, reselect the section surface and Cards/Columns
layout fields in Universal Editor for existing content. Existing content is
not automatically migrated; CSS compatibility aliases preserve the appearance
of legacy classes (`highlight`, `hot-deals`, `top-destinations`, and
`featured-spotlight`, plus old block classes such as `deal`, `editorial`, and
`spotlight`) until authors select the new reusable variants.

## Known limitations and QA

- AEM author, preview, and publish URLs depend on environment configuration and
  are not recorded in this repository. Do not add credentials here.
- The `/destinations` page and its header/footer fragment content are CMS
  content, not local HTML. Universal Editor persistence and publish validation
  require access to the configured AEM environment.
- Keep page content static; do not connect it to search, forms, APIs,
  personalization, or commerce for this capstone.
- `npm run build:json` — passed.
- `npm run lint:css` — passed.
- `npx eslint blocks/hero/hero.js blocks/cards/cards.js blocks/header/header.js blocks/hero/_hero.json blocks/cards/_cards.json component-models.json component-definition.json component-filters.json` — passed.
- `git diff --check` — passed.
- `npm run lint` — failed on 1,200 repository-wide CRLF/LF ESLint errors; the
  full lint run does not reach its CSS phase.
