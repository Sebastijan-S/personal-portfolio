# Potvrđene vizuelne odluke

Ovaj zapis čuva potvrđene boje i reference animacija. Wireframe v03 i plan su odobreni. Aktuelno stanje je u PORTFOLIO_PLAN.md v1.6. Korisnik je 17.12.2026. prihvatio izgled i sadržaj stranice uz završne dorade toka saradnje i boje kontaktnog poziva. Sledeći razgovor je posvećen animacijama.

## Dopuna pri pregledu Navbara i Hero-a

Korisniku odgovara profilna i raspored kontakt lepeze. Traži **meke easing prelaze za sve postojeće i buduće animacije**, bez naglog pojavljivanja. Usvojeno: `cubic-bezier(0.4, 0, 0.2, 1)`, 240–280 ms za kontrole, oko 440 ms za otkrivanje, 40 ms između linkova. Povratak i zatvaranje imaju isti karakter. Praćenje pokazivača ostaje prigušen spring bez poskakivanja. Reduced motion koristi statičan raspored uz blag fade od 160 ms.

Compact Contact sada zadržava tamni tekst `#111827`; hover i keyboard focus koriste koralnu podlogu `#FF5C5C`, sa proverljivim kontrastom. Avatar i strelica ulaze postepeno.

## Paleta — potvrđena korisnikovom slikom

- Akcenat: **#FF5C5C**.
- Pozadina: **#111827**.
- Primarni tekst: **#E4E4E7**.

Slika prikazuje ove vrednosti u poljima Accent / Background / Foreground. Naziv teme „Lobster” sa slike nije potvrda promene fonta. Raniji Citrus / Iris / Ice predlozi više nisu kandidati za konačnu paletu.

Izvor slike: `C:/Users/Cebo/AppData/Local/Temp/codex-clipboard-239d551d-18b2-4d50-a38c-02492d164bb5.png`.

Trajna projektna kopija: `reference-assets/theme-reference.png`.

## Animacije — korisnikova referenca

Korisnik želi animacije prikazane u snimku, uključujući efekat na profilnoj fotografiji. **Ne implementirati ih sada u wireframeu.** Motion je već eksplicitno odobren. Konkretno ponašanje sa snimka treba zabeležiti po pregledu, bez nagađanja na osnovu naziva fajla.

Priložen video: `C:/Users/Cebo/Documents/ShareX/Screenshots/2026-12/chrome_C7MkJ3wFPV.mp4`.

Trajna projektna kopija: `reference-assets/animation-reference.mp4`. Trajanje: oko 26,4 s; 1920 × 928, 30 fps. Pregledane su raspoređene sličice celog snimka; audio nije analiziran jer su relevantni vizuelni efekti.

Zabeležena ponašanja za kasniju razradu:

- **Profilna i okolni linkovi (0–5 s, 17,5–25 s):** fotografija menja veličinu; okolna ovalna polja sa linkovima se šire u lepezu i povlače iza nje. Na linkovima se pojavljuju mali hover opisi. Referenca prikazuje i malu zelenu tačku uz uvećanu fotografiju; njen eventualni smisao za naš portfolio nije potvrđen. Tačan okidač i krivu animacije razraditi kasnije, bez zaključivanja o izvornom kodu samo iz snimka.
- **Interakcija naslova (oko 5–10 s):** pojedinačna slova se blago pomeraju i naginju dok se pokazivač kreće preko naslova ili u njegovoj blizini. Nije običan jednokratni ulazak naslova.
- **Prikaz radova (kroz snimak, naročito 12,5–15 s):** horizontalno kretanje velikih prikaza projekata sa perspektivom, ublaženim ivicama i oznakom za prevlačenje. Pošto naš wireframe još ima dva projektna kandidata, konkretan način primene proveriti sa korisnikom tokom daljih anotacija; ne menjati strukturu samostalno.
- **Navigacija pri skrolovanju (oko 12,5–15 s):** centralna navigaciona kapsula prelazi u tamni kontakt CTA sa malom fotografijom. Ovo je referenca ponašanja, ne odobrenje novih navigacionih stavki ili automatskog preuzimanja tuđeg rasporeda.

Za produkciju planirati odgovarajući touch/focus odgovor i prefers-reduced-motion. Reference čuvaju željeni karakter kretanja; tekstovi, identitet i tuđi projekti iz snimka nisu sadržaj našeg portfolija.

## Trenutni korak

Korisnik je zatim ostavio 13 anotacija; primenjene su u wireframeu v03. Detalji su u `WIREFRAME_REVIEW_V03.md`. Pregled je na `http://127.0.0.1:4177/PORTFOLIO_WIREFRAME.html`. Pre daljeg rada prvo pročitati PORTFOLIO_PLAN.md, zatim ovaj fajl i najnoviji zapis pregleda.

16.12.2026. ponovo je pregledana lokalna video referenca: početak / 2,5 s (lepeza), 5 / 7 / 9 s (profilna i pojedinačna slova), 17,5 / 19,5 / 21,5 / 23,5 s (povlačenje i širenje linkova). Korišćen je Video Understanding; audio nije analiziran. U implementaciji je fotografija ostala mala, kontakt linkovi su korisnikovi, a naslov je iz odobrenog plana. Touch i tastatura otvaraju lepezu dugmetom; zatvoreni linkovi su inert. Nema preuzete zelene tačke / tvrdnje o dostupnosti.

## Dodatna animacija procesa

Korisniku se dopada raspored četiri koraka. Predlog: mala profilna iznad linije prati korake sleva nadesno. Cartoon verzija iste profilne je poželjna opcija ako se jednostavno pripremi; obična profilna je izričito prihvatljiva alternativa. Ne praviti sada animaciju niti novi asset samo zbog wireframea. Mobile prilagoditi vertikalnom toku; reduced motion daje statičan marker. Dodatni MCP nije potreban.

**Aktuelno ponašanje od 17.12.2026:** originalna profilna se automatski pokreće kad koraci uđu u kadar. Prolaz Define / Design / Build / Deliver traje pet sekundi uz usporavanje na svakoj tački. Profilna se vraća istim tempom i ponavlja ciklus. Desktop marker je iznad horizontalne linije, a mobilni prati vertikalnu. Animacija pauzira izvan kadra. Diskretna kontrola omogućava pauzu i nastavak u samoj sekciji.
