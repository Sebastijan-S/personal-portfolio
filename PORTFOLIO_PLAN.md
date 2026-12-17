# Personal portfolio — centralni plan projekta

**Vlasnik:** Sebastijan Sekosan  
**Verzija plana:** 1.6 — odobren vizuelni pregled i završne korekcije 17.12.2026.

**Kreirano:** 16.12.2026.  
**Radni folder:** `C:/Users/Cebo/Documents/ChatGPT/Personal-Portfolio`

## 1. Trenutno stanje i pravilo nastavka

**Korisnik je 17.12.2026. prihvatio izgled i sadržaj stranice uz dve završne korekcije. Tok saradnje se pokreće automatski i ponavlja, sa pet sekundi od Dogovora do Isporuke. Poziv za opis projekta koristi neutralnu boju teksta. Korisnik želi da novi chat bude posvećen animacijama i sitnim greškama otkrivenim usput.**

Implementiran je ceo odobreni redosled **Navbar → Hero → Selected Work → Services → How we would work → Contact → About Me → Footer**. GitHub destinacija je `https://github.com/Sebastijan-S/personal-portfolio.git`, podrazumevana grana `main`.

U prethodnom pregledu ispravljen je Contact hover kontrast i uvedeni su meki easing prelazi za sve animacije. Raspored profilne / lepeze korisniku odgovara. Potom je eksplicitno odobrio ostatak sajta odjednom, čime je promenjen prethodni ritam „sekciju po sekciju” za izradu; vizuelni pregled ostaje po sekcijama.

| Stavka | Stanje |
| --- | --- |
| Faza 0 — wireframe v03 | ODOBRENO |
| Paleta i Motion | ODOBRENO |
| Faza 1 — ovaj plan | ODOBRENO 16.12.2026. |
| Izolovana proba navbar + hero | POSTOJI; nije konačna implementacija |
| Faza 2 — konačni sajt | Cela stranica implementirana; trenutno stanje prihvaćeno za sada |
| Aktivni obim | Sve sekcije iz odobrenog wireframe-a |
| Sledeći korak | Rad na animacijama u novom chatu prema `NEW_CHAT_START.md` |
| Git / GitHub za portfolio | Prvi sajt commit `77bb47e` uspešno poslat na `origin/main`; lokalni HEAD i GitHub SHA potvrđeni kao jednaki |
| Lokalni pregled | Port 4190 ponovo pokrenut 17.12.2026. |
| Deployment / sopstveni domen | Nije urađeno; čeka završno odobrenje |

Ovaj dokument je centralni izvor važećih odluka. Starije beleške čuvaju istoriju. Najnovije eksplicitne korisnikove instrukcije imaju prednost i upisuju se ovde. Spisak budućih zadataka nije dozvola da se sve implementira odjednom.

### Obavezni ciklus za svaku sekciju

1. Pročitati ovaj plan, lokalni `AGENTS.md` ako postoji i najnovije korisnikove instrukcije.
2. Proveriti stvarni kod, trenutni folder i Git status. Ako Git još nije inicijalizovan, to zabeležiti; ne pretpostaviti čist repozitorijum.
3. Implementirati samo eksplicitno odobreni obim. Od 16.12.2026. to uključuje sve sekcije one-page sajta u jednom prolazu.
4. Proveriti desktop, mobile, oba jezika, tastaturu, ponašanje i relevantne provere koda.
5. Pokrenuti lokalni pregled i omogućiti korisniku da komentariše.
6. Primeniti korekcije i sačekati eksplicitno odobrenje te sekcije.
7. Ukloniti neiskorišćeni kod nastao tokom iteracija, ažurirati ovaj plan i napraviti lokalni Git commit.
8. Posle izrade cele stranice sačekati zajednički pregled i korekcije po sekcijama. Ne dodavati case study stranice ili drugi novi obim bez instrukcije.

Plan i izrada cele one-page stranice su odobreni. Ne tražiti iznova iste podatke koji su već potvrđeni. Git push i objavljivanje nisu deo rutinskog pregleda; rade se kada ih korisnik zatraži.

## 2. Cilj, publika i obim

Premium lični portfolio, odvojen od SN Ingenia brenda. Primarni cilj je pronalaženje freelance klijenata kroz jasnu ponudu, stvarne projekte i jednostavan kontakt.

Pozicioniranje:

- Web Development / Razvoj sajtova.
- App Development / Razvoj aplikacija.
- Web & UI Design / Web i UI dizajn.
- Custom Digital Solutions / Prilagođena digitalna rešenja.

One-page portfolio u dve jezičke verzije, sa mogućnošću kasnijih zasebnih case study stranica. Fokus je na kvalitetu i vrednosti rešenja za klijenta; tehnologije ne postaju centralna sekcija.

Ne dodavati izmišljene recenzije, klijente, metrike, godine iskustva, rezultate ili nepotvrđene usluge. Nema potrebe za bazom, prijavom, CMS-om ili backendom u dogovorenom obimu. Kontakt je email, uz potvrđene dodatne profile.

## 3. Odobreni wireframe i struktura

Glavni vizuelni dokument: [wireframe/PORTFOLIO_WIREFRAME.html](wireframe/PORTFOLIO_WIREFRAME.html). Sadrži sve crteže i kontrole u jednom fajlu i može se otvoriti lokalno.

| Referenca | Datoteke |
| --- | --- |
| Desktop, 1440 × 5080 | [EN](wireframe/desktop-en.svg), [SR](wireframe/desktop-sr.svg) |
| Mobile, 390 × 4560 | [EN](wireframe/mobile-en.svg), [SR](wireframe/mobile-sr.svg) |
| Otvoreni mobilni meni, zasebno stanje | [EN](wireframe/menu-en.svg), [SR](wireframe/menu-sr.svg) |
| Poslednja runda korekcija | [WIREFRAME_REVIEW_V03.md](WIREFRAME_REVIEW_V03.md) |
| Izvor projektnog sadržaja | [wireframe/project-content.mjs](wireframe/project-content.mjs) |

