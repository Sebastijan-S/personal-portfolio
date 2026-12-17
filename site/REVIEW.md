# Portfolio — evidencija pregleda 16.12.2026.

**Aktuelno:** korisnik je naknadno odobrio izradu ostatka sajta odjednom. Cela stranica je implementirana za zajednički pregled i korekcije po sekcijama. Konačan izgled / sadržaj još nisu odobreni. Prva dva zapisa ispod čuvaju istoriju provera Navbara i Hero-a; aktuelna provera cele stranice je na kraju.

Stvarni statički export: [EN](http://127.0.0.1:4190/) · [SR](http://127.0.0.1:4190/sr/).

## Urađeno

Početni obim: Navbar + Hero.

- Next.js + TypeScript + CSS Modules, Motion, lokalni Manrope / Instrument Serif sa dijakriticima; licence u `public/licenses/`.
- Statičke EN i SR rute, odgovarajući HTML lang i prevedeni title / description; noindex.
- Navbar sa profilnom, četiri odobrena sidra, jezikom i kontaktnim prikazom pri skrolovanju.
- Mobilni native dialog, modalna pozadina, scroll lock, kruženje fokusa u oba smera, Escape, povratak fokusa i zatvaranje na desktop širini.
- Hero sa odobrenim tekstom i CTA, interakcijom slova i lepezom potvrđenih kontakt linkova. Lepeza ima dugme, tastaturni pristup i statičan reduced-motion prikaz.
- Git main i origin `https://github.com/Sebastijan-S/personal-portfolio.git`. Bez commita do odobrenja sekcija, bez push-a i deploymenta.

## Izvršene provere

- `npm ci --offline --no-audit --no-fund`: uspešno, postojeće zaključane verzije; stari prototip nije menjan.
- `npm run check` i `npm run build`: prolaze; statičke rute `/`, `/sr/`, izlaz `out/`. Build zahteva lokalne child procese izvan sandbox ograničenja.
- Integrisani browser, stvarni statički build: EN i SR na **320, 390, 768, 1024 i 1440 CSS px**, bez horizontalnog overflow-a. Širine su proverene preko innerWidth uz postojeći zoom 120%.
- Vizuelni pregled desktop / mobile, oba jezika, dijakritici, meni i lepeza.
- Tab / Shift+Tab ostaju u meniju; Escape zatvara i vraća fokus. Resize na desktop zatvara modal i vraća body overflow.
- Enter otvara profilnu; sledeći Tab vodi na GitHub, Escape zatvara i vraća fokus. Zatvoreni linkovi su inert.
- Jezička promena čuva hash (`#work`); promena iz mobilnog menija zatvara meni.
- Skrol na 1440 × 600 CSS px: header ostaje na vrhu, kontakt prelazi u svetlu kapsulu sa malom profilnom; ostali linkovi ostaju dostupni.
- Browser prijavljuje **prefers-reduced-motion: reduce**: slova ostaju bez transformacija, meni i kontakti su funkcionalni. Postavka korisnika nije menjana.
- U konzoli nisu zabeležene greške / upozorenja pri pregledu.

## Granice provere i otvoreno

- Puni animirani režim bez reduced-motion nije vizuelno potvrđen u ovom browser okruženju. Spring / pointer implementacija je pregledana u kodu.
- Touch ima toggle bez zavisnosti od hover-a; fizički telefon i screen reader nisu testirani. Nije urađen kompletan WCAG / performance audit niti merenje real-user Web Vitals.
- Postojeći browser zoom je 120%; zaseban 200% test nije urađen.
- Sidra work / services / contact / about i Hero CTA imaju dogovorena buduća odredišta; te sekcije još ne postoje. Nema placeholder sekcija. Direktni email i profili dostupni su u lepezi i meniju.
- Sledeće: korisnikov pregled → korekcije → odobrenje → ažuriranje plana i lokalni commit. Ostatak čeka korisnikov nastavak.

## Drugi pregled — Contact i easing

- Ispravljen CSS prioritet hover pravila: compact Contact zadržava tamni tekst; hover i focus daju koralnu podlogu. U browseru je pri hover-u potvrđeno `color: rgb(17, 24, 39)` na `background: rgb(255, 92, 92)`, uz jasan keyboard focus.
- Zajednički easing tokeni uvedeni za kontrole, meni, profilnu, lepezu, opise i buduće animacije. Lepeza ima tween od 440 ms i stagger 40 ms, umesto oštrog spring ulaska. Slova koriste više prigušen pointer spring.
- Reduced motion više ne prekida sve opacity / color prelaze: koristi blag fade od 160 ms uz isključeno prostorno pomeranje. Puni režim bez reduced-motion i dalje nije vizuelno potvrđen u ovom okruženju.
- Posle korekcija prolaze `npm run check` i `npm run build`. Ponovo provereni Contact hover / keyboard focus, otvaranje i zatvaranje lepeze, SR mobilni meni i Escape / povratak fokusa; nema horizontalnog overflow-a u proveri mobilnog menija.
- Nisu dodavane druge sekcije, nije napravljen commit, push ili deployment. Konačno odobrenje celine i ritam nastavka ostaju korisnikova odluka.

## Cela stranica — nakon novog korisnikovog odobrenja obima

- Dodati Selected Work, Services, How we would work, Contact, About Me i Footer, EN i SR. Redosled odgovara v03; oba projekta su Live, bez javnih linkova i bez case study ruta.
- Vule Still koristi postojeći vizuelni materijal sajta (52.956 bajtova), ShiftFlow stvarni screenshot izolovanog demo okruženja (68.072 bajta). Slike su lokalni WebP, lazy-loaded, sa poznatim dimenzijama i prevedenim alt / caption tekstom. Poreklo i potvrda sintetičkih demo imena su u `reference-assets/PROJECT_VISUAL_SOURCES.md`.
- About sadrži samo potvrđeno ime, oblasti rada i doprinose dvama projektima. Lični biografski tekst može da se doradi pri korisnikovom pregledu.
- Proces ima četiri koraka i originalnu malu profilnu; horizontalno od 960 px, vertikalno ispod toga. Scroll vrednosti prate prigušen Motion spring; reduced motion ostavlja statičan početni marker.
- Diskretni ulasci koriste zajednički easing, ali statički HTML ostaje vidljiv i bez JavaScript-a. Nema skrivenih usluga, karusela ili ponavljanja projekata.
- `npm run check` i statički `npm run build` prolaze sa svim sekcijama.
- Integrisani browser: **320, 390, 768, 1024 i 1440 CSS px na oba jezika**, bez horizontalnog prelivanja. Jedan H1, pet sekcija sa stabilnim ID-jevima, dva projekta, četiri usluge i četiri procesna koraka. Provere ove runde izvršene su uz browser DPR / zoom 1.
- Vizuelno pregledani radovi, usluge, horizontalni / vertikalni proces, EN/SR kontakt, About i footer na desktopu i telefonu.
- Sva lokalna hash odredišta postoje. Hero CTA, navigacija i Back to top vode na stvarne sekcije. Kontakt email i sva tri profila odgovaraju potvrđenim adresama.
- Mobilni izbor sekcije sada čeka završetak zatvaranja native dialoga, pa pomera stranicu i fokus na odredište. U browseru je potvrđen zatvoren meni, `#contact`, fokus na Contact sekciji i pravilan položaj sekcije ispod navbara.
- Promena jezika prati i ručno skrolovanje; pri dnu zadržava About. Direktnim klikom na vidljivu EN/SR kontrolu provereno je zadržavanje Contact sekcije u oba jezika.
- Konzola nije prijavila greške / upozorenja tokom pregleda cele stranice.

Granice: browser i dalje prijavljuje reduced motion; pun animirani režim / kretanje procesnog markera nije vizuelno potvrđeno. Fizički telefon, screen reader, 200% zoom i kompletan accessibility / performance audit ostaju za završnu proveru. Nema izmerenih real-user performansi. Git commit, push i deployment nisu urađeni; čeka se korisnikov pregled.

## Zatvaranje runde

Korisnik je zatim prihvatio trenutno stanje za sada i izričito zatražio commit / push na GitHub i gašenje porta. Provereni su radni folder, origin i main; fetch je potvrdio da udaljeni repo još nema istoriju. Odobreno je slanje ove iteracije. Pre čuvanja evidencije ugašen je isključivo Node portfolio preview proces, a port 4190 je potvrđeno zatvoren. Nije tražen deployment. Prethodni QA zapisi ostaju istorija provera i ne predstavljaju potvrdu završenog produkcijskog audita.

Završna potvrda: implementacioni commit `77bb47e835d43c7ecee63de8e34248b286551ccf` uspešno je poslat na `origin/main`; lokalni i udaljeni SHA su jednaki. Port 4190 je ponovo proveren i zatvoren. Ovaj zapis se čuva zasebnim dokumentacionim commitom.

## Korekcije 17.12.2026.

- Prošireni EN/SR opisi Vule Still i ShiftFlow kartica. Vule Still prikazuje isečak stvarnog hero ekrana sa javnog sajta. ShiftFlow koristi postojeći snimak demo okruženja.
- Proces koristi četiri centrirane tačke i animaciju pri prvom ulasku u kadar. U izolovanom browser testu simuliran je režim sa dozvoljenim kretanjem. Potvrđeni su početna pozicija, automatsko pokretanje i poravnanje avatara sa poslednjom tačkom. U uobičajenom pregledniku sa smanjenim kretanjem potvrđeno je ručno pokretanje do Isporuke.
- Potvrđene su akcentne boje podnaslova i kontaktnog poziva, pristupačna imena tri društvene ikonice, SN Ingenia link i otvaranje napomene o privatnosti.
- Lokalni EN prikaz na 320 px i SR prikaz na 390 px provereni su bez horizontalnog prelivanja. TypeScript i produkcijski statički build prolaze. Korekcije su spremne za korisnikov pregled na portu 4190.

## Završne dorade pre chata o animacijama

- Korisnik je prihvatio vizuelni pravac i sadržaj uz dve završne dorade. Profilna sama ulazi u petlju sa pet sekundi od Dogovora do Isporuke i pet sekundi povratka. Poziv za opis projekta koristi neutralni tekst `#A7AFBE`.
- Na stvarnom SR prikazu sa aktivnim smanjenim kretanjem potvrđeni su automatsko kretanje, prelaz u povratni deo i kontrola pauze. Na EN prikazu od 325 CSS px potvrđen je vertikalni tok bez horizontalnog prelivanja. Korisnikov pregled ostavljen je na SR toku saradnje.
- TypeScript i statički build prolaze. Nastavak rada opisan je u `NEW_CHAT_START.md`.

## Potvrđena animacija Toka saradnje

- Profilna kreće kada početna tačka dođe do sredine ekrana, prelazi četiri koraka za pet sekundi i ostaje na Isporuci. Korisnik je potvrdio ovo ponašanje.
- U integrisanom pregledniku potvrđeni su okidač i završetak na desktopu, vertikalan prolaz na mobilnoj širini i zadržavanje krajnje tačke pri povratku u sekciju. Provere su uključile režim smanjenog kretanja.

## Potvrđeni ulasci i centrirano predstavljanje

- Radovi ulaze odozdo kao celina. U Uslugama nazivi ulaze sleva, a opisi zdesna. Na desktopu je potvrđeno da obe sekcije čekaju dok oko 30% njihove visine ne dođe u kadar.
- Na ekranu od 320 × 420 CSS px potvrđeni su prilagođeni prag za visoku sekciju Radova i prikaz bez horizontalnog prelivanja. Ulazak je proveren i uz smanjeno kretanje.
- Kontakt i About se prikazuju statično pri skrolovanju. Profilna, ime, naslov i tekst u About sekciji centrirani su na desktopu i telefonu.
- `npm run check` i statički `npm run build` prolaze. Korisnik je prihvatio ovu iteraciju i odobrio slanje na `main`.
