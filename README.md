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