**Odobreni redosled:** Navbar → Hero → Selected Work → Services → How we would work → Let’s make something useful / Contact → About Me → Footer.

About Me je namerno na kraju, iza kontakta i neposredno pre footera. Proces je u četiri koraka; desktop horizontalno, mobile vertikalno. Otvoreni mobilni meni nije dodatna sekcija stranice.

Wireframe odobrava strukturu, hijerarhiju i raspored. Njegova siva paleta, Georgia/Arial fontovi, precrtani screenshot okviri i radne oznake preglednika nisu konačan izgled sajta. Za boje važi sledeće poglavlje. Dimenzije SVG crteža nisu fiksne visine konačnih sekcija.

## 4. Sadržaj i dogovorene korekcije

### Navbar

- Mala korisnikova profilna umesto logotipa ili monograma „S.”.
- Ime: **Sebastijan Sekosan**.
- Sidra: Work / Rad, Services / Usluge, Contact / Kontakt, About / O meni.
- Stabilni ID-jevi: `work`, `services`, `contact`, `about`; vrh stranice `top`. Proces ima svoj `process` ID iako ne mora da dobije dodatnu stavku u kratkoj navigaciji.
- EN/SR je lako dostupan. Mobile ima dugme za meni i jasno zatvaranje; Escape, zadržavanje fokusa i vraćanje fokusa na otvarač.
- Prikaz otvorenog menija iz wireframea pokazuje stanje interakcije, ne sadržaj pri dnu stranice.

### Hero

| Element | EN | SR — latinica |
| --- | --- | --- |
| Naslov | Websites & apps, thoughtfully built. | Sajtovi i aplikacije, pažljivo osmišljeni. |
| Opis | Development, design and custom digital solutions. From a clear idea to a purposeful digital experience. | Razvoj, dizajn i prilagođena digitalna rešenja. Od jasne ideje do smislenog digitalnog iskustva. |
| Primarni CTA | View selected work | Pogledaj projekte |
| Sekundarni CTA | Discuss a project | Razgovarajmo |

Primarni CTA vodi na radove, sekundarni na kontakt. Mali avatar ostaje lični potpis; veliki portret nije tražen. Konačni prelom naslova prilagoditi jeziku i širini. Oznaka „Draft copy” uklonjena je i ne pripada konačnom sajtu.

### Selected Work

Oba projekta su **Live**, prema korisnikovoj potvrdi. Nema izmišljenih rezultata ili tvrdnje o isključivom autorstvu. Doprinos i opis zasnivaju se na postojećim korisnikovim projektnim materijalima.

| Projekat | Doprinos EN / SR | Opis EN / SR |
| --- | --- | --- |
| Vule Still | UI design & full-stack development / UI dizajn i kompletan razvoj aplikacije | Online appointment booking with a dedicated workspace for managing a barbershop. / Online zakazivanje termina i administracija za upravljanje radom frizerskog salona. |
| ShiftFlow | UI, scheduling logic & full-stack development / UI, logika rasporeda i razvoj aplikacije | A team scheduling app for planning shifts, availability and working hours. / Aplikacija za planiranje smena, dostupnosti i evidenciju radnih sati tima. |

- **ShiftFlow za sada nema javni link**, iako je Live. Ne dodavati njegov URL u karticu, metapodatke ili strukturirane podatke bez nove korisnikove instrukcije.
- Ni Vule Still trenutno nema odobren link u nacrtu; ne izmišljati adresu. Korisnik može kasnije odabrati da ga prikaže.
- Vule Still koristi snimak hero sekcije javnog sajta. ShiftFlow koristi postojeći snimak demo okruženja koji je korisnik prihvatio na pregledu. Opisi su prošireni na osnovu funkcija iz dokumentacije projekata. Poreklo slika je u `reference-assets/PROJECT_VISUAL_SOURCES.md`. Case study stranice dodaju se kasnije.
- Uklonjeno: „Initial portfolio candidates”, „Status/contribution to confirm”, „Short project context to be added” i vidljivi natpis o rezervisanom mestu za case study linkove.
- Dodavanje budućih projekata treba da bude unos novog podatka u centralnu kolekciju, bez kopiranja cele sekcije.

### Services

| Usluga | EN opis | SR opis |
| --- | --- | --- |
| Web Development / Razvoj sajtova | Websites shaped around your content, needs and project goals. | Sajtovi prilagođeni sadržaju, potrebama i ciljevima projekta. |
| App Development / Razvoj aplikacija | Applications designed around a specific user task. | Aplikacije osmišljene oko konkretnog zadatka korisnika. |
| Web & UI Design / Web i UI dizajn | Clear structure, visual hierarchy and usable interfaces. | Jasna struktura, vizuelna hijerarhija i upotrebljivi interfejsi. |
| Custom Digital Solutions / Prilagođena digitalna rešenja | Digital solutions tailored to the specific needs of a project. | Digitalna rešenja prilagođena specifičnim potrebama projekta. |

Zadržati mirne redove. Uklonjen je uvod „A focused offering. Built around the project’s needs.” i duplirana završna linija. Jedna jasna granica je dovoljna; ne vraćati dekorativne kartice ili radne napomene.

### How we would work

| Korak | EN | SR |
| --- | --- | --- |
| Define / Dogovor | Goals, scope and project priorities. | Ciljevi, obim i prioriteti projekta. |
| Design / Dizajn | Structure, visual direction and agreement. | Struktura, izgled i potvrda pravca. |
| Build / Razvoj | Development and review of the agreed solution. | Izrada i pregled dogovorenog rešenja. |
| Deliver / Isporuka | Final checks and project handoff. | Završne provere i predaja projekta. |

