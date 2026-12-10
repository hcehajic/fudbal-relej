
{
const FK_BASE=((document.currentScript&&document.currentScript.src)||location.href).replace(/[^/]*(\?.*)?$/,'');
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.random()*(b-a), RI=(a,b)=>Math.floor(R(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function poi(l){const L=Math.exp(-l);let k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function eur(n){n=Math.round(n);if(n>=1e6)return '€'+(n/1e6).toFixed(n>=1e7?0:2).replace('.',',')+' mil.';if(n>=1e4)return '€'+Math.round(n/1000)+'k';return '€'+n.toLocaleString('de-DE')}

const ATTR=[['pac','Brzina'],['sho','Šut'],['pas','Dodavanje'],['dri','Driblanje'],['def','Odbrana'],['phy','Fizička']];
const POS={
 ST:{n:'Napadač',num:9,ta:'sho',w:{pac:.2,sho:.35,pas:.1,dri:.2,def:0,phy:.15},b:{pac:58,sho:56,pas:44,dri:54,def:26,phy:50},m:['shot','shot','drib','pass','shot','head']},
 MID:{n:'Vezni',num:8,ta:'pas',w:{pac:.12,sho:.15,pas:.33,dri:.22,def:.08,phy:.1},b:{pac:52,sho:47,pas:56,dri:54,def:44,phy:50},m:['pass','pass','shot','drib','tack','pass']},
 DEF:{n:'Štoper',num:4,ta:'def',w:{pac:.15,sho:0,pas:.12,dri:.05,def:.48,phy:.2},b:{pac:50,sho:32,pas:46,dri:40,def:58,phy:56},m:['tack','tack','tack','pass','head','tack']}};
const LEAGUES=[{n:'Regionalna liga',lo:46,hi:57},{n:'Nacionalna liga',lo:58,hi:69},{n:'Elitna liga',lo:71,hi:86}];
const CLUBS=[
 [['FK Rudar Kamenac','#222222','#f2c230'],['NK Iskra Doljani','#d23c2c','#ffffff'],['FK Sloga Brod','#1f5fbf','#ffffff'],['NK Polet Vrbanja','#ffffff','#1b7a3d'],['FK Jedinstvo Luka','#7a1f3d','#f4d03f'],['NK Mladost Tišina','#2e8bd8','#ffffff'],['FK Budućnost Brdo','#f39c12','#1a1a1a'],['NK Vihor Ravno','#5b2c83','#ffffff'],['FK Napredak Most','#c0392b','#1c2b5a'],['NK Graničar Lug','#2d7d46','#ffffff']],
 [['FK Gradina','#8e1b1b','#ffffff'],['NK Akademija','#ffffff','#0e3d8c'],['FK Sokol Vrh','#111111','#ffffff'],['NK Primorac Uvala','#1565c0','#ffeb3b'],['FK Elektra','#ffd600','#1a237e'],['NK Tvrđava','#4e342e','#ffcc80'],['FK Ravnica Sport','#00897b','#ffffff'],['NK Dubrava','#2e7d32','#fdd835'],['FK Olimp Grad','#6a1b9a','#ffd54f'],['NK Lokomotiva Sjever','#b71c1c','#212121']],
 [['Real Montara','#ffffff','#c9a227'],['Atlético Serrana','#d32f2f','#ffffff'],['FC Nordhaven','#0d47a1','#ffffff'],['Royal Ashford','#1a1a1a','#e53935'],['Inter Valcorte','#1e3a8a','#111111'],['AS Lumière','#f57c00','#0d1b2a'],['Sporting Belaria','#2e7d32','#ffffff'],['Dynamo Kraslov','#1565c0','#ffffff'],['Olympique Marenne','#ffffff','#29b6f6'],['Vitória Alcanta','#000000','#ffffff']]];
const COUNTRIES=[['Bosna i Hercegovina',70,'#1d3f9e','#f7d117'],['Hrvatska',80,'#e31b23','#ffffff'],['Srbija',75,'#c6363c','#ffffff'],['Crna Gora',66,'#c40308','#d4af37'],['Slovenija',69,'#ffffff','#0b5aa8'],['Sjeverna Makedonija',65,'#d20000','#ffe600'],['Albanija',67,'#e41e20','#111111'],['Austrija',75,'#ed2939','#ffffff'],['Njemačka',84,'#ffffff','#111111'],['Švicarska',76,'#d52b1e','#ffffff'],['Turska',74,'#e30a17','#ffffff'],['Francuska',86,'#1f3a93','#ffffff'],['Španija',85,'#c60b1e','#ffc400'],['Engleska',85,'#ffffff','#1b2a6b'],['Italija',82,'#1e64c8','#ffffff'],['Portugal',83,'#a6192e','#046a38'],['Holandija',81,'#f36c21','#ffffff'],['Belgija',79,'#e30613','#111111'],['Danska',77,'#c8102e','#ffffff'],['Norveška',74,'#ba0c2f','#ffffff'],['Poljska',73,'#ffffff','#dc143c'],['Češka',72,'#d7141a','#ffffff'],['Mađarska',72,'#ce2939','#ffffff'],['Grčka',71,'#0d5eaf','#ffffff'],['Škotska',71,'#0b2a63','#ffffff'],['Rumunija',71,'#fcd116','#002b7f']];
const HOUSES=[{id:'h1',n:'Iznajmljena garsonjera',p:0,e:0,rep:0,f:1},{id:'h2',n:'Stan u centru grada',p:85000,e:3,rep:2,f:2},{id:'h3',n:'Kuća s dvorištem',p:320000,e:5,rep:4,f:3},{id:'h4',n:'Moderna vila',p:1400000,e:7,rep:7,f:4},{id:'h5',n:'Penthouse s pogledom',p:3200000,e:8,rep:9,f:6},{id:'h6',n:'Imanje na obali',p:8500000,e:10,rep:12,f:5}];
const CARS=[{id:'c1',n:'Polovni hečbek',p:3500,rep:1,c:'#8d99a6'},{id:'c2',n:'Gradski kompakt',p:19000,rep:2,c:'#4f9de0'},{id:'c3',n:'Električni SUV',p:62000,rep:3,c:'#e8e8e8'},{id:'c4',n:'Sportski kupe',p:140000,rep:5,c:'#e0402e'},{id:'c5',n:'Luksuzna limuzina',p:260000,rep:6,c:'#1d1d22'},{id:'c6',n:'Superauto',p:480000,rep:8,c:'#ffd23f',sup:1},{id:'c7',n:'Hiperauto',p:2600000,rep:12,c:'#7cf0b0',sup:1}];
const MOM={shot:{t:'Šansa za šut!',s:'Zaustavi iglu u zelenoj zoni i pogodi gol.',b:'Šutni'},pass:{t:'Ključno dodavanje',s:'Pogodi zonu za pas u prazan prostor.',b:'Dodaj'},drib:{t:'Jedan na jedan',s:'Prođi braniča, pa slijedi šut.',b:'Driblaj'},tack:{t:'Protivnik napada!',s:'Pogodi zonu za čist start.',b:'Startaj'},head:{t:'Korner, skok za loptu',s:'Tempiraj skok i udarac glavom.',b:'Skoči'}};
const ACH=[['prvi','Prvi gol','Postigni prvi gol u karijeri',s=>s.car.goals>=1],['het','Het-trik','Tri gola u jednoj utakmici',s=>s.flags.het],['g20','Sezona za pamćenje','20 golova u jednoj sezoni',s=>s.flags.g20],['g100','Legenda strijelaca','100 golova u karijeri',s=>s.car.goals>=100],['a50','Majstor asistencija','50 asistencija u karijeri',s=>s.car.assists>=50],['n100','Stotka','100 nastupa za klubove',s=>s.car.apps>=100],['n300','Veteran','300 nastupa za klubove',s=>s.car.apps>=300],['ten','Savršena utakmica','Ocjena 10 na utakmici',s=>s.flags.ten],['rep','Prvi poziv','Pozvan u reprezentaciju',s=>s.flags.called],['repg','Gol za domovinu','Gol za reprezentaciju',s=>s.nat.goals>=1],['cap50','Kapitenska traka','50 nastupa za reprezentaciju',s=>s.nat.caps>=50],['liga','Šampion','Osvoji ligu',s=>s.flags.liga],['kup','Osvajač kupa','Osvoji kup',s=>s.flags.kup],['kont','Prvak kontinenta','Osvoji kontinentalno prvenstvo',s=>s.flags.kont],['elita','Elita','Potpiši za klub iz Elitne lige',s=>s.flags.elita],['mil','Milioner','Imaj €1.000.000 na računu',s=>s.money>=1e6],['kuca','Svoj krov','Kupi prvu nekretninu',s=>s.own.h.length>1],['super','Brzina u krvi','Kupi superauto ili hiperauto',s=>s.own.c.some(id=>CARS.find(c=>c.id===id).sup)],['ovr85','Svjetska klasa','Dostigni ukupnu ocjenu 85',s=>ovr()>=85],['mvp','Igrač sezone','Proglašen igračem sezone',s=>s.flags.mvp]];
const KEY='fk-karijera-v1';
let S=null, busy=false;

const ovr=()=>{const w=POS[S.p.pos].w;return Math.round(ATTR.reduce((t,[k])=>t+S.p.a[k]*w[k],0))};
const club=id=>S.clubs[id], my=()=>club(S.club);
const sal=r=>Math.round(400*10**((r-50)/15)/50)*50;
const natC=()=>COUNTRIES[S.p.country];
const houseE=()=>Math.max(...S.own.h.map(id=>HOUSES.find(h=>h.id===id).e));
const avgForm=()=>S.p.form.length?S.p.form.reduce((a,b)=>a+b,0)/S.p.form.length:6.5;
const news=t=>{S.news.unshift({s:S.season,t});S.news.length=Math.min(S.news.length,30)};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}mpSync()}

function rr(ids){const a=ids.slice(),out=[];for(let r=0;r<9;r++){const pr=[];for(let i=0;i<5;i++){const x=a[i],y=a[9-i];pr.push(r%2?[y,x]:[x,y])}out.push(pr);a.splice(1,0,a.pop())}return out.concat(out.map(r=>r.map(([x,y])=>[y,x])))}
function newSeason(){
 S.fx={};S.tables={};
 for(let t=0;t<3;t++){const ids=S.clubs.filter(c=>c.t===t).map(c=>c.id);S.fx[t]=rr(shuf(ids));S.tables[t]={};ids.forEach(id=>S.tables[t][id]={p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0})}
 const cal=[];for(let r=0;r<18;r++){cal.push({t:'L',r});const ci=[3,7,11,15].indexOf(r);if(ci>=0)cal.push({t:'C',r:ci});if(r===5||r===12)cal.push({t:'N',r:0})}
 if(S.season%2===0)for(let r=0;r<3;r++)cal.push({t:'T',r});
 S.cal=cal;S.ci=0;S.cupAlive=true;S.nat.tAlive=true;S.ss={apps:0,goals:0,assists:0,rs:0};S.acted=false;
}
function newGame(name,country,pos){
 const clubs=[];LEAGUES.forEach((L,t)=>shuf(CLUBS[t]).forEach((c,i)=>clubs.push({id:clubs.length,n:c[0],c1:c[1],c2:c[2],t,r:Math.round(L.lo+(L.hi-L.lo)*i/9+R(-1,1))})));
 const a={};ATTR.forEach(([k])=>a[k]=POS[pos].b[k]+RI(-3,3));
 S={v:1,phase:'week',tab:'home',p:{name,country,pos,age:17,a,pot:RI(80,94),en:90,rep:5,inj:0,form:[]},money:1500,clubs,season:1,car:{apps:0,goals:0,assists:0},hist:[],nat:{called:false,caps:0,goals:0,tAlive:true},troph:[],ach:{},flags:{},own:{h:['h1'],c:[]},news:[],offers:[],trainA:POS[pos].ta};
 const start=pick(clubs.filter(c=>c.t===0&&c.r<=51));S.club=start.id;S.sal=Math.round(sal(start.r)*.7/50)*50;
 newSeason();
 news(`Potpisan prvi profesionalni ugovor sa klubom ${start.n}. Plata ${eur(S.sal)} sedmično.`);
 settle();save();
}
function callup(){
 const s=natC()[1],o=ovr(),was=S.nat.called;
 S.nat.called=o>=s-7||(o>=s-11&&S.p.rep>=50);
 if(S.nat.called&&!S.flags.called){S.flags.called=1;news(`Prvi poziv u reprezentaciju: ${natC()[0]}!`);S.p.rep=cl(S.p.rep+4,0,100)}
 return was;
}
function settle(){
 for(let guard=0;guard<80;guard++){
  if(S.phase!=='week')return;
  const ev=S.cal[S.ci];
  if(!ev){endSeason();continue}
  if(ev.t==='C'&&!S.cupAlive){S.ci++;continue}
  if(ev.t==='T'&&!S.nat.tAlive){S.ci++;continue}
  if(ev.t==='N'||ev.t==='T'){callup();if(!S.nat.called){if(ev.t==='N'||ev.r===0)news(`Selektor reprezentacije (${natC()[0]}) te nije pozvao. Treba ti viša ocjena.`);S.ci++;continue}}
  if(ev.t==='C'&&ev.opp==null){const tr=my().r+ev.r*3;let pool=S.clubs.filter(c=>c.id!==S.club&&Math.abs(c.r-tr)<=7);if(!pool.length)pool=S.clubs.filter(c=>c.id!==S.club);ev.opp=pick(pool).id;ev.home=Math.random()<.5}
  if((ev.t==='N'||ev.t==='T')&&ev.opp==null){const s=natC()[1];let pool=COUNTRIES.map((c,i)=>i).filter(i=>i!==S.p.country&&(ev.t==='N'?Math.abs(COUNTRIES[i][1]-s)<=8:COUNTRIES[i][1]>=s-4+ev.r*3));if(!pool.length)pool=COUNTRIES.map((c,i)=>i).filter(i=>i!==S.p.country).sort((x,y)=>COUNTRIES[y][1]-COUNTRIES[x][1]).slice(0,4);ev.opp=pick(pool);ev.home=Math.random()<.5}
  return;
 }
}
function roleFor(ev){
 if(S.p.inj>0)return 'out';
 const o=ovr();
 if(ev.t==='N'||ev.t==='T')return o>=natC()[1]-3?'start':'bench';
 return o>=my().r-(avgForm()>=7.3?9:6)?'start':'bench';
}
const T=(n,c1,c2,r)=>({n,c1,c2,r});
function matchFor(ev){
 const c=my(),cn=natC();let A,B,mineHome,neutral=false,lab,ko=false;
 if(ev.t==='L'){const pr=S.fx[c.t][ev.r].find(p=>p.includes(S.club));const o=club(pr[0]===S.club?pr[1]:pr[0]);mineHome=pr[0]===S.club;A=T(c.n,c.c1,c.c2,c.r);B=T(o.n,o.c1,o.c2,o.r);lab=`${ev.r+1}. kolo · ${LEAGUES[c.t].n}`}
 else if(ev.t==='C'){const o=club(ev.opp);mineHome=ev.home;A=T(c.n,c.c1,c.c2,c.r);B=T(o.n,o.c1,o.c2,o.r);lab=`Kup · ${['1. kolo','Četvrtfinale','Polufinale','Finale'][ev.r]}`;ko=true}
 else{const o=COUNTRIES[ev.opp];A=T(cn[0],cn[2],cn[3],cn[1]);B=T(o[0],o[2],o[3],o[1]);if(ev.t==='N'){mineHome=ev.home;lab='Reprezentacija · Kvalifikacije'}else{mineHome=true;neutral=true;ko=true;lab=`Kontinentalno prvenstvo · ${['Četvrtfinale','Polufinale','Finale'][ev.r]}`}}
 return {mine:A,opp:B,mineHome,neutral,lab,ko,role:roleFor(ev)};
}
const lam=(a,b,adv)=>cl(1.3*Math.exp((a-b)/16)*adv,.25,3.8);
function applyRes(t,h,a,gh,ga){const tb=S.tables[t],H=tb[h],A=tb[a];if(!H||!A)return;H.p++;A.p++;H.gf+=gh;H.ga+=ga;A.gf+=ga;A.ga+=gh;if(gh>ga){H.w++;A.l++;H.pts+=3}else if(gh<ga){A.w++;H.l++;A.pts+=3}else{H.d++;A.d++;H.pts++;A.pts++}}
const sorted=t=>Object.entries(S.tables[t]).map(([id,v])=>({id:+id,...v})).sort((x,y)=>y.pts-x.pts||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf);

function genOffers(when){
 const val=ovr()+(S.p.rep-30)*.08+(avgForm()-6.5)*2;
 const c=shuf(S.clubs.filter(x=>x.id!==S.club&&x.r>=my().r-1&&x.r>=val-7&&x.r<=Math.min(val+3,ovr()+3)));
 const n=(avgForm()>=6.8||when==='end')?RI(1,3):RI(0,1);
 S.offers=c.slice(0,n).map(x=>({id:x.id,sal:Math.round(sal(x.r)*R(.8,1.15)/50)*50}));
 if(S.offers.length)news(`Stigle su ${S.offers.length===1?'jedna ponuda':S.offers.length+' ponude'} za transfer.`);
}
function endSeason(){
 const t=my().t,top=sorted(t)[0],ss=S.ss;
 if(top&&top.id===S.club){S.troph.push(`Prvak, ${LEAGUES[t].n} (sezona ${S.season})`);S.flags.liga=1;S.p.rep=cl(S.p.rep+5,0,100);news(`${my().n} je prvak lige!`)}
 const avg=ss.apps?ss.rs/ss.apps:0;
 if(ss.apps>=12&&avg>=7.5){S.troph.push(`Igrač sezone (sezona ${S.season})`);S.flags.mvp=1;S.p.rep=cl(S.p.rep+4,0,100);news('Proglašen si igračem sezone!')}
 S.hist.push({s:S.season,club:my().n,apps:ss.apps,g:ss.goals,a:ss.assists,avg:avg?avg.toFixed(2):'–',age:S.p.age,o:ovr()});
 S.p.age++;
 ATTR.forEach(([k])=>{let v=S.p.a[k];if(S.p.age<=23&&ovr()<S.p.pot)v+=R(.4,1.4);if(S.p.age>=31&&(k==='pac'||k==='phy'))v-=R(1,3);if(S.p.age>=33)v-=R(0,1.5);S.p.a[k]=cl(v,10,99)});
 if(S.p.age>=38){S.phase='retired';news('Karijera je završena.');return}
 genOffers('end');S.season++;newSeason();news(`Počinje sezona ${S.season}. Imaš ${S.p.age} godina.`);
}

function checkAch(){const out=[];ACH.forEach(([id,n,d,f])=>{if(!S.ach[id]&&f(S)){S.ach[id]=S.season;out.push(n);news(`Dostignuće otključano: ${n}`)}});return out}

/* --- SVG --- */
function jersey(c1,c2,n,size=46){return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true"><path d="M16 5 8 9 2 18l6 5 3-3v24h26V20l3 3 6-5-6-9-8-4q-8 6-16 0Z" fill="${c1}" stroke="rgba(0,0,0,.45)" stroke-width="1.2"/><path d="M11 20v24h4V22Zm26 0v24h-4V22Z" fill="${c2}" opacity=".85"/><path d="M16 5q8 6 16 0" fill="none" stroke="${c2}" stroke-width="2.6"/><text x="24" y="36" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="16" fill="${c2}" stroke="rgba(0,0,0,.35)" stroke-width=".6">${n}</text></svg>`}
function carSvg(c){return `<svg viewBox="0 0 64 34" width="64" height="34" aria-hidden="true"><ellipse cx="32" cy="31" rx="28" ry="2.5" fill="rgba(0,0,0,.35)"/><path d="M4 24q0-6 8-7l9-7q4-3 10-3h8q6 0 10 5l4 5q7 1 7 7v3H4Z" fill="${c}"/><path d="M22 11q3-2 8-2h7l5 7H17Z" fill="#bfe3f5" opacity=".85"/><path d="M4 22h56" stroke="rgba(255,255,255,.35)"/><circle cx="17" cy="27" r="5" fill="#111"/><circle cx="47" cy="27" r="5" fill="#111"/><circle cx="17" cy="27" r="2" fill="#aaa"/><circle cx="47" cy="27" r="2" fill="#aaa"/></svg>`}
function houseSvg(f,i){const w=20+f*5,h=10+f*5,x=32-w/2,y=32-h,col=['#c9b79c','#e6d3b3','#f2efe8','#ffffff','#dfe7ef','#f5e6c8'][i];return `<svg viewBox="0 0 64 36" width="64" height="36" aria-hidden="true"><rect x="2" y="32" width="60" height="3" rx="1.5" fill="#2f7a4a"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/><path d="M${x-3} ${y}L32 ${y-8}L${x+w+3} ${y}Z" fill="#b5523b"/>${Array.from({length:Math.min(f,5)},(_,k)=>`<rect x="${x+3+k*(w-6)/Math.min(f,5)}" y="${y+4}" width="${(w-6)/Math.min(f,5)-2}" height="5" fill="#7cc4e6"/>`).join('')}<rect x="29" y="${32-7}" width="6" height="7" fill="#6b4630"/></svg>`}
const cup=c=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0Z" fill="${c}"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" fill="none" stroke="${c}" stroke-width="1.6"/><path d="M11 13h2v4h-2Z M8 18h8v3H8Z" fill="${c}"/></svg>`;
const NAVI={home:'M3 11 12 3l9 8v10h-6v-6H9v6H3Z',table:'M3 4h18v16H3Z M3 9h18 M3 14h18 M9 4v16',car:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4 3 2-1 4h-4l-1-4Z',own:'M4 20V10l8-6 8 6v10Zm6 0v-6h4v6',ach:'M7 3h10v5a5 5 0 0 1-10 0Zm4 10h2v4h-2Zm-3 5h8v3H8Z',mp:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6Zm12.5 0c0-2-.7-3.7-1.8-5a6 6 0 0 1 9.3 5Z'};

/* --- prikazi --- */
function header(){const c=my(),p=S.p;return `<header class="top"><div class="card">${jersey(c.c1,c.c2,POS[p.pos].num)}<div class="who"><b>${esc(p.name)}</b><span>${POS[p.pos].n} · ${p.age} god. · ${esc(c.n)}</span></div><div class="ovr"><b>${ovr()}</b><span>OCJENA</span></div></div><div class="chips"><span>Novac <b>${eur(S.money)}</b></span><span>Reputacija <b>${Math.round(p.rep)}</b></span><span>Sezona <b>${S.season}</b></span><span class="en">Energija <i style="--v:${Math.round(p.en)}%"></i><b>${Math.round(p.en)}</b></span></div><div id="mphdr">${mpHdr()}</div></header>`}
function navBar(){const tabs=[['home','Sedmica'],['table','Tabela'],['car','Karijera'],['own','Imovina'],['ach','Uspjesi'],['mp','Online']];return `<nav>${tabs.map(([k,n])=>`<button data-act="tab" data-v="${k}" class="${S.tab===k?'on':''}"><svg viewBox="0 0 24 24"><path d="${NAVI[k]}" fill="${k==='table'||k==='car'?'none':'currentColor'}" stroke="currentColor" stroke-width="${k==='table'||k==='car'?1.8:0}"/></svg>${n}${k==='mp'?'<span class="bdg" hidden></span>':''}</button>`).join('')}</nav>`}
function teamBox(t,sub){return `<div class="team">${jersey(t.c1,t.c2,'',52)}<span>${esc(t.n)}</span><small>${sub}</small></div>`}
function homeV(){
 const ev=S.cal[S.ci],m=matchFor(ev),p=S.p;
 const role=m.role==='start'?'<span class="tag y">Startna postava</span>':m.role==='bench'?'<span class="tag">Klupa, ulaziš u nastavku</span>':`<span class="tag r">Povrijeđen još ${p.inj} ${p.inj===1?'utakmicu':'utakmice'}</span>`;
 const H=m.mineHome?m.mine:m.opp,A=m.mineHome?m.opp:m.mine;
 const offers=S.offers.length?`<section class="pan"><h2>Ponude za transfer</h2>${S.offers.map((o,i)=>{const c=club(o.id);return `<div class="offer">${jersey(c.c1,c.c2,'',40)}<div><b>${esc(c.n)}</b><div class="small muted">${LEAGUES[c.t].n} · jačina ${c.r} · ${eur(o.sal)}/sedm.</div></div><button class="btn" data-act="accept" data-v="${i}">Prihvati</button></div>`}).join('')}<button class="btn" data-act="decline" style="margin-top:8px">Ostajem u klubu ${esc(my().n)}</button></section>`:'';
 const acts=S.acted?`<p class="muted small" style="margin:8px 0 0">Priprema za ovu utakmicu je odrađena: ${S.acted}.</p>`:p.inj>0?`<p class="muted small">Povrijeđen si. Možeš samo da se odmaraš.</p><div class="acts"><button class="btn" data-act="train" data-v="rest">Odmor<small>+25 energije</small></button></div>`:
 `<p class="small muted" style="margin:6px 0">Šta treniraš:</p><div class="seg">${ATTR.map(([k,n])=>`<button data-act="ta" data-v="${k}" class="${S.trainA===k?'on':''}">${n}</button>`).join('')}</div><div class="acts"><button class="btn" data-act="train" data-v="hard">Jak trening<small>−25 energije</small></button><button class="btn" data-act="train" data-v="light">Lagan trening<small>−10 energije</small></button><button class="btn" data-act="train" data-v="rest">Odmor<small>+25 energije</small></button></div>`;
 const w=POS[p.pos].w;
 return `${offers}<section class="pan"><div class="row" style="justify-content:space-between"><b class="cond" style="font-size:20px">${m.lab}</b>${role}</div><div class="fix">${teamBox(H,(m.neutral?'Neutralan teren':'Domaćin')+' · '+H.r)}<span class="vs">VS</span>${teamBox(A,'Gost · '+A.r)}</div>
 <h3 style="font-size:19px;margin-top:6px">Priprema</h3>${acts}${p.en<30&&p.inj===0?'<p class="small" style="color:var(--red);margin:8px 0 0">Energija je niska: veći rizik od povrede i teže akcije.</p>':''}
 <div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap"><button class="btn pri" data-act="play">Igraj utakmicu (3D)</button><button class="btn" data-act="quick">Brza simulacija</button></div></section>
 <section class="pan"><h2>Atributi</h2>${ATTR.map(([k,n])=>`<div class="attr"><span>${n}${w[k]>=.2?' ·':''}</span><div class="b"><i style="width:${Math.round(p.a[k])}%"></i></div><b>${Math.round(p.a[k])}</b></div>`).join('')}<p class="small muted" style="margin:8px 0 0">Tačka označava atribute najvažnije za poziciju ${POS[p.pos].n.toLowerCase()}. Procjena potencijala: oko ${Math.round(p.pot/5)*5}.</p></section>
 <section class="pan"><h2>Vijesti</h2><ul class="news">${S.news.slice(0,8).map(n=>`<li><small>S${n.s}</small>${esc(n.t)}</li>`).join('')}</ul></section>`;
}
function tableV(){
 const t=my().t,ss=S.ss,avg=ss.apps?(ss.rs/ss.apps).toFixed(2):'–';
 return `<section class="pan"><h2>Sezona ${S.season}</h2><div class="tiles"><div class="tile"><b>${ss.apps}</b><span>Nastupi</span></div><div class="tile"><b>${ss.goals}</b><span>Golovi</span></div><div class="tile"><b>${ss.assists}</b><span>Asistencije</span></div><div class="tile"><b>${avg}</b><span>Prosj. ocjena</span></div></div><p class="small muted" style="margin:10px 0 4px">Forma, zadnjih pet utakmica</p><div class="form">${S.p.form.length?S.p.form.map(r=>`<span class="${r>=7.5?'g':r<6?'p':''}">${r.toFixed(1)}</span>`).join(''):'<span>još nema</span>'}</div></section>
 <section class="pan"><h2>${LEAGUES[t].n}</h2><div class="scroll"><table><thead><tr><th>#</th><th>Klub</th><th>U</th><th>P</th><th>N</th><th>I</th><th>GR</th><th>B</th></tr></thead><tbody>${sorted(t).map((r,i)=>`<tr class="${r.id===S.club?'me':''}"><td>${i+1}</td><td>${esc(club(r.id).n)}</td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf-r.ga>0?'+':''}${r.gf-r.ga}</td><td>${r.pts}</td></tr>`).join('')}</tbody></table></div><p class="small muted" style="margin:8px 0 0">U utakmice, P pobjede, N neriješeno, I izgubljene, GR gol-razlika, B bodovi.</p></section>`;
}
function careerV(){
 const c=S.car,n=S.nat,cn=natC();
 return `<section class="pan"><h2>Karijera</h2><div class="tiles"><div class="tile"><b>${c.apps}</b><span>Nastupi</span></div><div class="tile"><b>${c.goals}</b><span>Golovi</span></div><div class="tile"><b>${c.assists}</b><span>Asistencije</span></div><div class="tile"><b>${S.troph.length}</b><span>Trofeji</span></div></div></section>
 <section class="pan"><h2>Reprezentacija</h2><div class="row">${jersey(cn[2],cn[3],POS[S.p.pos].num,44)}<div><b>${esc(cn[0])}</b><div class="small muted">${n.called?'Član reprezentacije':'Nisi u reprezentaciji. Selektor traži ocjenu oko '+(cn[1]-7)+'.'}</div></div></div><div class="tiles" style="margin-top:10px"><div class="tile"><b>${n.caps}</b><span>Nastupi</span></div><div class="tile"><b>${n.goals}</b><span>Golovi</span></div></div><p class="small muted" style="margin:8px 0 0">Kvalifikacije su dva puta u sezoni, a kontinentalno prvenstvo na kraju svake druge sezone.</p></section>
 <section class="pan"><h2>Trofeji</h2>${S.troph.length?`<ul class="troph">${S.troph.map(t=>`<li>${cup('#ffd23f')}<span>${esc(t)}</span></li>`).join('')}</ul>`:'<p class="muted small" style="margin:0">Još nema trofeja. Osvoji ligu, kup ili prvenstvo.</p>'}</section>
 <section class="pan"><h2>Po sezonama</h2>${S.hist.length?`<div class="scroll"><table><thead><tr><th>Sez.</th><th>Klub</th><th>God.</th><th>N</th><th>G</th><th>A</th><th>Ocj.</th></tr></thead><tbody>${S.hist.map(h=>`<tr><td>${h.s}</td><td>${esc(h.club)}</td><td>${h.age}</td><td>${h.apps}</td><td>${h.g}</td><td>${h.a}</td><td>${h.avg}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted small" style="margin:0">Prva sezona je u toku.</p>'}</section>
 <section class="pan"><h2>Kraj karijere</h2>${S.p.age>=33?(S.confirm==='retire'?`<p>Sigurno želiš završiti karijeru?</p><div class="row"><button class="btn" data-act="retire">Da, završi</button><button class="btn" data-act="cancel">Ne</button></div>`:`<button class="btn" data-act="askretire">Završi karijeru</button>`):`<p class="muted small" style="margin:0 0 10px">Penzionisanje je moguće od 33. godine, a obavezno sa 38.</p>`}
 <div style="margin-top:10px">${S.confirm==='new'?`<p>Sav napredak ove karijere biće izbrisan.</p><div class="row"><button class="btn" data-act="new">Počni novu</button><button class="btn" data-act="cancel">Odustani</button></div>`:`<button class="btn" data-act="asknew">Nova karijera</button>`}</div></section>`;
}
function ownV(){
 const row=(it,svg,owned,extra)=>`<div class="item">${svg}<div><b>${it.n}</b><span class="small muted">${extra}</span></div>${owned?'<span class="tag y">U posjedu</span>':`<div style="display:grid;justify-items:end;gap:4px"><span class="pr">${eur(it.p)}</span><button class="btn" data-act="buy" data-v="${it.id}" ${S.money<it.p?'disabled':''}>Kupi</button></div>`}</div>`;
 return `<section class="pan"><h2>Nekretnine</h2><p class="small muted" style="margin:0 0 6px">Bolji dom znači bolji odmor: više energije svake sedmice.</p>${HOUSES.map((h,i)=>row(h,houseSvg(h.f,i),S.own.h.includes(h.id),`+${h.e} energije sedmično${h.rep?' · +'+h.rep+' reputacije':''}`)).join('')}</section>
 <section class="pan"><h2>Automobili</h2><p class="small muted" style="margin:0 0 6px">Auto podiže reputaciju, a ona donosi bolje ponude i poziv u reprezentaciju.</p>${CARS.map(c=>row(c,carSvg(c.c),S.own.c.includes(c.id),`+${c.rep} reputacije`)).join('')}</section>`;
}
function achV(){const n=Object.keys(S.ach).length;return `<section class="pan"><h2>Dostignuća · ${n}/${ACH.length}</h2><div class="ach">${ACH.map(([id,nm,d])=>`<div class="${S.ach[id]?'u':''}"><b>${nm}</b><span>${d}${S.ach[id]?' · sezona '+S.ach[id]:''}</span></div>`).join('')}</div></section>`}
function createV(){
 const opts=COUNTRIES.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('');
 return `<div class="create"><h1>Fudbalska karijera</h1><p class="muted">Od sedamnaestogodišnjeg talenta u regionalnoj ligi do zvijezde elitnog kluba i reprezentacije. Treniraj, igraj ključne akcije, mijenjaj klubove i troši zarađeno.</p>
 <div class="hero"><div class="pc"><span class="small" style="font-weight:700">Nova karta</span>${jersey('#0c3523','#ffd23f',9,72)}<b id="pvo">53</b><span id="pvp" style="font-weight:700">Napadač</span></div><p class="small muted" style="flex:1">Svaka sedmica: izaberi trening ili odmor, pa odigraj utakmicu. U ključnim trenucima igraš u 3D: povuci prstom od lopte prema cilju. Brz potez je jak udarac, zakrivljen potez daje falš.</p></div>
 <form id="cf"><label class="f">Ime i prezime<input id="nm" maxlength="28" value="Emir Kovač" autocomplete="off"></label><label class="f">Država<select id="ct">${opts}</select></label>
 <div class="f" style="display:grid;gap:6px;margin-bottom:16px"><b style="font-size:15px">Pozicija</b><div class="seg" id="ps">${Object.entries(POS).map(([k,p],i)=>`<button type="button" data-pos="${k}" class="${i===0?'on':''}">${p.n}</button>`).join('')}</div></div>
 <button class="btn pri" type="submit">Započni karijeru</button></form><details style="margin-top:18px"${FK_SA()?' open':''}><summary class="muted">Imaš karijeru na drugom uređaju?</summary>${mpStartLogin()}</details></div>`;
}
function retiredV(){const c=S.car;return `<div class="create"><h1>Kraj karijere</h1><p class="muted">${esc(S.p.name)} se oprašta od fudbala sa ${S.p.age} godina.</p><div class="pan"><div class="tiles"><div class="tile"><b>${S.hist.length}</b><span>Sezona</span></div><div class="tile"><b>${c.apps}</b><span>Nastupa</span></div><div class="tile"><b>${c.goals}</b><span>Golova</span></div><div class="tile"><b>${c.assists}</b><span>Asistencija</span></div><div class="tile"><b>${S.nat.caps}</b><span>Za reprezentaciju</span></div><div class="tile"><b>${Object.keys(S.ach).length}</b><span>Dostignuća</span></div></div></div><div class="pan"><h2>Trofeji</h2>${S.troph.length?`<ul class="troph">${S.troph.map(t=>`<li>${cup('#ffd23f')}<span>${esc(t)}</span></li>`).join('')}</ul>`:'<p class="muted">Bez trofeja, ali s mnogo uspomena.</p>'}</div><button class="btn pri" data-act="new">Nova karijera</button></div>`}

function render(){
 const a=$('#app');
 if(!S){a.innerHTML=createV();bindCreate();return}
 if(S.phase==='retired'){a.innerHTML=retiredV();return}
 const v={home:homeV,table:tableV,car:careerV,own:ownV,ach:achV,mp:mpV}[S.tab]||homeV;
 const st=$('main')?.scrollTop||0;
 a.innerHTML=header()+`<main id="main">${v()}</main>`+navBar();
 if(S.keepScroll)$('main').scrollTop=st;S.keepScroll=false;
 mpPaint();
}
function bindCreate(){
 let pos='ST';
 const upd=()=>{$('#pvp').textContent=POS[pos].n;const b=POS[pos].b;$('#pvo').textContent=Math.round(ATTR.reduce((t,[k])=>t+b[k]*POS[pos].w[k],0))};
 $('#ps').onclick=e=>{const b=e.target.closest('[data-pos]');if(!b)return;pos=b.dataset.pos;document.querySelectorAll('#ps button').forEach(x=>x.classList.toggle('on',x===b));upd()};
 $('#cf').onsubmit=e=>{e.preventDefault();const nm=$('#nm').value.trim()||'Emir Kovač';newGame(nm,+$('#ct').value,pos);render()};
}

function act(k,v){
 if(k&&k.startsWith('mp')){if(!busy)mpAct(k,v);return}
 if(busy)return;
 if(k==='tab'){S.tab=v;S.confirm=null;render();$('main').scrollTop=0;if(v==='mp')mpTick();return}
 if(k==='ta'){S.trainA=v;S.keepScroll=true;render();return}
 if(k==='train'){
  const p=S.p,o=ovr(),g=(p.age<=20?1.25:p.age<=24?1:p.age<=28?.65:p.age<=31?.35:.15)*(o<p.pot?1:.15),n=ATTR.find(a=>a[0]===S.trainA)[1];
  if(v==='hard'){p.a[S.trainA]=cl(p.a[S.trainA]+R(.6,1.1)*g,10,99);p.en=cl(p.en-25,0,100);S.acted=`jak trening (${n.toLowerCase()})`}
  else if(v==='light'){p.a[S.trainA]=cl(p.a[S.trainA]+R(.2,.4)*g,10,99);p.en=cl(p.en-10,0,100);S.acted=`lagan trening (${n.toLowerCase()})`}
  else{p.en=cl(p.en+25,0,100);S.acted='odmor'}
  checkAch();save();S.keepScroll=true;render();return}
 if(k==='play'){playMatch(false);return}
 if(k==='quick'){playMatch(true);return}
 if(k==='accept'){const o=S.offers[+v],c=club(o.id);S.club=c.id;S.sal=o.sal;S.offers=[];S.p.rep=cl(S.p.rep+2,0,100);if(c.t===2)S.flags.elita=1;news(`Transfer: potpisao si za ${c.n} (${LEAGUES[c.t].n}). Plata ${eur(o.sal)} sedmično.`);checkAch();save();render();return}
 if(k==='decline'){S.offers=[];news(`Odbio si ponude i ostaješ u klubu ${my().n}.`);save();render();return}
 if(k==='buy'){const it=HOUSES.find(h=>h.id===v)||CARS.find(c=>c.id===v);if(!it||S.money<it.p)return;S.money-=it.p;(it.id[0]==='h'?S.own.h:S.own.c).push(it.id);S.p.rep=cl(S.p.rep+it.rep,0,100);news(`Kupio si: ${it.n}.`);checkAch();save();S.keepScroll=true;render();return}
 if(k==='askretire'||k==='asknew'){S.confirm=k==='askretire'?'retire':'new';S.keepScroll=true;render();return}
 if(k==='cancel'){S.confirm=null;S.keepScroll=true;render();return}
 if(k==='retire'){S.phase='retired';S.confirm=null;save();render();return}
 if(k==='new'){S=null;try{localStorage.removeItem(KEY)}catch(e){}render();return}
}
$('#app').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act,b.dataset.v)});

/* --- utakmica --- */
let mgHit=null;
document.addEventListener('keydown',e=>{if((e.code==='Space'||e.code==='Enter')&&mgHit){e.preventDefault();mgHit()}});
function pitchSvg(m){
 let s='<svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid meet" aria-label="Teren">';
 for(let i=0;i<10;i++)s+=`<rect x="${i*60}" y="0" width="60" height="360" fill="${i%2?'#1f7a45':'#228550'}"/>`;
 s+='<g fill="none" stroke="rgba(255,255,255,.8)" stroke-width="2.5"><rect x="15" y="15" width="570" height="330"/><path d="M300 15v330"/><circle cx="300" cy="180" r="45"/><rect x="15" y="95" width="80" height="170"/><rect x="505" y="95" width="80" height="170"/><rect x="15" y="145" width="28" height="70"/><rect x="557" y="145" width="28" height="70"/></g><rect x="5" y="155" width="10" height="50" fill="#fff" opacity=".85"/><rect x="585" y="155" width="10" height="50" fill="#fff" opacity=".85"/>';
 const mineP=[[40,180],[130,90],[130,270],[220,180],[330,110],[330,250],[430,180]],oppP=[[560,180],[470,100],[470,260],[380,180],[270,120],[270,240],[170,180]];
 const meI={ST:6,MID:3,DEF:1}[S.p.pos];
 oppP.forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y+4}" r="11" fill="rgba(0,0,0,.25)"/><circle cx="${x}" cy="${y}" r="11" fill="${m.opp.c1}" stroke="${m.opp.c2}" stroke-width="3"/>`);
 mineP.forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y+4}" r="11" fill="rgba(0,0,0,.25)"/><circle cx="${x}" cy="${y}" r="11" fill="${m.mine.c1}" stroke="${m.mine.c2}" stroke-width="3"/>${i===meI&&m.role!=='out'?`<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="5 4"/><text x="${x}" y="${y-24}" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="18" fill="#ffd23f" stroke="#0c3523" stroke-width="4" paint-order="stroke">TI</text>`:''}`);
 s+='<g id="ball" style="transform:translate(300px,180px)"><circle r="8" fill="#fff" stroke="#111" stroke-width="2"/><circle r="3" fill="#111"/></g></svg>';
 return s;
}
const ballTo=(x,y)=>{const b=$('#ball');if(b)b.style.transform=`translate(${x}px,${y}px)`};
function miniGame(kind,val,oppR){
 return new Promise(res=>{
  const mg=$('#mg'),M=MOM[kind],w=(8+val*.22)*(.7+S.p.en/333),left=R(6,94-w),period=cl(1.2-(oppR-50)*.011,.55,1.25)*1000;
  mg.hidden=false;mg.innerHTML=`<h3>${M.t}</h3><p class="small muted" style="margin:2px 0">${M.s} Sredina zone je savršen pogodak. Razmaknica ili dugme.</p><div class="bar"><div class="zone" style="left:${left}%;width:${w}%"></div><div class="needle" id="ndl"></div></div><button class="btn pri" id="hit">${M.b}</button>`;
  const t0=performance.now();let pos=0,done=false,raf;
  const loop=t=>{const ph=((t-t0)/period)%2;pos=(ph<1?ph:2-ph)*100;const n=$('#ndl');if(n)n.style.left=pos+'%';if(t-t0>5000)fin();else raf=requestAnimationFrame(loop)};
  const fin=()=>{if(done)return;done=true;cancelAnimationFrame(raf);mgHit=null;const ok=pos>=left&&pos<=left+w,pf=ok&&Math.abs(pos-(left+w/2))<=w*.18;setTimeout(()=>{mg.hidden=true;res(pf?2:ok?1:0)},350);$('#hit').disabled=true;$('#hit').textContent=pf?'Savršeno!':ok?'Uspješno!':'Promašaj';};
  mgHit=fin;$('#hit').onclick=fin;raf=requestAnimationFrame(loop);
 });
}
async function playMatch(quick){
 if(busy)return;busy=true;
 const ev=S.cal[S.ci],m=matchFor(ev),p=S.p,o=ovr(),cn=natC();
 const isNat=ev.t==='N'||ev.t==='T';
 const mineR=m.mine.r+(m.role==='start'?(o-m.mine.r)*.15:m.role==='bench'?(o-m.mine.r)*.05:0),oppR=m.opp.r;
 const advM=m.neutral?1:m.mineHome?1.1:.92,advO=m.neutral?1:m.mineHome?.92:1.1;
 const lm=lam(mineR,oppR,advM),lo=lam(oppR,mineR,advO);
 let r3=null;if(!quick&&m.role!=='out'){try{r3=await sim3D(m,p,mineR,oppR)}catch(e){console.error(e);r3=null}}
 const tl=[];
 for(let i=poi(lm*(m.role==='out'?1:.72));i--;)tl.push({m:RI(2,90),k:'gm'});
 for(let i=poi(lo);i--;)tl.push({m:RI(2,90),k:'go'});
 if(m.role!=='out'){const KM={shot:'shot',drib:'one',pass:'pass',tack:'tack',head:'head'},base=shuf(POS[p.pos].m),n=m.role==='start'?RI(3,5):RI(1,2),lo2=m.role==='start'?4:66;base.slice(0,n).forEach(k=>{let kk=KM[k]||k;if(kk==='shot'&&Math.random()<.22)kk='fk';tl.push({m:RI(lo2,89),k:'mo',mo:kk})});if(p.pos!=='DEF'&&Math.random()<.08)tl.push({m:RI(lo2,89),k:'mo',mo:'pen'})}
 tl.sort((a,b)=>a.m-b.m);
 const home=m.mineHome?m.mine:m.opp,away=m.mineHome?m.opp:m.mine;
 const use3D=false;const mv=document.createElement('div');mv.id='mv';if(use3D)mv.className='d3';
 mv.innerHTML=`<div class="sb"><div class="tn">${jersey(home.c1,home.c2,'',30)}<span>${esc(home.n)}</span></div><div class="sc"><span id="scr">0 : 0</span><small id="min">0'</small></div><div class="tn"><span>${esc(away.n)}</span>${jersey(away.c1,away.c2,'',30)}</div><div class="sbl">${m.lab}${m.role==='bench'?' · počinješ s klupe':m.role==='out'?' · ne igraš (povreda)':''}</div></div>${use3D?'<div id="m3dWrap"></div>':`<div class="pitch">${pitchSvg(m)}</div>`}<div class="low"><div class="mg" id="mg" hidden></div><div class="row" id="ctl" style="margin-bottom:8px"><button class="btn" id="fast">Simuliraj do kraja</button></div><ul class="feed" id="feed"></ul></div>`;
 document.body.appendChild(mv);
 if(use3D){try{M3D.mount($('#m3dWrap'),{mine:{c1:m.mine.c1,c2:m.mine.c2},opp:{c1:m.opp.c1,c2:m.opp.c2},ctx:{a:p.a,en:p.en,oppR,myR:m.mine.r,name:esc(p.name.split(' ')[0])}})}catch(e){console.error(e)}}
 let fast=m.role==='out'||quick||!!r3,gm=0,go=0,goals=0,ast=0,ok=0,bad=0;
 const used=new Set();
 $('#fast').onclick=()=>{fast=true;if(mgHit)mgHit()};
 const feed=$('#feed');
 const say=(min,t,c='')=>{const li=document.createElement('li');li.className=c;li.innerHTML=`<b>${min}'</b><span>${t}</span>`;feed.prepend(li)};
 const upd=()=>{const h=m.mineHome?gm:go,a=m.mineHome?go:gm;$('#scr').textContent=`${h} : ${a}`};
 const atk=s=>ballTo(s?R(470,540):R(60,130),R(110,250));
 const val=k=>{const a=p.a;return k==='shot'||k==='fk'?a.sho:k==='pen'?a.sho+15:k==='one'?a.sho*.6+a.dri*.4:k==='pass'?a.pas:k==='drib'?a.dri*.7+a.pac*.3:k==='tack'?a.def*.8+a.phy*.2:a.phy*.6+a.sho*.4};
 const ATK={shot:'sho',fk:'sho',pen:'sho',one:'sho',pass:'pas',tack:'def',head:'phy',drib:'dri'};
 const simMoment=k=>{const v=val(k),w=Math.random()<cl((v-25)/85,.15,.82),nm=esc(p.name.split(' ')[0]);
  if(k==='pass'){const g=w&&Math.random()<.5;return {ok:w,assist:g,text:g?'Asistencija! '+nm+' upošljava saigrača':w?'Dobar pas od '+nm:nm+' gubi loptu dodavanjem'}}
  if(k==='tack'){const c=!w&&Math.random()<.45;return {ok:w,concede:c,text:w?nm+' čistim startom zaustavlja napad':c?'Promašen start i gol protivnika':nm+' kasni, ali protivnik promašuje'}}
  const g=w&&Math.random()<cl(.5+(v-oppR)/80,.25,.8);return {ok:g?true:w?null:false,goal:g,text:g?'GOOOL! '+nm+' pogađa':w?'Golman brani udarac od '+nm:nm+' promašuje gol'}};
 const moment3=async(k,min)=>{
  let r;if(!fast&&use3D){mv.classList.add('live');r=await M3D.moment(k);mv.classList.remove('live')}else r=simMoment(k);
  if(r.ok===true){ok++;used.add(ATK[k]||'sho')}else if(r.ok===false)bad++;
  if(r.goal){gm++;goals++}if(r.assist){gm++;ast++}if(r.concede)go++;
  say(min,esc(r.text||''),r.goal||r.assist?'me':r.concede?'go':'');upd();
 };
 const moment=async(k,min)=>{
  const v=val(k);const q=fast?(Math.random()<cl((v-25)/85,.15,.8)?(Math.random()<.3?2:1):0):await miniGame(k,v,oppR);const win=q>0;
  const attrK={shot:'sho',pass:'pas',drib:'dri',tack:'def',head:'phy'}[k];
  if(win){ok++;used.add(attrK)}else bad++;
  const nm=esc(p.name.split(' ')[0]);
  if(k==='shot'){if(q===2||(win&&Math.random()<cl(.5+(v-oppR)/80,.25,.75))){gm++;goals++;ballTo(588,180);say(min,`GOOOL! ${nm} pogađa mrežu!`,'me')}else say(min,`${nm} šutira, ali ${Math.random()<.5?'golman brani':'lopta ide pored gola'}.`)}
  else if(k==='head'){if(q===2||(win&&Math.random()<.4)){gm++;goals++;ballTo(588,175);say(min,`GOL glavom! ${nm} se najviše vinuo.`,'me')}else say(min,win?`${nm} pogađa glavom, ali golman brani.`:`${nm} kasni na loptu iz kornera.`)}
  else if(k==='pass'){if(win&&Math.random()<.55){gm++;ast++;ballTo(588,185);say(min,`Asistencija! ${nm} upošljava saigrača i gol.`,'me')}else say(min,win?`Sjajan pas od ${nm}, ali saigrač ne pogađa.`:`${nm} gubi loptu dodavanjem.`)}
  else if(k==='drib'){if(win){say(min,`${nm} prolazi braniča!`,'me');atk(true);await moment('shot',min)}else say(min,`${nm} ostaje bez lopte u driblingu.`)}
  else if(k==='tack'){if(win)say(min,`${nm} čistim startom zaustavlja napad.`,'me');else if(Math.random()<.5){go++;ballTo(12,180);say(min,`${nm} promašuje start i ${esc(m.opp.n)} daje gol.`,'go')}else say(min,`${nm} kasni, ali protivnik promašuje.`)}
  upd();
 };
 if(r3){tl.length=0;const ms=r3.ms||{};gm=r3.gm|0;go=r3.go|0;goals=ms.g|0;ast=ms.a|0;ok=(ms.pok|0)+(ms.tk|0)+(ms.int|0)+(ms.ont|0);bad=(ms.lost|0)+(ms.off|0)+Math.max(0,(ms.pa|0)-(ms.pok|0));if(ms.sh)used.add('sho');if((ms.pok|0)>=3)used.add('pas');if((ms.tk|0)+(ms.int|0))used.add('def');if((ms.tch|0)>=8)used.add('dri');
  (r3.goals||[]).forEach(g=>say(g.min,g.team===0?(g.who==='me'?'GOOOL! Ti pogađaš!':g.ast?`Gol za ${esc(m.mine.n)} (${esc(g.who)}) poslije tvoje asistencije!`:`Gol za ${esc(m.mine.n)} (${esc(g.who)}).`):`Gol za ${esc(m.opp.n)}.`,g.team===0?(g.who==='me'||g.ast?'me':'gm'):'go'));if(r3.poss!=null)say(90,`Posjed lopte: ${r3.poss}%.`);upd()}
 say(0,`Počinje utakmica. ${m.role==='start'?'Ti si u startnoj postavi.':m.role==='bench'?'Počinješ na klupi.':'Gledaš sa tribina zbog povrede.'}`);
 for(let min=1;min<=90;min++){
  if(!fast){$('#min').textContent=min+"'";if(min%7===0)ballTo(R(150,450),R(80,280));await wait(use3D?38:55)}
  if(m.role==='bench'&&min===65)say(65,`Ulaziš u igru!`,'me');
  if(min===46)say(45,'Poluvrijeme.');
  while(tl.length&&tl[0].m===min){const e=tl.shift();
   if(e.k==='gm'){gm++;ballTo(588,180);say(min,`Gol za ${esc(m.mine.n)}! Pogađa saigrač.`,'gm');upd()}
   else if(e.k==='go'){go++;ballTo(12,180);say(min,`Gol za ${esc(m.opp.n)}.`,'go');upd()}
   else{atk(e.mo!=='tack');if(!fast&&!use3D)await wait(450);if(use3D||!MOM[e.mo])await moment3(e.mo,min);else await moment(e.mo,min)}
   if(!fast)await wait(300);
  }
 }
 $('#min').textContent="90'";
 let pen='',won=gm>go;
 if(m.ko&&gm===go){won=Math.random()<.5+(mineR-oppR)/60;pen=won?'Pobjeda na penale!':'Poraz na penale.';say(90,pen,won?'gm':'go')}
 const played=m.role!=='out';
 let rating=0;if(played&&r3){rating=Math.round(cl(r3.rating,3,10)*10)/10}else if(played){rating=cl(6+goals*1.1+ast*.7+ok*.35-bad*.35+(gm>go?.3:gm<go?-.3:0)+(m.role==='bench'?-.2:0),3,10);rating=Math.round(rating*10)/10}
 /* primijeni rezultat */
 const repB=p.rep,monB=S.money,tier=my().t;
 if(played){p.form.push(rating);if(p.form.length>5)p.form.shift();if(goals>=3)S.flags.het=1;if(rating>=10)S.flags.ten=1;
  const g=(p.age<=20?1.25:p.age<=24?1:p.age<=28?.65:.3)*(o<p.pot?1:.15);used.forEach(k=>p.a[k]=cl(p.a[k]+.12*g,10,99));
  p.rep=cl(p.rep+(rating-6.6)*.3*(isNat?1.5:1+tier*.4)+goals*.12,0,100)}
 if(isNat){if(played){S.nat.caps++;S.nat.goals+=goals}
  if(ev.t==='T'){S.nat.tAlive=won;if(won&&ev.r===2){S.troph.push(`Kontinentalni prvak sa reprezentacijom ${cn[0]} (sezona ${S.season})`);S.flags.kont=1;p.rep=cl(p.rep+8,0,100);news(`${cn[0]} je prvak kontinenta!`)}else if(!won)news(`${cn[0]} ispada sa prvenstva.`)}}
 else{if(played){S.ss.apps++;S.ss.goals+=goals;S.ss.assists+=ast;S.ss.rs+=rating;S.car.apps++;S.car.goals+=goals;S.car.assists+=ast;if(S.ss.goals>=20)S.flags.g20=1}
  if(ev.t==='L'){S.money+=S.sal;if(won&&played)S.money+=S.sal*.25;
   for(let t=0;t<3;t++)S.fx[t][ev.r].forEach(([h,a])=>{if(h===S.club||a===S.club){applyRes(t,h,a,m.mineHome?gm:go,m.mineHome?go:gm)}else{const H=club(h),A=club(a);applyRes(t,h,a,poi(lam(H.r,A.r,1.1)),poi(lam(A.r,H.r,.92)))}});
   if(ev.r===8)genOffers('mid')}
  else{S.cupAlive=won;if(won&&played)S.money+=S.sal*.25;if(won&&ev.r===3){S.troph.push(`Osvajač kupa sa klubom ${my().n} (sezona ${S.season})`);S.flags.kup=1;p.rep=cl(p.rep+5,0,100);news(`${my().n} osvaja kup!`)}else if(!won)news(`${my().n} ispada iz kupa.`)}}
 if(p.inj>0){p.inj--;if(!p.inj)news('Oporavio si se od povrede.')}
 p.en=cl(p.en-(played?(m.role==='start'?16:8):0)+12+houseE(),5,100);
 let injNow=false;if(played&&p.en<30&&Math.random()<.3){p.inj=RI(2,4);injNow=true;news(`Povreda! Pauziraš ${p.inj} utakmice.`)}
 const res=`${m.mine.n} ${gm} : ${go} ${m.opp.n}`;news(`${m.lab}: ${res}${pen?' ('+pen.toLowerCase()+')':''}${played?`, tvoja ocjena ${rating.toFixed(1)}`:''}.`);
 S.ci++;S.acted=false;
 const newA=checkAch();settle();save();
 const dRep=Math.round((p.rep-repB)*10)/10,dMon=S.money-monB;
 $('#ctl').remove();
 const mg=$('#mg');mg.hidden=false;mg.className='mg sum';
 mg.innerHTML=`<h3>Kraj utakmice</h3><p style="margin:4px 0 8px;font-weight:600">${esc(res)}${pen?' · '+pen:''}</p>${played?`<div class="row" style="gap:16px;align-items:flex-end"><div><span class="small muted">Tvoja ocjena</span><br><b class="big">${rating.toFixed(1)}</b></div><div class="small">Golovi <b>${goals}</b> · Asistencije <b>${ast}</b><br>Uspješne akcije <b>${ok}</b> od <b>${ok+bad}</b><br>Reputacija <b>${dRep>=0?'+':''}${dRep}</b>${dMon?` · Zarada <b>${eur(dMon)}</b>`:''}</div></div>`:`<p class="muted">Nisi igrao zbog povrede.${dMon?` Plata: ${eur(dMon)}.`:''}</p>`}${injNow?'<p style="color:var(--red);font-weight:600">Povrijedio si se! Odmaraj se.</p>':''}${newA.length?`<p class="small" style="color:var(--acc);font-weight:700">Novo dostignuće: ${newA.join(', ')}</p>`:''}<button class="btn pri" id="cont" style="margin-top:10px">Nastavi</button>`;
 $('#cont').onclick=()=>{if(use3D)try{M3D.unmount()}catch(e){};mv.remove();busy=false;S.tab='home';render();$('main')&&($('main').scrollTop=0)};
 $('#cont').focus();
}

