{
const $=i=>document.getElementById(i),by=Object.fromEntries(EX.map(e=>[e.id,e])),mn=k=>MUS[k][0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),de=n=>Number(n).toLocaleString('de-DE');
// ---------- Körperkarte (rechte Hälfte, wird gespiegelt) ----------
const SIL='M100 50L109 50C109 62 113 66 128 71C146 74 154 84 154 102C156 120 160 132 162 148C168 168 171 186 172 206C176 216 175 228 169 232C163 230 161 218 161 208C154 188 149 170 147 152C143 138 141 128 139 118C137 140 132 150 130 166C130 180 138 192 141 212C143 240 138 262 133 290C137 312 134 340 127 380L127 390C136 400 134 406 124 406L112 404C111 396 113 390 113 380C108 350 107 322 110 292C107 262 104 240 101 218L100 218Z';
const SHO='M130 74C146 75 153 86 152 102C151 108 147 110 143 106C143 94 139 84 130 78Z',ARM='M143 110C149 113 152 109 154 112C158 124 159 134 159 146C155 151 151 150 149 146C146 134 142 122 143 110Z',FA='M149 152C154 156 159 154 162 151C167 168 169 184 169 202C166 205 164 205 162 203C157 186 151 170 149 152Z';
const FR=[['schultern',SHO],['bizeps',ARM],['',FA],['brust','M102 82C112 76 126 77 134 84C140 92 139 104 132 110C122 117 108 115 102 109Z'],['bauch','M102 117L115 119L116 134L102 134ZM102 137L116.500 137L116 153L102 153ZM102 156L116 156L114 173L102 173ZM102 176L113.500 176C111 187 107 197 102 203Z'],['bauch','M119 118C126 116 131 113 136 112C137 130 131 146 128 162C128 172 124 180 117 184C120 160 121 140 119 118Z'],['huefte','M130 172C138 186 141 204 140 222C134 210 129 196 126 182Z'],['adduktoren','M103 212C108 206 114 200 119 194C111 216 108 236 109 256C105 242 103 228 103 212Z'],['quads','M122 192C133 208 140 222 139 242C139 258 135 272 130 284C124 290 116 288 113 280C110 262 110 230 122 192Z'],['waden','M113 298C118 294 126 294 131 298C134 318 130 346 124 374C120 376 117 376 115 374C111 350 110 322 113 298Z']];
const BK=[['schultern',SHO],['trizeps',ARM],['',FA],['ruecken','M101 54L107 54C108 66 116 70 129 75C124 88 110 98 101 122Z'],['lat','M126 88C134 94 138 102 138 114C137 130 131 146 126 158C116 152 107 140 103 126C108 110 118 102 126 88Z'],['strecker','M101 132C107 146 115 156 125 162C125 168 124 171 122 175C113 174 106 178 101 185Z'],['po','M102 190C108 181 119 177 126 180C126 196 132 210 138 222C130 232 110 232 102 222Z'],['huefte','M130 172C138 186 141 204 140 220C133 208 128 194 128 180Z'],['beinbeuger','M103 231C112 237 130 236 139 227C141 250 137 268 131 286C125 290 117 289 112 284C108 266 104 250 103 231Z'],['waden','M112 296C118 292 127 292 131 296C137 314 134 336 126 350C121 354 116 352 113 346C108 330 108 312 112 296Z']];
// feine Muskellinien, nur Zeichnung
const FL=['M104 80C112 76 122 75 129 77','M106 104C114 101 124 95 133 88M104 97C112 95 122 90 130 84','M126 200C130 224 130 250 124 278M118 206C114 232 114 258 118 276','M115 287Q122 292 129 287M116 283Q122 279 129 283','M122 300C120 324 120 348 120 370','M147 116C150 126 152 136 153 146M155 158C159 172 163 188 165 202','M166 210L169 224M163 210L166 224','M121 126L132 120M121 138L132 131M121 150L129 144','M116 396L118 404M120 396L122 405'],
BL=['M109 62C112 74 116 82 121 92','M106 128C116 128 128 122 137 112M108 136C118 138 126 134 134 128','M121 232C122 250 121 268 121 286','M121 296C122 314 121 334 120 350','M147 116C150 126 152 136 153 146M155 158C159 172 163 188 165 202','M166 210L169 224M163 210L166 224','M104 226C112 231 128 231 136 223','M119 356L120 386'];
// Frau: gleiche Zeichnung, je nach Höhe schmaler oder breiter
const WARP=[[50,.8],[70,.86],[105,.87],[140,.82],[165,.88],[200,1.02],[225,1.04],[270,.99],[320,.93],[410,.92]];
const warp=d=>{let x=null;return d.replace(/-?\d+(\.\d+)?/g,n=>{if(x===null){x=+n;return'\u0001'}const y=+n,i=Math.max(1,WARP.findIndex(w=>w[0]>=y)),[a,b]=[WARP[i-1],WARP[i]],t=Math.min(1,Math.max(0,(y-a[0])/(b[0]-a[0]))),k=a[1]+(b[1]-a[1])*t,v=100+(x-100)*k;x=null;return'\u0002'+v.toFixed(1)+'\u0003'+n}).replace(/\u0001([^\u0002]*)\u0002([^\u0003]*)\u0003/g,'$2$1')};
const draw=(id,M,LN)=>{const w=isWoman(),f=w?warp:d=>d,back=id=='back',sil=f(SIL);
 const h=`<path class="base" d="${sil}"/>`+M.map(([k,d])=>`<path class="mus ${k||'n'}" ${k?`data-m="${k}"`:''} d="${f(d)}">${k?`<title>${mn(k)}</title>`:''}</path>`).join('')+LN.map(d=>`<path class="ln" d="${f(d)}"/>`).join('')+`<path class="vol" d="${sil}" fill="url(#vol-${id})"/>`;
 const face=back?'':'<path class="ln" d="M90 29Q93 27 96 29M104 29Q107 27 110 29M100 31L101.500 38Q100 39.500 98.500 38.500M95.500 44Q100 46.500 104.500 44"/><g class="base" style="pointer-events:none"><ellipse cx="93.300" cy="32.500" rx="1.800" ry="1.300"/><ellipse cx="106.700" cy="32.500" rx="1.800" ry="1.300"/></g>';
 const hair=back?(w?'M100 9C113 9 118 19 117 31C116 42 109 49 104 50C107 62 105 78 100 88C95 78 93 62 96 50C91 49 84 42 83 31C82 19 87 9 100 9Z':'M100 9C113 9 118 19 117 30C116 40 111 46 107 49Q100 46 93 49C89 46 84 40 83 30C82 19 87 9 100 9Z')
  :(w?'M83 42C79 22 86 8 101 8C115 8 121 22 117 42C117 30 113 23 104 17C97 24 86 27 83 42Z':'M84 31C81 16 88 8 101 8C113 8 119 16 116 31Q115 25 112 20Q100 23 89 19Q85 25 84 31Z');
 $(id).innerHTML=`<defs><linearGradient id="vol-${id}" gradientUnits="userSpaceOnUse" x1="100" y1="0" x2="172" y2="0"><stop offset="0" stop-color="#1c0c30" stop-opacity=".1"/><stop offset=".22" stop-color="#fff" stop-opacity=".13"/><stop offset=".6" stop-color="#1c0c30" stop-opacity=".12"/><stop offset="1" stop-color="#1c0c30" stop-opacity=".26"/></linearGradient></defs>`
  +(w&&!back?'<path class="hr" d="M84 24C78 44 82 58 88 66L112 66C118 58 122 44 116 24Z"/>':'')
  +`<g>${h}</g><g transform="matrix(-1 0 0 1 200 0)">${h}</g><path class="mus n" d="M100 12C111 12 116 21 115.500 31C115 41 108 53 100 53.500C92 53 85 41 84.500 31C84 21 89 12 100 12Z"/>${face}<path class="hr" d="${hair}"/>`;
 $(id).setAttribute('aria-label',(w?'Frau':'Mann')+(back?' von hinten':' von vorn')+', Muskeln antippbar');
 $(id).onclick=e=>{const m=e.target.dataset.m;if(m)location.hash=m}};
const maps=()=>{draw('front',FR,FL);draw('back',BK,BL)};maps();
// ---------- Auswahlrad ----------
const wheel=$('chips'),soft=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches;
wheel.innerHTML=Object.keys(MUS).map(k=>`<button data-m="${k}">${mn(k)}</button>`).join('');
const items=[...wheel.children];let idle=0,aim=null; // aim = Ziel, solange das Rad von selbst dorthin rollt
const centre=b=>b.offsetLeft+b.offsetWidth/2-wheel.clientWidth/2;
// Größe je nach Abstand zur Mitte; liefert den mittleren Eintrag
function flow(){
 if(!wheel.clientWidth)return null;
 const x=wheel.scrollLeft,w=items[0].offsetWidth;let best=items[0],bd=1e9;
 const D=items.map(b=>(centre(b)-x)/w);
 D.forEach((d,i)=>{const n=Math.abs(d),near=Math.min(n,1),far=Math.min(n,2.5);if(n<bd){bd=n;best=items[i]}
  items[i].style.transform=`translateX(${(-Math.sign(d)*Math.max(0,n-1)*14).toFixed(1)}px) perspective(420px) rotateY(${soft()?(-Math.max(-1.6,Math.min(1.6,d))*24).toFixed(1):0}deg) scale(${(1.22-.34*near-.06*Math.max(0,far-1)).toFixed(3)})`;
  items[i].style.opacity=(1-.16*far).toFixed(2);items[i].style.zIndex=10-Math.round(n)});
 items.forEach(b=>b.classList.toggle('on',b==best));return best}
function spin(m,smooth){const b=items.find(b=>b.dataset.m==m);aim=null;if(wheel.clientWidth){if(Math.abs(centre(b)-wheel.scrollLeft)>2)aim=m;wheel.scrollTo({left:centre(b),behavior:smooth&&soft()?'smooth':'instant'})}flow()}
// ohne neuen Eintrag im Verlauf, sonst müsste man sich mit "Zurück" durch alle Muskeln arbeiten
function choose(m){if(m==mus)return;mus=back=m;history.replaceState(null,'','#'+m);showMuscle(true)}
wheel.addEventListener('scroll',()=>{const b=flow();clearTimeout(idle);idle=setTimeout(()=>{if(!b||!wheel.clientWidth)return;const m=flow().dataset.m;
 if(!aim)choose(m);else if(m==aim)aim=null;else spin(aim,false)},aim?260:130)},{passive:true});
// Greift man selbst ein, gilt das alte Ziel nicht mehr
for(const e of['touchstart','pointerdown','wheel'])wheel.addEventListener(e,()=>aim=null,{passive:true});
wheel.onclick=e=>{const b=e.target.closest('button');if(b){clearTimeout(idle);const m=b.dataset.m;if(m==mus)spin(m,true);else choose(m)}};
wheel.onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(!s)return;e.preventDefault();const b=items[Math.max(0,Math.min(items.length-1,items.findIndex(b=>b.dataset.m==mus)+s))];b.focus({preventScroll:true});b.click()};
new ResizeObserver(()=>{clearTimeout(idle);spin(mus,false)}).observe(wheel);
// ---------- Zustand ----------
let cur=null,mus='brust',p=0,play=!matchMedia('(prefers-reduced-motion:reduce)').matches,clock=0,last=0,raf=0,fig=null,rows=[],draft={},back='start',tick=0,tapped=false,ort='geraete';
// Bereich einer Übung oder eines Workouts
const ORTE=['geraete','zuhause','kardio','dehnen'],wo=e=>e.dehn?'dehnen':e.kard?'kardio':e.studio?'geraete':e.L||e.home?'zuhause':'geraete',dauer=e=>e.r.replace(/( je Seite)?$/,(e.kard?' Minuten':e.hold?' Sekunden':' Wiederholungen')+'$1');
const row=(e,x)=>`<a class="row" href="#${e.id}">${EX3.pic(e,.8)}<span><b style="color:var(--ink)">${e.n}</b>${x??e.m.map(mn).join(', ')}</span></a>`;
function showMuscle(smooth){
 fig?.select(mus,!tapped);tapped=false;
 $('mname').textContent='Geräte für: '+mn(mus);$('minfo').textContent=MUS[mus][1];
 for(const[id,h]of[['mlist','geraete'],['hlist','zuhause'],['klist','kardio'],['dlist','dehnen']]){const E=EX.filter(e=>wo(e)==h),D=h=='dehnen';$(id).innerHTML=E.filter(e=>e.m.includes(mus)).map(e=>row(e,D?'Dehnt '+mn(mus)+'<br>'+dauer(e):'Hauptmuskel<br>'+(e.kard?dauer(e):e.r))).join('')+E.filter(e=>e.s.includes(mus)).map(e=>row(e,(D?'Dehnt ':'Trainiert ')+mn(mus)+' mit')).join('')}$('kh').hidden=!$('klist').innerHTML;
 document.querySelectorAll('[data-m]').forEach(n=>n.classList.toggle('on',n.dataset.m==mus));
 document.querySelectorAll('#chips button').forEach(n=>n.setAttribute('aria-pressed',n.dataset.m==mus));
 spin(mus,smooth);
}
const search=()=>{const q=$('q').value.trim().toLowerCase(),r=EX.filter(e=>wo(e)==ort&&[e.n,e.alt,...e.m.map(mn),...e.s.map(mn)].join(' ').toLowerCase().includes(q));$('alist').innerHTML=r.map(e=>row(e)).join('')||'<p class="empty">'+(ort=='geraete'||ort=='kardio'?'Dazu gibt es kein Gerät':'Dazu gibt es keine Übung')+'. Such nach einem Muskel wie „Rücken“ oder lösch die Eingabe.</p>'};
$('q').oninput=search;
function setPlace(h){ort=h;works();const i=ORTE.indexOf(h);$('ql').textContent=['Gerät oder Muskel suchen','Übung oder Muskel suchen','Kardiogerät oder Muskel suchen','Dehnübung oder Muskel suchen'][i];$('q').placeholder=['z. B. Latzug','z. B. Liegestütz','z. B. Rudermaschine','z. B. Waden'][i];document.querySelectorAll('#v-all .seg a').forEach((a,k)=>{const on=k==i;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});search()}
// ---------- Animation ----------
const ease=x=>x*x*(3-2*x);
const onStage=EX3.stage($('stage'),$('stage3')),onWork=EX3.stage($('wstage'),$('wstage3'));
function frame(){
 onStage(cur,p,seite);
}
function cue(i){$('cue').textContent=i<0?'Regler ziehen: Start bis Endposition':(i>2?'Andere Seite: ':'')+cur.cue[i%3]}
let lastCue,seite=false; // seite = Figur gespiegelt, die andere Seite ist dran
// Dehnung halten: mit jedem Atemzug minimal lösen und wieder nachgeben
const halt=t=>1-.05*(1-Math.cos(t/2700*Math.PI*2))/2;
// Bewegungsposition zur Zeit c; k: 0 = Hinweg, 1 = Rückweg (Dehnen: 1 = halten, 2 = zurück, +3 = andere Seite)
function move(e,clock){
 // Kardio läuft im Kreis: Hin- und Rückweg oder alle vier Sekunden ein neuer Hinweis
 if(e.kard){const q=clock%e.T/e.T;return[q,e.takt?+(q>=e.takt):Math.floor(clock/4000)%e.cue.length]}
 if(e.dehn&&e.hold){const T=10400,c=clock%T,m=e.side&&Math.floor(clock/T)%2?3:0;return c<2800?[ease(c/2800),m]:c<8200?[halt(c-2800),1+m]:c<9900?[halt(5400)*(1-ease((c-8200)/1700)),2+m]:[0,2+m]}
 const f=e.fast?.32:1,[a,b]=(e.ecc?[2600,1500]:[1500,2600]).map(x=>f<1?620:x),h=500*(f<1?.12:1),c=clock%(a+b+2*h);
 return c<a?[ease(c/a),0]:c<a+h?[1,0]:c<a+h+b?[1-ease((c-a-h)/b),1]:[0,1]}