Profilna prelazi sve četiri tačke kada tok saradnje uđe u kadar. Prolaz od Dogovora do Isporuke traje pet sekundi, uz ease-in-out kod svake tačke. Povratak traje pet sekundi i ciklus se ponavlja. Tačke su centrirane u četiri kolone na desktopu i vertikalno raspoređene na telefonu. Petlja pauzira izvan kadra, a dostupna je i kontrola za pauzu i nastavak. Korisnik je zatražio automatsko pokretanje u svom pregledniku sa smanjenim kretanjem. To važi za tok saradnje. Korisnik je zatražio uklanjanje rečenice o pregledu svake faze.

### Contact

Naslov: **“Let’s make something useful.”** / **„Hajde da napravimo nešto smisleno.”** Mobile može koristiti kraće „Napravimo nešto smisleno.”

Email je glavna akcija. Ostaje kratak poziv: “Share a little about your idea, goals and project scope.” / „Kratko opiši ideju, cilj i okvir projekta.” Uklonjena je rečenica „Email is the primary channel for an initial conversation.”

| Kanal | Potvrđeno odredište |
| --- | --- |
| Email | [sebastian@sningenia.com](mailto:sebastian@sningenia.com) — baš ovaj oblik adrese |
| LinkedIn | [sebastijan-sekosan](https://www.linkedin.com/in/sebastijan-sekosan) |
| GitHub | [Sebastijan-S](https://github.com/Sebastijan-S) |
| Instagram | [@sebastijan_99](https://www.instagram.com/sebastijan_99/) |

Kontakt koristi tri ikonice iz hero lepeze, sa pristupačnim imenima profila. Poziv za kratak opis projekta koristi neutralnu boju `#A7AFBE`. Podnaslovi radova, usluga, procesa, kontakta i About sekcije koriste koralni akcenat.

### About Me i Footer

About ostaje na kraju, sa malom fotografijom i proširenim predstavljanjem na oba jezika. Sebastijan radi samostalno pod freelance brendom SN Ingenia. Tekst opisuje direktnu saradnju sa klijentima, dizajn i razvoj i potvrđene doprinose projektima Vule Still i ShiftFlow.

Footer sadrži ime, opis freelance rada, vezu ka SN Ingenia, povratak na vrh i kratku napomenu o privatnosti za upite mejlom.

## 5. Paleta i design system

### Potvrđene boje

| Token | Vrednost | Uloga |
| --- | --- | --- |
| `--color-background` | **#111827** | Osnovna tamna podloga |
| `--color-foreground` | **#E4E4E7** | Glavni tekst |
| `--color-accent` | **#FF5C5C** | Akcenat, primarni CTA, fokus / isticanje |

Izvor: [reference-assets/theme-reference.png](reference-assets/theme-reference.png). Ova paleta zamenjuje raniji Citrus / Iris / Ice izbor. Naziv „Lobster” na screenshotu nije odobrenje Lobster fonta. Svetla podloga iz video reference takođe nije naša paleta.

Pomoćni tokeni **odobreni kroz plan 16.12.2026.**: surface `#182235`, muted text `#A7AFBE`, border `#344155`. Koristiti ih štedljivo i proveravati kontrast u stvarnim kombinacijama. Ne proširivati paletu bez potrebe.

Kontrast potvrđenih osnovnih kombinacija, izračunat iz sRGB vrednosti:

- `#E4E4E7` na `#111827`: približno **13,98 : 1**.
- `#FF5C5C` na `#111827`, odnosno tamni tekst na koralnom CTA: približno **5,86 : 1**.
- Svetli `#E4E4E7` tekst na koralnoj podlozi: približno **2,39 : 1**. Zato primarni koralni CTA koristi **tamni tekst #111827**.

Ovo su proračuni boja, ne tvrdnja da je ceo sajt prošao audit. Cilj kontrasta: najmanje 4,5 : 1 za običan tekst i 3 : 1 za veliki tekst, prema [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

### Tipografija — odobrena kroz plan

- Display: **Instrument Serif**, regular + italic za kontrolisan akcenat u naslovima.
- Tekst, navigacija i kontrole: **Manrope Variable**.
- Par je potvrđen odobrenjem plana 16.12.2026; konkretna primena sada se pregleda uz Navbar i Hero.
- Fontove držati lokalno, sa licencama i podrškom za č, ć, š, đ, ž. Ne zavisiti od učitavanja Google Fonts u runtime-u.
- Osnovni tekst najmanje 16 px; uobičajene kontrole i labeli ciljaju 14–16 px; sekundarni metapodaci 12–13 px. Koristiti `rem` i fluidne veličine, uz proveru oba jezika.
- Predlog H1 raspona: oko 52–64 px na telefonu i 96–144 px na većim ekranima. Duži srpski naslov sme imati drugačiji prelom i manju veličinu na 320 px.

### Ritam i komponente

Predlog skale razmaka: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 px. Ograničena širina sadržaja oko 1248–1440 px, sa fluidnim bočnim marginama. Puno praznog prostora, jasna hijerarhija, tanke granice i mali radijusi; pilule samo gde služe meniju ili interakciji reference.

Bez prekomernih gradijenata, glassmorphism-a, dekorativnih brojača, lažnih statusa ili nepotrebnih kartica. Fotografija je identitet umesto zasebnog logotipa. Status „dostupan za rad” nije potvrđen; ne dodavati ga iz zelene tačke sa tuđe reference.

## 6. Responsive i navigaciona pravila

Ovo su početna implementaciona pravila za pregled; raspored prilagoditi sadržaju umesto slepog vezivanja za uređaj.

| Širina | Ponašanje |
| --- | --- |
| 320–599 px | Jedna kolona; čitljivi CTA; nav sa profilnom, jezikom i menijem; bez horizontalnog overflow-a |
| 600–959 px | Mirniji tablet raspored, i dalje sa mobilnim menijem ako linkovi nemaju dovoljno prostora |
| Od 960 px | Puna navigacija; dve projektne kolone; horizontalni proces |
| Širi desktop | Ograničena širina sadržaja, ne neograničeno rastezanje teksta |

- Sačuvati redosled sekcija na svim širinama.
- Usluge i projekti su odmah dostupni; ne uvoditi accordion ili skriven sadržaj samo radi manjeg ekrana.
- Kontakt linkovi i proces se na telefonu slažu vertikalno.
- Dodirne zone ciljaju najmanje 44 × 44 px. Hover ne sme biti jedini način pristupa sadržaju.
- Sticky nav i sidra koriste odgovarajući `scroll-margin-top`; naslov sekcije ne sme ostati sakriven ispod navbara.
- Jezička promena zadržava odgovarajuću sekciju i zatvara mobilni meni.
- Obavezno proveriti najmanje 320, 390, 768, 1024 i 1440 CSS px, kao i zoom teksta / stranice. Brojke su širine sadržaja, ne fizičke dimenzije screenshot alata.

## 7. Animacije — dogovor i granice primene

**Motion for React je odobren.** CSS koristiti za jednostavne promene boje, linije i stanja kontrola; Motion za usklađene ulaske, otvaranje menija, slova i profilnu. Ne dodavati paralelno GSAP ili drugu biblioteku bez konkretne potrebe. [Motion dokumentacija](https://motion.dev/docs/react).

**Dodatno potvrđeno 16.12.2026:** sve postojeće i buduće animacije imaju meko ubrzavanje i usporavanje, uključujući zatvaranje i povratak u osnovno stanje. Zajednička kriva je `cubic-bezier(0.4, 0, 0.2, 1)`: kontrole oko 240–280 ms, otkrivanje oko 440 ms, lepeza sa razmakom 40 ms između linkova. Vrednosti su centralizovane u `site/lib/motion.ts` i CSS tokenima `site/app/globals.css`. Kontinuirano praćenje pokazivača koristi prigušen spring bez poskakivanja. Ne uvoditi naglo pojavljivanje novih sekcija ili kontrola.

Reduced motion zadržava miran raspored bez prostornog pomeranja; diskretan opacity / color fade od 160 ms je dozvoljen i sprečava naglo pojavljivanje linkova. Slova i dalje ne putuju, a glatki scroll i pomeranje CTA strelice su isključeni.

Lokalna video referenca: [reference-assets/animation-reference.mp4](reference-assets/animation-reference.mp4), oko 26,4 s, 1920 × 928. Pregledati video kada se radi relevantna animacija; beleške su vodič, ne dokaz o izvornom kodu sajta iz reference.

| Oblast | Željeno ponašanje | Referenca / implementaciona granica |
| --- | --- | --- |
| Profilna i okolni linkovi | Fotografija menja veličinu; ovalni linkovi se šire u lepezu i povlače; kratki opisi na hover/focus | Oko 0–5 s i 17,5–25 s. Koristiti samo korisnikove potvrđene kanale: email, LinkedIn, GitHub, Instagram; ne preuzimati tuđe Figma/Dribbble profile. Fotografija ostaje mala u našem rasporedu. |
| Hero naslov | Blago pomeranje / naginjanje pojedinačnih slova u blizini pokazivača, uz mirno vraćanje | Oko 5–10 s. Nije zamena za čitljiv naslov niti automatski typewriter. Tačan intenzitet i odziv ocenjujemo tokom Hero sekcije. |
| Navbar pri skrolu | Diskretan prelaz sticky navigacije u sažet kontakt prikaz, kao karakter kretanja reference | Oko 12,5–15 s. Sačuvati odobrene stavke, jezik i identitet. Tačan vizuelni prelaz dati na pregled u Navbar fazi; ne kopirati celu tuđu navigaciju. |
| Radovi | Referenca pokazuje horizontalno kretanje, perspektivu i prevlačenje prikaza projekata | Oko 12,5–15 s. Odobreni wireframe trenutno ima dve projektne kolone. **Ne menjati ga automatski u beskonačni karusel niti umnožavati projekte da bi izgledalo da ih ima više.** Konkretan način primene uskladiti pri pregledu Selected Work. |
| Work Process | Mala profilna iznad linije ide sleva nadesno kroz Define / Design / Build / Deliver | Korisnikov poseban zahtev. Na telefonu prati vertikalan tok. Cartoon obrada samo male profilne je opcija; obična profilna je izričito prihvatljiva. Dodatni MCP nije potreban. |
| Mobilni meni | Meko otvaranje i zatvaranje, bez pomeranja osnovnog sadržaja | 280 ms sa zajedničkim easing-om; reduced-motion opacity fade 160 ms. Escape, fokus i pristupačnost imaju prednost nad efektom. |
| Ostali ulasci i hover | Diskretni, kratki, bez sakrivanja ključnog sadržaja | Početni predlog 350–450 ms i do 8–12 px pomeraja. Vrednosti su polazne, ne nepromenljive specifikacije. |

### Zajednička pravila

- Motion value / spring pristup za česte pointer promene; izbegavati React re-render za svaki pokret miša i stalno čitanje layout-a u petlji.
- Prednost imaju `transform` i `opacity`. Ne animirati veliki broj geometrijskih svojstava koji izazivaju preslagivanje.
- `prefers-reduced-motion`: početno stanje je statično za uobičajene prostorne efekte. Tok saradnje je potvrđeni izuzetak i ima dostupnu pauzu.
- Touch dobija smislen tap/focus pristup linkovima, bez zavisnosti od hover-a.
- H1 ostaje jedan čitljiv, pristupačno imenovan naslov; vizuelni spanovi slova ne smeju izazivati duplirano ili slovo-po-slovo čitanje.
- Proces ne treba da kruži beskonačno. Polazni predlog je jedan kontrolisan prolaz ili praćenje napredovanja kroz sekciju; tačan okidač se pregleda u toj fazi.
- Ne preuzimati tuđe tekstove, identitet, projekte ili tvrdnju o dostupnosti iz videa.
- Ne generisati cartoon sada zbog dokumentacije. Kada dođe Work Process, postojeća profilna je dovoljan ulaz za eventualnu obradu; njen rezultat se posebno pregleda.

## 8. Tehnološki stack — odobren 16.12.2026.

| Sloj | Izbor i razlog |
| --- | --- |
| Framework | Next.js App Router — deljene React komponente, statičke jezičke stranice i buduće case study rute |
| Jezik | TypeScript: `.tsx` komponente, `.ts` tipovi, prevodi i podaci; stroga provera tipova |
| Stilovi | CSS Modules za komponente; mali globalni sloj za tokene, reset i tipografiju |
| Animacije | Motion for React, uz CSS za jednostavne efekte |
| Sadržaj | Lokalni tipizirani podaci; bez CMS-a ili baze dok nema potrebe |
| Build / hosting | Statički export za Cloudflare Pages |
| Paketi | npm i zaključani `package-lock.json`; bez dodatnih biblioteka samo zbog dostupnosti |

Motion je odobren ranije. Next.js + TypeScript + CSS Modules i statički export odobreni su korisnikovim „Potvrdjeno sve” 16.12.2026.

Postojeća proba koristi Next.js **16.5.2**, React **19.3.1**, Motion **15.0.3**, TypeScript **7.0.2**, Manrope Variable **5.3.2** i Instrument Serif **5.3.1**. Tačne zaključane zavisnosti su u [hero-preview/package.json](hero-preview/package.json) i njegovom lock fajlu. To je provereni prototipski snapshot, ne nalog da se pri svakom nastavku sve nadogradi. Node u ovom okruženju je 24.15.0; buduća implementacija treba da koristi kompatibilan podržan Node i odgovarajuće tipove.

Next.js podržava `output: 'export'`, koji proizvodi statičke HTML/CSS/JS fajlove u `out/`; Cloudflare Pages ima odgovarajući statički put. U ovom obimu ne koristiti Server Actions, autentifikaciju ili dinamički server. [Next.js static export](https://nextjs.org/docs/app/guides/static-exports), [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/).

Lokalne slike unapred optimizovati. Za static export koristiti preoptimizovane fajlove sa poznatim dimenzijama; ako se koristi `next/image`, konfiguracija mora odgovarati statičkom hostingu, bez oslanjanja na podrazumevani server optimizer.

## 9. Organizacija izvora, komponenti i prevoda

### Postojeće datoteke

- `wireframe/`: odobreni vizuelni dokumenti, preglednik i generatori. Nisu kod produkcijskog sajta.
- `hero-preview/`: ranija izolovana proba navbara i hero-a. Ima stare Citrus / Iris / Ice kontrole i nema sve nove animacije. Ne objavljivati je kao gotov portfolio.
- `reference-assets/`: slika potvrđene palete, video i originalni brief; ne pripadaju automatski javnim assetima.
- `VISUAL_DECISIONS.md`, `WIREFRAME_REVIEW_V03.md` i starije beleške: reference i istorija. Važeći status se vodi ovde.

### Predložena struktura konačne implementacije

Konačni sajt je izdvojen u `site/`, u istom projektnom folderu. Time se odvajaju stvarni sajt, odobreni crteži i ranija vizuelna proba. EN i SR koriste dve root route grupe `(en)` i `(sr)` i zajednički `Document`, da statički HTML odmah ima ispravan `lang`, bez klijentske zamene jezika.

```text
Personal-Portfolio/
  PORTFOLIO_PLAN.md
  NEW_CHAT_START.md
  AGENTS.md
  wireframe/
  reference-assets/
  hero-preview/
  site/                         # aktivna implementacija: cela one-page stranica
    app/
      layout.tsx
      page.tsx                  # EN, podrazumevano /
      sr/page.tsx               # SR, /sr/
      globals.css               # reset, tokeni, fontovi
    components/
      layout/                   # Navbar, MobileMenu, Footer
      sections/                 # dodavati sekciju tek kada dođe na red
      ui/                       # samo stvarno deljene kontrole
    content/
      en.ts
      sr.ts
      projects.ts
      contacts.ts
    lib/
      i18n.ts
    public/
      images/
    package.json
    package-lock.json
    next.config.ts
```

Ne praviti unapred praznu zbirku komponenti i nepotrebne apstrakcije. Kod iz `hero-preview/` može poslužiti kao referenca, ali se ne kopira ceo u Navbar fazi, jer sadrži i Hero i probne kontrole.

### Prevodi i rute

- `/` je engleska one-page verzija, `/sr/` srpska latinica. To su dve lokalizacije istog sadržaja.
- Tipizirani rečnik sa istim ključevima; deljene komponente primaju locale i odgovarajući tekst. Ne duplirati ceo markup za dva jezika.
- Prevesti navigaciju, CTA, projekte, usluge, proces, kontakt, footer, alt tekst, pristupačna imena i SEO metapodatke.
- HTML `lang`: `en` odnosno `sr-Latn`.
- Promena jezika mapira stabilan hash trenutne sekcije i poštuje reduced motion; jezik ostaje vidljiv i u mobilnom meniju.
- Case study rute i njihove lokalizacije dodati kada postoje odobren sadržaj i potreba. Ne stvarati ih u Navbar fazi.

## 10. SEO, accessibility i performance

### SEO

- Semantički `header`, `nav`, `main`, imenovane sekcije i `footer`; jedan H1 po jezičkoj stranici.
- Predlog EN title: `Sebastijan Sekosan — Web & App Developer`.
- Predlog SR title: `Sebastijan Sekosan — Web i app developer`.
- Lokalizovani opisi zasnovani na potvrđenim uslugama, bez izmišljenih rezultata ili tvrdnji o iskustvu.
- Canonical, `hreflang` i x-default prema stvarnom domenu; domen još nije izabran. Ne objavljivati izmišljene URL-ove.
- Sitemap, robots i Open Graph slika pripadaju završnom bloku. Lokalni i probni prikazi ostaju noindex.
- Struktuirani podaci, ako se dodaju, sadrže samo potvrđeno ime i kontakte. ShiftFlow URL ostaje izostavljen.

### Accessibility

- Cilj: WCAG 2.2 AA; ne označavati audit kao završen bez provere.
- Vidljiv focus, smislen redosled Tab-a, skip link, prava dugmad i linkovi, jasna imena kontrola.
- Mobilni meni: označen dijalog / meni prema stvarnoj implementaciji, `aria-expanded`, Escape, fokus u otvorenom prikazu, inert pozadina i povratak fokusa.
- Sadržaj i veze dostupni bez pointer efekata; reduced motion i touch imaju pun osnovni tok.
- Fotografija uz već ispisano ime može biti dekorativna; primarni profilni prikaz ima smislen alt. Ne ponavljati nepotrebno isti tekst čitaču ekrana.
- Kontrast i veličina teksta proveravaju se i za hover, focus i aktivna stanja.

### Performance

- Što više statičkog HTML-a; klijentske komponente ograničiti na meni, interakcije i animacije kojima su stvarno potrebne.
- Male responsive WebP/AVIF slike, poznate dimenzije, bez layout shift-a. Ispod prevoja koristiti lazy loading; prioritet samo stvarnom početnom sadržaju.
- Lokalni fontovi, potrebni rezovi i karakteri; preload samo ključnih fajlova.
- Video referenca od oko 33 MB ne ulazi u javni build. Ne dodavati autoplay hero video.
- Ne raditi trajne animacione petlje van ekrana, veliki DOM za umnožene projekte ili skupe pointer efekte na touch uređajima.
- Ciljevi za kasnije stvarno merenje: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 na 75. percentilu. To nisu rezultati ovog projekta. Lokalni Lighthouse / lab pregled ne predstavlja podatke stvarnih posetilaca. [Web Vitals](https://web.dev/articles/vitals).

## 11. Redosled implementacije i status sekcija

| Korak | Sekcija | Stanje konačne implementacije | Pregled / odobrenje |
| --- | --- | --- | --- |
| 0 | Minimalna zajednička osnova | Napravljena u `site/` | Lokalni fontovi, tokeni, EN/SR, statički export, lokalni Git |
| 1 | Navbar + mobilni meni + EN/SR kontrola | Implementirano za pregled | Čeka korisnikove korekcije / vizuelno odobrenje |
| 2 | Hero + dogovorene interakcije | Implementirano za pregled | Uključeno novom instrukcijom; čeka korisnikovo vizuelno odobrenje |
| 3 | Selected Work | Implementirano za pregled | Dve kolone / mobile jedna; stvarni postojeći materijali, oba projekta Live i bez linkova |
| 4 | Services | Implementirano za pregled | Četiri usluge, bez uklonjenog uvoda |
| 5 | How we would work | Implementirano | Automatska petlja kroz centrirane korake, po pet sekundi u svakom smeru |
| 6 | Contact | Implementirano za pregled | Potvrđen email i tri dodatna profila |
| 7 | About Me | Implementirano za pregled | Kratak istinit EN/SR tekst; opciona lična dopuna pri pregledu |
| 8 | Footer | Korekcije za pregled | Ime, freelance opis, SN Ingenia, privatnost i povratak na vrh |
| 9 | Završni audit / hosting | Nije započeto | Posle odobrenih sekcija i završnog odobrenja |

### Aktuelni implementacioni zadatak — cela stranica

Po najnovijoj eksplicitnoj instrukciji dodati su Selected Work, Services, proces, Contact, About Me i Footer na postojeći Navbar i Hero. Sačuvan je odobreni redosled, zajednički easing, EN/SR i responsive tok. Promena jezika prati i sekciju do koje se ručno skroluje. Lokalni pregled stvarnog statičkog exporta: `http://127.0.0.1:4190/` i `http://127.0.0.1:4190/sr/`.

Status: **trenutno stanje prihvaćeno za sada i odobreno za commit / push**. Završni hosting i produkcijski audit nisu deo ovog zatvaranja. Provere i granice pregleda vode se u `site/REVIEW.md`.

Sva dogovorena sidra sada imaju stvarna odredišta. Case study rute i javni projektni linkovi ostaju izostavljeni po planu. Završni audit / domen / deployment dolaze nakon odobrenja pregleda.

### Checklist za svaku sekciju

- [ ] Pročitani plan, najnovije instrukcije i relevantni stvarni fajlovi.
- [ ] Proveren Git status; sačuvan tuđi / nepovezan rad.
- [ ] Implementirana samo trenutna sekcija i potrebna osnova.
- [ ] EN i SR sadržaj, metadata / pristupačna imena gde pripadaju toj sekciji.
- [ ] Desktop / mobile, tastatura, focus i reduced motion.
- [ ] Relevantni TypeScript / build i funkcionalne provere; bez nepotrebnih testova koji samo preslikavaju kod.
- [ ] Lokalni pregled dostupan i korekcije primenjene.
- [ ] Korisnik eksplicitno odobrio sekciju.
- [ ] Uklonjen neiskorišćeni kod, ažuriran ovaj plan i napravljen lokalni commit.
- [ ] Nije automatski započeta sledeća sekcija niti urađen push / deployment.

## 12. Git, pokretanje i hosting

Portfolio ima svoj zaseban lokalni Git repozitorijum na grani `main`. GitHub destinacija `https://github.com/Sebastijan-S/personal-portfolio.git` je `origin`. Korisnik je 16.12.2026. odobrio commit i normalni push trenutne iteracije. Pre prvog slanja izvršen je fetch i provereno da je udaljeni repo prazan, sa podrazumevanom granom `main`. SN Ingenia i lokalni projekti Vule Still / ShiftFlow nisu menjani kao Git destinacije. Deployment nije tražen niti podešen.

Na kraju ove runde ugašen je isključivo provereni Node proces `scripts/preview.mjs` koji je slušao na 4190. Provereno je da port više nema listener. Za nastavak koristiti komande ispod / `site/README.md`.

Implementacioni commit: [`77bb47e` — Build bilingual personal portfolio with approved sections](https://github.com/Sebastijan-S/personal-portfolio/commit/77bb47e835d43c7ecee63de8e34248b286551ccf). Normalni push na `main` je uspešan; SHA je potvrđen direktnim čitanjem udaljene grane. Deployment nije rađen.

Za lokalni pregled preferirati integrisani browser. Google Chrome koristiti ako integrisani nije dostupan ili ne podržava potrebnu proveru. Ne koristiti Brave. Ako browser QA nije dostupan, navesti šta je provereno drugim putem i šta još nije vizuelno potvrđeno; ne izmišljati rezultate.

Postojeće komande za reference:

```powershell
# Iz projektnog korena: puni wireframe
node wireframe/serve.mjs
# http://127.0.0.1:4177/PORTFOLIO_WIREFRAME.html

# Iz hero-preview/: stara izdvojena vizuelna proba
npm ci
npm run dev
# http://127.0.0.1:4180
```

Wireframe je buildless. Ne treba mu npm install. Za regenerisanje posle dozvoljene izmene: `node wireframe/draw-wireframes.mjs`, pa `node wireframe/package-review.mjs`.

Ne pokretati drugi server na zauzetom portu i ne gasiti nepovezane korisnikove procese. Proveriti postojeći pregled i ponovo ga koristiti. Statički `out/` prototipa nije live dev server i zahteva rebuild nakon izmena izvora.

Budući Cloudflare Pages predlog: projektni root `site`, build `npm run build`, izlaz `out`, uz kompatibilnu Node verziju i zaseban GitHub repo. To nije sada konfigurisano. Domen i deployment pripadaju završnom koraku posle korisnikovog konačnog odobrenja.

## 13. Materijali — šta već postoji i šta još treba

### Novi chat u istom projektnom folderu

Korisnik **ne mora ponovo da dostavlja** fotografiju, video, paletu, wireframe ili ranije potvrđene kontakte ako novi AI zaista ima pristup ovom folderu. Dovoljno je otvoriti projekat i zadati prompt iz [NEW_CHAT_START.md](NEW_CHAT_START.md). AI prvo proverava fajlove; ne pretpostavlja da mu je dostupan sav stari razgovor ili korisnikovi prijavljeni nalozi.

### Drugi uređaj ili AI bez pristupa folderu

Preneti `PORTFOLIO_HANDOFF.zip` pripremljen uz ovaj plan, raspakovati ga i dostaviti prompt iz `NEW_CHAT_START.md`. Paket je snapshot ove faze; posle budućih izmena prednost imaju noviji projektni fajlovi i statusi. Ako servis ne prihvata ZIP/video, osnovni set je plan + guide + odobreni wireframe + profilna + slika palete + MP4 referenca.

### Inventar već sačuvanih materijala

| Materijal | Lokacija | Namena |
| --- | --- | --- |
| Odobreni wireframe | `wireframe/PORTFOLIO_WIREFRAME.html` i šest SVG dokumenata | Raspored i hijerarhija |
| Projektni tekstovi EN/SR | `wireframe/project-content.mjs` | Doprinosi, opisi i Live status |
| Originalna profilna WebP | `wireframe/assets/sebastijan-profile.webp` | Mala profilna; dostupna i za kasniju cartoon obradu |
| Mala kompatibilna JPEG verzija | `wireframe/assets/sebastijan-profile.jpg` | Ugrađena u SVG crteže |
| Slika potvrđene palete | `reference-assets/theme-reference.png` | Tačni hex kodovi |
| Referenca animacija | `reference-assets/animation-reference.mp4` | Interakcije i efekat profilne |
| Originalni master prompt | `reference-assets/ORIGINAL_MASTER_PROMPT.md` | Istorijski brief; aktuelna faza i novije odluke su u ovom planu |
| Stari navbar/hero prototip | `hero-preview/` izvori i lock fajl | Vizuelni / tehnički eksperiment, ne konačan sajt |
| Istorija korekcija | `WIREFRAME_FEEDBACK.md`, `WIREFRAME_REVIEW_V03.md`, `VISUAL_DECISIONS.md` | Objašnjenje odluka |

### Šta korisnik još dostavlja, kada dođe odgovarajuća faza

| Materijal / odluka | Kada je potreban | Blokira Navbar? |
| --- | --- | --- |
| Stvarni odabrani screenshotovi Vule Still i ShiftFlow | Pre završnog pregleda Selected Work; AI prvo proverava dostupne materijale / aplikacije | Ne |
| Potvrda koji administrativni prikazi smeju javno da se pokažu, sa demo ili anonimizovanim podacima | Uz screenshotove projekata | Ne |
| Javni Vule Still URL, samo ako se želi link | Pre dodavanja tog linka; najpre proveriti već dostupne izvore | Ne |
| ShiftFlow javni URL | **Ne traži se sada i ne prikazuje se** | Ne |
| Kratka biografija: nekoliko istinitih činjenica o pristupu i načinu rada | Pre About Me; AI može predložiti EN/SR tekst iz tih činjenica | Ne |
| Izbor / odobrenje fontova i preostalih predloga ovog plana | Tokom sadašnjeg pregleda plana | Da, za stabilnu osnovu dizajna |
| Cartoon profilna | Opciono tokom procesa; obična profilna je dozvoljen fallback | Ne |
| GitHub destinacija i vidljivost repozitorijuma | Pre prvog push-a, ne pre lokalne izrade navbara | Ne |
| Sopstveni domen i odobrenje Cloudflare povezivanja | Pred završno objavljivanje | Ne |
| Budući projekti, case study sadržaj, nove slike | Kada korisnik odluči da ih doda | Ne |

Za Navbar i Hero svi materijali su dostupni i plan je odobren. Ne tražiti ponovo sav materijal. Trenutni sledeći korak je vizuelni pregled implementiranih sekcija, ne prikupljanje biografije ili domena.

Kod prenosa ne treba dostavljati `node_modules`, `.next`, `out`, `.env` fajlove ili lozinke. Zavisnosti se obnavljaju iz package / lock fajlova. Lokalne izvore Vule Still i ShiftFlow nije potrebno slati za Navbar; za kasniji case study dovoljno je početi od potvrđenih opisa i odabranih materijala.

## 14. Evidencija odluka i otvorenih detalja

| Odluka | Status / važeće tumačenje |
| --- | --- |
| Lični portfolio odvojen od SN Ingenia | Potvrđeno; koristi se korisnikova profilna, ne SN identitet |
| Redosled sa About na kraju | Odobren wireframe v03 |
| Live status oba projekta | Korisnik potvrdio; ShiftFlow bez linka |
| Uklanjanje radnih napomena / Services uvoda / duple linije | Urađeno u v03, sada odobreno |
| Email i tri dodatna profila | Potvrđeno, uključujući Instagram @sebastijan_99 |
| Tamna podloga / svetli tekst / koralni akcenat | Potvrđeno tačnim hex kodovima |
| Motion + referenca animacija | Odobreno; precizna izvedba se pregleda uz svaku relevantnu sekciju |
| Profilna / fan linkovi i interaktivan naslov | Referenca zabeležena; ne kopirati tuđe profile i sadržaj |
| Putovanje male profilne kroz proces | Dogovoreno kao željeni efekat; cartoon opciono |
| Dve projektne kolone naspram karusela iz reference | V03 ostaje osnova; eventualna promena rasporeda tek na pregledu Selected Work |
| Instrument Serif + Manrope i pomoćni tokeni | Potvrđeno odobrenjem plana 16.12.2026. |
| Next.js + TypeScript + CSS Modules / statički export | Potvrđeno odobrenjem plana; Motion odobren ranije |
| Stari hero prototip | Čuva se kao proba; stare boje / paletni birač se ne prenose u konačan sajt |
| Wireframe v03 | Eksplicitno odobren poslednjom korisnikovom porukom |
| PORTFOLIO_PLAN.md v1.0 | Korisnik odobrio 16.12.2026. („Potvrdjeno sve”) |
| Obim ovog koraka | Korisnik izričito odobrio izradu ostatka sajta odjednom; sledi zajednički pregled i korekcije po sekcijama |
| Easing svih animacija | Potvrđeno pri drugom pregledu; zajednička kriva i trajanja uvedeni, pravilo važi i za buduće sekcije |
| Profilna / kontakt lepeza | Raspored korisniku odgovara; dorađeni su meko otvaranje i zatvaranje |
| GitHub destinacija | `Sebastijan-S/personal-portfolio`, `main`; implementacija sačuvana commitom `77bb47e` i normalnim push-om |
| Zatvaranje trenutne iteracije | Korisnik prihvatio stanje za sada i izričito odobrio commit / push na `main`; lokalni port 4190 ugašen |

### Pravilo ažuriranja pri nastavku

U ovoj tabeli i statusu sekcije upisati svako novo odobrenje, promenu obima, relevantan commit i stvarno izvršene provere. Ne prepisivati stare rezultate kao nove. Kada se menja plan nakon razgovora, obnoviti i paket za prenos ako korisnik namerava da nastavi iz njega.

## 15. Završna provera i objava — kasniji korak

- [ ] Sve sekcije pojedinačno odobrene i dokumentovane.
- [ ] Desktop / mobile, EN/SR, sidra, meni, kontakt linkovi i reduced motion provereni.
- [ ] Uklonjeni placeholderi, „draft” tekstovi, probne kontrole, mrtav kod i nepostojeći linkovi.
- [ ] Stvarne slike, alt tekstovi i potvrđena biografija.
- [ ] SEO metadata, canonical / hreflang / sitemap / robots i deljiva OG slika prema stvarnom domenu.
- [ ] Provereni accessibility, kontrast i relevantne performance metrike; upisane stvarne granice provere.
- [ ] TypeScript i konačni static build prolaze; proverena stvarna izlazna aplikacija.
- [ ] Nema reference videa ili izvora drugih projekata u javnom buildu.
- [ ] Potvrđeni zaseban GitHub remote, grana i Cloudflare konfiguracija.
- [ ] Korisnik konačno odobrio objavljivanje i povezivanje domena.

**Ova runda završava se čuvanjem odobrenog trenutnog stanja na GitHub-u i ugašenim lokalnim preview serverom. Novi rad, korekcije i eventualni deployment čekaju novu instrukciju.**
