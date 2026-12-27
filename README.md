# Jayaram Personal Web

A dual-mode portfolio, with the current milestone focused solely on a polished Recruiter Mode.

## Recruiter MVP
- `/`: responsive HTML portfolio; no WebGL, pointer lock or 3D bundle is loaded.
- Three project case studies: problem → decision → current evidence.
- Public project links only where access is available. The illustrations are original visual schematics, not game screenshots.
- CV, public contact address, verified team size / dates and real project footage are explicitly marked pending rather than invented.
- Edit `src/content/portfolio.ts` to update the shared content source for future Playable Mode.

## Preserved prototype
- `/play`: the original small-planet exploration prototype, retained on its own route but not linked as a finished feature.
- Ship interior, travel, star map and project interactions remain out of scope for this MVP.

## Development
```sh
npm ci
npm run dev
npm run build
```

Verify the recruiter home page on desktop/mobile and the archived play route after changing shared layout or styles.

## Content-first preview v1

Desktop-first content structure, with design intentionally provisional:

- Home: Jayaram Chou / 周家鸿, Stellar Front flagship, two selected projects.
- /projects/stellar-front and /projects/autobattlelike-val: Overview, media, systems, technical case, development timeline, status/roadmap.
- /notes: Tutorials (personal explanations), Dev Logs, Learning Notes. ActionRoguelike is course practice, not a selected project.
- /toolkit: curated reusable personal tools/components; private raw asset library excluded.
- /about: biography, journey, beyond games, contact/CV placeholders.
- /play: legacy playable planet remains separate.

Aster Ring screenshot is from Stellar_Front commit 708a76c8a23b7c807a8626909645735e0653c44c (Docs/AsterRing/playtest/Station.png), optimized to WebP for portfolio display. Pending articles, achievements, screenshots, CV and public contact details are deliberately labeled until verified.
