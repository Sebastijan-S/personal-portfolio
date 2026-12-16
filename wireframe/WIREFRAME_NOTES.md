# Personal portfolio — Faza 0 / Wireframe v03

Status: **wireframe v03 je eksplicitno odobren**. Autor portfolija: Sebastijan Sekosan. Aktuelna faza i dalji rad vode se u [PORTFOLIO_PLAN.md](../PORTFOLIO_PLAN.md); plan trenutno čeka pregled.

Ovo su vizuelni dokumenti i lokalni preglednik. Nisu produkcijski sajt niti početak implementacije njegovih komponenti. Ovo nije produkcijska implementacija. PORTFOLIO_PLAN.md je sada kreiran; deployment i zaseban GitHub repozitorijum još nisu pripremljeni.

## Pregled

Samostalni lokalni pregled je `PORTFOLIO_WIREFRAME.html`. Sadrži nacrte, stilove i kontrole u jednom fajlu i može se otvoriti u browseru bez servera. Za ponovni HTTP pregled iz ovog foldera: `node serve.mjs`, zatim `http://127.0.0.1:4177/PORTFOLIO_WIREFRAME.html`.

- Desktop: `desktop-en.svg` i `desktop-sr.svg` (1440 × 5080).
- Mobile: `mobile-en.svg` i `mobile-sr.svg` (390 × 4560).
- Mobilna stranica se završava na visini 4560. Otvoreni meni ima zaseban prikaz u pregledniku i dokumente `menu-en.svg` / `menu-sr.svg` (390 × 650); nije deo toka stranice.
- Preglednik menja uređaj i jezik, prikazuje poređenje i beleške po sekcijama. SVG dugmad i linkovi su nacrtani elementi wireframea; ne predstavljaju funkcionalne produkcijske kontrole.
- `draw-wireframes.mjs` regeneriše SVG dokumente bez zavisnosti.
- `package-review.mjs` ponovo pakuje pregled nakon izmene izvora.

## Redosled i hijerarhija

Navigacija → Hero → Selected Work → Services → Work Process → Contact → About Me → Footer.

U v02 About Me je po korisnikovom komentaru pomeren na kraj, neposredno pre footera. Hero jasno pozicionira developera i dizajnera. Radovi daju konkretan kontekst pre detalja o uslugama. Proces dolazi nakon ponude, zatim kontakt, a lično predstavljanje ima niži prioritet na kraju.

Desktop koristi dominantan naslov i prostrane sekcije sa mirnim linijama. Dva projekta imaju najveću površinu nakon hero naslova. Usluge su jednostavni horizontalni redovi, About ima mali avatar i sažet tekst, a proces četiri kratka koraka. Tehnologije nisu posebna sekcija.

Mobile koristi isti redosled, jednu kolonu, vertikalan proces i pune CTA širine. Navigacija koristi korisnikovu profilnu fotografiju, EN/SR i meni. Otvoreni meni je nacrtan kao odvojeno stanje; izbor sidra ili Escape zatvara meni i vraća kontrolu korisniku. Predlog za implementaciju uključuje zadržavanje fokusa u otvorenom meniju, vraćanje fokusa na okidač i najmanje 44 × 44 px dodirne zone. Monogram je uklonjen; korisnik želi profilnu na svim mestima predviđenim za logo.

## Sadržaj

Naslov i opisi su radni predlozi. Potvrđene oblasti su Web Development, App Development, Web & UI Design i Custom Digital Solutions. Srpski nazivi su prevedeni.

Vule Still i ShiftFlow su Live prema korisnikovoj potvrdi. Opisi i doprinosi pripremljeni su iz postojećih lokalnih materijala; centralizovani su u project-content.mjs. ShiftFlow ostaje bez javnog linka. Screenshotovi i case study stranice dodaju se kasnije. Nema izmišljenih klijenata, recenzija, metrika, biografskih činjenica ni rezultata.

About ima rezervisano mesto za potvrđenu biografiju i dodatu malu profilnu sa korisnikovog SN Ingenia sajta. Raspored Dogovor / Dizajn / Razvoj / Isporuka se korisniku dopada. Ispod stoji objašnjenje da klijent pregleda svaku fazu pre nastavka. Profilna iznad prvog koraka je statičan marker za kasnije kretanje kroz proces. Email je sebastian@sningenia.com. GitHub: https://github.com/Sebastijan-S (povezani nalog). LinkedIn: https://www.linkedin.com/in/sebastijan-sekosan (link uz korisnikov profil na https://www.sningenia.com/). Fotografija: https://www.sningenia.com/images/profilepicture1.webp, lokalno sačuvana u assets/.

## UX i animacije — predlog

- Desktop sidra: rad, usluge, o meni, kontakt. Sticky navbar sa odgovarajućim offsetom za sidra.
- Hero primarni CTA vodi na radove, sekundarni na kontakt. Email je primarni kontakt; LinkedIn, GitHub i Instagram su sekundarni.
- Nema nepostojećih case study odredišta; dodati ih kada budu spremna. Struktura projekata treba kasnije da podrži nove unose.
- Ulazak sekcija: opacity i do 12 px pomeraja, približno 350–450 ms. Bez animacije slovo po slovo.
- Hover/focus projekata i kontrola: linija ili promena tona, bez velikih zumiranja.
- Mobile meni: približno 180–220 ms, bez promene osnovnog rasporeda sadržaja.
- `prefers-reduced-motion`: bez pomeranja, bez glatkog skrolovanja kada je isključeno kretanje. Sadržaj ostaje vidljiv bez JS animacija.
- Za najnoviju video referencu kretanja i efekat na profilnoj važi ../VISUAL_DECISIONS.md. Ne implementirati te animacije sada u wireframeu; stariji opšti predlozi nisu zabrana korisnikove naknadne reference.

## Jezici i vizuelni smer

EN je početni jezik, SR je latinica. Oba nacrtana prikaza imaju prevedene sekcije, navigaciju i radni sadržaj. U produkciji promena jezika treba da zadrži sekciju i obuhvati SEO, alt tekst, menije i pristupačna imena. Predloženi SEO naslov: `Sebastijan Sekosan — Web & App Developer`, odnosno `Sebastijan Sekosan — Web i app developer`; tekstovi čekaju potvrdu.

Charcoal pozadina, monohromatske površine i tanke granice čuvaju fokus na hijerarhiji. Serifni naslov naspram neutralnog sans teksta predstavlja predlog tipografskog kontrasta, ne konačan izbor fontova. Precrtana polja označavaju buduće stvarne screenshotove. Nisu korišćene druge stranice kao dizajnerske reference.

## Tačka za zaustavljanje

Pregledati redosled, hero kompoziciju, relativni naglasak na radovima, desktop/mobile raspored i predlog navigacije. Posle wireframea rad se zaustavlja. Tek nakon eksplicitnog odobrenja sledi Faza 1 — kreiranje PORTFOLIO_PLAN.md, a zatim još jedno odobrenje pre produkcijske implementacije.

## Najnoviji pregled

Svih 13 anotacija iz poslednje runde obrađeno je u ../WIREFRAME_REVIEW_V03.md. Uklonjene su radne napomene, Services uvod i duplirana linija. Kontakt uključuje Instagram @sebastijan_99. Case study prostor je ostavljen bez javnog radnog natpisa. Paleta za budući sajt je potvrđena u ../VISUAL_DECISIONS.md; dijagram ostaje low-fidelity.
