# Julia Chu — Portfolio V2

A bilingual, single-page React portfolio with a journey timeline, a Canada chapter, professional strengths, projects, and contact form. The visual direction is inspired by travel journals and postcards.

## Run locally

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run lint
```

## Content

- `src/data/journey.ts`: timeline dates and entry types
- `src/locales/en/translation.json` and `src/locales/zh/translation.json`: English and Traditional Chinese content
- `src/index.css`: warm journal-inspired palette, dark mode and responsive layouts
- `src/data/projects.tsx`: existing project screenshots, repository and demo links
- `src/pages/Contact.tsx`: existing EmailJS contact integration

### Résumé downloads

Once both final PDF résumés are approved, add them under `public/resumes/` and update `src/data/resumes.ts` with the corresponding paths. The download controls are hidden until those paths are configured.

The portfolio highlights completed coursework in Canada without claiming a degree, diploma, or certificate.