function sim3D(m,p,mineR,oppR){return new Promise(res=>{
 const wrap=document.createElement('div');wrap.id='m3dv';wrap.innerHTML='<iframe src="'+FK_BASE+'utakmica3d.html?embed=1" title="Utakmica 3D" allow="fullscreen"></iframe>';document.body.appendChild(wrap);
 const fr=wrap.firstChild;let done=false,ready=false;
 const hex=c=>{c=String(c).replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16)||0)};const near=(a,b)=>{const x=hex(a),y=hex(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])<110};
 let o1=m.opp.c1,o2=m.opp.c2;if(near(m.mine.c1,o1)){[o1,o2]=[o2,o1];if(near(m.mine.c1,o1)){o1=near(m.mine.c1,'#222222')?'#f2f2f2':'#222222';o2='#ffd23f'}}
 const E={my:{n:m.mine.n,kit:[m.mine.c1,m.mine.c2,m.mine.c1],r:Math.round(mineR)},opp:{n:m.opp.n,kit:[o1,o2,o1],r:Math.round(oppR)},pos:{ST:'ST',MID:'CM',DEF:'CB'}[p.pos]||'ST',attr:{pac:p.a.pac,sho:p.a.sho,pas:p.a.pas,ctl:p.a.dri,tck:p.a.def},len:3,bench:m.role==='bench'};
 const fin=r=>{if(done)return;done=true;removeEventListener('message',on);wrap.remove();res(r)};
 const on=e=>{if(e.source!==fr.contentWindow)return;const d=e.data||{};if(d.type==='m3d-ready'){ready=true;fr.contentWindow.postMessage({type:'m3d-cfg',cfg:E},'*')}else if(d.type==='m3d-end')fin(d);else if(d.type==='m3d-quit')fin(null)};
 addEventListener('message',on);setTimeout(()=>{if(!ready)fin(null)},25000);
})}
/* ================= MULTIPLAYER (Oracle APEX, paket FK_MP) ================= */
const MPK='fk-mp-token';
const MP={tok:null,reg:false,lobby:null,err:null,timer:null,syncT:null,duel:null,closed:new Set(),msg:''};
const AKC={sut:'Šut',drib:'Dribling',glava:'Glava'};
const AKC_I={sut:'Jak udarac na gol',drib:'Prođi braniča pa šutiraj',glava:'Skok i udarac glavom'};
const vAtt=(a,k)=>k==='drib'?.6*a.dri+.4*a.pac:k==='glava'?.6*a.phy+.4*a.sho:a.sho;
const vDef=(a,k)=>k==='drib'?.6*a.def+.4*a.pac:k==='glava'?.6*a.phy+.4*a.def:.7*a.def+.3*a.phy;