function loop(t){
 raf=0;if(!cur||!play)return;clock+=Math.min(60,t-(last||t));last=t;
 let k;[p,k]=move(cur,clock);seite=k>2;
 frame();$('pos').value=p*100;if(k!==lastCue)cue(lastCue=k);raf=requestAnimationFrame(loop)}
function setPlay(v){play=v;$('pp').innerHTML=v?'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M7 3l14 9-14 9z"/></svg>';$('pp').setAttribute('aria-label',v?'Animation anhalten':'Animation abspielen');last=0;lastCue=null;if(v&&!raf)raf=requestAnimationFrame(loop);if(!v)cue(-1)}
$('pp').onclick=()=>setPlay(!play);
$('pos').oninput=e=>{if(play)setPlay(false);p=e.target.value/100;frame()};
// ---------- Gerät ----------
const ok='<svg viewBox="0 0 20 20"><path d="M3 10l5 5 9-11"/></svg>',no='<svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16"/></svg>';
function showEx(e){
 const fresh=cur!==e;cur=e;$('xn').textContent=e.n;$('xalt').textContent=e.alt+(e.view?', '+e.view:'');
 const pt=/^p-\d$/.test(back)&&coach?.tage[back.slice(2)],px=pt&&pt.L?.find(x=>x.ex==e.id),pg=px&&`${pt.satz||pt.fix.r} × ${px.r}${e.side?' je Seite':''}`;
 $('facts').innerHTML=`<dt>${e.dehn?'Dehnt':'Hauptmuskel'}</dt><dd>${e.m.map(mn).join(', ')}</dd>${e.s.length?`<dt>${e.dehn?'Dehnt auch':'Arbeitet mit'}</dt><dd>${e.s.map(mn).join(', ')}</dd>`:''}<dt>Richtwert</dt><dd>${e.r.replace(' je Seite','')} ${e.kard?'Minuten':e.hold?'Sekunden':'Wiederholungen'}${e.side?' je Seite':''}</dd>${e.kard?`<dt>Tempo</dt><dd>So, dass du noch in kurzen Sätzen reden kannst</dd><dt>Verbrauch</dt><dd>Etwa ${de(Math.round(kcalMin(e)*3)*10)} kcal in 30 Minuten bei ${de(food.kg)} kg${alter()?` und ${alter()} Jahren`:''}, mittleres Tempo</dd>`:e.dehn?'<dt>Wann</dt><dd>Nach dem Training oder warm an freien Tagen</dd>':`${pg?`<dt>Dein Programm</dt><dd>${pg}</dd>`:''}<dt>Pause</dt><dd>${pauseS(e)} Sekunden zwischen den Sätzen</dd>`}`;
 $('set').innerHTML=e.set.map(x=>`<li>${ok}${x}</li>`).join('');$('do').innerHTML=e.do.map(x=>`<li>${x}</li>`).join('');$('bad').innerHTML=e.bad.map(x=>`<li>${no}${x}</li>`).join('');
 $('seth').textContent=e.home&&(!e.kard||e.id=='k-seil')?'Vorbereiten':'Gerät einstellen';$('kgf').hidden=!!e.home;$('logh').textContent=e.kard?'Kardio eintragen':e.dehn?'Dehnung eintragen':'Satz eintragen';$('lf').classList.toggle('solo',!!e.home);$('save').textContent=e.kard?'Training speichern':'Satz speichern';$('rl').textContent=(e.kard?'Minuten':e.hold?'Sekunden gehalten':'Wiederholungen')+(e.side&&(e.dehn||!e.hold)?' je Seite':'');
 $('ktim').hidden=!e.kard;if(e.kard&&fresh){$('ktm').value=rows.find(r=>r.id=='fav-'+e.id)?.min||pt?.kard?.ex==e.id&&pt.kard.min||20}if(e.kard)ktNote();
 $('err').textContent='';if(fresh){clock=0;p=0;seite=false}frame();setPlay(play);fill();logs();
}
function fill(){if(!cur)return;const l=rows.filter(r=>r.ex==cur.id&&!r.fav&&!r.sec).sort((a,b)=>b.at-a.at)[0],d=draft[cur.id];$('kg').value=d?.kg??(l?de(l.kg):'20');$('reps').value=d?.reps??(cur.kard&&rows.find(r=>r.id=='fav-'+cur.id)?.min||l?.reps||undefined)??(l?l.reps:cur.kard?'20':cur.hold?'30':'10')}
const num=i=>parseFloat($(i).value.replace(',','.')),keep=()=>draft[cur.id]={kg:$('kg').value,reps:$('reps').value};
$('kg').oninput=$('reps').oninput=keep;
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const[i,s]=b.dataset.s.split(','),d=i=='reps'&&(cur.hold||cur.kard)?s*5:+s;$(i).value=de(Math.max(i=='reps'?1:0,(num(i)||0)+d)).replace(/\./g,'');keep()});
$('bk').onclick=()=>location.hash=back;
// ---------- Speicher: nur auf diesem Gerät ----------
const LS='gt-rows';
// wirft, wenn der Browser nicht speichern kann; dann bleibt der alte Stand
function save(r){localStorage.setItem(LS,JSON.stringify(r));rows=r;logs()}
const put=async r=>save(rows.filter(x=>x.id!=r.id).concat(r)),del=async id=>save(rows.filter(x=>x.id!=id));
let undoT;
const fail=()=>{bar('<span>Nicht gespeichert. Der Speicher ist voll oder der Browser ist im privaten Modus.</span><button data-x>Schließen</button>')};
async function remove(id){const r=rows.find(x=>x.id==id);if(!r)return;try{await del(id);bar('<span>Eintrag gelöscht</span><button data-undo>Rückgängig</button>');$('bar').querySelector('[data-undo]').onclick=()=>{put({...r}).catch(fail);bar('')};undoT=setTimeout(()=>bar(''),6000)}catch{fail()}}
// sec = Zeit aus einem Workout, x = Runden
const did=r=>{const e=by[r.ex];return e?.kard?esc(r.reps)+(r.reps==1?' Minute':' Minuten')+(r.kc>0?`, etwa ${de(Math.round(r.kc))} kcal`:''):r.sec||e?.hold?(r.x>1?esc(r.x)+' × ':'')+esc(r.reps)+' Sekunden':e?.home?esc(r.reps)+' Wiederholungen':de(r.kg)+' kg × '+esc(r.reps)};
// Zusammenfassung eines Tages: Sätze und Kardio-Minuten getrennt
// Kalorien pro Minute: MET der Übung mal Ruheumsatz (Mifflin-St Jeor aus Alter, Gewicht, Größe), b = Anstrengung 1–10, 5 = mittleres Tempo.
// Angaben aus Menü, Meine Daten; fehlt die Größe, gilt der Durchschnitt passend zur Figur
const alter=()=>food.a||window.ESS?.daten().prof?.a||0,groesse=()=>food.h||window.ESS?.daten().prof?.h||0,geschl=()=>food.g||window.ESS?.daten().prof?.s||(isWoman()?'f':'m');
const kcalMin=(e,b=5)=>{const f=geschl()=='f',h=groesse()||(f?166:179);return e.met*(.25+.15*b)*(10*food.kg+6.25*h-5*(alter()||35)+(f?-161:5))/1440};
const saetze=R=>R.reduce((a,r)=>a+(by[r.ex]?.kard?0:+r.x||1),0),minuten=R=>R.reduce((a,r)=>a+(by[r.ex]?.kard?+r.reps||0:0),0),bilanz=R=>{const n=saetze(R),m=minuten(R);return[n&&`${de(n)} ${n==1?'Satz':'Sätze'}`,m&&`${de(m)} ${m==1?'Minute':'Minuten'} Kardio`].filter(Boolean).join(', ')};
const setRow=(r,name)=>`<div class="set"><b>${did(r)}</b><span>${name?esc(by[r.ex]?.n??r.ex):new Date(r.at).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})}</span><button data-del="${esc(r.id)}" aria-label="Eintrag löschen">Löschen</button></div>`;
const day=t=>new Date(t).toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
function logs(){
 const S=rows.filter(r=>r.ex&&r.at&&!r.fav).sort((a,b)=>b.at-a.at),fav=rows.filter(r=>r.fav&&by[r.ex]).sort((a,b)=>a.at-b.at),now=day(Date.now());
 if(cur){const m=S.filter(r=>r.ex==cur.id),d=[...new Set(m.map(r=>day(r.at)))].slice(0,3),f=fav.find(r=>r.ex==cur.id);
  $('sets').innerHTML=d.map(x=>`<h3 style="margin:16px 0 2px">${x==now?'Heute':x}</h3>`+m.filter(r=>day(r.at)==x).map(r=>setRow(r)).join('')).join('');
  $('fav').textContent=f?'Im Plan'+(cur.kard&&f.min?`: ${f.min} Minuten`:''):'Zum Plan hinzufügen';$('fav').classList.toggle('on',!!f);$('fav').setAttribute('aria-pressed',!!f)}
 const pzeile=r=>{const n=bilanz(S.filter(s=>s.ex==r.ex&&day(s.at)==now));if(by[r.ex].kard&&r.min){const m=minuten(S.filter(s=>s.ex==r.ex&&day(s.at)==now));return row(by[r.ex],m>=r.min?`Heute geschafft: ${de(m)} Minuten`:m?`Heute ${de(m)} von ${r.min} Minuten`:`${r.min} Minuten<br>Heute noch offen`)}return row(by[r.ex],n?'Heute '+n:'Heute noch offen')};
 $('plan').innerHTML=[['Geräte','geraete'],['Kardio','kardio'],['Dehnen','dehnen'],['Zuhause','zuhause']].map(([h,o])=>{const L=fav.filter(r=>wo(by[r.ex])==o);return L.length?`<h3>${h}</h3><div class="list">${L.map(pzeile).join('')}</div>`:''}).join('')||'<p class="empty">Öffne eine Übung und tippe auf „Zum Plan hinzufügen“. Dann findest du es hier im Studio sofort wieder.</p>';
 const D=[...new Set(S.map(r=>day(r.at)))].slice(0,30);
 $('hist').innerHTML=D.map(x=>{const m=S.filter(r=>day(r.at)==x);const kg=m.reduce((s,r)=>s+r.kg*r.reps,0);return`<h3 style="margin:20px 0 2px">${x==now?'Heute':x}</h3><p class="sub">${bilanz(m)}${kg?`, ${de(Math.round(kg))} kg bewegt`:''}</p>`+m.map(r=>setRow(r,1)).join('')}).join('')||'<p class="empty">Noch keine Sätze. Trag bei einer Übung einen Satz ein oder mach ein Workout.</p>';
 cal();weekCard();programm();if(!$('v-tag').hidden)showTag();
}
// Wochenübersicht: Trainingstage gegen Ziel (geplante Tage, sonst 3) und Sätze je Tag
function weekCard(){
 const t=noon(ymd(new Date())),i0=(t.getDay()+6)%7,D=Array.from({length:7},(_,i)=>{const d=new Date(t);d.setDate(d.getDate()-i0+i);return ymd(d)}),now=D[i0];
 const T=D.map(s=>rows.filter(r=>!r.fav&&r.ex&&r.at&&ymd(new Date(r.at))==s)),n=T.map(saetze),kard=minuten(T.flat()),done=D.filter((s,i)=>T[i].length||planned(s).some(p=>p.ok.includes(s))).length,P=D.filter(s=>planned(s).length).length,goal=P||3,pc=Math.min(100,Math.round(done/goal*100)),sum=n.reduce((a,b)=>a+b,0);
 // Fläche: weiche Kurve durch die sieben Tage, kommende Tage grau
 const X=i=>25+i*50,top=Math.max(6,...n),Y=v=>128-v/top*74,pt=n.map((v,i)=>[X(i),Y(v)]),path=L=>L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a,b]=L[i-1],m=(a+x)/2;return`C${m} ${b} ${m} ${y} ${x} ${y}`}).join(''),
  A=[[0,Y(n[0]*.5)],...pt.slice(0,i0+1)],[x,y]=pt[i0],tx=Math.max(48,Math.min(302,x)),lab=`${n[i0]} ${n[i0]==1?'Satz':'Sätze'}`;
 $('wk').innerHTML=`<div><h2>Diese Woche</h2><p class="num"><b>${pc}%</b>${done>goal?`${done} Trainingstage, Ziel übertroffen`:`${done} von ${goal} Trainingstagen`}</p><div class="wgoal"><i style="width:${pc}%"></i></div><p class="wends"><span>0</span><span>${P?'geplant':'Ziel'}: ${goal} Tage</span></p></div>
<div class="area"><h2>Sätze pro Tag</h2><p class="num"><b>${de(sum)}</b>${sum==1?'Satz':'Sätze'} seit Montag${kard?`, dazu ${de(kard)} Minuten Kardio`:''}</p><svg viewBox="0 0 350 172" role="img" aria-label="${D.map((s,i)=>noon(s).toLocaleDateString('de-DE',{weekday:'long'})+' '+n[i]).join(', ')}"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--c1)" stop-opacity=".85"/><stop offset="1" style="stop-color:var(--c2)" stop-opacity=".18"/></linearGradient><linearGradient id="wl"><stop style="stop-color:var(--c1)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient></defs>
<rect x="${x}" y="128" width="${350-x}" height="44" style="fill:var(--rest)"/><path d="${path(A)}V172H0Z" fill="url(#wg)"/><path d="${path(A)}" fill="none" stroke="url(#wl)" stroke-width="2.5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="11" style="fill:var(--mark)" opacity=".25"/><circle cx="${x}" cy="${y}" r="5" fill="#fff"/>
<rect x="${tx-42}" y="${y-48}" width="84" height="32" rx="14" style="fill:var(--tipbg)"/><path d="M${x-6} ${y-17}h12l-6 7z" style="fill:var(--tipbg)"/><text x="${tx}" y="${y-27}" style="fill:var(--tipink);font-size:15px">${lab}</text>${['Mo','Di','Mi','Do','Fr','Sa','So'].map((d,i)=>`<text x="${X(i)}" y="160">${d}</text>`).join('')}</svg></div>`}
document.addEventListener('click',e=>{const d=e.target.dataset?.del;if(d)remove(d)});
// Kardio im Plan: Gerät und Dauer selbst wählen, auch nachträglich ändern
const DAUER=i=>{const m=Math.round(num(i));return m>=1&&m<=300?m:0},DFEHL='Trag eine Dauer von 1 bis 300 Minuten ein.';
document.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{const[i,s]=b.dataset.min.split(',');$(i).value=Math.min(300,Math.max(5,(num(i)||0)+ +s));$(i).oninput?.()});
$('pdg').innerHTML=KARDIO.map(e=>`<option value="${e.id}">${e.n}</option>`).join('');
let pdfest=false; // fest = Gerät steht schon fest, weil seine Seite offen ist
function kplan(ex){pdfest=!!ex;$('pdg').disabled=pdfest;$('pdg').value=ex||KARDIO.find(e=>!rows.some(r=>r.id=='fav-'+e.id))?.id||KARDIO[0].id;pdzeig();$('pd').showModal();$('pdm').blur()}
function pdzeig(){const f=rows.find(r=>r.id=='fav-'+$('pdg').value);$('pdm').value=f?.min||30;$('pdh').textContent=f?'Dauer ändern':'Kardio in deinen Plan';$('pdok').textContent=f?'Dauer speichern':'Zum Plan hinzufügen';$('pdweg').hidden=!f;$('pderr').textContent=''}
$('pdg').onchange=pdzeig;$('pdm').oninput=()=>{$('pderr').textContent=''};$('pdzu').onclick=()=>$('pd').close();$('pd').onclick=e=>{if(e.target==$('pd'))$('pd').close()};
$('pdf').onsubmit=async e=>{e.preventDefault();const ex=$('pdg').value,id='fav-'+ex,min=DAUER('pdm');if(!min){$('pderr').textContent=DFEHL;$('pdm').focus();return}
 try{await put({id,ex,fav:true,at:rows.find(r=>r.id==id)?.at||Date.now(),min});$('pd').close();if(cur){delete draft[ex];fill()}}catch{$('pd').close();fail()}};
