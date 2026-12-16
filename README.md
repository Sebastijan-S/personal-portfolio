# Sebastijan Sekosan — Personal portfolio

English and Serbian one-page portfolio built with Next.js, TypeScript, CSS Modules and Motion. The current version includes selected work, services, the collaboration process, contact details and a short introduction.

## Local development

Use Node.js 24 or a compatible supported release.

```powershell
cd site
npm ci
npm run dev
```

Open `http://127.0.0.1:4190/` for English or `/sr/` for Serbian.

```powershell
npm run check
npm run build
npm run preview
```

The build exports static files to `site/out/`. Development and static preview share port 4190; run one at a time. Preview pages use noindex. Hosting and a production domain are not configured.

## Project files

- `site/` — current website source, local images, fonts and dependency lockfile.
- `PORTFOLIO_PLAN.md` — approved scope, decisions and current project status.
- `site/REVIEW.md` — validation history and remaining review limits.
- `wireframe/` — approved v03 structure and original project descriptions.
- `reference-assets/` — visual references and project image provenance; excluded from the website's public build.
- `hero-preview/` — earlier isolated experiment, kept as a reference.

Project contributions and Live statuses are confirmed by the owner. No case study pages or public project links have been added. The ShiftFlow screenshot contains synthetic demo data.
