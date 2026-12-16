# Sebastijan Sekosan — portfolio

Next.js, TypeScript, CSS Modules, Motion. Statički export. Lokalni fontovi sa latinicom i srpskim dijakriticima.

Trenutni obim: **cela one-page stranica**, EN `/` i SR `/sr/`, napravljena za korisnikov zajednički pregled i korekcije po sekcijama. Redosled: Navbar → Hero → Selected Work → Services → How we would work → Contact → About Me → Footer. Sva sidra imaju odredišta; javni projektni linkovi i case study rute nisu dodati.

Projektni sadržaj je u `content/projects.ts`; prevodi u `content/en.ts` i `content/sr.ts`, kontakti u `content/contacts.ts`. Poreklo stvarnog vizuelnog materijala je u `../reference-assets/PROJECT_VISUAL_SOURCES.md`. About koristi samo potvrđeno ime, oblasti rada i doprinose projektima, uz mogućnost lične dopune pri pregledu.

```powershell
cd site
npm ci
npm run dev
# http://127.0.0.1:4190
```

```powershell
npm run check
npm run build
npm run preview
```

Dev i static preview koriste isti port: pokrenuti samo jedan. `preview` služi stvarni `out/`; posle izmena ponovo pokrenuti build. Probe su noindex. Nema podešenog deploymenta.

Autoritativne odluke i status pregleda: `../PORTFOLIO_PLAN.md`. GitHub destinacija: https://github.com/Sebastijan-S/personal-portfolio.git. Push se radi tek po korisnikovoj instrukciji.
