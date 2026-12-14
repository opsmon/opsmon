# opsmon portfolio

The Russian and English pages introduce Sergey Frolov as an MLOps engineer.
The original GitHub avatar is bundled at `public/assets/avatar.jpg`. The moon
mark, night sky and monochrome portrait share a dark background in both themes.
The rest of the page follows the saved or system theme.
Language selection uses the URL first, then a saved choice, then English
regardless of browser locale.

- `src/i18n/index.js` contains page copy. Keep the English metadata in
  `index.html` in sync for crawlers that skip JavaScript.
- `src/data/skills.js` groups tools by task. Each group's `tools` are visible
  without any interaction. The command palette indexes all tools and talk titles.
- `src/data/projects.js` and `src/data/contributions.js` provide public links.
- `src/styles/tokens.css` sets the palette and bundles the Inter Latin and
  Cyrillic fonts. The license is in `src/assets/fonts/LICENSE`.
- The search button and Cmd/Ctrl+K open the bilingual command palette.

## Local preview

Use Node 24 and the lockfile, as in the GitHub Pages build.

```sh
npm ci
npm run check
npm run build
npx playwright install chromium
npm test
```

Playwright starts the static server on `http://127.0.0.1:4173/opsmon/`.
It serves the built files under the Pages base path and returns the built
404 page for unknown routes. Set `PLAYWRIGHT_CHANNEL=chrome` or
`PLAYWRIGHT_CHANNEL=msedge` to use an installed browser instead of bundled
Chromium. The pull request workflow uses the runner's Chrome with read-only
repository permissions. It does not publish the site.

## Screenshots

Start `node tests/server.mjs` after building. In a second terminal run:

```sh
npm run screenshots
node tests/capture.mjs social
node tests/profile.mjs
npm run build
```

Regenerate both A4 profiles when changing the public content. The download
links use the current page language. The print stylesheet shares the page
content and preserves direct links to talks, projects and contacts.
The laptop glow is positioned relative to the original square avatar.
If you change the artwork, check the coordinates in `src/styles/motion.css`.
With reduced motion enabled the glow stays still and transitions are disabled.
Browsers without View Transitions switch themes immediately.

The screenshots in `docs/screenshots/final-*` cover desktop and mobile.
The 1200×630 social preview is rendered from the English hero.
The baseline captures and `lighthouse-mobile.json` are historical artifacts
from earlier designs.