$('pdweg').onclick=async()=>{try{await del('fav-'+$('pdg').value)}catch{fail()}$('pd').close()};
$('pkneu').onclick=()=>kplan();
$('fav').onclick=async()=>{if(cur.kard)return kplan(cur.id);const id='fav-'+cur.id;try{rows.some(r=>r.id==id)?await del(id):await put({id,ex:cur.id,fav:true,at:Date.now()})}catch{fail()}};
$('save').onclick=async()=>{const kg=cur.home?0:num('kg'),reps=Math.round(num('reps')),max=cur.hold?600:cur.kard?300:200;
 if(!(kg>=0&&kg<=1000)){$('err').textContent='Trag beim Gewicht eine Zahl von 0 bis 1000 ein.';$('kg').focus();return}
 if(!(reps>=1&&reps<=max)){$('err').textContent=`Trag 1 bis ${max} ${cur.kard?'Minuten':cur.hold?'Sekunden':'Wiederholungen'} ein.`;$('reps').focus();return}
 $('err').textContent='';$('save').disabled=true;const at=Date.now();
 try{await put({id:'s'+at,ex:cur.id,kg,reps,at,...(cur.kard&&alter()?{kc:Math.round(kcalMin(cur)*reps)}:{})});if(cur?.kard)bar('<span>Gespeichert. Trink etwas und lauf dich locker aus.</span><button data-x>Schließen</button>');else rest(at+pauseS(cur)*1000)}catch{fail()}$('save').disabled=false};
// ---------- Pausentimer / Hinweisleiste ----------
let end=0;
function bar(h){clearInterval(tick);clearTimeout(undoT);end=0;$('bar').innerHTML=h;$('bar').hidden=!h;const x=$('bar').querySelector('[data-x]');if(x)x.onclick=()=>bar('')}
function rest(t){bar('<span>Pause</span><b></b><button data-p>+30 s</button><button data-x>Beenden</button>');end=t;$('bar').querySelector('[data-p]').onclick=()=>{end+=30000;up()};
 const up=()=>{const s=Math.ceil((end-Date.now())/1000);if(s<=0){bar('<span>Pause vorbei. Nächster Satz!</span><button data-x>Schließen</button>');return}$('bar').querySelector('b').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};up();if(end)tick=setInterval(up,250)}
// ---------- Navigation ----------
let first=true;
let dock=()=>{};
function route(){
 const h=location.hash.slice(1)||'start',e=by[h],W=[...WORK,...STUDIO,...COACHW,ZW].find(w=>w?.id==h),pt=/^p-\d$/.test(h)?coach?.tage[h.slice(2)]:null;if(/^[pt]-/.test(h)&&!W&&!pt){location.replace('#training');return}
 const v=e?'ex':W?'work':pt?'tag':h=='planer'?'coach':ORTE.includes(h)?'all':h=='training'?'log':h=='menue'?'menu':h=='ernaehrung'||h=='haut'||h=='tagebuch'?'food':'body';
 for(const k of['body','all','food','log','menu','ex','work','tag','coach'])$('v-'+k).hidden=k!=v;
 if(!e){if(!W)back=h;cur=null}
 if(run&&!(W&&run.W==W)){if(W||run.over)quit();else hold(true)}
 document.querySelectorAll('nav a').forEach((a,i)=>{const on=(v=='tag'||v=='coach'?2:v=='work'?(W.zu?2:1):v=='ex'?(ORTE.includes(back)||/^[ws]-/.test(back)?1:back=='training'||/^p-/.test(back)?2:0):['body','all','log','food','menu'].indexOf(v))==i;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});dock();
 if(e){showEx(e);scrollTo(0,0)}else if(v=='body'){const pick=MUS[h];if(pick)mus=h;showMuscle();if(pick&&!first)$('hits').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:innerWidth<800?'center':'nearest'});else scrollTo(0,0)}else{if(v=='all')setPlace(h);else if(v=='work'){showWork(W);if(los&&W==ZW){los=false;$('wgo').click()}}else if(v=='tag')showTag();else if(v=='coach')frage(true);else if(v=='menu')meine();else if(v=='food')skin(h=='haut'?2:h=='tagebuch'?1:0);else logs();scrollTo(0,0)}
 first=false}
