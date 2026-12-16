const sections=[
{id:'nav',label:'Navigacija',title:'Lični identitet, jasan put',copy:'Profilna fotografija zamenjuje monogram u svim prikazima. Četiri sidra prate prioritete: rad, usluge, kontakt i o meni. EN/SR ostaje odmah dostupan.',mobile:'Fotografija, EN/SR i dugme Menu. Otvoreni meni se pregleda zasebno dugmetom „Mobilni meni”, van toka stranice.',motion:'Zatvori meni / Close menu vraća sadržaj. Predlog: Escape zatvara, fokus se vraća na dugme; animacija 180–220 ms.',desktopY:0,mobileY:0},
{id:'hero',label:'Hero',title:'Prvi utisak',copy:'Dominantan naslov i kratak opis objašnjavaju ponudu. Primarni CTA vodi ka radu, sekundarni ka kontaktu. Mala profilna daje lični potpis. Tekst je radni predlog.',mobile:'Naslov u tri kraća reda, fotografija uz ime i dva velika CTA dugmeta jedno ispod drugog.',motion:'Za budući sajt zabeležena je video referenca: interakcija slova naslova i širenje linkova uz profilnu. To se sada ne implementira u wireframeu.',desktopY:112,mobileY:80},
{id:'work',label:'Selected Work',title:'Dokaz kroz stvaran rad',copy:'Oba projekta su označena Live prema tvojoj potvrdi. Doprinos i kratak opis formulisani su iz postojećih projektnih materijala. ShiftFlow ostaje bez javnog linka; case study linkove dodajemo kasnije.',mobile:'Projekti se slažu vertikalno. Prikaz dolazi pre naziva, statusa i doprinosa. Nema karusela.',motion:'Diskretan reveal i promena okvira na hover/focus. Case study link se dodaje kada stranica postoji.',desktopY:912,mobileY:720},
{id:'services',label:'Services',title:'Četiri jasne usluge',copy:'Uvodna rečenica je uklonjena. Četiri oblasti su u mirnim redovima, sa jednom završnom linijom umesto dvostrukog razdvajanja.',mobile:'Naziv i kratak opis su u jednoj koloni. Sve usluge su odmah vidljive.',motion:'Tanka linija ili blaga promena tona na hover/focus. Sadržaj je dostupan i bez animacija.',desktopY:1832,mobileY:1880},
{id:'process',label:'Work Process',title:'Predvidiva saradnja',copy:'Dogovor, dizajn, razvoj i isporuka ostaju u prihvaćenom rasporedu. Rečenica ispod objašnjava da klijent pregleda svaku fazu pre nastavka. Profilna iznad prvog koraka označava budući pokret.',mobile:'Četiri koraka u vertikalnoj liniji sa dovoljno prostora za opise.',motion:'Kasnije: mala profilna (opciono cartoon obrada) prati četiri koraka sleva nadesno, bez beskonačnog kruženja. Na telefonu prati vertikalan tok. Uz reduced motion ostaje statična.',desktopY:2642,mobileY:2620},
{id:'contact',label:'Contact',title:'Stvarni kontakt podaci',copy:'Dodat je sebastian@sningenia.com. GitHub i LinkedIn su potvrđeni ranije; dodat je i Instagram @sebastijan_99. Ispod su klikabilni linkovi za proveru.',mobile:'Email preko raspoložive širine; LinkedIn, GitHub i Instagram su vertikalno poređani ispod.',motion:'Jasan hover i keyboard focus. Kasnije mailto, uz opciono kopiranje adrese sa potvrdom.',desktopY:3382,mobileY:3290},
{id:'about',label:'About Me',title:'Lična priča na kraju',copy:'About Me je pomeren iza kontakta, neposredno pre footera, prema tvojoj anotaciji. Sadrži malu profilnu i prostor za potvrđenu biografiju.',mobile:'Isti položaj pri kraju. Fotografija i ime pa sažet tekst, bez velikog portreta.',motion:'Jednostavan ulazak bloka, bez parallax efekta.',desktopY:4300,mobileY:3840},
{id:'footer',label:'Footer',title:'Miran završetak',copy:'Ime, profesionalni opis i povratak na vrh.',mobile:'Dva kratka reda i povratak na vrh, sa velikom dodirnom zonom.',motion:'Povratak na vrh poštuje prefers-reduced-motion.',desktopY:4920,mobileY:4400}
];
let view='desktop',language='en',active='hero';
const $=id=>document.getElementById(id);
const asset=path=>globalThis.wireframeAssets?.[path]||path;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const imageForView=()=>$(view==='menu'?'menu-image':view==='mobile'?'mobile-image':'desktop-image');
const nav=$('section-nav');
sections.forEach(s=>{const b=document.createElement('button');b.type='button';b.dataset.section=s.id;b.innerHTML='<span class="section-marker" aria-hidden="true"></span>'+s.label;b.addEventListener('click',()=>selectSection(s.id,true));nav.append(b)});
function selectSection(id,scroll=false){
 active=id;const s=sections.find(x=>x.id===id);
 nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',String(b.dataset.section===id)));
 $('note-title').textContent=s.title;$('note-copy').textContent=s.copy;$('note-mobile').textContent=s.mobile;$('note-motion').textContent=s.motion;$('contact-links').hidden=id!=='contact';
 if(scroll){if(view==='menu'){view='mobile';update()}const img=imageForView();const y=view==='mobile'?s.mobileY:s.desktopY;window.scrollTo({top:window.scrollY+img.getBoundingClientRect().top+y*img.clientWidth/(view==='mobile'?390:1440)-155,behavior:reduced()?'instant':'smooth'})}
}
function update(){
 document.body.dataset.view=view;
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));
 $('desktop-board').hidden=!['desktop','compare'].includes(view);$('mobile-board').hidden=!['mobile','compare'].includes(view);$('menu-board').hidden=view!=='menu';$('menu-explanation').hidden=view!=='menu';
 $('artboards').classList.toggle('compare',view==='compare');
 for(const mode of ['desktop','mobile','menu']){$(mode+'-image').src=asset(`${mode}-${language}.svg`);$(mode+'-image').lang=language==='sr'?'sr-Latn':'en'}
 $('canvas-label').textContent=view==='desktop'?'DESKTOP / 1440 PX':view==='mobile'?'MOBILE / 390 PX':view==='menu'?'MOBILNI MENI / ZASEBNO STANJE':'DESKTOP + MOBILE / POREĐENJE';
 const downloadFile=`${view==='mobile'?'mobile':view==='menu'?'menu':'desktop'}-${language}.svg`;$('download').href=asset(downloadFile);$('download').download=downloadFile;
}
for(const b of document.querySelectorAll('[data-view]'))b.addEventListener('click',()=>{view=b.dataset.view;update();if(view==='menu'){selectSection('nav');$('canvas').scrollIntoView({block:'start',behavior:'instant'})}});
for(const b of document.querySelectorAll('[data-lang]'))b.addEventListener('click',()=>{const img=imageForView();const r=img.getBoundingClientRect();const ratio=Math.max(0,(155-r.top)/r.height);language=b.dataset.lang;update();requestAnimationFrame(()=>{const next=img.getBoundingClientRect();if(r.top<155)window.scrollTo({top:window.scrollY+next.top+ratio*next.height-155,behavior:'instant'})})});
$('notes-toggle').addEventListener('click',()=>{const hide=$('notes-toggle').getAttribute('aria-pressed')==='true';$('notes-toggle').setAttribute('aria-pressed',String(!hide));document.querySelector('.workspace').classList.toggle('no-notes',hide)});
$('open-decisions').addEventListener('click',()=>$('decisions').scrollIntoView({behavior:reduced()?'instant':'smooth'}));
$('zoom-toggle').addEventListener('click',()=>{const zoom=$('zoom-toggle').getAttribute('aria-pressed')!=='true';$('zoom-toggle').setAttribute('aria-pressed',String(zoom));$('canvas').classList.toggle('actual-size',zoom)});
selectSection(active);update();