async function mpCopy(t){
 try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return true}}catch(e){}
 let ok=false;try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);ok=document.execCommand('copy');ta.remove()}catch(e){}
 if(!ok){const c=document.getElementById('mptok');if(c){const r=document.createRange();r.selectNodeContents(c);const s=getSelection();s.removeAllRanges();s.addRange(r)}}
 return ok;
}
function mpTok(){
 if(MP.tok)return MP.tok;
 let t=null;try{t=localStorage.getItem(MPK)}catch(e){}
 if(!t||t.length<16){const a=new Uint8Array(16);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else a.forEach((_,i)=>a[i]=Math.floor(Math.random()*256));t=Array.from(a,b=>b.toString(16).padStart(2,'0')).join('');try{localStorage.setItem(MPK,t)}catch(e){}}
 return MP.tok=t;
}
// Render (free) uspava server nakon 15 min bez prometa; budi ga dok je igrac u aplikaciji
function relWake(u){
 if(!u||!window.fetch)return;const now=Date.now();
 if(MP.wakeT&&now-MP.wakeT<240000)return;MP.wakeT=now;
 fetch(String(u).replace(/^ws/i,'http').replace(/\/+$/,'')+'/health',{mode:'no-cors',cache:'no-store'}).catch(()=>{});
}
const mpOn=()=>!!(window.apex&&apex.server&&apex.server.process);
function api(a,data){
 return new Promise((res,rej)=>{
  if(!mpOn()){rej(new Error('Multiplayer radi samo unutar APEX aplikacije.'));return}
  apex.server.process('FK_API',{x01:a,x02:mpTok(),p_clob_01:JSON.stringify(data||{})},{dataType:'json'})
   .then(d=>{if(d&&d.err)rej(new Error(d.err));else res(d||{})},
         (x,s,e)=>rej(new Error(s==='parsererror'?'Sesija je istekla. Osvježi stranicu.':(e||s||'Greška u vezi sa serverom.'))));
 });
}
function mpProfil(full){
 const a={};ATTR.forEach(([k])=>a[k]=Math.round(S.p.a[k]));
 const o={n:S.p.name,pos:S.p.pos,drz:natC()[0],klub:my().n,ovr:ovr(),sez:S.season,nas:S.car.apps,gol:S.car.goals,ast:S.car.assists,tro:S.troph.length,d1:my().c1,d2:my().c2,a};
 if(full)o.k=S;
 return o;
}
// karijera se cuva u browseru (localStorage); server dobija kopiju samo kad se promijeni, najvise jednom u minuti,
// i odmah kad se aplikacija zatvori ili sakrije (da je nalog ima na drugom uredjaju)
function mpSyncNow(){
 if(!S||!mpOn())return Promise.resolve();
 clearTimeout(MP.syncT);MP.syncT=null;
 const p=mpProfil(true),js=JSON.stringify(p);if(js===MP.lastSync)return Promise.resolve();
 MP.syncAt=Date.now();return api('prijava',p).then(()=>{MP.reg=true;MP.lastSync=js}).catch(e=>console.warn('FK sync',e));
}
function mpSync(){
 if(!S||!mpOn()||MP.syncT)return;
 MP.syncT=setTimeout(mpSyncNow,Math.max(1500,60000-(Date.now()-(MP.syncAt||0))));
}
function mpFlush(){
 if(!S||!mpOn())return;const p=mpProfil(true),js=JSON.stringify(p);if(js===MP.lastSync)return;
 clearTimeout(MP.syncT);MP.syncT=null;MP.lastSync=js;MP.syncAt=Date.now();
 if(window.FK_STANDALONE&&navigator.sendBeacon)navigator.sendBeacon('api',JSON.stringify({x01:'prijava',x02:mpTok(),p_clob_01:JSON.stringify(p)}));
 else api('prijava',p).catch(()=>{});
}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')mpFlush()});
addEventListener('pagehide',mpFlush);
const FK_SA=()=>!!window.FK_STANDALONE;
// nalog: vidljivo u zaglavlju (ime + odjava)
function mpHdr(){
 if(!FK_SA())return '';
 if(MP.nalog)return `<div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:6px;font-size:14px"><span class="muted">Nalog: <b style="color:var(--ink)">${esc(MP.nalog)}</b></span><button class="btn" type="button" data-act="mpodjava" style="min-height:32px;padding:2px 12px;width:auto">Odjava</button></div>`;
 return `<div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:6px;font-size:14px"><span class="muted">Karijera je samo na ovom uređaju</span><button class="btn" type="button" data-act="tab" data-v="mp" style="min-height:32px;padding:2px 12px;width:auto">Prijava / nalog</button></div>`;
}
function mpHdrPaint(){const h=document.getElementById('mphdr');if(h){const x=mpHdr();if(h.innerHTML!==x)h.innerHTML=x}}
function mpNalogForm(start){
 return `<div style="display:grid;gap:8px;margin-top:8px"><input id="mpime" placeholder="Ime naloga" autocomplete="username" autocapitalize="off" spellcheck="false"><input id="mploz" type="password" placeholder="Lozinka (bar 6 znakova)" autocomplete="${start?'current-password':'new-password'}"><div class="row">${start?'':'<button class="btn pri" type="button" data-act="mpreg">Napravi nalog</button>'}<button class="btn${start?' pri':''}" type="button" data-act="mplogin">Prijavi se</button></div></div><p id="mpmsg" class="small" style="margin:6px 0 0">${esc(MP.msg)}</p>`;
}
function mpStartLogin(){
 if(!FK_SA())return '<div class="row" style="margin-top:8px"><input id="mpkod" placeholder="Kod karijere" autocomplete="off" style="flex:1"><button class="btn" type="button" data-act="mpload">Učitaj</button></div><p id="mpmsg" class="small"></p>';
 return '<p class="small muted" style="margin:8px 0 0">Prijavi se svojim nalogom i nastavi karijeru.</p>'+mpNalogForm(true);
}
function mpTick(){
 clearTimeout(MP.timer);
 if(!S||!mpOn()){if(S&&!mpOn())MP.err='Multiplayer radi samo unutar APEX aplikacije.';MP.timer=setTimeout(mpTick,5000);return}
 const go=async()=>{if(!MP.reg){await api('prijava',mpProfil(false));MP.reg=true}MP.lobby=await api('lobi');MP.err=null;if(FK_SA()&&MP.lobby&&MP.nalog!==(MP.lobby.nalog||null)){MP.nalog=MP.lobby.nalog||null;if(S&&S.tab==='mp')render()}relWake(MP.lobby&&MP.lobby.relej)};
 (busy?Promise.resolve():go()).catch(e=>{MP.err=e.message}).finally(()=>{mpPaint();MP.timer=setTimeout(mpTick,S&&S.tab==='mp'?2500:10000)});
}
function mpPaint(){
 mpHdrPaint();
 const L=MP.lobby,n=L&&L.zaMene?L.zaMene.length:0;
 const b=document.querySelector('nav [data-v="mp"] .bdg');if(b){b.textContent=n;b.hidden=!n}
 if(L&&L.duel&&!MP.duel&&!MEC&&!busy&&S&&!MP.closed.has(L.duel))igraOpen(L.duel,L.duelTip);
 const box=$('#mpbox');if(box)box.innerHTML=mpBoxHtml();
 // iskacuce obavjestenje o novom izazovu, na bilo kojem tabu
 MP.seenInv=MP.seenInv||new Set();
 const zm=(L&&L.zaMene)||[],nov=zm.find(z=>!MP.seenInv.has(z.id));
 let t=document.getElementById('mptoast');
 if(t&&!zm.some(z=>z.id===+t.dataset.id))t.remove();
 if(nov&&!MP.duel&&!MEC&&!busy){
  MP.seenInv.add(nov.id);if(t)t.remove();
  t=document.createElement('div');t.id='mptoast';t.dataset.id=nov.id;
  t.innerHTML=`<b>${esc(nov.n)}</b> te izaziva na ${nov.tip==='M3D'?'3D utakmicu (solo)':nov.tip==='M3T'?'3D utakmicu (timski)':nov.tip==='MEC'?'brzu 2D utakmicu':'penal duel'}!<div class="row" style="margin-top:8px"><button class="btn pri" style="font-size:18px;min-height:44px;width:auto;flex:1" data-act="mpda" data-v="${nov.id}">Prihvati</button><button class="btn" data-act="mpne" data-v="${nov.id}">Odbij</button></div>`;
  t.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;t.remove();act(b.dataset.act,b.dataset.v)});
  document.body.appendChild(t);
  try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}
 }
}
function mpBoxHtml(){
 const L=MP.lobby;
 if(!L)return MP.err?`<p style="color:var(--red);margin:0">${esc(MP.err)}</p>`:'<p class="muted" style="margin:0">Povezivanje sa serverom…</p>';
 let h=MP.err?`<p class="small" style="color:var(--red);margin:0 0 8px">${esc(MP.err)}</p>`:'';
 if(L.duel)h+=`<button class="btn pri" data-act="mpduel" data-v="${L.duel}:${L.duelTip||'DUEL'}" style="margin-bottom:10px">${L.duelTip==='MEC'||L.duelTip==='M3D'||L.duelTip==='M3T'?'Nastavi utakmicu u toku':'Nastavi duel u toku'}</button>`;
 const zm=L.zaMene||[];
 if(zm.length)h+=`<h3 style="font-size:19px;margin:4px 0">Izazovi za tebe</h3>`+zm.map(z=>`<div class="offer"><span class="tag y">${z.ovr}</span><div><b>${esc(z.n)}</b><div class="small muted">Elo ${z.elo} · ${z.tip==='M3T'?'te izaziva na 3D utakmicu (timski)':z.tip==='M3D'?'te izaziva na 3D utakmicu':z.tip==='MEC'?'te izaziva na brzu 2D utakmicu':'te izaziva na penal duel'}</div></div><div class="row"><button class="btn" data-act="mpda" data-v="${z.id}">Prihvati</button><button class="btn" data-act="mpne" data-v="${z.id}">Odbij</button></div></div>`).join('');
 const mj=L.moji||[],ceka=new Set(mj.filter(m=>m.st==='CEKA').map(m=>m.za));
 const stat={CEKA:'čeka se odgovor',ODBIJEN:'odbio je izazov',ISTEKAO:'nije odgovorio na vrijeme',OTKAZAN:'izazov otkazan'};
 const mjv=mj.filter(m=>m.st!=='PRIHVACEN');
 if(mjv.length)h+=`<h3 style="font-size:19px;margin:10px 0 4px">Tvoji izazovi</h3>`+mjv.map(m=>`<div class="offer"><span class="tag ${m.st==='CEKA'?'':'r'}">${m.st==='CEKA'?'…':'×'}</span><div><b>${esc(m.n)}</b><div class="small muted">${stat[m.st]||m.st}</div></div>${m.st==='CEKA'?`<button class="btn" data-act="mpotkazi" data-v="${m.id}">Otkaži</button>`:'<span></span>'}</div>`).join('');
 const on=L.online||[];
 h+=`<h3 style="font-size:19px;margin:12px 0 4px">Online sada · ${on.length}</h3>`;
 h+=on.length?on.map(o=>`<div class="offer">${jersey('#ffd23f','#0c3523',o.ovr,40)}<div><b>${esc(o.n)}</b><div class="small muted">${POS[o.pos]?POS[o.pos].n:'Igrač'}${o.klub?' · '+esc(o.klub):''} · Elo ${o.elo}</div></div>${o.zauzet==='D'?'<span class="tag">Igra</span>':ceka.has(o.id)?'<span class="tag">Poslano</span>':`<div style="display:grid;gap:6px"><div class="small muted" style="text-align:center">Utakmica 3D</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="btn" style="background:var(--acc);color:#1b1a10;border-color:var(--acc)" data-act="mpizazovi" data-v="${o.id}:M3D" title="Upravljaš samo svojim igračem">Solo</button><button class="btn" style="background:var(--acc);color:#1b1a10;border-color:var(--acc)" data-act="mpizazovi" data-v="${o.id}:M3T" title="Upravljaš cijelom ekipom, mijenjaš igrače">Timski</button></div><button class="btn" data-act="mpizazovi" data-v="${o.id}:MEC">Brza 2D</button><button class="btn" data-act="mpizazovi" data-v="${o.id}:DUEL">Penali</button></div>`}</div>`).join(''):'<p class="small muted" style="margin:0">Trenutno nema drugih igrača online. Pošalji prijatelju link ove aplikacije i neka napravi karijeru.</p>';
 const top=L.top||[];
 if(top.length)h+=`<h3 style="font-size:19px;margin:14px 0 4px">Rang lista</h3><div class="scroll"><table><thead><tr><th>#</th><th>Igrač</th><th>OVR</th><th>Elo</th><th>P</th><th>N</th><th>I</th></tr></thead><tbody>${top.map((t,i)=>`<tr class="${t.id===L.me?'me':''}"><td>${i+1}</td><td>${esc(t.n)}${t.klub?`<div class="small muted" style="font-weight:400">${esc(t.klub)}</div>`:''}</td><td>${t.ovr}</td><td>${t.elo}</td><td>${t.p}</td><td>${t.nr}</td><td>${t.i}</td></tr>`).join('')}</tbody></table></div><p class="small muted" style="margin:6px 0 0">P pobjede, N neriješeno, I izgubljeni dueli.</p>`;
 return h;
}
function mpV(){
 return `<section class="pan"><h2>Igraj protiv prijatelja</h2><p class="small muted" style="margin:0 0 10px"><b style="color:var(--ink)">Utakmica 3D</b>: prava 3D utakmica 11 na 11 uživo, 2 poluvremena po 3 minute. Ti i prijatelj ste u suprotnim ekipama i svako vodi svog igrača iz karijere, ostale igrače vodi računar. <b style="color:var(--ink)">Brza 2D</b>: kratka utakmica 1 na 1 odozgo, 3 minute. Brzina, šut, dribling i odbrana iz karijere vrijede i ovdje. <b style="color:var(--ink)">Penali</b>: kratki duel tajminga u 6 rundi. Oba igrača moraju u isto vrijeme biti u aplikaciji. Kad te neko izazove, na tabu Online se pojavi crveni broj. Pobjeda donosi novac, reputaciju i Elo bodove.</p><div id="mpbox">${mpBoxHtml()}</div></section>
 ${FK_SA()?`<section class="pan"><h2>Nalog</h2>${MP.nalog?`<p style="margin:0 0 8px">Prijavljen si kao <b>${esc(MP.nalog)}</b>. Karijera se čuva na ovom uređaju, a kopija na serveru, pa je nastavljaš na bilo kojem uređaju prijavom istim imenom i lozinkom.</p><button class="btn" type="button" data-act="mpodjava">Odjavi se s ovog uređaja</button><p id="mpmsg" class="small" style="margin:6px 0 0">${esc(MP.msg)}</p>`:`<p class="small muted" style="margin:0">Napravi nalog da ti se karijera ne izgubi i da je možeš nastaviti na drugom telefonu ili računaru. Ako već imaš nalog, prijavi se (to zamjenjuje karijeru na ovom uređaju).</p>${mpNalogForm(false)}`}</section>`:`<section class="pan"><h2>Prenos karijere na drugi uređaj</h2><p class="small muted" style="margin:0 0 8px">Ovo <b style="color:var(--ink)">nije</b> kod za igru s prijateljem. Prijatelja izazivaš gore, u listi <b style="color:var(--ink)">Online sada</b>. Svaki igrač treba svoju karijeru na svom uređaju. Ovaj kod koristi samo ako svoju karijeru želiš nastaviti na drugom telefonu ili računaru. Ne daj ga nikome: ko unese tvoj kod, postaje ti.</p><details><summary class="small" style="cursor:pointer;font-weight:700">Prikaži moj kod i učitavanje</summary><div class="row" style="margin-top:8px"><code id="mptok" style="flex:1;word-break:break-all;background:var(--bg2);padding:8px 10px;border-radius:8px;user-select:all;-webkit-user-select:all">${mpTok()}</code><button class="btn" type="button" data-act="mpcopy">Kopiraj</button></div><div class="row" style="margin-top:10px"><input id="mpkod" placeholder="Moj kod s drugog uređaja" autocomplete="off" style="flex:1"><button class="btn" type="button" data-act="mpload">Učitaj</button></div><p class="small muted" style="margin:10px 0 4px">Ako je na ovom uređaju greškom učitana tuđa karijera, odjavi uređaj i napravi svoju.</p><button class="btn" type="button" data-act="mpodjava">Odjavi ovaj uređaj</button></details><p id="mpmsg" class="small" style="margin:6px 0 0">${esc(MP.msg)}</p></section>`}`;
}
async function mpAct(k,v){
 MP.msg='';
 try{
  if(k==='mpizazovi'){const [id,tip]=String(v).split(':');await api('izazovi',{za:+id,tip:tip||'MEC'})}
  else if(k==='mpotkazi')await api('otkazi',{izazov:+v});
  else if(k==='mpda'){const z=((MP.lobby&&MP.lobby.zaMene)||[]).find(x=>x.id===+v);const d=await api('odgovor',{izazov:+v,da:'D'});if(d.duel){MP.closed.delete(d.duel);igraOpen(d.duel,z&&z.tip)}}
  else if(k==='mpne')await api('odgovor',{izazov:+v,da:'N'});
  else if(k==='mpduel'){const [id,tip]=String(v).split(':');MP.closed.delete(+id);igraOpen(+id,tip);return}
  else if(k==='mpcopy'){MP.msg=(await mpCopy(mpTok()))?'Kod je kopiran.':'Kopiranje nije uspjelo. Kod je označen, kopiraj ga ručno (Ctrl+C ili dugo pritisni).';const m=$('#mpmsg');if(m)m.textContent=MP.msg;return}
  else if(k==='mpodjava'){
   if(FK_SA()&&MP.nalog){if(!confirm('Odjaviti se? Karijera ostaje sačuvana na tvom nalogu i vraćaš je prijavom.'))return;await mpSyncNow()}
   else if(!confirm(FK_SA()?'Na ovom uređaju nisi prijavljen nalogom. Odjava briše karijeru s ovog uređaja i ne može se vratiti. Nastaviti?':'Odjaviti ovaj uređaj? Karijera s ovog uređaja se briše ovdje (ostaje na serveru pod starim kodom). Zatim praviš novu karijeru sa svojim kodom.'))return;
   try{localStorage.removeItem(MPK);localStorage.removeItem(KEY)}catch(e){}location.reload();return}
  else if(k==='mpreg'||k==='mplogin'){
   const ime=(($('#mpime')||{}).value||'').trim(),lozinka=($('#mploz')||{}).value||'';
   const say=t=>{MP.msg=t;const m=$('#mpmsg');if(m)m.textContent=t};
   if(!ime||!lozinka){say('Unesi ime i lozinku.');return}
   if(k==='mpreg'){say('Pravim nalog…');MP.lastSync=null;await mpSyncNow();const d=await api('registracija',{ime,lozinka});MP.nalog=d.ime;MP.msg='Nalog '+d.ime+' je napravljen. Karijera je sačuvana.';render();return}
   say('Prijava…');const d=await api('login',{ime,lozinka});
   if(S&&d.token!==mpTok()&&!confirm('Prijava kao '+d.ime+' zamjenjuje karijeru na ovom uređaju karijerom tog naloga. Nastaviti?')){say('');return}
   MP.tok=d.token;try{localStorage.setItem(MPK,d.token)}catch(e){}MP.reg=false;MP.lobby=null;MP.nalog=d.ime;MP.lastSync=null;
   if(d.k&&d.k.v===1){S=d.k;S.confirm=null;S.tab='home';try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}settle()}
   else{S=null;try{localStorage.removeItem(KEY)}catch(e){}}
   MP.msg='';render();mpTick();return}
  else if(k==='mpload'){
   const kod=(($('#mpkod')||{}).value||'').trim();if(kod.length<16){MP.msg='Unesi ispravan kod.';const m=$('#mpmsg');if(m)m.textContent=MP.msg;return}
   if(kod===mpTok()){MP.msg='To je već kod ovog uređaja.';const m=$('#mpmsg');if(m)m.textContent=MP.msg;return}
   if(!confirm('Učitavanje koda zamjenjuje karijeru na ovom uređaju karijerom vlasnika koda. Za igru s prijateljem kod NE treba, izazovi ga u listi Online. Nastaviti?'))return;
   const d=await api('ucitaj',{kod});
   if(!d.k||d.k.v!==1)throw new Error('Spremljena karijera nije ispravna.');
   MP.tok=kod;try{localStorage.setItem(MPK,kod)}catch(e){}MP.reg=false;MP.lobby=null;
   S=d.k;S.confirm=null;S.tab='home';try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
   settle();render();mpTick();return;
  }
  MP.err=null;
 }catch(e){if(k==='mpload'||k==='mpreg'||k==='mplogin'){MP.msg=e.message;const m=$('#mpmsg');if(m)m.textContent=MP.msg;return}MP.err=e.message}
 mpTick();
}

