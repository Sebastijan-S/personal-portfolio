# Wireframe — sačuvane korisničke anotacije

**Wireframe v03 je odobren. Prvo pročitati PORTFOLIO_PLAN.md za trenutno stanje; WIREFRAME_REVIEW_V03.md čuva poslednju rundu korekcija. Ostatak ovog fajla je istorija prethodnih anotacija.**

Datum: 16. decembar 2026.

Korisnik je prvo tražio čuvanje anotacija i pauzu, a zatim odobrio nastavak korekcija. **Korekcije su primenjene u wireframeu v02.** Wireframe još nije odobren i rad ostaje u Fazi 0. Ne prelaziti na dokumentaciju ili produkcijsku implementaciju bez eksplicitnog odobrenja.

## Ishod korekcija v02

- Uvod u Services poravnat je sa opisima usluga na x=790 u oba desktop jezika.
- About Me je iza kontakta, neposredno pre footera, na desktopu i telefonu.
- Dodat je `sebastian@sningenia.com` u oba jezika i na oba uređaja.
- GitHub je potvrđen preko povezanog naloga: `https://github.com/Sebastijan-S`.
- LinkedIn je pronađen na [SN Ingenia](https://www.sningenia.com/) uz Sebastianov profil: `https://www.linkedin.com/in/sebastijan-sekosan`. LinkedIn stranicu nije moguće čitati web alatom; odredište je preuzeto iz stvarnog linka na korisnikovom sajtu.
- Profilna je preuzeta sa `https://www.sningenia.com/images/profilepicture1.webp` u `wireframe/assets/sebastijan-profile.webp`. Zamenjuje sve „S.” monograme u predlogu i koristi se na mestima za mali avatar.
- Otvoreni mobilni meni više nije dodat na kraj mobilne stranice. Ima svoj pregled „Mobilni meni”, svoje EN/SR SVG dokumente i jasno objašnjenje da Close menu / Zatvori meni zatvara navigaciju.
- Predlog budućih tehnologija sačuvan je zasebno u `TECHNOLOGY_PROPOSAL.md`; korisnik još nije odobrio konačan stack.

Ispod je originalni zapis anotacija i tadašnjeg konteksta, sačuvan kao istorija odluka.

Pregled koji je komentarisao: `wireframe/PORTFOLIO_WIREFRAME.html`.
Izvorni lokalni URL: `http://127.0.0.1:4177/PORTFOLIO_WIREFRAME.html`.
Izvori nacrta: `wireframe/draw-wireframes.mjs`; preglednik: `wireframe/index.html`, `review.css`, `review.js`; pakovanje: `wireframe/package-review.mjs`.

## 1. Poravnanje uvoda u Services

Korisnikov komentar:

> As you can see A focused offering.
> Built around the project's needs.
>
> Is off, it should be inline with Websites shaped around your content, needs and project goals

Na screenshotu je uvodni tekst u desnoj koloni pomeren udesno u odnosu na opise usluga ispod. Za nastavak: poravnati njegovu levu ivicu sa tekstom „Websites shaped around your content, needs and project goals” u istoj desnoj koloni. Proveriti oba jezika.

## 2. About Me pomeriti ka kraju

Odabrana je cela About Me sekcija („A person behind the work.”).

Korisnikov komentar:

> This at the end, nobody cares to be honest

Za nastavak: tretirati kao zahtev da About Me ide ka kraju stranice i dobije niži prioritet. Nije eksplicitno traženo brisanje sekcije. Tačnu poziciju prema procesu, kontaktu i footeru razrešiti pri nastavku wireframea.

## 3. Potvrđen email

Komentar uz email placeholder:

> sebastian@sningenia.com

Potvrđena adresa za portfolio je **sebastian@sningenia.com**. Sačuvati baš ovaj oblik imena u adresi; ne prepravljati u „sebastijan”. Kasnije zameniti placeholder u oba jezika i na oba uređaja.

## 4. LinkedIn link

Komentar uz LinkedIn placeholder:

> You have my link it's inside this chatgpt I am loged in

Korisnik kaže da je link već dostupan u ChatGPT-u / prijavljenom nalogu. Pri nastavku prvo pregledati relevantan dostupan kontekst i povezane izvore pre ponovnog traženja linka. Tačan URL u ovom razgovoru još nije pronađen ni potvrđen. Ne izmišljati ga i ne pretpostavljati da imamo pristup samo na osnovu prijavljenosti.

## 5. GitHub link

Komentar uz GitHub placeholder:

> Also you have link

Korisnik kaže da je i ovaj link već dostupan. Pri nastavku proveriti postojeći kontekst i povezane izvore. Poznati raniji projektni remote je `https://github.com/Sebastijan-S/sningenia.git`; to je dokaz projektne putanje, a ne konačna potvrda koji profilni URL želi u portfoliju. Ne unositi projektni repository kao zamenu za profil bez provere.

## 6. Objasniti CLOSE u mobilnom meniju

Komentar uz dugme CLOSE na zasebnom prikazu otvorenog mobilnog menija:

> objasni ovaj close?

Pitanje ostaje za odgovor pri nastavku. Namena sadašnjeg crteža: CLOSE / ZATVORI zatvara otvoreni navigacioni meni. Donji blok je odvojeno stanje interakcije, ne dodatna sekcija na kraju stvarne stranice. Objasniti to jasno i po potrebi prilagoditi prikaz da ne stvara zabunu. Korisnik još nije potvrdio ovo rešenje.

## 7. Profilna fotografija umesto monograma / logotipa

Komentar uz „S.” u mobilnom meniju:

> Ne znam ako si zamislio da ovo bude logo, ja kontam da bude samo moja profilna gde god ide logo i gotovo

Za nastavak: koristiti malu korisnikovu profilnu fotografiju svuda gde je zamišljen logo / monogram; ukloniti „S.” iz predloga identiteta. To obuhvata navbar i otvoreni mobilni meni, kao i ostala odgovarajuća mesta. Fotografija još nije pribavljena za wireframe; ne pretpostavljati da je trenutna ChatGPT profilna dostupna kao fajl.

## Sledeći korak

Najnovije: korisnik je potvrdio novu paletu i priložio video referencu za animacije, uključujući efekat na profilnoj. Sve je sačuvano u `VISUAL_DECISIONS.md` i `reference-assets/`. Ne implementirati animacije sada. Puni wireframe v02 je ponovo pokrenut za nove korisnikove anotacije; sledeći rad zavisi od njih.

Korisnik je nakon pregleda zatražio da se **pre PORTFOLIO_PLAN.md napravi samo hero sa navigacijom, bojama i akcentom**. Eksplicitno je odobrio Motion. To je izdvojeni vizuelni prototip u `hero-preview/`, bez ostalih sekcija ili objavljivanja. Ova nova instrukcija ima prednost nad ranijim redosledom faza u tom ograničenom obimu. Sačuvani su engleski kao podrazumevan jezik i srpska latinica. Sačekati pregled prototipa pre daljeg rada.