// ---------- Ernährung ----------
let days,tipp,today,rez,week,ropen=false,food={z:isWoman()?'fit':'muskel',kg:70,p:2,f:[],s:'normal'}; // f = gespeicherte Rezepte (Nummer in RECIPES)
// Tag in Ortszeit; Tag 0 war ein Donnerstag. Liefert true, wenn ein neuer Tag begonnen hat
function date(){const d=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5);if(d==days)return false;days=d;tipp=today=d%FOOD.tipps.length;const w=Math.floor((d+3)/7)%RECIPES.length;if(w!=week)rez=week=w;return true}
date();
const okRec=f=>Array.isArray(f)?[...new Set(f)].filter(i=>RECIPES[i]&&Number.isInteger(i)):[];
function takeFood(f){if(FOOD.ziele[f?.z])food.z=f.z;if(f?.kg>=30&&f.kg<=250)food.kg=f.kg;if(f?.a>=14&&f.a<=100)food.a=Math.round(f.a);if(f?.h>=130&&f.h<=220)food.h=Math.round(f.h);if(f?.g=='m'||f?.g=='f')food.g=f.g;if([1,2,4].includes(f?.p))food.p=f.p;if(SKIN.typ[f?.s])food.s=f.s;food.f=okRec([...food.f,...okRec(f?.f)])}
try{takeFood(JSON.parse(localStorage.getItem('gt-food')))}catch{}
const steps=L=>L.map(([a,b,g])=>`<dt>${a}</dt><dd>${b}${g?` <b>Etwa ${g} g Eiweiß</b>`:''}</dd>`).join('');
function showTip(){const[a,b]=FOOD.tipps[tipp];$('tnr').textContent=tipp==today?'Tipp des Tages':'Noch ein Tipp';$('tn').textContent=a;$('tt').textContent=b}
function need(){const z=FOOD.ziele[food.z],[a,b]=z.g.map(g=>Math.round(g*food.kg));$('need').textContent=`${a} bis ${b} g`;$('meal').textContent=`am Tag, also etwa ${Math.round(a/3)} bis ${Math.round(b/3)} g bei 3 Mahlzeiten`;$('why').textContent=z.why;$('zn').textContent='Ziel: '+z.n;$('ztips').innerHTML=z.t.map(x=>`<li>${ok}${x}</li>`).join('');
 document.querySelectorAll('#ziel button').forEach(b=>{const on=b.dataset.z==food.z;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
const keepFood=()=>{need();try{localStorage.setItem('gt-food',JSON.stringify(food));return true}catch{return false}};
// Persönliche Angaben: ein Ort für die ganze App. Nur gültige Werte werden übernommen
const OKD={a:v=>v>=14&&v<=100,kg:v=>v>=30&&v<=250,h:v=>v>=130&&v<=220},FEHLD={a:'Trag ein Alter von 14 bis 100 Jahren ein.',kg:'Trag ein Gewicht von 30 bis 250 kg ein.',h:'Trag deine Größe in cm ein, zum Beispiel 175.'};
function daten(o){for(const k of['a','kg','h'])if(OKD[k](o[k]))food[k]=k=='kg'?o[k]:Math.round(o[k]);if(o.g)food.g=o.g;
 const set=(i,v)=>{if(document.activeElement!=$(i))$(i).value=v};set('bkg',de(food.kg));$('kerr').textContent='';window.ESS?.abgleich();const r=keepFood();meine();return r}
function weight(v){const good=OKD.kg(v);if(good)daten({kg:v});$('kerr').textContent=good?'':FEHLD.kg}
function meine(){const set=(i,v)=>{if(document.activeElement!=$(i))$(i).value=v};set('ma',alter()||'');set('mg',de(food.kg));set('mh',groesse()||'');document.querySelectorAll('#ms button').forEach(b=>{const on=b.dataset.g==geschl();b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
for(const[i,k]of[['ma','a'],['mg','kg'],['mh','h']]){$(i).oninput=()=>{$('merr').textContent='';const v=num(i),good=OKD[k](v);if(good)daten({[k]:v});$('mok').textContent=good?'Gespeichert':''};
 $(i).onchange=()=>{const v=num(i);$('merr').textContent=$(i).value&&!OKD[k](v)?FEHLD[k]:''};$(i).onblur=()=>setTimeout(meine)}
$('ms').onclick=e=>{const g=e.target.dataset.g;if(g){daten({g});$('mok').textContent='Gespeichert'}};
$('ziel').innerHTML=Object.entries(FOOD.ziele).map(([k,z])=>`<button data-z="${k}">${z.n}</button>`).join('');
$('ziel').onclick=e=>{const z=e.target.dataset.z;if(z){food.z=z;keepFood()}};
$('bkg').value=de(food.kg);$('bkg').onchange=()=>weight(num('bkg'));$('bkg').oninput=()=>{const v=num('bkg');if(v>=30&&v<=250)weight(v)};
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const v=Math.min(250,Math.max(30,(num('bkg')||food.kg)+ +b.dataset.k));$('bkg').value=de(v);weight(v)});
// Rezept der Woche
const amount=n=>n%1?(n>1?Math.floor(n):'')+'½':de(n),word=(w,n)=>{const[a,b]=w.split('/');return b&&n>1?b:a};
function recipe(){
 const r=RECIPES[rez];$('rnr').textContent=rez==week?'Rezept der Woche':food.f.includes(rez)?'Gespeichertes Rezept':'Noch ein Rezept';$('rn').textContent=r.n;
 $('rm').innerHTML=[r.a,r.t+' Minuten',r.e+' g Eiweiß',r.kcal+' kcal'].map(x=>`<span>${x}</span>`).join('');
 $('rz').innerHTML=r.z.map(([m,u,n])=>{const x=m*food.p;return`<dt>${m?amount(x)+(u?' '+word(u,x):''):'etwas'}</dt><dd>${word(n,x)}</dd>`}).join('');
 $('rs').innerHTML=r.s.map(x=>`<li>${x}</li>`).join('');
 const pic='rezepte/'+(rez+1)+'.webp';if($('rpic').getAttribute('src')!=pic)$('rpic').src=pic;
 const sv=food.f.includes(rez);$('rfav').classList.toggle('on',sv);$('rfav').setAttribute('aria-pressed',sv);$('rfav').setAttribute('aria-label',sv?'Rezept aus den gespeicherten entfernen':'Rezept speichern');$('rfav').lastChild.textContent=sv?'Gespeichert':'Speichern';
 $('rsaved').hidden=!food.f.length;$('rl2').innerHTML=food.f.map(i=>`<button data-r2="${i}"><img src="rezepte/${i+1}.webp" width="502" height="377" alt="" loading="lazy"><b>${RECIPES[i].n}</b></button>`).join('');
 $('rbody').hidden=!ropen;$('ropen').textContent=ropen?'Rezept zuklappen':'Rezept ansehen';$('ropen').setAttribute('aria-expanded',ropen);
 document.querySelectorAll('#rp button').forEach(b=>{const on=b.dataset.p==food.p;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
$('rfav').onclick=()=>{const old=food.f;food.f=old.includes(rez)?old.filter(i=>i!=rez):[...old,rez];if(!keepFood()){food.f=old;fail()}recipe()};
$('rl2').onclick=e=>{const b=e.target.closest('button');if(!b)return;rez=+b.dataset.r2;ropen=true;recipe();document.querySelector('.recipe').scrollIntoView({block:'start'})};
$('ropen').onclick=()=>{ropen=!ropen;recipe();if(!ropen)document.querySelector('.recipe').scrollIntoView({block:'center'})};
$('rnext').onclick=()=>{rez=(rez+1)%RECIPES.length;recipe();if(ropen)document.querySelector('.recipe').scrollIntoView({block:'start'})};
$('rp').onclick=e=>{const p=+e.target.dataset.p;if(p){food.p=p;keepFood();recipe()}};
recipe();
// App lag über Nacht offen im Hintergrund
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'&&date()){showTip();recipe();cd=ymd(new Date());cm=cd.slice(0,7);cal()}});
$('tnext').onclick=()=>{tipp=(tipp+1)%FOOD.tipps.length;showTip()};
$('zeit').innerHTML=steps(FOOD.zeit);$('essen').innerHTML=steps(FOOD.essen);$('irr').innerHTML=steps(FOOD.irrtum);
$('prot').innerHTML=[...FOOD.eiweiss].sort((a,b)=>b[2]-a[2]).map(([n,p,g,v])=>`<div${v?' class="veg"':''}><span>${n}<small>${p}</small></span><i style="--w:${g/35}"></i><b>${g} g</b></div>`).join('');
showTip();need();
// ---------- Haut ----------
function skinTyp(){const s=SKIN.typ[food.s];$('skn').textContent=(s.n=='Sensibel'?'Sensibl':s.n)+'e Haut';$('sku').innerHTML=s.t.map(x=>`<li>${ok}${x}</li>`).join('');document.querySelectorAll('#skt button').forEach(b=>{const on=b.dataset.s2==food.s;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
function skin(h){$('fo').hidden=h!=0;$('ta').hidden=h!=1;$('sk').hidden=h!=2;$('fh').textContent=['Ernährung','Esstagebuch','Schöne Haut'][h];document.querySelectorAll('#fseg a').forEach((a,i)=>{const on=i==h;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
$('skt').innerHTML=Object.entries(SKIN.typ).map(([k,s])=>`<button data-s2="${k}">${s.n}</button>`).join('');
$('skt').onclick=e=>{const k=e.target.dataset.s2;if(k){food.s=k;keepFood();skinTyp()}};
for(const[i,L]of[['skd',SKIN.tag],['sks',SKIN.sport],['skm',SKIN.mehr],['ski',SKIN.irrtum]])$(i).innerHTML=steps(L);
$('ske').innerHTML=SKIN.essen.map(x=>`<li>${ok}${x}</li>`).join('');$('ska').innerHTML=SKIN.arzt.map(x=>`<li><svg viewBox="0 0 20 20"><path d="M10 3v8M10 16.500v.1"/></svg>${x}</li>`).join('');skinTyp();
// ---------- Workout zuhause ----------
let run=null,WK=null,tickW=0,stufe='mittel',wake=null,snd=null;
try{const s=localStorage.getItem('gt-stufe');if(STUFEN[s])stufe=s}catch{}
let ger='';try{ger=localStorage.getItem('gt-ger')||''}catch{} // zuletzt gewähltes Kardiogerät
const exOf=w=>w.kard&&!w.mix?[by[w.L.includes(ger)?ger:w.L[0]]]:w.L.map(id=>by[stufe=='leicht'&&w.leicht?.[id]||id]),LEV=w=>w.dehn?DZEIT:w.kard?KZEIT:STUFEN,zeit=w=>w.fix||LEV(w)[stufe],lang=(w,e)=>zeit(w).w*(w.dehn&&e.side?2:1),mins=w=>{if(w.kard)return Math.round(w.ph(stufe).reduce((a,x)=>a+x[0],0)/60);const s=zeit(w),E=exOf(w);return Math.round((s.r*(E.reduce((a,e)=>a+lang(w,e),0)+E.length*s.p)-s.p+10)/60)};
const works=()=>{const me=isWoman()?'f':'m',rank=w=>w.g?0:1;$('wlh').textContent={geraete:'Schwerpunkte',zuhause:'Fertige Workouts',kardio:'Programme mit Timer',dehnen:'Fertige Abläufe'}[ort];$('wls').textContent={geraete:'Fertige Zusammenstellungen für deinen Plan.',zuhause:'Mit Timer, ohne Geräte. Einfach mitmachen.',kardio:'Du wählst das Gerät, die App sagt dir Tempo und Pausen an.',dehnen:'Mit Timer. Die Figur zeigt dir jede Dehnung und wechselt mit dir die Seite.'}[ort];$('wle').textContent={geraete:'Alle Geräte',zuhause:'Einzelne Übungen',kardio:'Alle Kardiogeräte',dehnen:'Einzelne Dehnübungen'}[ort];
 $('wlist').innerHTML=(ort=='geraete'?STUDIO:WORK).filter(w=>wo(w)==ort).filter(w=>!w.g||w.g==me).sort((a,b)=>rank(a)-rank(b)).map(w=>`<a href="#${w.id}">${EX3.pic(by[w.bild||w.L[1]],w.bild?.8:1)}<span><b>${w.n}</b>${w.i}<br>${w.kard?`Etwa ${mins(w)} Minuten`:`${w.L.length} Übungen${w.studio?'':`, etwa ${mins(w)} Minuten`}`}</span></a>`).join('')};
$('wst').innerHTML=Object.entries(STUFEN).map(([k,s])=>`<button data-st="${k}">${s.n}</button>`).join('');
$('wst').onclick=e=>{const k=e.target.dataset.st;if(k){stufe=k;try{localStorage.setItem('gt-stufe',k)}catch{}showWork(WK);works()}};
const mmss=t=>`${Math.floor(t/60)}:${pad2(t%60)}`,spanne=t=>t%60?t<60?t+' s':mmss(t)+' min':t/60+' min';
// Balken je Abschnitt: Breite = Dauer, Höhe = Anstrengung
const profil=(P,at=-1)=>P.map((x,i)=>`<i class="${i==at?'on':i<at?'ok':''}" style="flex-grow:${x[0]};height:${10+x[2]*11}%"></i>`).join('');
// gleiche Wechsel zusammenfassen: 6 × 1 min zügig, 1:30 min locker
function ablauf(P){const L=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[i+1],q=(x,y)=>x&&y&&x[0]==y[0]&&x[1]==y[1]&&x[4]==y[4];let n=1;while(b&&q(P[i+n*2],a)&&q(P[i+n*2+1],b))n++;if(n>1){L.push([`${n} ×`,`${spanne(a[0])} ${a[1].toLowerCase()}, ${spanne(b[0])} ${b[1].toLowerCase()}`,a[3]]);i+=n*2-1}else L.push([spanne(a[0]),a[1]+(a[4]&&a[2]?', '+by[a[4]].n:''),a[3]])}return L}
const lack=w=>w.L.filter(id=>!rows.some(r=>r.id=='fav-'+id));
function showWork(w){WK=w;const s=zeit(w),D=!!w.dehn,K=!!w.kard,on=run&&run.W==w;
 $('wpre').hidden=!!on;$('wrun').hidden=!on||run.over;$('wdone').hidden=!on||!run.over;if(on)return;
 $('wn').textContent=w.n;$('wi').textContent=w.i;$('wsl').textContent=D?'Wie viel Zeit hast du?':'Wie fit bist du?';$('wend').textContent=K?'Training beenden':D?'Dehnen beenden':'Workout beenden';$('wtrink').textContent=D?'Trink etwas und bleib noch einen Moment locker.':'Trink etwas und dehn dich kurz.';
 $('wger').hidden=!K||!!w.mix||w.L.length<2;$('wsl').hidden=$('wst').hidden=!!w.fix;$('wabl').hidden=!K;if(K){const P=w.ph(stufe);$('wprof').innerHTML=profil(P);$('wab').innerHTML=ablauf(P).map(([a,b,c])=>`<li><b>${a}</b><span><strong>${b}</strong>${c}</span></li>`).join('');$('wgs').innerHTML=w.L.map(id=>`<option value="${id}">${by[id].n}</option>`).join('');$('wgs').value=exOf(w)[0].id}
 if(K&&document.activeElement!=$('wka')&&document.activeElement!=$('wkg')){$('wka').value=alter()||'';$('wkg').value=de(food.kg);$('wkerr').textContent=''}$('wkoe').hidden=!K;if(K)koerper(w);
 $('wd').textContent=K?`Zusammen etwa ${mins(w)} Minuten, mit Aufwärmen und Auslaufen.`:D?`Jede Dehnung ${s.w} Sekunden halten, bei einseitigen Übungen je Seite.${s.r>1?` ${s.r} Runden.`:''} Zusammen etwa ${mins(w)} Minuten.`:`${s.r} Runden mit je ${s.w} Sekunden Übung und ${s.p} Sekunden Pause, etwa ${mins(w)} Minuten.`;
 $('wlev').hidden=!!w.studio;$('wcard').hidden=!w.studio;$('wexh').textContent=K?(w.mix?'Deine Geräte':'So geht die Bewegung'):'Übungen';$('wgo').disabled=false;$('wgo').textContent=K?'Kardio starten':D?'Dehnen starten':'Workout starten';
 if(w.studio){$('wct').textContent='So baust du Muskeln auf';$('wtips').innerHTML=w.tip.map(x=>`<li>${ok}${x}</li>`).join('');const all=!lack(w).length;$('wgo').disabled=all;$('wgo').textContent=all?'Alle Übungen sind in deinem Plan':'In meinen Plan übernehmen'}
 $('wex').innerHTML=exOf(w).map(e=>row(e,w.studio?e.r+(e.hold?' Sekunden':' Wiederholungen'):D?`${e.m.map(mn).join(', ')}<br>${s.w} Sekunden${e.side?' je Seite':''}`:undefined)).join('');
 document.querySelectorAll('#wst button').forEach(b=>{const on=b.dataset.st==stufe;b.textContent=LEV(w)[b.dataset.st].n;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
// Alter und Gewicht für die Kalorien; gelten auch für den Eiweißbedarf und das Esstagebuch
function koerper(w){$('wkn').textContent=alter()?`Dieses Programm verbraucht etwa ${de(Math.round(w.ph(stufe).reduce((s,x)=>s+(x[2]?kcalMin(by[x[4]]||exOf(w)[0],x[2])*x[0]/60:0),0)/10)*10)} kcal. Das ist eine Schätzung, die Anzeige am Gerät kann abweichen.`:'Trag dein Alter ein, dann zählt die App beim Training deine Kalorien mit.'}
$('wka').oninput=$('wkg').oninput=()=>{const a=num('wka'),k=num('wkg');daten({a,kg:k});$('wkerr').textContent='';koerper(WK)};
$('wka').onchange=$('wkg').onchange=()=>{const a=num('wka'),k=num('wkg');$('wkerr').textContent=$('wka').value&&!(a>=14&&a<=100)?'Trag ein Alter von 14 bis 100 Jahren ein.':!(k>=30&&k<=250)?'Trag ein Gewicht von 30 bis 250 kg ein.':''};
$('wbk').onclick=()=>location.hash=WK.zu||wo(WK);
$('wgs').onchange=()=>{ger=$('wgs').value;try{localStorage.setItem('gt-ger',ger)}catch{}showWork(WK)};
function beep(f,d=.14){try{const o=snd.createOscillator(),g=snd.createGain();o.frequency.value=f;g.gain.setValueAtTime(.18,snd.currentTime);g.gain.exponentialRampToValueAtTime(.001,snd.currentTime+d);o.connect(g).connect(snd.destination);o.start();o.stop(snd.currentTime+d)}catch{}}
const awake=async on=>{try{if(on&&!wake){wake=await navigator.wakeLock.request('screen');wake.onrelease=()=>wake=null;if(!run||run.held||run.over)awake(false)}else if(!on&&wake)await wake.release()}catch{}};
// Ablauf: bereit -> (Übung -> Pause) ... ; left = Millisekunden bis zum nächsten Abschnitt
$('wgo').onclick=()=>{if(WK.studio){try{save(rows.concat(lack(WK).map((id,i)=>({id:'fav-'+id,ex:id,fav:true,at:Date.now()+i}))));showWork(WK);bar('<span>Du findest sie unter Training, Mein Plan.</span><button data-x>Schließen</button>')}catch{fail()}return}
 const s=zeit(WK),E=exOf(WK),P=[{e:E[0],t:10,k:'bereit',i:0,r:1}];
 if(WK.kard){const L=WK.ph(stufe);P[0].e=by[L[0][4]]||E[0];L.forEach(([t,n,b,tip,g],i)=>P.push({e:by[g]||E[0],t,k:b?'los':'pause',i,r:1,n,b,tip}))}
 else for(let r=1;r<=s.r;r++)E.forEach((e,i)=>{P.push({e,t:lang(WK,e),k:'los',i,r});if(r<s.r||i<E.length-1)P.push({e:E[(i+1)%E.length],t:s.p,k:'pause',i:(i+1)%E.length,r:i<E.length-1?r:r+1})});
 bar('');run={W:WK,E,P,s,at:0,left:10000,last:0,clock:0,held:false,done:{},ms:{},kc:{},start:Date.now(),sec:-1};
 try{snd=snd||new(window.AudioContext||webkitAudioContext)();snd.resume()}catch{}
 showWork(WK);phase();hold(false);scrollTo(0,0)};
function phase(){const x=run.P[run.at],K=run.W.kard;if(!K||run.P[run.at-1]?.e!=x.e)run.clock=0;run.sec=-1;run.half=false;
 $('wpos').textContent=`Runde ${x.r} von ${run.s.r}, Übung ${x.i+1} von ${run.E.length}`;$('wname').textContent=x.e.n;
 $('wphase').textContent=x.k=='los'?(x.e.dehn&&x.e.hold?'Halten und atmen':'Los!'):x.k=='pause'?'Pause. Gleich:  '+x.e.n:'Mach dich bereit';$('wphase').className=x.k;
 $('wtip').textContent=x.e.do[x.k=='los'?1:0];$('wprof2').hidden=!K;$('wrun').classList.toggle('kard',!!K);$('wkcal').hidden=!K||!alter();
 if(K){$('wpos').textContent=x.n?`Abschnitt ${run.at} von ${run.P.length-1}`:'Gleich geht es los';if(x.n)$('wphase').textContent=x.b?`${x.n}, Anstrengung ${x.b} von 10`:`${x.n}. Gleich: ${x.e.n}`;$('wtip').textContent=x.tip||'Stell dein Gerät ein und fang locker an.';$('wprof2').innerHTML=profil(run.P.slice(1).map(q=>[q.t,'',q.b]),run.at-1)}
 paint()}
function paint(){const x=run.P[run.at],n=Math.ceil(run.left/1000);
 if(run.W.kard){$('wprof2').querySelector('.on')?.style.setProperty('--f',(100-run.left/x.t/10).toFixed(1)+'%');const k=String(Math.floor(Object.values(run.kc).reduce((a,b)=>a+b,0)));if(run.kt!==k||!$('wkcal').firstChild)$('wkcal').innerHTML=`<b>${run.kt=k}</b>kcal verbraucht`}
 $('wprog').style.width=(100-run.left/x.t/10)+'%';
 if(n!=run.sec){run.sec=n;$('wtime').textContent=x.n&&x.t>=60?mmss(n):n;if(!run.held&&n<=3&&n>0&&run.left<x.t*1000-500)beep(620)}
 // bei einseitigen Übungen nach der Hälfte wechseln
 if(x.k=='los'&&x.e.side&&!run.half&&run.left<=x.t*500){run.half=true;$('wphase').textContent='Seite wechseln!';beep(760,.3);navigator.vibrate?.(200)}
 // Dehnen: einmal hinein, halten und erst am Ende lösen; die zweite Hälfte zeigt die andere Seite
 const T=x.t*1000/(x.e.side?2:1),c=(x.t*1000-run.left)%T;
 onWork(x.e,!soft()?1:x.k=='los'&&x.e.dehn&&x.e.hold?Math.min(c<2800?ease(c/2800):halt(c-2800),c>T-1600?ease((T-c)/1600):1):move(x.e,run.clock)[0],x.k=='los'&&!!x.e.dehn&&run.half)}
function step(t){if(!run||run.held||run.over)return;const d=run.last?Math.min(1000,t-run.last):0;run.last=t;run.left-=d;{const x=run.P[run.at];run.clock+=d*(x.b?.72+x.b*.06:1);if(x.b){run.ms[x.e.id]=(run.ms[x.e.id]||0)+d;run.kc[x.e.id]=(run.kc[x.e.id]||0)+kcalMin(x.e,x.b)*d/60000}}
 if(run.left<=0){const x=run.P[run.at];if(x.k=='los'&&!x.n)run.done[x.e.id]=(run.done[x.e.id]||0)+1;next()}else paint();
 if(run&&!run.over)tickW=requestAnimationFrame(step)}
function next(){if(++run.at>=run.P.length)return finish();const x=run.P[run.at];run.left=x.t*1000;phase();beep(x.k=='los'?988:494,.35);navigator.vibrate?.(x.k=='los'?[120,80,120]:250)}
function hold(h){if(!run||run.over)return;const was=run.held;run.held=h;$('wpause').textContent=h?'Weiter':'Pause';$('wtime').classList.toggle('held',h);awake(!h);if(!h&&(was||!run.last)){run.last=0;cancelAnimationFrame(tickW);tickW=requestAnimationFrame(step)}}
$('wpause').onclick=()=>{snd?.resume?.();hold(!run.held)};
$('wskip').onclick=()=>{next();if(!run.over&&run.held)paint()};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')hold(true)});
// Kardio: je Gerät ein Eintrag mit den wirklich trainierten Minuten
function finishK(){const at=Date.now(),L=Object.entries(run.ms).filter(([,t])=>t>=30000).map(([ex,t],i)=>({id:'w'+at+'-'+i,ex,kg:0,reps:Math.round(t/60000),W:run.W.id,at:at-i,...(alter()?{kc:Math.round(run.kc[ex]||0)}:{})}));if(!L.length){quit();return}
 run.over=true;awake(false);try{save(rows.concat(L))}catch{fail()}beep(784,.2);setTimeout(()=>beep(1047,.5),180);
 $('wsum').textContent=`${run.W.n}: ${bilanz(L)}${run.W.mix?'':', '+by[L[0].ex].n}.${alter()?` Du hast etwa ${de(L.reduce((a,r)=>a+r.kc,0))} kcal verbraucht.`:''}`;showWork(run.W);scrollTo(0,0)}
// Je Übung ein Eintrag im Tagebuch; nur vollständig geschaffte Runden zählen
function finish(){if(run.W.kard)return finishK();const at=Date.now(),L=Object.entries(run.done),n=L.reduce((s,[,x])=>s+x,0);run.over=true;awake(false);
 if(n){try{save(rows.concat(L.map(([ex,x],i)=>({id:'w'+at+'-'+i,ex,kg:0,reps:run.s.w,sec:true,x,W:run.W.id,at:at-i}))))}catch{fail()}beep(784,.2);setTimeout(()=>beep(1047,.5),180)}
 else{quit();return}
 const min=Math.max(1,Math.round((at-run.start)/60000));$('wsum').textContent=`${run.W.n}: ${n} ${run.W.dehn?(n==1?'Dehnung':'Dehnungen'):n==1?'Satz':'Sätze'} in ${de(min)} ${min==1?'Minute':'Minuten'}.`;showWork(run.W);scrollTo(0,0)}
function quit(){awake(false);run=null;if(WK)showWork(WK)}
$('wend').onclick=finish;$('wok').onclick=()=>{const h=WK.zu||wo(WK);quit();location.hash=h};
works();
// ---------- Mein Programm ----------
// coach = Ergebnis von PLANER.bauen samt Antworten (a) und Startzeit (at); Trainingstage heißen p-0 … p-5
let COACHW=[],coach=null,ZW=null;
// Timer für eine einzelne Kardio-Übung mit frei gewählter Dauer
const ktNote=()=>{const m=DAUER('ktm');$('kterr').textContent='';$('ktn').textContent=m&&alter()?`Etwa ${de(Math.round(kcalMin(cur)*m))} kcal bei gleichmäßigem Tempo.`:m?'Trag im Menü unter „Meine Daten“ dein Alter ein, dann zählt der Timer deine Kalorien mit.':''};
$('ktm').oninput=ktNote;
$('ktgo').onclick=()=>{const m=DAUER('ktm'),e=cur;if(!m){$('kterr').textContent=DFEHL;$('ktm').focus();return}
 const s=m*60;if(run)quit();try{snd=snd||new(window.AudioContext||webkitAudioContext)();snd.resume()}catch{}
 ZW={id:'t-kardio',n:e.n,i:`${m} Minuten`,kard:1,L:[e.id],zu:e.id,fix:{},ph:()=>s<600?[[s,'Gleichmäßig',5,'Bleib in einem Tempo, bei dem du noch reden kannst.']]:[[120,'Aufwärmen',3,'Ganz locker beginnen und das Tempo langsam steigern.'],[s-240,'Gleichmäßig',5,'Bleib in einem Tempo, bei dem du noch reden kannst.'],[120,'Auslaufen',2,'Langsamer werden, bis der Atem wieder ruhig ist.']]};
 los=true;location.hash='t-kardio'};
let los=false;
const KP='gt-coach',ORTN={studio:'im Fitnessstudio',zuhause:'zuhause'};
function setCoach(c){localStorage.setItem(KP,JSON.stringify(c));coachAn(c)}
function coachAn(c){coach=c;for(let i=0;i<6;i++)KIND['p-'+i]=c?.tage[i]?.n||'Training aus einem früheren Programm';
 COACHW=(c?.tage||[]).flatMap((t,i)=>{const zu='p-'+i,k=(x,n,art,id)=>({id:zu+id,n,i:`${by[x.ex].n}, ${x.min} Minuten.`,kard:1,L:[x.ex],zu,fix:{},ph:()=>PLANER.phasen({...x,art:art||x.art})});
  return[t.warm&&k(t.warm,'Aufwärmen','warm','-w'),t.warmL&&{id:zu+'-w',n:'Aufwärmen',i:'Kleine Bewegungen, bis dir warm ist.',L:t.warmL,zu,fix:{w:30,p:10,r:2}},t.L&&t.fix&&{id:zu+'-m',n:'Muskeltraining',i:t.n+' mit Timer.',L:t.L.map(x=>x.ex),zu,fix:t.fix},t.kard&&k(t.kard,'Kardio','','-k'),{id:zu+'-d',n:'Dehnen',i:'Zum Abschluss, passend zu deinem Training.',dehn:1,L:t.dehn,zu,fix:{w:t.halt,p:8,r:1}}].filter(Boolean)})}
const heutig=()=>{const now=ymd(new Date());return rows.filter(r=>!r.fav&&r.ex&&r.at>=(coach?.at||0)&&ymd(new Date(r.at))==now)};
// heutiger Stand eines Trainingstags je Abschnitt
function stand(i){const t=coach.tage[i],R=heutig(),z='p-'+i,H=x=>R.some(r=>r.W==z+x),S=t.L?.map(x=>R.filter(r=>r.ex==x.ex&&r.W!=z+'-w').reduce((a,r)=>a+(+r.x||1),0)),soll=t.satz||t.fix?.r;
 return{w:H('-w'),S,soll,m:!!t.L&&S.every(n=>n>=soll),k:!!t.kard&&minuten(R.filter(r=>r.ex==t.kard.ex&&r.W!=z+'-w'))>=t.kard.min*.8,d:H('-d')}}
const teil=t=>[t.L&&`${t.L.length} Übungen`,t.kard&&`${t.kard.min} Minuten Kardio`,'Dehnen'].filter(Boolean).join(', ');
const wt=()=>new Date().getDay()||7;
function programm(){if(!coach){$('prog').innerHTML=`<div class="pcard"><h2>Trainingsplan automatisch erstellen</h2><p>Beantworte ein paar kurze Fragen zu dir und deinem Ziel. Du bekommst ein Programm mit Aufwärmen, Muskeltraining, Kardio und Dehnen.</p><a class="go" href="#planer">Los geht’s</a></div>`;return}
 const h=wt(),T=coach.tage,i=T.map((t,i)=>[(t.d-h+7)%7,i]).sort((a,b)=>a[0]-b[0])[0],t=T[i[1]],s=stand(i[1]),fertig=!i[0]&&(t.L?s.m:s.k);
 $('prog').innerHTML=`<div class="pcard"><h2>Mein Programm</h2><p>Ziel: ${PLANER.ZIEL[coach.ziel]}</p>${fertig?'<p class="pok">Heute geschafft. Stark!</p>':`<a class="go" href="#p-${i[1]}">${i[0]?`${i[0]==1?'Morgen':PLANER.TAG[t.d]}: ${t.n}`:`Heute: ${t.n}`}</a>`}<div class="ptage">${T.map((t,i)=>`<a href="#p-${i}"><i class="${t.d==h?'on':''}">${PLANER.TAG[t.d].slice(0,2)}</i><span><b>${t.n}</b><small>${t.min} Minuten${coach.a.ort=='beides'?' '+ORTN[t.o]:''}: ${teil(t)}</small></span></a>`).join('')}</div><details><summary>So steigerst du dich</summary>${steig(coach)}</details><div class="fields"><a class="go alt" href="#planer">Neu erstellen</a><button class="go alt" id="pweg">Löschen</button></div></div>`;
 $('pweg').onclick=()=>{const c=coach,L=plans;try{localStorage.removeItem(KP);coachAn(null);keepPlans(L.filter(p=>!/^p-/.test(p.k)));kinds();programm();bar('<span>Programm gelöscht</span><button data-undo>Rückgängig</button>');$('bar').querySelector('[data-undo]').onclick=()=>{setCoach(c);keepPlans(L);kinds();programm();bar('')};undoT=setTimeout(()=>bar(''),6000)}catch{fail()}}}
const steig=c=>`<dl class="steps">${c.steig.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>${c.notiz.map(x=>`<p class="note">${esc(x)}</p>`).join('')}`;
let tagI=0;
function showTag(){const m=location.hash.match(/^#p-(\d)$/);if(m)tagI=+m[1];const t=coach?.tage[tagI];if(!t)return;const s=stand(tagI),z='#p-'+tagI;let n=0;
 $('pgn').textContent=t.n;$('pgs').textContent=`Jeden ${PLANER.TAG[t.d]}, etwa ${t.min} Minuten ${ORTN[t.o]}`;
 const block=(h,min,done,html,go)=>`<section class="tb${done?' done':''}"><h2><i>${done?ok:++n}</i>${h}<small>${min} Minuten</small></h2>${html}${go?`<a class="go${done?' alt':''}" href="${go[0]}">${done?'Noch einmal':go[1]}</a>`:''}</section>`,dr=id=>row(by[id],by[id].m.map(mn).join(', '));n=0;
 const teile=[[ 'Aufwärmen',t.warm?.min||3,s.w,`<div class="list">${(t.warm?[t.warm.ex]:t.warmL).map(id=>row(by[id],t.warm?'Locker beginnen':'30 Sekunden')).join('')}</div>`,[z+'-w','Aufwärmen starten']],
  t.L&&['Muskeltraining',t.kmin,s.m,`<p class="sub">${t.fix?`${t.fix.r} Runden mit je ${t.fix.w} Sekunden Übung und ${t.fix.p} Sekunden Pause. Der Timer führt dich durch.`:`Tipp auf eine Übung und trag jeden Satz ein. Dazwischen ${t.pause} Sekunden Pause. Nimm ein Gewicht, mit dem du die Wiederholungen sauber schaffst.`}</p><div class="list">${t.L.map((x,i)=>row(by[x.ex],(t.fix?`${t.fix.r} × ${t.fix.w} Sekunden`:`${t.satz} × ${x.r}${by[x.ex].side||by[x.ex].r.includes('je Seite')?' je Seite':''}`)+(s.S[i]?`<br><em>${s.S[i]>=s.soll?'Geschafft':`Heute ${s.S[i]} von ${s.soll}`}</em>`:''))).join('')}</div>`,t.fix&&[z+'-m','Muskeltraining starten']],
  t.kard&&['Kardio',t.kard.min,s.k,`<div class="list">${row(by[t.kard.ex],{ruhig:'Gleichmäßiges Tempo',intervall:'Zügig und locker im Wechsel',sanft:'Ganz lockeres Tempo'}[t.kard.art])}</div>`,[z+'-k','Kardio starten']],
  ['Dehnen',t.dmin,s.d,`<div class="list">${t.dehn.map(id=>row(by[id],`${t.halt} Sekunden${by[id].side?' je Seite':''}`)).join('')}</div>`,[z+'-d','Dehnen starten']]].filter(Boolean);
 $('pgl').innerHTML=teile.map((x,i)=>{n=i;return block(...x)}).join('')}
$('tbk').onclick=()=>location.hash='training';
const pauseS=e=>{const t=/^p-\d$/.test(back)&&coach?.tage[back.slice(2)];return e?.dehn?15:t&&t.pause&&t.L.some(x=>x.ex===e?.id)?t.pause:e?.home?60:90};
// Fragebogen: eine Frage je Seite, am Ende das fertige Programm zum Ansehen
let fi=0,ant=null,neu=null;
const FRG=PLANER.FRAGEN,kardO=()=>KARDIO.filter(e=>ant.ort=='beides'||(ant.ort=='studio'?!e.frei:!/^k-(stair|gehen|ski)$/.test(e.id))).map(e=>[e.id,e.n]);
function frage(start){if(start){fi=0;neu=null;ant=coach?structuredClone(coach.a):{ziel:{ab:'fett',muskel:'muskel',fit:'gesund'}[food.z],ort:'',erf:'',tage:[1,3,5],min:45,fokus:[],weh:[],kard:[]}}
 const q=FRG[fi],k=q.id=='koerper',O=q.id=='kard'?kardO():q.o;$('qf').hidden=false;$('qr').hidden=true;$('qe').textContent='';
 $('qp').firstChild.style.width=(fi+1)/FRG.length*100+'%';$('qp').setAttribute('aria-valuenow',fi+1);$('qn').textContent=`Frage ${fi+1} von ${FRG.length}`;$('qh').textContent=q.f;$('qs').textContent=q.h||'';$('qs').hidden=!q.h;
 $('qk').hidden=!k;$('qo').hidden=k;if(k){$('qa').value=alter()||'';$('qg').value=de(food.kg);$('qh2').value=groesse()||''}
 else{if(q.id=='kard')ant.kard=ant.kard.filter(x=>O.some(o=>o[0]==x));$('qo').className='opts'+(O[0].length<3?' eng':'');$('qo').innerHTML=O.map(([v,n,t],i)=>`<button data-o="${i}" role="${q.viele?'checkbox':'radio'}">${q.viele?`<i>${ok}</i>`:''}<span><b>${n}</b>${t?`<small>${t}</small>`:''}</span></button>`).join('');$('qo').setAttribute('role',q.viele?'group':'radiogroup');$('qo').setAttribute('aria-labelledby','qh');wahl()}
 $('qgo').textContent=fi==FRG.length-1?'Programm erstellen':'Weiter';scrollTo(0,0);if(!start)$('qh').focus({preventScroll:true})}
const optL=()=>FRG[fi].id=='kard'?kardO():FRG[fi].o;
function wahl(){const q=FRG[fi],O=optL();document.querySelectorAll('#qo button').forEach((b,i)=>{const v=O[i][0],on=q.viele?ant[q.id].includes(v):ant[q.id]===v;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)})}
$('qo').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=FRG[fi],v=optL()[b.dataset.o][0];$('qe').textContent='';
 if(!q.viele)ant[q.id]=v;else{const L=ant[q.id];if(L.includes(v))ant[q.id]=L.filter(x=>x!=v);else if(L.length>=q.viele){$('qe').textContent=q.id=='tage'?'Lass einen Tag frei. Nimm erst einen anderen heraus.':`Du kannst höchstens ${q.viele} auswählen. Nimm erst eins heraus.`;return}else ant[q.id]=[...L,v]}wahl()};
$('qgo').onclick=()=>{const q=FRG[fi],E=(t,i)=>{$('qe').textContent=t;if(i)$(i).focus()};
 if(q.id=='koerper'){const a=num('qa'),kg=num('qg'),h=num('qh2');if(!OKD.a(a))return E(FEHLD.a,'qa');if(!OKD.kg(kg))return E(FEHLD.kg,'qg');if($('qh2').value.trim()&&!OKD.h(h))return E(FEHLD.h,'qh2');daten({a,kg,h})}
 else if(q.viele?!q.frei&&!ant[q.id].length:!ant[q.id])return E(q.viele?'Wähl mindestens einen Tag aus.':'Wähl eine Antwort aus.');
 if(++fi<FRG.length)frage();else{fi=FRG.length-1;ergebnis()}};
$('qbk').onclick=()=>{if(!$('qr').hidden)frage();else if(fi){fi--;frage()}else location.hash='training'};
function ergebnis(){Object.assign(ant,{alter:alter(),kg:food.kg,cm:groesse()});ant.tage.sort((a,b)=>a-b);const c=PLANER.bauen(ant),herz=ant.weh.includes('herz');$('qf').hidden=true;$('qr').hidden=false;
 if(c.stopp){neu=null;$('qr').innerHTML=`<h1 tabindex="-1">Hier hilft dir ein Mensch besser</h1><p style="margin:14px 0 20px">${c.stopp}</p><a class="go" href="#training">Zurück zum Training</a>`}
 else{neu={...c,a:structuredClone(ant)};$('qr').innerHTML=`<h1 tabindex="-1">Dein Programm</h1><p class="sub" style="margin-top:8px">Ziel: ${PLANER.ZIEL[c.ziel]}. ${c.tage.length==1?'Ein Training':c.tage.length+' Trainings'} pro Woche${coach?'. Es ersetzt dein bisheriges Programm':''}.</p>${c.notiz.length?`<div class="pcard hin">${c.notiz.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
 ${c.tage.map(t=>`<div class="pcard"><h2>${PLANER.TAG[t.d]}: ${t.n}</h2><p>Etwa ${t.min} Minuten ${ORTN[t.o]}</p><dl class="steps"><dt>Aufwärmen</dt><dd>${t.warm?`${by[t.warm.ex].n}, ${t.warm.min} Minuten`:t.warmL.map(id=>by[id].n).join(', ')}</dd>${t.L?`<dt>Muskeltraining</dt><dd>${t.L.map(x=>by[x.ex].n).join(', ')}<br>${t.satz?`Je ${t.satz} Sätze`:`${t.fix.r} Runden mit Timer`}</dd>`:''}${t.kard?`<dt>Kardio</dt><dd>${by[t.kard.ex].n}, ${t.kard.min} Minuten</dd>`:''}<dt>Dehnen</dt><dd>${t.dehn.map(id=>by[id].n).join(', ')}</dd></dl></div>`).join('')}
 <div class="pcard"><h2>So steigerst du dich</h2>${steig({...c,notiz:[]})}</div>${herz?'<label class="chk"><input type="checkbox" id="qarzt"><span>Ich habe ärztlich abgeklärt, dass ich trainieren darf.</span></label>':''}<p class="err" id="qe2" role="alert"></p><button class="go" id="qja">Programm übernehmen</button><button class="go alt" id="qneu" style="margin-top:12px">Antworten ändern</button><p class="note">Das Programm ist eine allgemeine Empfehlung und ersetzt keine ärztliche Beratung. Hör bei Schmerzen, Schwindel oder Brustenge sofort auf.</p>`;
  $('qneu').onclick=()=>{fi=0;frage()};$('qja').onclick=()=>{if(herz&&!$('qarzt').checked){$('qe2').textContent='Klär das bitte zuerst ärztlich ab und setz dann den Haken.';return}nimmP()}}
 scrollTo(0,0);$('qr').querySelector('h1').focus({preventScroll:true})}
function nimmP(){const alt=coach,h=wt(),now=Date.now();try{setCoach({...neu,at:now})}catch{fail();return}
 const L=neu.tage.map((t,i)=>{const d=noon(ymd(new Date()));d.setDate(d.getDate()+(t.d-h+7)%7);return{id:'p'+now+i,d:ymd(d),k:'p-'+i,t:'',w:true,u:'',x:[],ok:[]}});
 if(!keepPlans(plans.filter(p=>!/^p-/.test(p.k)).concat(L))){coachAn(alt);try{alt?setCoach(alt):localStorage.removeItem(KP)}catch{}return}
 kinds();location.hash='training';bar('<span>Dein Programm steht jetzt auch im Kalender.</span><button data-x>Schließen</button>');undoT=setTimeout(()=>bar(''),6000)}
// ---------- Trainingskalender ----------
// Eintrag: d = Datum, k = Art, t = Uhrzeit, w = jede Woche, u = Serie endet, x = ausgelassene Tage, ok = von Hand abgehakt
const KIND={...Object.fromEntries(WORK.map(w=>[w.id,w.n+(w.dehn||w.kard?'':' zuhause')])),...Object.fromEntries(STUDIO.map(w=>[w.id,w.n+' im Studio'])),plan:'Mein Plan im Studio',...Object.fromEntries(Object.keys(MUS).map(k=>['m-'+k,mn(k)+' im Studio'])),'x-ausdauer':'Kardio nach Wahl',...Object.fromEntries(KARDIO.map(e=>[e.id,e.n])),'x-dehnen':'Dehnen','x-frei':'Freies Training'};
try{const c=PLANER.pruef(JSON.parse(localStorage.getItem(KP)));coachAn(c)}catch{coachAn(null)}
const pad2=n=>String(n).padStart(2,'0'),ymd=d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`,noon=s=>new Date(s+'T12:00');
const isDay=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!isNaN(noon(s)),days2=a=>Array.isArray(a)?a.filter(isDay):[];
const okPlans=a=>Array.isArray(a)?a.filter(p=>p&&typeof p.id=='string'&&isDay(p.d)&&KIND[p.k]).map(p=>({id:p.id,d:p.d,k:p.k,...(p.m>=1&&p.m<=300?{m:Math.round(p.m)}:{}),t:/^\d\d:\d\d$/.test(p.t)?p.t:'',w:!!p.w,u:isDay(p.u)?p.u:'',x:days2(p.x),ok:days2(p.ok)})):[];
let plans=[],cd=ymd(new Date()),cm=cd.slice(0,7);
try{plans=okPlans(JSON.parse(localStorage.getItem('gt-cal')))}catch{}
function keepPlans(L){try{localStorage.setItem('gt-cal',JSON.stringify(L));plans=L;cal();return true}catch{fail();return false}}
const change=(id,f)=>keepPlans(plans.map(p=>p.id==id?{...p,...f(p)}:p));
const planned=s=>plans.filter(p=>p.w?s>=p.d&&(!p.u||s<=p.u)&&!p.x.includes(s)&&noon(s).getDay()==noon(p.d).getDay():p.d==s).sort((a,b)=>(a.t||'99').localeCompare(b.t||'99'));
// was an diesem Tag eingetragen wurde, hakt passende Trainings von selbst ab
function auto(p,R){if(/^p-/.test(p.k)){const t=coach?.tage[p.k.slice(2)];if(!t)return false;const I=t.L?t.L.map(x=>x.ex):[t.kard.ex],Q=R.filter(r=>r.at>=coach.at&&!/^p-\d-[wd]$/.test(r.W||''));return I.filter(id=>Q.some(r=>r.ex==id)).length>=Math.ceil(I.length/2)}const fav=rows.filter(r=>r.fav).map(r=>r.ex);return R.some(r=>p.k.startsWith('k-')?r.ex==p.k:p.k=='x-ausdauer'?!!by[r.ex]?.kard:p.k=='x-dehnen'?!!by[r.ex]?.dehn:p.k.startsWith('w-')?r.W==p.k:p.k=='plan'?fav.includes(r.ex):p.k.startsWith('s-')?STUDIO.find(w=>w.id==p.k).L.includes(r.ex):p.k.startsWith('m-')&&!by[r.ex]?.home&&by[r.ex]?.m.includes(p.k.slice(2)))}
const isDone=(p,s,R)=>p.ok.includes(s)||auto(p,R);
function cal(){
 const M={};for(const r of rows)if(!r.fav&&r.ex&&r.at)(M[ymd(new Date(r.at))]??=[]).push(r);
 const now=ymd(new Date()),[y,m]=cm.split('-').map(Number),n=new Date(y,m,0).getDate(),off=(new Date(y,m-1,1).getDay()+6)%7;
 $('cm').textContent=new Date(y,m-1,1).toLocaleDateString('de-DE',{month:'long',year:'numeric'});
 $('cg').innerHTML='<i></i>'.repeat(off)+Array.from({length:n},(_,i)=>{const s=cm+'-'+pad2(i+1),R=M[s]||[],P=planned(s),open=P.filter(p=>!isDone(p,s,R)).length,ok=R.length||P.length>open;
  return`<button data-d="${s}" class="${[s==cd&&'on',s==now&&'now'].filter(Boolean).join(' ')}" aria-pressed="${s==cd}" aria-label="${noon(s).toLocaleDateString('de-DE',{day:'numeric',month:'long'})}${s==now?', heute':''}${open?`, ${open} geplant`:''}${ok?', trainiert':''}">${i+1}<span>${ok?'<b class="ok"></b>':''}${open?`<b class="${s<now?'miss':'pl'}"></b>`:''}</span></button>`}).join('');
 const R=M[cd]||[],P=planned(cd),c=bilanz(R);
 $('cd').textContent=(cd==now?'Heute, ':'')+noon(cd).toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
 $('cl').innerHTML=P.map(p=>{const done=isDone(p,cd,R),self=auto(p,R),to=/^[wskp]-/.test(p.k)?p.k:p.k.startsWith('m-')?p.k.slice(2):{'x-dehnen':'dehnen','x-ausdauer':'kardio'}[p.k]||'';
  return`<div class="cit${done?' done':''}"><button data-ok="${esc(p.id)}" role="checkbox" aria-checked="${done}" aria-label="${KIND[p.k]} erledigt" ${self||cd>now?'disabled':''}>${ok}</button><div><b>${KIND[p.k]}</b><small>${[p.t&&p.t+' Uhr',p.m&&p.m+(p.m==1?' Minute':' Minuten'),p.w&&'jede Woche',done?'erledigt':cd<now&&'nicht gemacht'].filter(Boolean).join(', ')||'geplant'}</small></div>${to&&!done&&cd>=now?`<a href="#${to}">Öffnen</a>`:p.k=='plan'&&!done&&cd>=now?'<button data-plan>Öffnen</button>':''}<button data-cdel="${esc(p.id)}" aria-label="${KIND[p.k]} löschen"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></div>`}).join('')
  +(c?`<p class="sub">${c} im Tagebuch</p>`:'')+(!P.length&&!c?`<p class="sub">${cd<now?'Kein Training eingetragen.':'Noch nichts geplant.'}</p>`:'');
 $('cadd').hidden=cd<now||!$('cf').hidden;if(cd<now)$('cf').hidden=true;
 const T=planned(now).filter(p=>!isDone(p,now,M[now]||[]));$('heute').hidden=!T.length;if(T.length)$('heute').innerHTML=`<b>Heute geplant</b>${T.map(p=>KIND[p.k]+(p.m?`, ${p.m} Minuten`:'')+(p.t?' um '+p.t:'')).join(', ')}`}
// Auswahl passend zur Figur; schon Geplantes bleibt immer sichtbar
function kinds(){const me=isWoman()?'f':'m',old=$('ck').value,no=[...WORK,...STUDIO].filter(w=>w.g&&w.g!=me).map(w=>w.id);
$('ck').innerHTML=[...(coach?[['Mein Programm',k=>/^p-/.test(k)&&!!coach.tage[k.slice(2)]]]:[]),['Zuhause',k=>/^w-(?![dk]-)/.test(k)],['Studio',k=>k=='plan'||/^[ms]-/.test(k)],['Kardio mit eigener Dauer',k=>k=='x-ausdauer'||k.startsWith('k-')],['Kardio-Programme',k=>k.startsWith('w-k-')],['Dehnen',k=>k=='x-dehnen'||k.startsWith('w-d-')],['Anderes',k=>k=='x-frei']].map(([n,f])=>`<optgroup label="${n}">${Object.keys(KIND).filter(k=>f(k)&&!no.includes(k)).map(k=>`<option value="${k}">${KIND[k].replace(/ (zuhause|im Studio)$/,'')}</option>`).join('')}</optgroup>`).join('');if(old&&!no.includes(old))$('ck').value=old;dauerfeld()}
function dauerfeld(){$('cdau').hidden=!/^(k-|x-ausdauer)/.test($('ck').value);$('cerr').textContent=''}
$('ck').onchange=dauerfeld;$('cmi').value=30;$('cmi').oninput=()=>{$('cerr').textContent=''};
kinds();
const turn=d=>{const[y,m]=cm.split('-').map(Number);cm=ymd(new Date(y,m-1+d,1)).slice(0,7);cal()};
$('cp').onclick=()=>turn(-1);$('cn').onclick=()=>turn(1);
$('cg').onclick=e=>{const b=e.target.closest('[data-d]');if(b){cd=b.dataset.d;cal();$('cg').querySelector(`[data-d="${cd}"]`).focus({preventScroll:true})}};
$('cadd').onclick=()=>{$('cf').hidden=false;$('cadd').hidden=true;$('ck').focus({preventScroll:true})};
// Eigene Uhrzeit-Auswahl: Das Fenster von Android schneidet bei großer Schrift Knöpfe ab
$('ch').innerHTML='<option value="">Ohne Uhrzeit</option>'+Array.from({length:24},(_,i)=>`<option value="${pad2(i)}">${pad2(i)} Uhr</option>`).join('');
$('cmin').innerHTML=Array.from({length:12},(_,i)=>`<option>${pad2(i*5)}</option>`).join('');
const uhr=()=>{const n=!$('ch').value;$('cmin').disabled=n;if(n)$('cmin').value='00'};$('ch').onchange=uhr;uhr();
const shut=()=>{$('cf').hidden=true;$('ch').value='';uhr();$('cr').checked=false;$('cmi').value=30;$('cerr').textContent='';cal()};$('cx').onclick=shut;
$('cf').onsubmit=e=>{e.preventDefault();const m=$('cdau').hidden?0:DAUER('cmi');if(!$('cdau').hidden&&!m){$('cerr').textContent=DFEHL;$('cmi').focus();return}if(keepPlans(plans.concat({id:'c'+Date.now()+Math.random().toString(36).slice(2,7),d:cd,k:$('ck').value,...(m?{m}:{}),t:$('ch').value&&$('ch').value+':'+$('cmin').value,w:$('cr').checked,u:'',x:[],ok:[]})))shut()};
$('cl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=cd;
 if('plan'in b.dataset)$('planh').scrollIntoView({behavior:soft()?'smooth':'auto',block:'start'});
 else if(b.dataset.ok)change(b.dataset.ok,p=>({ok:p.ok.includes(s)?p.ok.filter(x=>x!=s):[...p.ok,s]}));
 else if(b.dataset.cdel){const id=b.dataset.cdel,p=plans.find(p=>p.id==id),old=plans,undo=()=>{bar('<span>Training gelöscht</span><button data-undo>Rückgängig</button>');$('bar').querySelector('[data-undo]').onclick=()=>{keepPlans(old);bar('')};undoT=setTimeout(()=>bar(''),6000)};
  if(!p.w){if(keepPlans(plans.filter(q=>q!=p)))undo();return}
  bar('<span>Löschen:</span><button data-one>Nur dieser Tag</button><button data-all>Ab hier alle</button>');
  $('bar').querySelector('[data-one]').onclick=()=>{if(change(id,p=>({x:[...p.x,s]})))undo()};
  $('bar').querySelector('[data-all]').onclick=()=>{const u=noon(s);u.setDate(u.getDate()-1);if(s<=p.d?keepPlans(plans.filter(q=>q.id!=id)):change(id,()=>({u:ymd(u)})))undo()}}};
cal();
addEventListener('hashchange',route);
try{rows=JSON.parse(localStorage.getItem(LS))||[]}catch{}
$('store').textContent='Deine Einträge liegen nur auf diesem Gerät.';
route();
// ---------- Aussehen ----------
const root=document.documentElement;
// Bildfassung: m Mann dunkel, h Mann hell, f Frau hell, d Frau dunkel
const bild=()=>isWoman()?isLight()?'f':'d':isLight()?'h':'m';
// Jede Figur merkt sich ihren Modus; ohne Auswahl Mann dunkel, Frau hell
let modi={};try{modi=JSON.parse(localStorage.getItem('gt-modus'))||{}}catch{}
const modus=v=>{const k=v=='light'?'f':'m';return['hell','dunkel'].includes(modi[k])?modi[k]:k=='f'?'hell':'dunkel'};
const BGS=[['','Farbverlauf'],['see','Bergsee'],['zen','Zen-Steine'],['licht','Seide'],['glas','Glas'],['kugel','Glaskugel']];
function setBg(v){if(!BGS.some(b=>b[0]==v))v='';if(v)root.dataset.bg=v;else delete root.dataset.bg;
 const k=bild();$('bgs').innerHTML=BGS.map(([id,n])=>`<button data-bg-set="${id}" aria-pressed="${id==v}"><i${id?` style="background-image:url(bg/${id}-${k}-k.webp)"`:''}></i>${n}</button>`).join('')}
$('bgs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.bgSet;setBg(v);try{localStorage.setItem('gt-bg',v)}catch{}document.querySelector(`[data-bg-set="${v}"]`).focus({preventScroll:true})};
// Kulisse hinter der 3D-Figur; ohne Auswahl steht sie im Sportstudio
const KUL=[['studio','Sportstudio'],['berge','Berge'],['strand','Strand'],['wald','Wald'],['stadt','Stadt'],['glas','Ohne']];
function setKul(v){if(!KUL.some(k=>k[0]==v))v='studio';root.dataset.kul=v;
 const k=bild();$('kul').innerHTML=KUL.map(([id,n])=>`<button data-kul-set="${id}" aria-pressed="${id==v}"><i${id!='glas'?` style="background-image:url(bg/k-${id}-${k}-k.webp)"`:''}></i>${n}</button>`).join('')}
function kulOpen(on){$('kul').hidden=!on;$('kbtn').setAttribute('aria-expanded',on);$('fig').classList.toggle('wahl',on)}
$('kbtn').onclick=()=>{const on=$('kul').hidden;kulOpen(on);if(on)$('kul').querySelector('[aria-pressed=true]').scrollIntoView({inline:'center',block:'nearest'})};
$('kul').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.kulSet,x=$('kul').scrollLeft;setKul(v);$('kul').scrollLeft=x;try{localStorage.setItem('gt-kul',v)}catch{}$('kul').querySelector(`[data-kul-set="${v}"]`).focus({preventScroll:true})};
$('fig').addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('kul').hidden){kulOpen(false);$('kbtn').focus()}});
$('body3d').addEventListener('pointerdown',()=>kulOpen(false));
function look(v){
 const h=modus(v);if(v=='light')root.dataset.fig='f';else delete root.dataset.fig;if(h=='hell')root.dataset.look='light';else delete root.dataset.look;
 document.querySelector('meta[name=theme-color]').content={m:'#1f303c',h:'#eaf0f5',f:'#ece2f1',d:'#2c2333'}[bild()];
 document.querySelectorAll('[data-modus]').forEach(b=>{const on=b.dataset.modus==h;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 $('look').setAttribute('aria-label',v=='light'?'Frau ausgewählt. Zu Mann wechseln':'Mann ausgewählt. Zu Frau wechseln');
 document.querySelectorAll('[data-look-set]').forEach(b=>{const on=b.dataset.lookSet==v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 setBg(root.dataset.bg||'');setKul(root.dataset.kul);
}
// 3D-Figur; ohne WebGL bleibt die gezeichnete Karte
figure3d($('body3d'),{onStar:n=>{const p=document.querySelector('#fig>p');p.dataset.t=p.dataset.t||p.textContent;$('fig').classList.toggle('star',!!n);p.innerHTML=n?`<b>${n}</b>Zum Zurückkehren antippen.`:p.dataset.t},onPick:m=>{tapped=true;if(location.hash=='#'+m)showMuscle();else location.hash=m},onTurn:f=>{const t=f?'Vorn':'Hinten';if($('side').textContent!=t)$('side').textContent=t}})
 .catch(()=>null).then(f=>{fig=f;$('fig').hidden=!f;$('flat').hidden=!!f;if(f){f.setWoman(isWoman());f.select(mus,true)}});
$('turn').onclick=()=>fig?.flip();
// Figur wechselt mit: alles Sichtbare neu zeichnen, ohne zu scrollen
const setLook=v=>{look(v);maps();fig?.setWoman(isWoman());tapped=true;showMuscle();search();logs();works();kinds();if(WK&&!run)showWork(WK);if(cur)frame();try{localStorage.setItem('gt-look',v)}catch{}};
const figur=()=>isWoman()?'light':'dark';
$('look').onclick=()=>setLook(isWoman()?'dark':'light');
document.querySelectorAll('[data-modus]').forEach(b=>b.onclick=()=>{modi[isWoman()?'f':'m']=b.dataset.modus;try{localStorage.setItem('gt-modus',JSON.stringify(modi))}catch{}setLook(figur())});
document.querySelectorAll('[data-look-set]').forEach(b=>b.onclick=()=>setLook(b.dataset.lookSet));
look(figur());
// ---------- Datensicherung ----------
$('exp').onclick=async()=>{
 const d=new Date(),name=`shapeme-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`,f=new File([JSON.stringify({app:'geraetetrainer',rows,food,cal:plans,ess:ESS.daten(),coach},null,1)],name,{type:'application/json'});
 if(navigator.maxTouchPoints&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name=='AbortError')return}}
 const l=document.createElement('a');l.href=URL.createObjectURL(f);l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),60000)};
$('imp').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 let r,fd,cx,es,cp;try{const d=JSON.parse(await f.text());fd=d.food;cx=d.cal;es=d.ess;cp=d.coach;if(d.app!='geraetetrainer')throw 0;r=d.rows.filter(x=>x&&typeof x.id=='string'&&by[x.ex]&&Number.isFinite(x.at)&&(x.fav===true||(Number.isFinite(x.kg)&&Number.isFinite(x.reps))))}catch{bar('<span>Das ist keine shapeMe-Sicherung. Wähl die Datei, die mit „shapeme-“ oder „geraetetrainer-“ beginnt.</span><button data-x>Schließen</button>');return}
 const n=r.filter(x=>!rows.some(y=>y.id==x.id));
 try{save(rows.concat(n));if(fd){takeFood(fd);daten({});recipe()}const neuP=!coach&&PLANER.pruef(cp);if(neuP)setCoach(neuP);const c=okPlans(cx).filter(p=>!/^p-\d/.test(p.k)||neuP).filter(p=>!plans.some(q=>q.id==p.id));if(c.length)keepPlans(plans.concat(c));const m=es?ESS.laden(es):0;bar(`<span>${n.length+c.length+m} neue Einträge geladen</span><button data-x>Schließen</button>`)}catch{fail()}};
// Leiste unten: Kacheln wachsen unter dem Finger, die Nachbarn rücken zur Seite; Loslassen öffnet den Bereich
{const nav=document.querySelector('nav'),L=[...nav.children];let from=null,moved=false,at=-1;
 const near=x=>{const r=nav.getBoundingClientRect();return max0((x-r.left)/r.width*L.length-.5)},max0=v=>Math.max(0,Math.min(L.length-1,v));
 dock=x=>{const c=x==null?L.findIndex(a=>a.classList.contains('on')):near(x);nav.classList.toggle('zieh',x!=null);
  L.forEach((a,i)=>{const d=i-c,z=c<0?0:Math.max(0,1-Math.abs(d));a.style.setProperty('--z',z.toFixed(3));a.style.setProperty('--x',(c<0||Math.abs(d)>=2?0:Math.sign(d)*5*(1-z)*(2-Math.max(1,Math.abs(d)))).toFixed(1)+'px')})};
 nav.onpointerdown=e=>{if(e.button)return;from=e.clientX;moved=false;at=Math.round(near(from));dock(from)};
 nav.onpointermove=e=>{if(from==null){if(e.pointerType=='mouse')dock(e.clientX);return}
  if(!moved&&Math.abs(e.clientX-from)>10){moved=true;nav.setPointerCapture(e.pointerId)}dock(e.clientX);const n=Math.round(near(e.clientX));if(n!=at){at=n;navigator.vibrate?.(8)}};
 nav.onpointerup=e=>{const r=nav.getBoundingClientRect(),go=from!=null&&e.clientY>r.top-60&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey;from=null;dock();if(go)location.hash=L[at].hash};
 nav.onpointercancel=()=>{from=null;moved=false;dock()};nav.onpointerleave=()=>{if(from==null)dock()};
 // Manche Browser schlucken nach einem Wisch den Klick, darum öffnet schon das Loslassen. Nach dem Ziehen zählt nur die Kachel beim Loslassen
 nav.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();moved=false}},true);
 nav.ondragstart=nav.oncontextmenu=e=>e.preventDefault();dock()}
navigator.storage?.persist?.().catch(()=>{});
// ---------- Updates ----------
const VERSION=52,sw=navigator.serviceWorker,say=t=>$('ver').textContent=`Version ${VERSION}. ${t}`;
let ready=false,manual=false,asked=0;
// Hinweis nur zeigen, wenn gerade kein Pausentimer oder anderer Hinweis läuft
function offer(){if(ready&&$('bar').hidden){bar('<span>Neue Version verfügbar</span><button data-r>Neu laden</button><button data-x>Später</button>');$('bar').querySelector('[data-r]').onclick=()=>location.reload()}}
function found(){ready=true;$('upd').textContent='Neue Version laden';say('Eine neue Version ist bereit.');if(manual)location.reload();else offer()}
say('');
if(sw){
 let had=!!sw.controller;
 sw.addEventListener('controllerchange',()=>{if(had)found();had=true});
 const reg=sw.register('sw.js',{updateViaCache:'none'});reg.catch(()=>{});
 const quiet=()=>{if(document.visibilityState=='visible'&&Date.now()-asked>600000){asked=Date.now();reg.then(r=>r.update()).catch(()=>{})}};
 asked=Date.now();document.addEventListener('visibilitychange',quiet);
 addEventListener('hashchange',offer);
 $('upd').onclick=async()=>{
  if(ready){location.reload();return}
  $('upd').disabled=true;manual=true;say('Suche nach Updates …');
  const stop=t=>{manual=false;$('upd').disabled=false;say(t)};
  try{const r=await(await reg).update(),n=r.installing||r.waiting;
   if(ready)return;
   if(!n)return stop('Du hast die neueste Version.');
   say('Neue Version wird geladen …');
   n.addEventListener('statechange',()=>{if(n.state=='redundant'&&!ready)stop('Das Update wurde nicht vollständig geladen. Versuch es noch einmal.')});
  }catch{stop('Keine Verbindung. Prüf dein Internet und versuch es noch einmal.')}};
}else $('upd').onclick=()=>location.reload();
// Werkzeuge für das Esstagebuch (tagebuch.js)
window.APP={$,esc,de,num,ymd,noon,food,daten,geschl,alter,groesse,bar,fail,rezept:()=>rez,spaeter:ms=>undoT=setTimeout(()=>bar(''),ms)};
}
// Übungen in 3D nachladen, sobald die Startseite steht
EX3.start();