function igraOpen(id,tip){if(tip==='M3D'||tip==='M3T')m3Open(id);else if(tip==='MEC')mecOpen(id);else duelOpen(id)}
/* --- duel --- */
function duelOpen(id){
 if(MP.duel&&MP.duel.id===id)return;
 duelClose();
 const el=document.createElement('div');el.id='duel';
 el.innerHTML=`<div class="sb" id="dsb"><div class="sbl">Učitavanje duela…</div></div><div class="dmid"><div id="dban" class="dban"></div><div id="dact"></div></div><div class="low"><div class="row" style="justify-content:space-between;margin-bottom:4px"><b class="cond" style="font-size:20px">Tok duela</b><button class="btn" data-dk="quit" id="dquit">Predaj duel</button></div><ul class="feed" id="dlog"></ul></div>`;
 document.body.appendChild(el);
 MP.duel={id,el,st:null,phase:'',key:'',seen:-1,applied:false,reward:'',t:null,err:null};
 el.addEventListener('click',duelClick);
 duelPoll();
}
function duelClose(){const D=MP.duel;if(!D)return;clearTimeout(D.t);D.el.remove();MP.duel=null;mgHit=null}
async function duelPoll(){
 const D=MP.duel;if(!D)return;clearTimeout(D.t);
 try{const st=await api('duel_stanje',{duel:D.id});if(MP.duel!==D)return;D.st=st;D.err=null}
 catch(e){if(MP.duel!==D)return;D.err=e.message}
 duelDraw();
 if(MP.duel===D&&(!D.st||D.st.status==='IGRA'))D.t=setTimeout(duelPoll,900);
}
function duelOutcome(st,r){
 const P=[null,st.p1,st.p2],nap=P[r.nap],odb=P[3-r.nap],mine=r.nap===st.ja;
 if(r.ishod==='GOL')return {t:`GOOOL! ${esc(nap.n)} pogađa (${AKC[r.akc].toLowerCase()})`,c:mine?'g':'r'};
 if(r.ishod==='PROMASAJ')return {t:`${esc(nap.n)} promašuje gol (${AKC[r.akc].toLowerCase()})`,c:mine?'r':'g'};
 return {t:`${esc(odb.n)} zaustavlja ${AKC[r.akc].toLowerCase()}${r.anti===r.akc?', pročitao je akciju!':''}`,c:mine?'r':'g'};
}
function duelDraw(){
 const D=MP.duel;if(!D)return;const st=D.st,el=D.el,q=s=>el.querySelector(s);
 if(!st){q('#dact').innerHTML=`<p class="${D.err?'':'muted'}" style="${D.err?'color:var(--red)':''}">${esc(D.err||'Učitavanje…')}</p><button class="btn" data-dk="close">Zatvori</button>`;return}
 const me=st.ja,P=[null,st.p1,st.p2],mineP=P[me],opP=P[3-me],igra=st.status==='IGRA',runde=st.runde||[];
 q('#dsb').innerHTML=`<div class="tn">${jersey(st.p1.d1,st.p1.d2,st.p1.ovr,30)}<span>${esc(st.p1.n)}${me===1?' (ti)':''}</span></div><div class="sc"><span>${st.g1} : ${st.g2}</span><small>${igra?(st.runda<=6?'Runda '+st.runda+' od 6':'Produžeci · runda '+st.runda):st.status==='KRAJ'?'Kraj':'Prekinuto'}</small></div><div class="tn"><span>${esc(st.p2.n)}${me===2?' (ti)':''}</span>${jersey(st.p2.d1,st.p2.d2,st.p2.ovr,30)}</div><div class="sbl">Online duel · ${[1,2].map(i=>`<span class="dots">${runde.filter(r=>r.nap===i).map(r=>`<i class="${r.ishod==='GOL'?'g':'x'}"></i>`).join('')}</span>`).join(' · ')}</div>`;
 if(runde.length>D.seen){
  const ban=q('#dban');
  if(D.seen>=0&&runde.length){const o=duelOutcome(st,runde[runde.length-1]);ban.className='dban';void ban.offsetWidth;ban.className='dban on '+o.c;ban.innerHTML=o.t}
  D.seen=runde.length;
  q('#dlog').innerHTML=runde.slice().reverse().map(r=>{const o=duelOutcome(st,r);return `<li class="${o.c==='g'?'me':'go'}"><b>R${r.r}</b><span>${o.t}<span class="small muted"> · tajming ${r.qn} protiv ${r.qo}</span></span></li>`}).join('');
 }
 q('#dquit').hidden=!igra;
 const key=[st.status,st.runda,st.poslao,D.phase].join('|');
 const cnt=q('#dcnt');if(cnt)cnt.textContent=st.preostalo+' s';
 if(D.phase==='mg'||key===D.key)return;
 D.key=key;const box=q('#dact');
 if(!igra){
  if(!D.applied&&S&&st.status==='KRAJ'){
   D.applied=true;S.mpd=S.mpd||[];
   if(!S.mpd.includes(st.id)){
    S.mpd.push(st.id);if(S.mpd.length>60)S.mpd.shift();
    const res=`${st.p1.n} ${st.g1} : ${st.g2} ${st.p2.n}`;
    if(st.pobj===me){const m=Math.max(500,Math.round((S.sal||0)*.5/50)*50);S.money+=m;S.p.rep=cl(S.p.rep+1.5,0,100);D.reward=`Nagrada: ${eur(m)} i +1,5 reputacije.`;news(`Online duel: pobjeda protiv igrača ${opP.n} (${res}).`)}
    else if(st.pobj===0){S.p.rep=cl(S.p.rep+.5,0,100);D.reward='Nagrada: +0,5 reputacije.';news(`Online duel protiv igrača ${opP.n} završen neriješeno (${res}).`)}
    else news(`Online duel: poraz od igrača ${opP.n} (${res}).`);
    checkAch();save();
   }
  }
  const ed=me===1?st.e1d:st.e2d,win=st.pobj===me,dr=st.pobj===0;
  box.innerHTML=`<div class="mg sum"><h3>${st.status==='PREKINUT'?'Duel je prekinut':win?'Pobjeda!':dr?'Neriješeno':'Poraz'}</h3><p style="margin:4px 0 8px;font-weight:600">${esc(st.p1.n)} ${st.g1} : ${st.g2} ${esc(st.p2.n)}</p>${ed!=null?`<p class="small" style="margin:0">Elo ${ed>=0?'+':''}${ed}</p>`:''}${D.reward?`<p class="small" style="color:var(--acc);font-weight:700;margin:4px 0 0">${D.reward}</p>`:''}<button class="btn pri" data-dk="close" style="margin-top:10px">Nazad u karijeru</button></div>`;
  return;
 }
 if(st.poslao==='D'){box.innerHTML=`<div class="mg"><h3>Čeka se protivnik</h3><p class="small muted" style="margin:2px 0">${esc(opP.n)} igra svoj potez. Preostalo vrijeme: <b id="dcnt" class="cnt">${st.preostalo} s</b></p></div>`;return}
 const att=st.nap===me,a=mineP.a;
 box.innerHTML=`<div class="mg"><h3>${att?'Ti napadaš!':esc(opP.n)+' napada!'}</h3><p class="small muted" style="margin:2px 0">${att?'Izaberi akciju. Ako branilac pogodi koju si izabrao, teže je dati gol.':'Pogodi koju akciju sprema i lakše ćeš je zaustaviti.'} Vrijeme: <b id="dcnt" class="cnt">${st.preostalo} s</b>${st.protivnik==='D'?' · protivnik je već odigrao':''}</p><div class="picks">${Object.keys(AKC).map(k=>`<button class="btn" data-dk="pick" data-v="${k}"><span>${att?AKC[k]:'Brani: '+AKC[k].toLowerCase()}</span><small>${att?AKC_I[k]:'Tvoja snaga'} · ${Math.round(att?vAtt(a,k):vDef(a,k))}</small></button>`).join('')}</div></div>`;
}
function duelBar(title,val,oppVal){
 return new Promise(res=>{
  const D=MP.duel,box=D.el.querySelector('#dact'),w=cl(8+val*.22,10,32),left=R(6,94-w),period=cl(1.2-(oppVal-50)*.011,.55,1.25)*1000;
  box.innerHTML=`<div class="mg"><h3>${title}</h3><p class="small muted" style="margin:2px 0">Zaustavi iglu u zelenoj zoni. Sredina zone je savršen tajming. Razmaknica ili dugme.</p><div class="bar"><div class="zone" style="left:${left}%;width:${w}%"></div><div class="needle" id="dndl"></div></div><button class="btn pri" id="dhit">Sad!</button></div>`;
  const t0=performance.now();let pos=0,done=false,raf;
  const loop=t=>{const ph=((t-t0)/period)%2;pos=(ph<1?ph:2-ph)*100;const n=box.querySelector('#dndl');if(n)n.style.left=pos+'%';if(t-t0>6000)fin();else raf=requestAnimationFrame(loop)};
  const fin=()=>{if(done)return;done=true;cancelAnimationFrame(raf);mgHit=null;const c=left+w/2,dist=Math.abs(pos-c),q=dist<=w/2?50+50*(1-dist/(w/2)):Math.max(0,45-(dist-w/2)*3);const hb=box.querySelector('#dhit');if(hb){hb.disabled=true;hb.textContent=q>=85?'Savršeno!':q>=50?'Dobro!':'Promašaj'}setTimeout(()=>res(Math.round(q)),450)};
  mgHit=fin;box.querySelector('#dhit').onclick=fin;raf=requestAnimationFrame(loop);
 });
}
async function duelPick(v){
 const D=MP.duel,st=D&&D.st;if(!st||D.phase)return;
 D.phase='mg';
 const me=st.ja,att=st.nap===me,mine=(me===1?st.p1:st.p2).a,opp=(me===1?st.p2:st.p1).a;
 const q=await duelBar(att?AKC[v]+'!':'Brani: '+AKC[v].toLowerCase(),att?vAtt(mine,v):vDef(mine,v),att?vDef(opp,v):vAtt(opp,v));
 if(MP.duel!==D)return;
 try{D.st=await api('potez',{duel:D.id,runda:st.runda,izbor:v,q})}catch(e){D.err=e.message}
 D.phase='';D.key='';duelDraw();duelPoll();
}
async function duelQuit(){
 const D=MP.duel;if(!D||!D.st||D.st.status!=='IGRA')return;
 if(!confirm('Sigurno predaješ duel? Računa se kao poraz.'))return;
 try{D.st=await api('predaja',{duel:D.id})}catch(e){D.err=e.message}
 D.key='';duelDraw();
}
function duelClick(e){
 const b=e.target.closest('[data-dk]');if(!b||b.disabled)return;
 const k=b.dataset.dk,D=MP.duel;if(!D)return;
 if(k==='pick')duelPick(b.dataset.v);
 else if(k==='quit')duelQuit();
 else if(k==='close'){MP.closed.add(D.id);duelClose();if(S){S.tab='mp';render()}}
}

