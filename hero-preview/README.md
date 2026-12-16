# Navbar + hero — vizuelni prototip

**Aktuelni nastavak:** odobren je puni wireframe v03 i napravljen je PORTFOLIO_PLAN.md za pregled. Prvo pročitati taj plan. Ovaj folder ostaje ranija vizuelna proba, sa starim bojama i bez konačnog odobrenja ove implementacije.

Korisnik je eksplicitno zatražio ovu izdvojenu vizuelnu probu **pre PORTFOLIO_PLAN.md**. Ovo menja raniji redosled samo za ovaj prototip. Ne prelaziti na Selected Work ili ostale sekcije. Nema objavljivanja ni odobrenja konačnog dizajna.

Motion je eksplicitno odobren u razgovoru. Prototip koristi predloženi Next.js + TypeScript pristup, bez odobravanja preostale arhitekture budućeg sajta.

## Pregled

- `npm run dev`: razvojni pregled na http://127.0.0.1:4180.
- `npm run build`, zatim `node serve.mjs`: pregled statičkog exporta na istoj adresi. Koristiti samo jedan server na ovom portu.
- `npm run check`: TypeScript provera.

Obuhvat: navbar, hero, EN/SR, funkcionalan mobilni meni, email kontakt i kontrole za tri akcenta. Buduće sekcije nisu izgrađene; klik na njihov link prikazuje kratko obaveštenje u okviru prototipa.

## Predloženi vizuelni smer

**Naknadna korisnikova odluka:** konačna paleta je akcenat `#FF5C5C`, pozadina `#111827`, tekst `#E4E4E7`. Donji Citrus / Iris / Ice izbori opisuju postojeću raniju probu. Još nisu menjani, jer korisnik trenutno želi da anotira puni wireframe. Pre sledeće dorade pročitati `../VISUAL_DECISIONS.md`, uključujući sačuvanu video referencu za animacije i profilnu fotografiju.

- Charcoal podloga: `#181A1C`.
- Svetli tekst: `#F1F1E9`.
- Primarni akcenat Citrus: `#D4EE9B`.
- Alternativa Iris: `#BDA9F5`.
- Alternativa Ice: `#9ED8E2`.
- Naslov: Instrument Serif, sa italic akcentom.
- Navigacija i tekst: Manrope Variable.
- Fontovi se učitavaju lokalno iz npm paketa, fotografija iz lokalnog `public/profile.webp` (prethodno potvrđen izvor sa SN Ingenia sajta).

Motion animira blag ulazak hero elemenata i otvaranje/zatvaranje menija. CSS upravlja jednostavnim hover efektima. Poštuje se prefers-reduced-motion. Mobilni meni ima Escape, zadržavanje fokusa, vraćanje fokusa i inert pozadinu.

Hero tekst je radni predlog iz wireframea. Nisu dodate tvrdnje o iskustvu, rezultatima ili dostupnosti.

Posle pregleda sačekati korisnikove korekcije ili odobrenje. Tek po izričitom zahtevu preći na plan i buduću implementaciju sekcija.
