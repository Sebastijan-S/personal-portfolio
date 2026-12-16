// Draws design review documents, not production website components.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from './project-content.mjs';
const root=dirname(fileURLToPath(import.meta.url));
const profilePhoto='data:image/jpeg;base64,'+(await readFile(join(root,'assets','sebastijan-profile.jpg'))).toString('base64');
let avatarId=0;
const C={bg:'#1b1d20',ink:'#f0f0eb',muted:'#afb2b7',line:'#50545a',soft:'#26292d',ghost:'#35393f'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const line=(x,y,x2,y2,color=C.line,dash='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const box=(x,y,w,h,fill='none',stroke=C.line,dash='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
function text(x,y,value,size=22,opts={}){const lines=Array.isArray(value)?value:[value];return `<text x="${x}" y="${y}" fill="${opts.color||C.ink}" font-family="${opts.serif?'Georgia, Times New Roman, serif':'Arial, Helvetica, sans-serif'}" font-size="${size}" font-weight="${opts.weight||400}" ${opts.spacing?`letter-spacing="${opts.spacing}"`:''} ${opts.anchor?`text-anchor="${opts.anchor}"`:''}>${lines.map((s,i)=>`<tspan x="${x}" dy="${i?opts.leading||Math.round(size*1.42):0}">${esc(s)}</tspan>`).join('')}</text>`}
const label=(x,y,value,size=16)=>text(x,y,value,size,{color:C.muted,spacing:1.8});
const btn=(x,y,w,h,value,primary=false,size=20)=>box(x,y,w,h,primary?C.ink:'none',primary?C.ink:C.muted)+text(x+w/2,y+h/2+size*.35,value,size,{anchor:'middle',color:primary?C.bg:C.ink});
function avatar(x,y,r=24){const id='profile-'+(++avatarId);return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><image href="${profilePhoto}" x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.line}"/>`}
function media(x,y,w,h,sr=false){const mid=y+h/2;return box(x,y,w,h,C.soft,C.line)+line(x,y,x+w,y+h,C.ghost)+line(x+w,y,x,y+h,C.ghost)+box(x+w/2-170,mid-36,340,78,C.soft,'none')+text(x+w/2,mid-4,sr?'PRIKAZ STVARNOG PROJEKTA':'ACTUAL PROJECT PREVIEW',16,{anchor:'middle',color:C.muted,spacing:1})+text(x+w/2,mid+23,sr?'Screenshot / materijal za dopunu':'Screenshot / assets to be supplied',14,{anchor:'middle',color:C.muted})}
function start(w,h,lang,title){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title description" lang="${lang==='sr'?'sr-Latn':'en'}"><title id="title">${esc(title)}</title><desc id="description">${lang==='sr'?'Low-fidelity wireframe ličnog portfolija. Struktura i tekstovi portfolija za pregled. Biografija i prikazi projekata dopunjuju se kasnije.':'Low-fidelity personal portfolio wireframe. Portfolio structure and copy for review. Biography and project imagery will be added later.'}</desc><rect width="${w}" height="${h}" fill="${C.bg}"/>`}
const group=(id,contents)=>`<g id="${id}">${contents}</g>`;

// Keep the original section drawings and place About last in the page narrative.
function reorderSections(svg,offsets){
  const blocks={};
  svg=svg.replace(/<g id="(about|process|contact)">([\s\S]*?)<\/g>/g,(match,id,body)=>{blocks[id]=`<g id="${id}" transform="translate(0 ${offsets[id]})">${body}</g>`;return ''});
  for(const id of ['process','contact','about'])if(!blocks[id])throw new Error('Missing wireframe section: '+id);
  return svg.replace('<g id="footer">',blocks.process+blocks.contact+blocks.about+'<g id="footer">');
}
function mobileMenu(lang){
  const sr=lang==='sr';
  return start(390,650,lang,sr?'Mobilni meni — otvoreno stanje':'Mobile navigation — open state')+
    group('menu-open-state',avatar(46,42,22)+box(253,20,113,44)+text(309,48,sr?'ZATVORI MENI':'CLOSE MENU',12,{anchor:'middle'})+
    text(24,159,sr?'Rad':'Work',38,{serif:true})+text(24,238,sr?'Usluge':'Services',38,{serif:true})+
    text(24,317,sr?'Kontakt':'Contact',38,{serif:true})+text(24,396,sr?'O meni':'About',38,{serif:true})+
    line(24,446,366,446)+text(24,494,'EN',18,{color:sr?C.muted:C.ink})+text(92,494,'SR',18,{color:sr?C.ink:C.muted})+
    text(24,600,'sebastian@sningenia.com',18,{color:C.muted}))+'</svg>';
}

function desktop(lang){const sr=lang==='sr';let s=start(1440,5080,lang,`Sebastijan Sekosan — ${sr?'desktop wireframe':'desktop wireframe'} / Phase 0`);
  s+=group('navigation',avatar(116,55,20)+text(154,63,'Sebastijan Sekosan',23)+text(746,63,sr?'Rad':'Work',18)+text(840,63,sr?'Usluge':'Services',18)+text(958,63,sr?'Kontakt':'Contact',18)+text(1090,63,sr?'O meni':'About',18)+text(1225,63,'EN',17,{color:sr?C.muted:C.ink})+line(1262,44,1262,67)+text(1277,63,'SR',17,{color:sr?C.ink:C.muted})+line(96,111,1344,111));
  s+=group('hero',label(96,215,sr?'WEB I APP RAZVOJ / WEB I UI DIZAJN':'WEB & APP DEVELOPMENT / WEB & UI DESIGN')+text(96,360,sr?['Sajtovi i aplikacije,','pažljivo osmišljeni.']:['Websites & apps,','thoughtfully built.'],94,{serif:true,leading:112})+text(100,567,sr?['Razvoj, dizajn i prilagođena digitalna rešenja.','Od jasne ideje do smislenog digitalnog iskustva.']:['Development, design and custom digital solutions.','From a clear idea to a purposeful digital experience.'],25,{color:C.muted,leading:38})+btn(96,676,260,68,sr?'Pogledaj projekte':'View selected work',true)+btn(378,676,260,68,sr?'Razgovarajmo':'Discuss a project')+avatar(1110,697,28)+text(1156,690,'Sebastijan',19)+text(1156,718,'Sekosan',19)+label(96,844,sr?'LIČNI PORTFOLIO':'PERSONAL PORTFOLIO',13)+line(96,911,1344,911));
  s+=group('work',label(96,990,sr?'STVARNI PROJEKTI':'REAL PROJECTS')+text(96,1060,sr?'Odabrani radovi.':'Selected work.',64,{serif:true})+media(96,1120,606,420,sr)+media(738,1120,606,420,sr)+text(96,1600,'Vule Still',38,{serif:true})+text(738,1600,'ShiftFlow',38,{serif:true})+text(96,1650,projects.vuleStill.status,18,{color:C.ink})+text(738,1650,projects.shiftFlow.status,18,{color:C.ink})+text(96,1684,projects.vuleStill[lang].role,18,{color:C.muted})+text(738,1684,projects.shiftFlow[lang].role,18,{color:C.muted})+line(96,1722,702,1722)+line(738,1722,1344,1722)+text(96,1759,projects.vuleStill[lang].description,17,{color:C.muted,leading:26})+text(738,1759,projects.shiftFlow[lang].description,17,{color:C.muted,leading:26})+line(96,1831,1344,1831));
  const services=sr?[
    ['Web Development','Sajtovi prilagođeni sadržaju,','potrebama i ciljevima projekta.'],
    ['App Development','Aplikacije osmišljene oko','konkretnog zadatka korisnika.'],
    ['Web & UI Design','Jasna struktura, vizuelna hijerarhija','i upotrebljivi interfejsi.'],
    ['Custom Digital Solutions','Digitalna rešenja prilagođena','specifičnim potrebama projekta.']
  ]:[
    ['Web Development','Websites shaped around your','content, needs and project goals.'],
    ['App Development','Applications designed around','a specific user task.'],
    ['Web & UI Design','Clear structure, visual hierarchy','and usable interfaces.'],
    ['Custom Digital Solutions','Digital solutions tailored to','the specific needs of a project.']
  ];
  // The category names are also translated in Serbian; English names remain in the brief.
  if(sr){services[0][0]='Razvoj sajtova';services[1][0]='Razvoj aplikacija';services[2][0]='Web i UI dizajn';services[3][0]='Prilagođena digitalna rešenja'}
  s+=group('services',label(96,1910,sr?'ŠTA MOGU DA PONUDIM':'HOW I CAN HELP')+text(96,1980,sr?'Usluge.':'Services.',64,{serif:true})+services.map((a,i)=>{const y=2050+i*130;return line(96,y,1344,y)+text(96,y+61,a[0],sr&&i===3?31:34)+text(790,y+48,a.slice(1),22,{color:C.muted,leading:32})}).join('')+line(96,2570,1344,2570));
  s+=group('about',label(96,2730,sr?'O MENI':'ABOUT ME')+text(440,2778,sr?['Iza svakog rešenja,','stoji osoba.']:['A person behind','the work.'],66,{serif:true,leading:78})+avatar(142,2870,46)+text(96,2959,'Sebastijan Sekosan',22)+label(96,2994,sr?'MALI PROFILNI AVATAR':'SMALL PROFILE AVATAR',13)+text(440,2950,sr?['Web i app razvoj. Web i UI dizajn.','Prilagođena digitalna rešenja.']:['Web & app development. Web & UI design.','Custom digital solutions.'],25,{leading:39})+box(440,3040,904,115,'none',C.line,'6 5')+text(464,3080,sr?['[Kratka biografija: način razmišljanja, odnos prema radu','i lični pristup — potvrđen tekst se dodaje kasnije.]']:['[Short biography: perspective, approach to the work','and personal context — confirmed copy to be added.]'],21,{color:C.muted,leading:32})+line(96,3261,1344,3261));
  const steps=sr?[
    ['Dogovor','Ciljevi, obim i','prioriteti projekta.'],['Dizajn','Struktura, izgled','i potvrda pravca.'],['Razvoj','Izrada i pregled','dogovorenog rešenja.'],['Isporuka','Završne provere','i predaja projekta.']
  ]:[
    ['Define','Goals, scope and','project priorities.'],['Design','Structure, visual direction','and agreement.'],['Build','Development and review','of the agreed solution.'],['Deliver','Final checks','and project handoff.']
  ];
  s+=group('process',label(96,3340,sr?'TOK SARADNJE':'WORK PROCESS')+text(96,3410,sr?'Kako bismo radili.':'How we would work.',64,{serif:true})+avatar(102,3455,22)+line(96,3498,1344,3498)+steps.map((a,i)=>{const x=96+i*321;return box(x,3492,12,12,C.bg,C.muted)+text(x,3574,a[0],34,{serif:true})+text(x,3631,a.slice(1),21,{color:C.muted,leading:33})+(i<3?line(x+288,3540,x+288,3738,C.ghost):'')}).join('')+text(96,3865,sr?'Pregledaš rad u svakoj fazi pre nego što nastavimo na sledeću.':'You review the work at each stage before we move on.',18,{color:C.muted})+line(96,4001,1344,4001));
  s+=group('contact',label(96,4110,sr?'KONTAKT':'CONTACT')+text(96,4253,sr?['Hajde da napravimo','nešto smisleno.']:['Let’s make','something useful.'],104,{serif:true,leading:120})+box(96,4490,1248,112,'none',C.muted,'7 5')+text(130,4562,'sebastian@sningenia.com',36)+text(96,4680,'LinkedIn',23)+text(96,4720,'linkedin.com/in/sebastijan-sekosan',17,{color:C.muted})+text(520,4680,'GitHub',23)+text(520,4720,'github.com/Sebastijan-S',17,{color:C.muted})+text(944,4680,'Instagram',23)+text(944,4720,'@sebastijan_99',17,{color:C.muted})+text(96,4780,sr?'Kratko opiši ideju, cilj i okvir projekta.':'Share a little about your idea, goals and project scope.',23,{color:C.muted})+line(96,4919,1344,4919));
  s+=group('footer',text(96,4990,'Sebastijan Sekosan',21)+text(96,5024,sr?'Web i app razvoj · Web i UI dizajn':'Web & app development · Web & UI design',16,{color:C.muted})+text(1344,5004,sr?'Nazad na vrh':'Back to top',18,{anchor:'end'}));
  return reorderSections(s,{process:-620,contact:-620,about:1658})+'</svg>';
}
function mobile(lang){const sr=lang==='sr';let s=start(390,4560,lang,`Sebastijan Sekosan — mobile wireframe / Phase 0`);const div=y=>line(24,y,366,y);
  s+=group('navigation',avatar(46,40,22)+text(180,46,'EN',14,{color:sr?C.muted:C.ink})+line(207,32,207,49)+text(218,46,'SR',14,{color:sr?C.ink:C.muted})+box(273,19,93,42)+text(319,46,sr?'MENI':'MENU',14,{anchor:'middle'})+div(79));
  s+=group('hero',avatar(44,146,20)+text(78,151,'Sebastijan Sekosan',18)+text(24,252,sr?['Sajtovi i','aplikacije, pažljivo','osmišljeni.']:['Websites &','apps, thoughtfully','built.'],40,{serif:true,leading:54})+text(24,444,sr?['Web i app razvoj. Web i UI dizajn.','Prilagođena digitalna rešenja.']:['Web & app development.','Web & UI design.','Custom digital solutions.'],18,{color:C.muted,leading:28})+btn(24,551,342,54,sr?'Pogledaj projekte':'View selected work',true,18)+btn(24,621,342,54,sr?'Razgovarajmo':'Discuss a project',false,18)+div(719));
  s+=group('work',label(24,779,sr?'STVARNI PROJEKTI':'REAL PROJECTS',13)+text(24,831,sr?'Odabrani radovi.':'Selected work.',39,{serif:true})+
    media(24,875,342,230,sr)+text(24,1146,projects.vuleStill.name,31,{serif:true})+text(24,1176,projects.vuleStill.status,16)+text(24,1204,projects.vuleStill[lang].mobileRole,16,{color:C.muted})+text(24,1246,projects.vuleStill[lang].mobileDescription,17,{color:C.muted,leading:25})+
    media(24,1324,342,230,sr)+text(24,1595,projects.shiftFlow.name,31,{serif:true})+text(24,1625,projects.shiftFlow.status,16)+text(24,1653,projects.shiftFlow[lang].mobileRole,16,{color:C.muted})+text(24,1695,projects.shiftFlow[lang].mobileDescription,17,{color:C.muted,leading:25})+div(1879));
  const services=sr?[
    ['Razvoj sajtova','Sadržaj, potrebe i ciljevi','određuju strukturu sajta.'],['Razvoj aplikacija','Aplikacije osmišljene oko','konkretnog zadatka korisnika.'],['Web i UI dizajn','Jasna struktura i upotrebljivi','interfejsi.'],['Prilagođena rešenja','Digitalna rešenja za specifične','potrebe projekta.']
  ]:[
    ['Web Development','Websites shaped around content,','needs and project goals.'],['App Development','Applications designed around','a specific user task.'],['Web & UI Design','Clear structure, visual hierarchy','and usable interfaces.'],['Custom Digital Solutions','Digital solutions for the specific','needs of a project.']
  ];
  s+=group('services',label(24,1939,sr?'ŠTA MOGU DA PONUDIM':'HOW I CAN HELP',13)+text(24,1991,sr?'Usluge.':'Services.',40,{serif:true})+services.map((a,i)=>{const y=2040+i*127;return div(y)+text(24,y+40,a[0],a[0].length>22?23:25)+text(24,y+75,a.slice(1),17,{color:C.muted,leading:25})}).join('')+div(2619));
  s+=group('about',label(24,2679,sr?'O MENI':'ABOUT ME',13)+text(24,2742,sr?['Iza svakog rešenja,','stoji osoba.']:['A person behind','the work.'],38,{serif:true,leading:48})+avatar(47,2861,23)+text(89,2867,'Sebastijan Sekosan',19)+text(24,2943,sr?['Web i app razvoj. Web i UI dizajn.','Prilagođena digitalna rešenja.']:['Web & app development.','Web & UI design.','Custom digital solutions.'],18,{color:C.muted,leading:28})+box(24,3040,342,98,'none',C.line,'5 5')+text(40,3076,sr?['[Kratka biografija i lični pristup.','Potvrđen tekst se dodaje kasnije.]']:['[Short biography and personal approach.','Confirmed copy to be added later.]'],15,{color:C.muted,leading:25})+div(3179));
  const steps=sr?[
    ['Dogovor','Ciljevi, obim i prioriteti projekta.'],['Dizajn','Struktura, izgled i potvrda pravca.'],['Razvoj','Izrada i pregled dogovorenog rešenja.'],['Isporuka','Završne provere i predaja projekta.']
  ]:[
    ['Define','Goals, scope and project priorities.'],['Design','Structure, direction and agreement.'],['Build','Development and review.'],['Deliver','Final checks and project handoff.']
  ];
  s+=group('process',label(24,3239,sr?'TOK SARADNJE':'WORK PROCESS',13)+text(24,3297,sr?'Kako bismo radili.':'How we would work.',sr?37:34,{serif:true})+avatar(31,3326,16)+line(31,3355,31,3742)+steps.map((a,i)=>{const y=3355+i*106;return box(25,y,12,12,C.bg,C.muted)+text(57,y+14,a[0],25,{serif:true})+text(57,y+47,a[1],sr&&i===2?15:16,{color:C.muted})}).join('')+text(24,3798,sr?['Pregledaš rad u svakoj fazi','pre nego što nastavimo.']:['You review the work at each stage','before we move on.'],14,{color:C.muted,leading:22})+div(3849));
  s+=group('contact',label(24,3909,sr?'KONTAKT':'CONTACT',13)+text(24,3979,sr?['Napravimo nešto','smisleno.']:['Let’s make','something useful.'],sr?43:44,{serif:true,leading:55})+box(24,4100,342,72,'none',C.muted,'6 4')+text(40,4144,'sebastian@sningenia.com',23)+text(24,4217,'LinkedIn',18)+text(24,4243,'linkedin.com/in/sebastijan-sekosan',14,{color:C.muted})+text(24,4281,'GitHub',18)+text(24,4307,'github.com/Sebastijan-S',14,{color:C.muted})+text(24,4074,sr?'Opiši ideju, cilj i okvir projekta.':'Share your idea, goals and scope.',16,{color:C.muted})+text(24,4345,'Instagram',18)+text(24,4372,'@sebastijan_99',14,{color:C.muted})+div(4399));
  s+=group('footer',text(24,4454,'Sebastijan Sekosan',19)+text(24,4482,sr?'Web i app razvoj · Web i UI dizajn':'Web & app development · Web & UI design',14,{color:C.muted})+text(24,4522,sr?'Nazad na vrh':'Back to top',16));
  return reorderSections(s,{process:-560,contact:-560,about:1220})+'</svg>';
}
for(const lang of ['en','sr']){await writeFile(join(root,`desktop-${lang}.svg`),desktop(lang));await writeFile(join(root,`mobile-${lang}.svg`),mobile(lang));await writeFile(join(root,`menu-${lang}.svg`),mobileMenu(lang))}
console.log('Generated 6 SVG review documents: desktop/mobile/menu, EN/SR.');