/* ================= UTAKMICA 1 NA 1 UZIVO =================
   Domacin (igrac 1) vrti fiziku i salje stanje; gost salje svoj ulaz.
   Relej: WebSocket server na Renderu (fudbal_relej), ~30 puta u sekundi. Ako relej nije dostupan
   ili protivnik nije spojen na njega, ide kroz APEX On-Demand proces (FK_MP.mec) kao ranije. */
const MW=105,MH=68,GH=MH/2,GW=7.32,MEC_LEN=180,PHS=['wait','cd','play','goal','end'];
const KEEPC=['#ff9f1c','#b07cff'];
let MEC=null;
const r2=v=>Math.round(v*100)/100;
const msleep=ms=>new Promise(r=>setTimeout(r,ms));

function mecCall(payload){
 return new Promise((res,rej)=>{
  apex.server.process('FK_API',{x01:'mec',x02:mpTok(),x03:String(MEC.id),x04:payload},{dataType:'json'})
   .then(d=>{if(d&&d.err)rej(new Error(d.err));else res(d)},(x,s,e)=>rej(new Error(s==='parsererror'?'Sesija je istekla. Osvježi stranicu.':(e||s||'Greška veze'))));
 });
}

/* ---------- simulacija (samo domacin) ---------- */
function mkP(i,a){return {i,a,x:MW/2+(i?9:-9),y:GH,vx:0,vy:0,fx:i?-1:1,fy:0,st:1,tk:0,tkd:false,tkok:false,stun:0}}
function mkGame(a1,a2){return {ph:'wait',pt:0,tl:MEC_LEN,g:[0,0],P:[mkP(0,a1),mkP(1,a2)],b:{x:MW/2,y:GH,vx:0,vy:0,o:-1,lk:-1,kt:0,shot:0},K:[{y:GH,hold:0,sv:-1},{y:GH,hold:0,sv:-1}],ev:0,et:'',conc:-1,lap:[0,0],lar:[0,0],po:[false,false],paused:false}}
function kickoff(G){
 const b=G.b;Object.assign(b,{x:MW/2,y:GH,vx:0,vy:0,o:-1,lk:-1,kt:0});
 G.P.forEach(p=>Object.assign(p,{x:MW/2+(p.i?9:-9),y:GH,vx:0,vy:0,fx:p.i?-1:1,fy:0,tk:0,stun:0}));
 if(G.conc>=0){const p=G.P[G.conc];p.x=MW/2+(p.i?1.6:-1.6)}
 G.K.forEach(k=>{k.y=GH;k.hold=0});
}
function shoot(G,i,pw){
 const p=G.P[i],a=p.a,b=G.b;
 const err=(1.05-a.sho/100)*.2*(.4+pw)*(Math.random()*2-1);
 const ang=Math.atan2(p.fy,p.fx)+err,sp=11+pw*(14+a.sho*.14);
 b.o=-1;b.x=p.x+p.fx*1.05;b.y=p.y+p.fy*1.05;b.vx=Math.cos(ang)*sp+p.vx*.2;b.vy=Math.sin(ang)*sp+p.vy*.2;
 b.lk=i;b.kt=.25;b.shot++;G.ev++;G.et='shot';
}
function stepGame(G,dt,I){
 if(G.ph==='wait'||G.ph==='end'||G.paused)return;
 G.pt+=dt;
 if(G.ph==='cd'){if(G.pt>=3){G.ph='play';G.pt=0}return}
 if(G.ph==='goal'){if(G.pt>=2.4){kickoff(G);G.ph='play';G.pt=0}return}
 G.tl-=dt;if(G.tl<=0){G.tl=0;G.ph='end';G.pt=0;G.ev++;G.et='end';return}
 const b=G.b,P=G.P;
 // ulaz: pritisak (ap) bez lopte = start, pustanje (ar) s loptom = sut
 for(let i=0;i<2;i++){
  const p=P[i],inp=I[i]||{};
  if((inp.ap|0)>G.lap[i]){G.lap[i]=inp.ap|0;G.po[i]=b.o===i;if(b.o!==i&&p.tk<=0&&p.stun<=0){p.tk=.3;p.tkd=false;p.tkok=false}}
  if((inp.ar|0)>G.lar[i]){G.lar[i]=inp.ar|0;if(b.o===i&&G.po[i])shoot(G,i,cl(+inp.pw||0,0,1))}
 }
 for(let i=0;i<2;i++){
  const p=P[i],q=P[1-i],a=p.a,inp=I[i]||{};
  let mx=+inp.mx||0,my=+inp.my||0;const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
  if(p.stun>0){p.stun-=dt;mx=my=0}
  const mm=Math.hypot(mx,my);
  if(mm>.2&&p.tk<=0){p.fx=mx/mm;p.fy=my/mm}
  const spr=inp.sp&&p.st>.05&&mm>.2;p.st=cl(p.st+(spr?-.2:.09)*dt,0,1);
  if(p.tk>0){
   p.tk-=dt;p.vx=p.fx*13;p.vy=p.fy*13;
   if(!p.tkd&&b.o===q.i&&Math.hypot(b.x-p.x,b.y-p.y)<1.6){p.tkd=true;if(Math.random()<cl(.5+(a.def-q.a.dri)*.01,.2,.85)){p.tkok=true;b.o=-1;b.vx=p.fx*8+q.vx*.3;b.vy=p.fy*8+q.vy*.3;b.lk=-1;b.kt=0;q.stun=.45;G.ev++;G.et='tk'+i}}
   if(p.tk<=0&&!p.tkok)p.stun=.45;
  }else{
   const sp=(6.2+a.pac*.05)*(spr?1.28:1)*(b.o===i?.86+a.dri*.0018:1);
   const k=Math.min(1,dt*7);p.vx+=(mx*sp-p.vx)*k;p.vy+=(my*sp-p.vy)*k;
  }
  p.x=cl(p.x+p.vx*dt,.6,MW-.6);p.y=cl(p.y+p.vy*dt,.6,MH-.6);
 }
 {const p=P[0],q=P[1],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<1.3&&d>1e-4){const o=(1.3-d)/2;p.x-=dx/d*o;p.y-=dy/d*o;q.x+=dx/d*o;q.y+=dy/d*o}}
 // lopta
 if(b.o>=0){
  const p=P[b.o],q=P[1-b.o],k=Math.min(1,dt*18);
  b.x+=(p.x+p.fx*.85-b.x)*k;b.y+=(p.y+p.fy*.85-b.y)*k;b.vx=p.vx;b.vy=p.vy;
  if(q.stun<=0&&q.tk<=0&&Math.hypot(b.x-q.x,b.y-q.y)<.95&&Math.random()<dt*1.4*q.a.def/(q.a.def+p.a.dri)){b.o=q.i;G.ev++;G.et='tk'+q.i}
 }else{
  b.x+=b.vx*dt;b.y+=b.vy*dt;const f=Math.exp(-.9*dt);b.vx*=f;b.vy*=f;b.kt-=dt;
  if(b.y<.3){b.y=.3;b.vy=Math.abs(b.vy)*.7}else if(b.y>MH-.3){b.y=MH-.3;b.vy=-Math.abs(b.vy)*.7}
  const inGoal=Math.abs(b.y-GH)<GW/2;
  if(b.x<0){if(inGoal)return goal(G,1);b.x=.3;b.vx=Math.abs(b.vx)*.6}
  else if(b.x>MW){if(inGoal)return goal(G,0);b.x=MW-.3;b.vx=-Math.abs(b.vx)*.6}
  let best=-1,bd=1.05;if(b.nk>0)b.nk-=dt;
  for(const p of P){if(p.stun>0||b.nk>0)continue;if(b.lk===p.i&&b.kt>0)continue;const d=Math.hypot(b.x-p.x,b.y-p.y),sp=Math.hypot(b.vx,b.vy);if(d<bd&&(sp<22||Math.random()<.3)){bd=d;best=p.i}}
  if(best>=0){b.o=best;b.lk=-1}
 }
 // golmani
 for(let i=0;i<2;i++){
  const K=G.K[i],kx=i?MW-1:1;
  if(K.hold>0){K.hold-=dt;b.o=-1;b.x=kx+(i?-.9:.9);b.y=K.y;b.vx=b.vy=0;
   if(K.hold<=0){b.vx=(i?-1:1)*R(19,25);b.vy=R(-11,11);b.lk=-1;b.kt=0;b.nk=.45;K.cd=1.5}continue}
  if(K.cd>0){K.cd-=dt;continue}
  const ty=cl(GH+(b.y-GH)*.65,GH-GW/2+.4,GH+GW/2-.4);K.y+=cl(ty-K.y,-5.6*dt,5.6*dt);
  const dx=Math.abs(b.x-kx),dy=Math.abs(b.y-K.y);
  if(b.o>=0){if(dx<1.1&&dy<1.2){K.hold=1;b.o=-1;G.ev++;G.et='kh'+i}}
  else if(dx<1.25&&dy<1.5&&K.sv!==b.shot){
   K.sv=b.shot;const sp=Math.hypot(b.vx,b.vy);
   if(Math.random()<cl(1.25-sp/32,.2,.95)){if(sp<14)K.hold=1;else{b.vx=-b.vx*.35;b.vy=R(-1,1)*10;b.lk=-1}G.ev++;G.et='sv'+i}
  }
 }
}
function goal(G,s){G.g[s]++;G.conc=1-s;G.ph='goal';G.pt=0;G.ev++;G.et='g'+s;G.b.vx*=.2;G.b.vy*=.2}
function pack(G){
 const b=G.b,P=G.P;
 return [PHS.indexOf(G.ph),r2(G.pt),r2(G.tl),G.g[0],G.g[1],
  ...P.flatMap(p=>[r2(p.x),r2(p.y),r2(p.vx),r2(p.vy),r2(p.fx),r2(p.fy),r2(p.st),p.tk>0?1:0,p.stun>0?1:0]),
  r2(b.x),r2(b.y),r2(b.vx),r2(b.vy),b.o,r2(G.K[0].y),r2(G.K[1].y),G.ev,G.et,G.paused?1:0];
}
function unpack(d){
 let j=5;const P=[0,1].map(i=>{const p={i,x:d[j],y:d[j+1],vx:d[j+2],vy:d[j+3],fx:d[j+4],fy:d[j+5],st:d[j+6],tk:d[j+7],stun:d[j+8]};j+=9;return p});
 const b={x:d[j],y:d[j+1],vx:d[j+2],vy:d[j+3],o:d[j+4]};
 return {ph:PHS[d[0]]||'wait',pt:d[1],tl:d[2],g:[d[3],d[4]],P,b,K:[{y:d[j+5]},{y:d[j+6]}],ev:d[j+7],et:d[j+8],paused:!!d[j+9]};
}

