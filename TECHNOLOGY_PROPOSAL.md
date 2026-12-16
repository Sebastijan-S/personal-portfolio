# Tehnologije — predlog za budući sajt

Status: **Motion je eksplicitno odobren; ostatak stacka je predlog za budući sajt**. Korisnik je zatim eksplicitno tražio izdvojeni vizuelni prototip navigacije i hero sekcije sa bojama, pre PORTFOLIO_PLAN.md. Taj prototip se nalazi u `hero-preview/` i koristi Next.js + TypeScript + Motion. Odobrenje prototipa i naredne sekcije ostaju odvojeni koraci; plan je sada kreiran za pregled kao PORTFOLIO_PLAN.md.

Korisnik je izrazio sklonost ka Next.js sa TypeScriptom i tražio poređenje sa JavaScript varijantom i običnim HTML/CSS/JS pristupom.

Predlog: **Next.js App Router + TypeScript + CSS Modules**, uz CSS animacije za jednostavne efekte i Motion for React samo za složenije prelaze i povezane animacije. Statički export za Cloudflare Pages odgovara sadašnjem sadržaju bez backenda. Prevodi i podaci o projektima mogu ostati u tipiziranim lokalnim fajlovima; case study stranice mogu se kasnije generisati statički.

- TypeScript: `.tsx` za React komponente sa JSX sintaksom, `.ts` za logiku i podatke. Tipovi pomažu da se greške u podacima, prevodima i parametrima komponenti otkriju ranije. Ne čini animacije vizuelno boljim niti automatski bržim.
- JavaScript: `.jsx` / `.js`. Isti dizajn i animacije su mogući, uz manje provere tipova pre izvršavanja.
- HTML/CSS/JS: dovoljan i jednostavniji za sadašnji one-page portfolio. Next.js uvodi više alata i održavanja, ali je razuman izbor ako želimo React komponente i buduće case study stranice.
- Next.js nije animacioni engine. Kvalitet pokreta zavisi od CSS/JS izvedbe, sadržaja, vremena animacija i performansi. Prednost TypeScripta ovde je održavanje koda.
- Nema pouzdane osnove da tvrdimo da AI ima najviše trening podataka o Next.js ili da je to najkorišćenija tehnologija na celom webu. Odluku zasnivati na potrebama i održavanju.

Zvanične reference proverene u ovom razgovoru:

- [Next.js TypeScript](https://nextjs.org/docs/app/api-reference/config/typescript)
- [Next.js static export](https://nextjs.org/docs/app/guides/static-exports)
- [Motion for React](https://motion.dev/docs/react)
- [Cloudflare Next.js / Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/)

Za Pages koristiti statički export (`output: 'export'`). Serverske Next.js mogućnosti nisu deo ovog predloga i tražile bi zasebno razmatranje hostinga. Wireframe v03 je sada odobren. Aktuelni predlog stacka, stvarne verzije prototipa i status odobrenja vode se u PORTFOLIO_PLAN.md, koji čeka pregled. Ovaj fajl čuva ranije obrazloženje.