/* ---------- otvaranje / zatvaranje ---------- */
async function mecOpen(id){
 if(MEC&&MEC.id===id)return;
 if(MEC)mecClose();
 const el=document.createElement('div');el.id='mec';
 el.innerHTML=`<canvas id="mcv"></canvas><div class="mhud"><div class="mt" id="mt0"></div><div class="msc"><b id="msc">0 : 0</b><small id="mtm">3:00</small></div><div class="mt r" id="mt1"></div><button class="btn mx" data-mk="quit" title="Predaj utakmicu">Predaj</button></div><div id="mmsg" class="mmsg">Povezivanje…</div><div class="mbars"><div>Šut<i id="mpow"></i></div><div>Kondicija<i id="msta"></i></div></div><div id="mjoy" class="mjoy"><span></span></div><div class="mbtns"><button id="mbS" class="mb" type="button">Sprint</button><button id="mbA" class="mb a" type="button">Šut<small>start</small></button></div><div class="mhelp">Kretanje: strelice ili WASD · Šut: drži razmaknicu (duže = jače) · Start bez lopte: razmaknica · Sprint: Shift</div><div id="mend" class="mend" hidden></div>`;
 document.body.appendChild(el);
 if(matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0||'ontouchstart' in window)el.classList.add('touch');else el.addEventListener('touchstart',()=>el.classList.add('touch'),{passive:true,once:true});
 MEC={id,el,cv:el.querySelector('#mcv'),side:0,host:false,st:null,G:null,tgt:null,disp:null,remote:null,age:99,rt:0,open:true,ended:false,applied:false,raf:0,lastT:0,acc:0,
  inp:{mx:0,my:0,sp:0,ap:0,ar:0,pw:0},ch:0,chT:0,keys:{},joy:null,lastEv:-1,msgT:0,netErr:'',portrait:false,lastNet:0,endSent:false};
 mecBind();
 try{
  const st=await api('duel_stanje',{duel:id});
  if(!MEC||MEC.id!==id)return;
  MEC.st=st;MEC.side=st.ja-1;MEC.host=st.ja===1;
  MEC.names=[st.p1.n,st.p2.n];MEC.kit=[[st.p1.d1,st.p1.d2],[st.p2.d1,st.p2.d2]];
  if(MEC.kit[0][0]===MEC.kit[1][0])MEC.kit[1]=[MEC.kit[1][1],MEC.kit[1][0]];
  if(MEC.kit[0][0]===MEC.kit[1][0])MEC.kit[1]=['#f2f2f2','#222222'];
  const me=MEC.side,mt=i=>`${jersey(MEC.kit[i][0],MEC.kit[i][1],[st.p1,st.p2][i].ovr,26)}<span>${esc(MEC.names[i])}${i===me?' (ti)':''}</span>`;
  el.querySelector('#mt0').innerHTML=mt(0);el.querySelector('#mt1').innerHTML=mt(1);
  if(st.status!=='IGRA'){mecShowEnd(st);return}
  if(MEC.host)MEC.G=mkGame(st.p1.a,st.p2.a);
  mecNet();
  MEC.lastT=performance.now();MEC.raf=requestAnimationFrame(mecFrame);
 }catch(e){mecMsg(esc(e.message),'',true);mecShowEnd(null,e.message)}
}
function mecClose(){
 if(!MEC)return;MEC.open=false;relClose(MEC);cancelAnimationFrame(MEC.raf);
 removeEventListener('keydown',mecKey,true);removeEventListener('keyup',mecKey,true);removeEventListener('resize',mecResize);
 if(MEC.onMsg)removeEventListener('message',MEC.onMsg);
 MEC.el.remove();MEC=null;
}
function mecMsg(t,sub,stay){const m=MEC&&MEC.el.querySelector('#mmsg');if(!m)return;m.innerHTML=t+(sub?`<small>${sub}</small>`:'');m.hidden=!t;MEC.msgT=stay?1e12:performance.now()+1600}

/* ---------- mreza ---------- */
// podaci protivnika: d = objekat/niz, raw = isti podaci kao JSON tekst (za 3D iframe)
function mecRecv(M,d,raw){
 if(M.d3){if(d!=null&&M.fr&&M.fr.contentWindow)M.fr.contentWindow.postMessage({type:M.host?'m3d-in':'m3d-snap',d:raw!=null?raw:JSON.stringify(d)},'*')}
 else if(M.host){M.remote=d&&typeof d==='object'&&!Array.isArray(d)?d:null}
 else if(Array.isArray(d)){const t=unpack(d);M.tgt=t;M.tgtT=performance.now();if(!M.disp)M.disp=JSON.parse(JSON.stringify(t))}
}
// WebSocket relej na Renderu
function relOpen(M){
 const st=M.st||{};
 if(!st.relej||!st.rk||!window.WebSocket||M.rel)return;
 const R=M.rel={ws:null,on:false,peer:false,lastD:0,tries:0,t:null,pt:null,rt:0,flushT:0,sent:null,sentT:0};
 const conn=()=>{
  if(MEC!==M||!M.open||M.ended)return;
  let ws;try{ws=new WebSocket(String(st.relej).replace(/\/+$/,'')+'/?duel='+M.id+'&k='+encodeURIComponent(st.rk)+'&s='+(M.side+1))}catch(e){return}
  R.ws=ws;
  ws.onopen=()=>{R.on=true;R.tries=0;clearInterval(R.pt);R.pt=setInterval(()=>{if(ws.readyState===1)ws.send('p'+performance.now())},1000)};
  ws.onmessage=e=>{
   if(MEC!==M)return;const m=String(e.data),c=m[0];
   if(c==='d'){R.lastD=performance.now();let d=null;try{d=JSON.parse(m.slice(1))}catch(x){return}mecRecv(M,d,m.slice(1))}
   else if(c==='o'){R.peer=m[1]==='1';if(R.peer)R.lastD=performance.now()}
   else if(c==='P'){const now=performance.now(),v=now-(+m.slice(1));R.rt=R.rt?R.rt*.7+v*.3:v;
    // ping prolazi kroz isti red kao podaci: veliki ping = zagusen red na serveru, nova veza ga prazni
    if(v>1000&&now-R.flushT>5000){R.flushT=now;R.rt=0;try{ws.close()}catch(x){}}}
   else if(c==='k'){if(!M.ended&&!M.endSent)mecServerEnd()}
  };
  ws.onclose=()=>{if(R.ws!==ws)return;R.on=false;R.peer=false;clearInterval(R.pt);if(MEC===M&&M.open&&!M.ended&&R.tries<20){R.tries++;R.t=setTimeout(conn,Math.min(5000,R.flushT&&performance.now()-R.flushT<1000?100:500*R.tries))}};
  ws.onerror=()=>{};
 };
 conn();
}
function relClose(M){const R=M&&M.rel;if(!R)return;M.rel=null;clearTimeout(R.t);clearInterval(R.pt);R.tries=99;try{R.ws&&R.ws.close()}catch(e){}}
function relKraj(M){const R=M&&M.rel;try{if(R&&R.on&&R.ws.readyState===1)R.ws.send('k')}catch(e){}}
async function mecNet(){
 const M=MEC;
 relOpen(M);
 let hb=0;
 while(MEC===M&&M.open&&!M.ended){
  const t0=performance.now();
  const payload=M.d3?(M.host?(M.snap||'null'):(M.inp3||'null')):M.host?JSON.stringify(pack(M.G)):JSON.stringify(M.inp);
  const R=M.rel;
  if(R&&R.on&&R.peer&&R.ws.readyState===1){
   // brzi put: oba igraca na releju
   // samo novo stanje (ili svakih 250 ms da protivnik zna da smo tu), i nista dok je izlazni red pun
   if((payload!==R.sent&&t0-R.sentT>=30||t0-R.sentT>250)&&R.ws.bufferedAmount<8192){try{R.ws.send('d'+payload);R.sent=payload;R.sentT=t0}catch(e){}}
   M.age=(t0-R.lastD)/1000;M.rt=R.rt;M.netErr='';
   if(M.d3)m3Stat();
   // rijetki poziv u APEX: status utakmice i otkrivanje napustene utakmice
   if(t0-hb>2500){hb=t0;mecCall(payload).then(r=>{if(MEC===M&&r.s!=='IGRA'&&!M.ended&&!M.endSent)mecServerEnd()}).catch(()=>{})}
   await msleep(20);continue;
  }
  try{
   const r=await mecCall(payload);
   if(MEC!==M)return;
   if(!(M.rel&&M.rel.peer)){M.age=+r.a;M.netErr='';mecRecv(M,r.d);if(M.d3)m3Stat()}
   if(r.s!=='IGRA'&&!M.ended){mecServerEnd();return}
  }catch(e){if(MEC!==M)return;M.netErr=e.message}
  const el=performance.now()-t0;M.rt=M.rt?M.rt*.8+el*.2:el;
  await msleep(Math.max(0,45-el));
 }
}
async function mecServerEnd(){
 const M=MEC;if(!M||M.ended)return;M.ended=true;relClose(M);
 for(let i=0;i<6;i++){try{const st=await api('duel_stanje',{duel:M.id});if(MEC!==M)return;if(st.status!=='IGRA'){mecShowEnd(st);return}}catch(e){}await msleep(700)}
 mecShowEnd(null,'Utakmica je prekinuta.');
}
async function mecHostEnd(){
 const M=MEC;if(!M||M.endSent)return;M.endSent=true;
 await msleep(600);
 let st=null;for(let i=0;i<4&&!st;i++){try{st=await api('mec_kraj',{duel:M.id,g1:(M.g3||M.G.g)[0],g2:(M.g3||M.G.g)[1]})}catch(e){await msleep(700)}}
 relKraj(M);relClose(M);
 if(MEC!==M)return;M.ended=true;mecShowEnd(st);
}

/* ---------- glavna petlja ---------- */
function mecFrame(t){
 const M=MEC;if(!M||!M.open)return;
 let dt=Math.min(.1,(t-M.lastT)/1000);M.lastT=t;
 mecReadInput();
 if(M.host&&M.G){
  const G=M.G;
  if(G.ph==='wait'&&M.remote&&M.age<3){G.ph='cd';G.pt=0}
  G.paused=G.ph!=='wait'&&G.ph!=='end'&&M.age>3;
  M.acc+=dt;while(M.acc>=1/60){stepGame(G,1/60,[M.inp,M.remote||{}]);M.acc-=1/60}
  if(G.ph==='end'&&!M.endSent)mecHostEnd();
  M.view=G;
 }else if(M.tgt){
  const T=M.tgt,D=M.disp,age=Math.min(.15,(performance.now()-M.tgtT)/1000),k=1-Math.exp(-dt*16);
  const lerp=(o,n)=>{o.x+=(n.x+(n.vx||0)*age-o.x)*k;o.y+=(n.y+(n.vy||0)*age-o.y)*k};
  D.P.forEach((p,i)=>{lerp(p,T.P[i]);Object.assign(p,{fx:T.P[i].fx,fy:T.P[i].fy,st:T.P[i].st,tk:T.P[i].tk,stun:T.P[i].stun})});
  if(Math.hypot(D.b.x-T.b.x,D.b.y-T.b.y)>6){D.b.x=T.b.x;D.b.y=T.b.y}else lerp(D.b,T.b);
  D.b.o=T.b.o;D.K.forEach((K,i)=>K.y+=(T.K[i].y-K.y)*k);
  Object.assign(D,{ph:T.ph,pt:T.pt,tl:T.tl,g:T.g,ev:T.ev,et:T.et,paused:T.paused});
  M.view=D;
 }
 if(M.view)mecHud(M.view);
 mecDraw();
 M.raf=requestAnimationFrame(mecFrame);
}
function mecHud(V){
 const M=MEC,q=s=>M.el.querySelector(s);
 q('#msc').textContent=`${V.g[0]} : ${V.g[1]}`;
 const s=Math.ceil(V.tl);q('#mtm').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
 const me=M.side,pw=M.ch?Math.min(1,(performance.now()-M.chT)/900):0;
 q('#mpow').style.setProperty('--v',Math.round(pw*100)+'%');
 q('#msta').style.setProperty('--v',Math.round((V.P[me].st||0)*100)+'%');
 if(V.ev!==M.lastEv){
  if(M.lastEv>=0){const e=V.et||'';
   if(e[0]==='g'&&e!=='goal'){const s=+e[1];mecMsg(s===me?'GOOOL!':'Gol protivnika',esc(M.names[s])+' pogađa')}
   else if(e.startsWith('sv'))mecMsg('Odbrana!','');
   else if(e==='end')mecMsg('Kraj utakmice','',true);}
  M.lastEv=V.ev;
 }
 const m=q('#mmsg');let pm=null;
 if(V.ph==='wait')pm=['Čekam protivnika…',M.host?'Utakmica počinje čim se drugi igrač poveže.':'Povezivanje s domaćinom…'];
 else if(V.ph==='cd')pm=[String(Math.max(1,3-Math.floor(V.pt))),'Ti si igrač sa žutim krugom. Napadaš '+(M.portrait?'prema gore':'udesno')+'.'];
 else if(V.ph!=='end'&&(V.paused||M.age>3))pm=['Veza…','Čeka se protivnik ('+Math.round(M.age)+' s)'];
 if(pm){const key=pm.join('|');if(M.pkey!==key){M.pkey=key;mecMsg(pm[0],pm[1],true)}}
 else if(M.pkey){M.pkey=null;if(V.ph!=='end'){m.hidden=true;M.msgT=0}}
 else if(V.ph!=='end'&&performance.now()>M.msgT&&!m.hidden)m.hidden=true;
}

/* ---------- ulaz ---------- */
function mecBind(){
 const M=MEC,el=M.el;
 addEventListener('keydown',mecKey,true);addEventListener('keyup',mecKey,true);addEventListener('resize',mecResize);
 el.addEventListener('click',e=>{const b=e.target.closest('[data-mk]');if(!b)return;if(b.dataset.mk==='quit')mecQuit();else if(b.dataset.mk==='close')mecDone()});
 const A=el.querySelector('#mbA'),Sb=el.querySelector('#mbS');
 const press=on=>{if(!MEC)return;if(on){if(MEC.ch)return;MEC.ch=1;MEC.chT=performance.now();MEC.inp.ap++}else{if(!MEC.ch)return;MEC.ch=0;MEC.inp.pw=r2(Math.min(1,(performance.now()-MEC.chT)/900));MEC.inp.ar++}};
 M.press=press;
 A.addEventListener('pointerdown',e=>{e.preventDefault();A.classList.add('on');A.setPointerCapture(e.pointerId);press(true)});
 A.addEventListener('pointerup',()=>{A.classList.remove('on');press(false)});A.addEventListener('pointercancel',()=>{A.classList.remove('on');press(false)});
 Sb.addEventListener('pointerdown',e=>{e.preventDefault();Sb.classList.add('on');Sb.setPointerCapture(e.pointerId);MEC.keys.touchSprint=1});
 const sOff=()=>{Sb.classList.remove('on');if(MEC)MEC.keys.touchSprint=0};Sb.addEventListener('pointerup',sOff);Sb.addEventListener('pointercancel',sOff);
 const joy=el.querySelector('#mjoy'),knob=joy.querySelector('span');
 M.cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.clientX>innerWidth*.55||MEC.joy)return;MEC.joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};joy.style.left=(e.clientX-65)+'px';joy.style.top=(e.clientY-65)+'px';joy.style.bottom='auto';knob.style.transform='';M.cv.setPointerCapture(e.pointerId)});
 M.cv.addEventListener('pointermove',e=>{const J=MEC&&MEC.joy;if(!J||J.id!==e.pointerId)return;let dx=e.clientX-J.x,dy=e.clientY-J.y;const d=Math.hypot(dx,dy),mx=50;if(d>mx){dx*=mx/d;dy*=mx/d}J.dx=dx/mx;J.dy=dy/mx;knob.style.transform=`translate(${dx}px,${dy}px)`});
 const jEnd=e=>{const J=MEC&&MEC.joy;if(!J||J.id!==e.pointerId)return;MEC.joy=null;knob.style.transform='';joy.style.left='';joy.style.top='';joy.style.bottom=''};
 M.cv.addEventListener('pointerup',jEnd);M.cv.addEventListener('pointercancel',jEnd);
 mecResize();
}
function mecKey(e){
 if(!MEC)return;const k=e.code,down=e.type==='keydown';
 const map={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ShiftLeft:'sp',ShiftRight:'sp',KeyL:'sp'};
 if(map[k]){MEC.keys[map[k]]=down;e.preventDefault();e.stopPropagation();return}
 if(k==='Space'||k==='KeyJ'||k==='KeyK'){e.preventDefault();e.stopPropagation();if(e.repeat)return;MEC.press(down)}
}
function mecReadInput(){
 const M=MEC,K=M.keys;let sx=(K.r?1:0)-(K.l?1:0),sy=(K.d?1:0)-(K.u?1:0);
 if(M.joy){sx=M.joy.dx;sy=M.joy.dy}
 const m=Math.hypot(sx,sy);if(m>1){sx/=m;sy/=m}
 // ekran -> svijet (portret je zarotiran, gost je okrenut za 180 stepeni)
 let wx=M.portrait?-sy:sx,wy=M.portrait?sx:sy;if(M.side===1){wx=-wx;wy=-wy}
 M.inp.mx=r2(wx);M.inp.my=r2(wy);M.inp.sp=(K.sp||K.touchSprint||(M.joy&&m>.7))?1:0;
}

/* ---------- crtanje ---------- */
function mecResize(){
 const M=MEC;if(!M)return;const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;
 M.cv.width=Math.round(W*dpr);M.cv.height=Math.round(H*dpr);M.dpr=dpr;M.portrait=H>W*1.05;
}
function mecDraw(){
 const M=MEC,c=M.cv.getContext('2d'),dpr=M.dpr,W=M.cv.width/dpr,H=M.cv.height/dpr,V=M.view;
 c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#0b2a18';c.fillRect(0,0,W,H);
 const top=50,bot=M.portrait?0:24,AH=H-top-bot;
 // os napada (duzina terena) i poprecna os na ekranu
 const along=M.portrait?AH:W,cross=M.portrait?W:AH;
 const fit=Math.min(along/(MW+6),cross/(MH+6));
 const s=Math.max(fit,Math.min(along/52,cross/44));
 const visA=along/s,visC=cross/s;
 // kamera prati loptu i tvog igraca
 if(V){const me=V.P[M.side],tx=V.b.x*.65+me.x*.35,ty=V.b.y*.65+me.y*.35;
  const clx=visA>=MW+6?MW/2:cl(tx,visA/2-3,MW-visA/2+3),cly=visC>=MH+6?GH:cl(ty,visC/2-3,MH-visC/2+3);
  if(!M.cam)M.cam={x:clx,y:cly};M.cam.x+=(clx-M.cam.x)*.12;M.cam.y+=(cly-M.cam.y)*.12}
 const cam=M.cam||{x:MW/2,y:GH};
 const xf=()=>{c.scale(s,s);if(M.portrait)c.rotate(-Math.PI/2);if(M.side===1)c.rotate(Math.PI)};
 c.translate(W/2,top+AH/2);xf();c.translate(-cam.x,-cam.y);
 // teren
 for(let i=0;i<10;i++){c.fillStyle=i%2?'#1f7a45':'#228550';c.fillRect(i*MW/10,0,MW/10,MH)}
 c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=.25;
 c.strokeRect(0,0,MW,MH);c.beginPath();c.moveTo(MW/2,0);c.lineTo(MW/2,MH);c.stroke();
 c.beginPath();c.arc(MW/2,GH,9.15,0,7);c.stroke();
 [[0,1],[MW,-1]].forEach(([x,d])=>{c.strokeRect(Math.min(x,x+d*16.5),GH-20.15,16.5,40.3);c.strokeRect(Math.min(x,x+d*5.5),GH-9.15,5.5,18.3);c.fillStyle='#fff';c.beginPath();c.arc(x+d*11,GH,.3,0,7);c.fill()});
 c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-2,GH-GW/2,2,GW);c.fillRect(MW,GH-GW/2,2,GW);
 c.strokeStyle='#fff';c.lineWidth=.35;c.strokeRect(-2,GH-GW/2,2,GW);c.strokeRect(MW,GH-GW/2,2,GW);
 if(!V){c.setTransform(1,0,0,1,0,0);return}
 const labels=[];
 const tp=(x,y)=>c.getTransform().transformPoint(new DOMPoint(x,y));
 V.K.forEach((K,i)=>{const x=i?MW-1:1;c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(x+.15,K.y+.25,.85,0,7);c.fill();c.fillStyle=KEEPC[i];c.strokeStyle='#111';c.lineWidth=.15;c.beginPath();c.arc(x,K.y,.85,0,7);c.fill();c.stroke()});
 V.P.forEach((p,i)=>{
  const [c1,c2]=M.kit[i];
  c.globalAlpha=p.stun?.55:1;
  c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.arc(p.x+.2,p.y+.3,.95,0,7);c.fill();
  if(i===M.side){c.strokeStyle='#ffd23f';c.lineWidth=.22;c.setLineDash([.6,.4]);c.beginPath();c.arc(p.x,p.y,1.55,0,7);c.stroke();c.setLineDash([])}
  c.fillStyle=c1;c.strokeStyle=c2;c.lineWidth=.35;c.beginPath();c.arc(p.x,p.y,.95,0,7);c.fill();c.stroke();
  c.strokeStyle=c2;c.lineWidth=.3;c.beginPath();c.moveTo(p.x+p.fx*.5,p.y+p.fy*.5);c.lineTo(p.x+p.fx*1.35,p.y+p.fy*1.35);c.stroke();
  c.globalAlpha=1;
  const q=tp(p.x,p.y);labels.push([q.x,q.y,M.names[i]+(i===M.side?' (ti)':''),i===M.side]);
 });
 const b=V.b;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.arc(b.x+.18,b.y+.25,.42,0,7);c.fill();
 c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=.12;c.beginPath();c.arc(b.x,b.y,.42,0,7);c.fill();c.stroke();
 c.setTransform(dpr,0,0,dpr,0,0);
 c.font='700 13px "Barlow Condensed",sans-serif';c.textAlign='center';
 labels.forEach(([x,y,t,me])=>{c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.6)';c.strokeText(t,x/dpr,y/dpr-s*1.6-4);c.fillStyle=me?'#ffd23f':'#fff';c.fillText(t,x/dpr,y/dpr-s*1.6-4)});
 // mini-mapa (isti smjer kao glavni pogled)
 if(s>fit*1.05){
  const ms=M.portrait?72/(MW):110/MW,mwA=MW*ms,mwC=MH*ms,mw=M.portrait?mwC:mwA,mh=M.portrait?mwA:mwC,mx=W-mw-10,my=top+8;
  c.fillStyle='rgba(4,20,10,.7)';c.fillRect(mx-3,my-3,mw+6,mh+6);
  c.save();c.translate(mx+mw/2,my+mh/2);c.scale(ms,ms);if(M.portrait)c.rotate(-Math.PI/2);if(M.side===1)c.rotate(Math.PI);c.translate(-MW/2,-GH);
  c.fillStyle='#1f7a45';c.fillRect(0,0,MW,MH);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1/ms;c.strokeRect(0,0,MW,MH);c.beginPath();c.moveTo(MW/2,0);c.lineTo(MW/2,MH);c.stroke();
  c.strokeStyle='rgba(255,210,63,.8)';c.strokeRect(cam.x-visA/2,cam.y-visC/2,visA,visC);
  V.P.forEach((p,i)=>{c.fillStyle=i===M.side?'#ffd23f':'#ff5d50';c.beginPath();c.arc(p.x,p.y,2.2,0,7);c.fill()});
  c.fillStyle='#fff';c.beginPath();c.arc(V.b.x,V.b.y,1.6,0,7);c.fill();c.restore();
 }
}

/* ---------- kraj ---------- */
async function mecQuit(){
 const M=MEC;if(!M)return;
 if(M.ended||!M.st||M.st.status!=='IGRA'){mecDone();return}
 if(!confirm('Sigurno predaješ utakmicu? Računa se kao poraz.'))return;
 M.ended=true;let st=null;try{st=await api('predaja',{duel:M.id})}catch(e){}relKraj(M);relClose(M);
 if(MEC===M)mecShowEnd(st);
}
function mecShowEnd(st,err){
 const M=MEC;if(!M)return;M.ended=true;
 const box=M.el.querySelector('#mend');box.hidden=false;
 if(!st){box.innerHTML=`<div class="mg sum"><h3>Utakmica je završena</h3><p>${esc(err||'')}</p><button class="btn pri" data-mk="close">Nazad u karijeru</button></div>`;return}
 const me=st.ja,op=me===1?st.p2:st.p1,win=st.pobj===me,dr=st.pobj===0,ed=me===1?st.e1d:st.e2d;
 let rew='';
 if(!M.applied&&S&&st.status==='KRAJ'){
  M.applied=true;S.mpd=S.mpd||[];
  if(!S.mpd.includes(st.id)){
   S.mpd.push(st.id);if(S.mpd.length>60)S.mpd.shift();
   const res=`${st.p1.n} ${st.g1} : ${st.g2} ${st.p2.n}`;
   if(win){const m=Math.max(1000,Math.round((S.sal||0)/50)*50);S.money+=m;S.p.rep=cl(S.p.rep+2,0,100);rew=`Nagrada: ${eur(m)} i +2 reputacije.`;news(`Online utakmica: pobjeda protiv igrača ${op.n} (${res}).`)}
   else if(dr){S.p.rep=cl(S.p.rep+.5,0,100);rew='Nagrada: +0,5 reputacije.';news(`Online utakmica protiv igrača ${op.n}: neriješeno (${res}).`)}
   else news(`Online utakmica: poraz od igrača ${op.n} (${res}).`);
   checkAch();save();
  }
 }
 box.innerHTML=`<div class="mg sum"><h3>${st.status==='PREKINUT'?'Utakmica prekinuta':win?'Pobjeda!':dr?'Neriješeno':'Poraz'}</h3><p style="margin:4px 0 8px;font-weight:600">${esc(st.p1.n)} ${st.g1} : ${st.g2} ${esc(st.p2.n)}</p>${ed!=null?`<p class="small" style="margin:0">Elo ${ed>=0?'+':''}${ed}</p>`:''}${rew?`<p class="small" style="color:var(--acc);font-weight:700;margin:4px 0 0">${rew}</p>`:''}<button class="btn pri" data-mk="close" style="margin-top:10px">Nazad u karijeru</button></div>`;
}
function mecDone(){const M=MEC;if(!M)return;MP.closed.add(M.id);mecClose();if(S){S.tab='mp';render()}}

/* ================= UTAKMICA 3D UZIVO =================
   Pravi 3D engine (utakmica3d.html) u iframe-u. Domacin (igrac 1) vrti cijelu utakmicu 11 na 11,
   svaki covjek vodi svog igraca u svojoj ekipi; gost prikazuje stanje i salje komande. */
function m3Kit(a,b){
 const hex=c=>{c=String(c||'#888').replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16)||0)};
 const near=(x,y)=>{const p=hex(x),q=hex(y);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<110};
 let o1=b[0],o2=b[1];if(near(a[0],o1)){[o1,o2]=[o2,o1];if(near(a[0],o1)){o1=near(a[0],'#222222')?'#f2f2f2':'#222222';o2='#ffd23f'}}
 return [[a[0],a[1],a[0]],[o1,o2,o1]];
}
function m3Stat(){const M=MEC;if(!M||!M.d3)return;const e=M.el.querySelector('#m3st');if(!e)return;
 const t=M.netErr?'Veza: '+M.netErr:M.age>4?'Protivnik ne odgovara…':'Ping '+Math.round(M.rt)+' ms'+(M.rel&&M.rel.peer?' · server':' · APEX');if(e.textContent!==t)e.textContent=t}
async function m3Open(id){
 if(MEC&&MEC.id===id)return;
 if(MEC)mecClose();
 const el=document.createElement('div');el.id='mec';el.className='m3';
 el.innerHTML='<iframe title="Utakmica 3D" allow="fullscreen"></iframe><div class="m3bar"><span id="m3st">Povezivanje…</span><button class="btn mx" data-mk="quit" title="Predaj utakmicu">Predaj</button></div><div id="mend" class="mend" hidden></div>';
 document.body.appendChild(el);
 const M=MEC={id,el,d3:true,side:0,host:false,st:null,open:true,ended:false,applied:false,age:99,rt:0,snap:null,inp3:null,g3:null,endSent:false,raf:0,netErr:''};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-mk]');if(!b)return;if(b.dataset.mk==='quit')mecQuit();else if(b.dataset.mk==='close')mecDone()});
 try{
  const st=await api('duel_stanje',{duel:id});
  if(MEC!==M)return;
  M.st=st;M.side=st.ja-1;M.host=st.ja===1;
  if(st.status!=='IGRA'){mecShowEnd(st);return}
  const P=[st.p1,st.p2],pos={ST:'ST',MID:'CM',DEF:'CB'};
  const mp={side:M.side,seed:id*7919+13,n:P.map(p=>String(p.n||'Igrač').slice(0,24)),kit:m3Kit([st.p1.d1,st.p1.d2],[st.p2.d1,st.p2.d2]),r:74,
   form:['4-4-2','4-4-2'],pos:P.map(p=>pos[p.pos]||'ST'),attr:P.map(p=>{const a=p.a||{};return {pac:a.pac||50,sho:a.sho||50,pas:a.pas||50,ctl:a.dri||50,tck:a.def||50}}),len:6,team:st.tip==='M3T'};
  const fr=el.querySelector('iframe');M.fr=fr;
  M.onMsg=e=>{if(MEC!==M||e.source!==fr.contentWindow)return;const d=e.data||{};
   if(d.type==='m3d-ready')fr.contentWindow.postMessage({type:'m3d-cfg',cfg:{mp}},'*');
   else if(d.type==='m3d-snap'){if(M.host)M.snap=d.d}
   else if(d.type==='m3d-inp'){if(!M.host)M.inp3=d.d}
   else if(d.type==='m3d-mpend'){if(M.host&&!M.ended){M.g3=d.g;mecHostEnd()}}
   else if(d.type==='m3d-quit')mecShowEnd(null,'3D prikaz se nije učitao. Osvježi stranicu.')};
  addEventListener('message',M.onMsg);
  fr.src=FK_BASE+'utakmica3d.html?embed=1';
  mecNet();
 }catch(e){mecShowEnd(null,e.message)}
}

function start(data){
 let d=data&&data.v?data:null;
 if(!d){try{d=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){d=null}}
 S=d&&d.v===1?d:null;
 if(S){S.confirm=null;settle()}
 render();
}
start(null);
mpTick();
}
