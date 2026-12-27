// Trainingsprogramm aus Antworten bauen. Reine Rechnung ohne Oberfläche; die Fragen und Seiten stehen in app.js.
// a = {ziel, alter, kg, cm, ort, erf, tage:[1..7, Mo = 1], min, fokus:[], weh:[], kard:[]}
const PLANER=(()=>{
const FRAGEN=[
{id:'ziel',f:'Was ist dein wichtigstes Ziel?',o:[['muskel','Muskeln aufbauen','Kräftiger werden und Muskeln sichtbar machen'],['fett','Abnehmen','Körperfett verlieren und Muskeln behalten'],['ausdauer','Ausdauer verbessern','Länger durchhalten, Herz und Kreislauf stärken'],['gesund','Fit und beweglich bleiben','Ausgewogen, mit mehr Zeit zum Dehnen']]},
{id:'koerper',f:'Ein paar Angaben zu dir',h:'Danach richten sich Belastung, Pausen und Kalorien.'},
{id:'ort',f:'Wo möchtest du trainieren?',o:[['studio','Im Fitnessstudio','Mit Geräten und Kabelzug'],['zuhause','Zuhause','Nur mit dem eigenen Körpergewicht'],['beides','Beides im Wechsel','Mal im Studio, mal zuhause']]},
{id:'erf',f:'Wie viel Erfahrung hast du mit Krafttraining?',o:[['neu','Ich fange gerade an','Oder nach mehr als 3 Monaten Pause'],['mittel','Ich trainiere schon etwas','Regelmäßig seit ein paar Monaten'],['viel','Ich bin erfahren','Regelmäßig seit mehr als einem Jahr']]},
{id:'tage',f:'An welchen Tagen möchtest du trainieren?',h:'Mindestens ein Tag in der Woche bleibt frei, damit dein Körper sich erholt.',viele:6,o:[[1,'Montag'],[2,'Dienstag'],[3,'Mittwoch'],[4,'Donnerstag'],[5,'Freitag'],[6,'Samstag'],[7,'Sonntag']]},
{id:'min',f:'Wie viel Zeit hast du pro Training?',h:'Mit Aufwärmen und Dehnen.',o:[[30,'30 Minuten','Kurz und auf das Wichtigste beschränkt'],[45,'45 Minuten','Gut machbar im Alltag'],[60,'60 Minuten','Genug Zeit für alles'],[75,'75 Minuten','Mehr Übungen und mehr Kardio']]},
{id:'fokus',f:'Möchtest du etwas besonders trainieren?',h:'Wähl bis zu zwei. Ohne Auswahl trainierst du alles gleichmäßig.',viele:2,frei:1,o:[['brust','Brust'],['ruecken','Rücken'],['schultern','Schultern'],['arme','Arme'],['bauch','Bauch'],['beine','Beine'],['po','Po']]},
{id:'kard',f:'Welches Kardio machst du gern?',h:'Mehrere sind möglich. Ohne Auswahl entscheidet die App.',viele:9,frei:1},
{id:'weh',f:'Müssen wir auf etwas Rücksicht nehmen?',h:'Übungen, die diese Stellen stark belasten, lässt die App dann weg.',viele:9,frei:1,o:[['knie','Knie'],['ruecken','Unterer Rücken'],['schulter','Schulter'],['hand','Handgelenk'],['herz','Herz, Bluthochdruck, Schwindel oder eine frische OP'],['schwanger','Schwanger oder vor Kurzem entbunden']]}];
const MEID={
 knie:'hackenschmidt beinstrecker kniebeuge ausfallschritt wandsitz sumo hampelmann bergsteiger vierkick feuerhydrant beincurlboden k-stair k-laufen k-joggen k-seil d-quads d-kind d-hueftbeuger d-katze',
 ruecken:'rueckenstrecker hackenschmidt kreuzheben superman beinheben beinhebenliegend crunch crunchboden fahrrad reversecrunch rudern k-rudern k-ski d-beinbeuger d-kobra d-drehsitz d-seitschritt',
 schulter:'schulterpresse seitheben dips stuhldips pike schraegpresse butterfly klimmzug hochliegestuetz breitliegestuetz liegestuetz engeliegestuetz rucksacktrizeps seitstuetz tischrudern beinheben bergsteiger superman hampelmann k-ski k-seil d-bizeps d-trizeps d-schulter d-lat',
 hand:'liegestuetz knieliegestuetz breitliegestuetz tischliegestuetz hochliegestuetz engeliegestuetz stuhldips pike bergsteiger vierkick feuerhydrant klimmzug k-ski k-seil d-katze d-kobra',
 sprung:'hampelmann bergsteiger k-seil k-laufen k-joggen',
 herz:'hampelmann bergsteiger k-seil k-laufen k-joggen k-stair k-ski wandsitz plank seitstuetz klimmzug beinheben hackenschmidt pike hochliegestuetz dips stuhldips',
 neu:'klimmzug hackenschmidt beinheben dips hochliegestuetz pike engeliegestuetz einbeinbruecke breitliegestuetz k-seil'};
// Bausteine: je Ort die passenden Übungen, die besten zuerst; über die Woche wechseln sie sich ab
const B={
 beine:['beinpresse hackenschmidt','kniebeuge ausfallschritt sumo'],vorn:['beinstrecker hackenschmidt','ausfallschritt wandsitz kniebeuge'],hinten:['beinbeugersitz beinbeugerlieg','kreuzheben beincurlboden bruecke'],po:['hipthrust kickback abduktor','bruecke einbeinbruecke vierkick muschel'],hueft:['abduktor adduktor','seitbein muschel feuerhydrant'],waden:['wadenstehend wadensitzend','wadenheben'],
 brust:['brustpresse schraegpresse','liegestuetz breitliegestuetz knieliegestuetz tischliegestuetz'],brust2:['butterfly schraegpresse','tischliegestuetz hochliegestuetz breitliegestuetz'],zug:['latzug rudern klimmzug','tischrudern superman'],zug2:['rudern facepull latzug','superman tischrudern'],schulter:['schulterpresse seitheben reversefly','pike'],schulter2:['seitheben reversefly facepull','pike'],
 bizeps:['bizepsmaschine kabelcurl','handtuchcurl rucksackcurl'],trizeps:['trizepskabel dips','stuhldips engeliegestuetz rucksacktrizeps'],bauch:['crunch beinheben','plank crunchboden fahrrad reversecrunch'],rumpf:['rueckenstrecker','superman seitstuetz bruecke']};
const FOLGE={
 ganz:['beine','brust','zug','hinten','schulter','bauch','po','bizeps','trizeps','waden'],
 ganz2:['po','zug2','brust','beine','rumpf','schulter2','bauch','trizeps','bizeps','hueft'],
 ober:['brust','zug','schulter','zug2','brust2','trizeps','bizeps','bauch'],
 unter:['beine','hinten','po','vorn','bauch','waden','hueft','rumpf'],
 druck:['brust','schulter','brust2','trizeps','schulter2','bauch'],
 zieh:['zug','zug2','bizeps','rumpf','schulter2','bauch']};
const NAME={ganz:'Ganzkörper',ganz2:'Ganzkörper',ober:'Oberkörper',unter:'Beine und Po',druck:'Brust, Schultern, Trizeps',zieh:'Rücken und Bizeps'};
const FOK={brust:['brust','brust2'],ruecken:['zug','zug2'],schultern:['schulter','schulter2'],arme:['bizeps','trizeps'],bauch:['bauch','rumpf'],beine:['beine','vorn','hinten'],po:['po','hueft']},OBEN=['brust','ruecken','schultern','arme'],UNTEN=['beine','po'];
// welche der gewählten Tage Krafttage werden: möglichst gleichmäßig über die Woche
function verteile(T,n){let best=null,wert=-1;for(let m=0;m<1<<T.length;m++){const L=T.filter((_,i)=>m>>i&1);if(L.length!=n)continue;const g=L.map((d,i)=>i<n-1?L[i+1]-d:L[0]+7-d),w=Math.min(...g)*100-g.reduce((s,x)=>s+x*x,0);if(w>wert||best==null){wert=w;best=L}}return best||[]}
function bauen(a){
 const E=id=>EX.find(e=>e.id==id),notiz=[],jung=a.alter<18,alt=a.alter>=60,herz=a.weh.includes('herz'),bmi=a.cm?a.kg/(a.cm/100)**2:0;
 if(a.weh.includes('schwanger'))return{stopp:'In der Schwangerschaft und nach einer Geburt braucht dein Körper einen eigenen Plan. Sprich dafür mit deiner Ärztin, deinem Arzt oder deiner Hebamme. Die Übungen in der App kannst du dir trotzdem ansehen.'};
 let ziel=a.ziel;
 if(ziel=='fett'&&jung){ziel='gesund';notiz.push('Unter 18 ist Abnehmen nur mit ärztlicher Begleitung sinnvoll. Dein Programm macht dich deshalb rundum fit, ohne auf Gewichtsverlust zu zielen.')}
 else if(ziel=='fett'&&bmi&&bmi<18.5){ziel='gesund';notiz.push('Für deine Größe ist dein Gewicht schon niedrig. Dein Programm macht dich deshalb fit und kräftig, ohne auf Gewichtsverlust zu zielen. Sprich mit deiner Ärztin oder deinem Arzt, wenn du trotzdem abnehmen möchtest.')}
 const erf=herz?'neu':a.erf,neu=erf=='neu',T=[...a.tage].sort((x,y)=>x-y).slice(0,6),n=T.length;
 const weg=new Set([...a.weh,...(neu?['neu']:[]),...(alt||bmi>=30?['sprung']:[])].flatMap(k=>(MEID[k]||'').split(' ')));
 const geht=id=>!weg.has(id);
 if(herz)notiz.push('Klär vor dem Start ärztlich ab, ob und wie du trainieren darfst. Das Programm bleibt bei lockerer Belastung. Atme immer weiter und halte beim Anstrengen nicht die Luft an.');
 else if(alt)notiz.push('Ab 60 lohnt sich vor dem Start ein kurzer Check in deiner Arztpraxis, vor allem nach einer längeren Pause. Dein Programm hat längere Pausen und keine Sprünge.');
 if(bmi>=30&&!alt)notiz.push('Damit deine Gelenke sich gewöhnen können, kommen Laufen und Springen vorerst nicht vor.');
 const wo=[...a.weh].filter(k=>['knie','ruecken','schulter','hand'].includes(k)).map(k=>({knie:'deine Knie',ruecken:'deinen unteren Rücken',schulter:'deine Schulter',hand:'dein Handgelenk'})[k]);
 if(wo.length)notiz.push(`Übungen, die ${wo.length>1?wo.slice(0,-1).join(', ')+' und '+wo.at(-1):wo[0]} stark belasten, sind nicht dabei. Tut etwas trotzdem weh, lass es weg.`);
 // Kraft- und Kardiotage
 const max=neu?3:erf=='viel'?5:4,K={muskel:Math.min(n,max),fett:n<4?n:Math.min(3,max),gesund:n<4?n:3,ausdauer:n<3?n:2}[ziel];
 const kraft=verteile(T,K),eng=kraft.some((d,i)=>K>1&&(i<K-1?kraft[i+1]-d:kraft[0]+7-d)==1);
 const teile=K>=5?['ober','unter','druck','zieh','unter']:K==4?['ober','unter','ober','unter']:K==3&&eng?['ober','unter','ganz2']:K==2&&eng?['ober','unter']:['ganz','ganz2','ganz'];
 // Kardio nach Vorliebe, sonst gelenkschonend zuerst
 const studioK='k-cross k-rad k-gehen k-rudern k-stair k-laufen k-ski'.split(' '),hausK='k-walken k-joggen k-rad k-seil'.split(' '),platz=o=>{const L=o=='studio'?[...studioK,'k-seil']:a.kard.length?[...hausK,...studioK]:neu||ziel=='gesund'?['k-walken']:['k-walken','k-joggen'],w=a.kard.filter(id=>L.includes(id)&&geht(id)&&!(o=='studio'&&/walken|joggen/.test(id)));return w.length?w:(o=='studio'?studioK.slice(0,neu?3:5):hausK.slice(0,neu?1:2)).filter(geht)};
 const M=a.min,W=M<=30?5:M<=45?6:8,S0={muskel:M<=30?3:M<=45?4:6,fett:M<=30?3:M<=45?5:6,ausdauer:M<=30?4:M<=45?5:7,gesund:M<=30?5:M<=45?7:9}[ziel];
 const satzpause=({muskel:neu?90:erf=='viel'?120:90,fett:60,ausdauer:60,gesund:75}[ziel])+(alt||herz?15:0);
 const zaehl={},nimm=(slot,o,schon)=>{const L=(B[slot][o=='studio'?0:1]).split(' ').filter(id=>geht(id)&&!schon.includes(id));if(!L.length)return null;L.sort((x,y)=>(zaehl[x]||0)-(zaehl[y]||0));zaehl[L[0]]=(zaehl[L[0]]||0)+1;return L[0]};
 const wdh=e=>{if(e.hold)return neu||herz?'20–30':e.r.match(/\d+–\d+/)[0];const[lo,hi]=e.r.match(/\d+/g).slice(1).map(Number);if(e.home)return`${lo}–${hi}`;return ziel=='muskel'&&!jung&&!herz&&!alt?`${lo}–${hi}`:`${Math.max(lo,ziel=='ausdauer'||herz?12:10)}–${Math.max(hi,15)}`};
 let ki=0,wi=0,kr=0,zi=0;
 const tage=T.map((d,i)=>{const o=a.ort=='beides'?(i%2?'zuhause':'studio'):a.ort,istK=kraft.includes(d),t={d,o};const KP=platz(o);
  // Aufwärmen: Gerät im Studio, zuhause kleine Bewegungen im Wechsel
  if(o=='studio'||!istK){const L=istK?KP.filter(id=>!/seil|laufen|ski|stair/.test(id)):KP,F=L.length?L:['k-cross','k-rad','k-gehen'],id=F[wi++%F.length];t.warm={ex:id,min:W}}
  if(istK){const art=teile[kr++%teile.length];t.art=art;t.n=NAME[art];
   let kard={muskel:M>=60?10:M>=45?5:0,fett:M<=30?6:Math.round(M*.3/5)*5,ausdauer:M<=30?8:Math.round(M*.36/5)*5,gesund:M<=30?0:Math.round(M*.2/5)*5}[ziel];
   let folge=[...FOLGE[art]];
   for(const f of [...a.fokus].reverse()){if(art=='unter'&&OBEN.includes(f)||(art=='ober'||art=='druck'||art=='zieh')&&UNTEN.includes(f)||art=='druck'&&f=='ruecken'||art=='zieh'&&f=='brust')continue;const s=FOK[f];const v=art.startsWith('ganz')?3:2,kopf=folge.slice(0,v);folge=[...kopf,...s.filter(x=>!kopf.includes(x)),...folge.slice(v).filter(x=>!s.includes(x))]}
   const frei=M-W-S0-kard,L=[];let sets,anz;
   if(o=='studio'){sets=neu||M<=30?2:3;const je=s=>s*(.7+satzpause/60)-satzpause/60+1.5;anz=Math.floor(frei/je(sets));if(anz<4&&sets>2){sets=2;anz=Math.floor(frei/je(2))}anz=Math.max(3,Math.min(8,anz));if(anz==8&&erf=='viel'&&frei>8*je(3)+6)sets=4;t.satz=sets;t.pause=satzpause;t.kmin=Math.round(anz*je(sets))}
   else{sets=neu||M<=30?2:3;anz=Math.max(4,Math.min(8,Math.floor((frei+W-3)/sets)));if(anz==8&&frei/8>=4&&!neu)sets=4;t.fix=neu||herz?{w:30,p:30,r:sets}:{w:40,p:20,r:sets}}
   for(const s of folge){if(L.length>=anz)break;const id=nimm(s,o,L);if(id)L.push(id)}
   for(const s of Object.keys(B)){if(L.length>=Math.min(anz,4))break;if(!folge.includes(s)){const id=nimm(s,o,L);if(id)L.push(id)}}
   t.L=L.map(id=>({ex:id,r:wdh(E(id))}));
   if(o=='studio')t.kmin=Math.round(L.length*(sets*(.7+satzpause/60)-satzpause/60+1.5));else t.kmin=Math.round(L.length*sets*(t.fix.w+t.fix.p)/60);
   if(o!='studio'){const w=['hampelmann','kniebeuge','bruecke','d-katze','seitbein','muschel','wadenheben','superman'].filter(id=>geht(id)&&!L.includes(id)).slice(0,3);if(w.length>1)t.warmL=w;else t.warm={ex:'k-walken',min:5}}
   if(kard){const id=KP[ki++%KP.length];if(id)t.kard={ex:id,min:kard,art:herz?'sanft':'ruhig'}}
  }else{const leicht=ziel=='gesund'||herz||neu&&zi==0||zi%2==0,id=t.warm.ex;t.n=leicht?'Kardio und Dehnen':'Kardio-Intervalle';t.kard={ex:id,min:M-W-S0,art:herz?'sanft':leicht?'ruhig':'intervall'};zi++}
  // Dehnen: was heute gearbeitet hat, dazu immer etwas für Hüfte und Rücken
  const m=new Set((t.L||[]).flatMap(x=>E(x.ex).m).concat(E(t.kard?.ex)?.m||[])),D=[...m].map(k=>EX.find(e=>e.dehn&&geht(e.id)&&e.m.includes(k)&&e.id!='d-katze')?.id),X=[...new Set([...D.filter(Boolean),...['d-hueftbeuger','d-kind','d-po','d-brust','d-waden','d-kniebrust','d-ruecken'].filter(geht)])],halt=ziel=='gesund'?30:20,zeit=id=>(halt*(E(id).side?2:1)+8)/60;let s=0;t.dehn=[];t.halt=halt;
  for(const id of X){if(s+zeit(id)>S0+.3)continue;t.dehn.push(id);s+=zeit(id)}
  t.dmin=Math.max(1,Math.round(s));
  // Bleibt Zeit übrig: erst eine Runde mehr, dann mehr Kardio
  const rest=()=>M-(t.warm?t.warm.min:3)-(t.kmin||0)-(t.kard?.min||0)-t.dmin;
  if(t.L){const z=t.L.length,top=neu?3:erf=='viel'?5:4;
   if(t.fix)while(t.fix.r<top&&rest()>=z){t.fix.r++;t.kmin+=z}
   else while(t.satz<Math.min(top,4)&&rest()>=z*(.7+satzpause/60)){t.satz++;t.kmin=Math.round(z*(t.satz*(.7+satzpause/60)-satzpause/60+1.5))}
   const v=Math.floor(Math.min(rest(),(ziel=='muskel'?15:30)-(t.kard?.min||0)));
   if(v>=5||t.kard&&v>1){if(t.kard)t.kard.min+=v;else{const id=KP[ki++%KP.length];if(id)t.kard={ex:id,min:v,art:herz?'sanft':'ruhig'}}}
  }else t.kard.min+=Math.max(0,rest());
  t.min=(t.warm?t.warm.min:3)+(t.kmin||0)+(t.kard?.min||0)+t.dmin;return t});
 // gleiche Namen durchzählen: Ganzkörper A, B, C
 for(const N of new Set(tage.map(t=>t.n))){const L=tage.filter(t=>t.n==N);if(L.length>1)L.forEach((t,i)=>t.n+=' '+'ABCDEF'[i])}
 if(ziel=='muskel'&&n>K)notiz.push(`${K} Krafttage reichen dir ${neu?'am Anfang':'völlig'}. An den anderen Tagen machst du lockeres Kardio, denn Muskeln wachsen in der Pause.`);
 if(n==1)notiz.push('Ein Training pro Woche ist ein guter Start. Mit zwei Tagen kommst du deutlich schneller voran.');
 if(tage.every(t=>t.min<=M-8))notiz.push(`Dein Training dauert etwa ${Math.max(...tage.map(t=>t.min))} Minuten. Mehr brauchst du ${neu?'am Anfang':'dafür'} nicht.`);
 const mehr=a.ort=='zuhause'?'Schaffst du alle Runden sauber, nimm die nächstschwerere Übung oder mach die Bewegung langsamer.':'Schaffst du in allen Sätzen die obere Zahl der Wiederholungen, nimm beim nächsten Mal etwa 5 Prozent mehr Gewicht.';
 const steig=[['Woche 1 und 2','Lern die Bewegungen. Hör auf, wenn du noch 3 bis 4 Wiederholungen schaffen würdest.'],[ 'Woche 3 bis 7',mehr+(herz?'':' Lass etwa 2 Wiederholungen in Reserve.')],['Woche 8','Mach es eine Woche leichter und lass bei jeder Übung einen Satz weg. Danach kannst du ein neues Programm erstellen.']];
 if(ziel=='fett')steig.push(['Dazu','Abnehmen klappt vor allem über das Essen. Unter Ernährung findest du dein Tagesziel und das Esstagebuch.']);
 return{v:1,ziel,tage,notiz,steig}}
// Gespeichertes prüfen: nur bekannte Übungen, sonst lieber kein Programm als ein kaputtes
function pruef(c){try{const ok=id=>EX.some(e=>e.id==id);if(c?.v!=1||!Array.isArray(c.tage)||!c.tage.length||c.tage.length>6)return null;
 for(const t of c.tage)if(!(t.d>=1&&t.d<=7)||typeof t.n!='string'||!Array.isArray(t.dehn)||![...(t.L||[]).map(x=>x.ex),...t.dehn,...(t.warmL||[]),...[t.warm,t.kard].filter(Boolean).map(x=>x.ex)].every(ok)||(t.L||[]).some(x=>!/^\d+–\d+$/.test(x.r)))return null;
 if(!Array.isArray(c.notiz)||!Array.isArray(c.steig)||!c.a)return null;return c}catch{return null}}
// Kardio-Abschnitte für den Timer
function phasen(k){const s=k.min*60,P=[];
 if(k.art=='warm'){const h=Math.round(s*.6/30)*30;return[[h,'Aufwärmen',2,'Ganz locker beginnen.'],[s-h,'Etwas zügiger',4,'Langsam steigern, bis dir warm ist.']]}
 if(k.art=='intervall'){const n=Math.max(2,Math.floor((s-60)/180));for(let i=0;i<n;i++)P.push([60,'Zügig',7,'Nur noch kurze Sätze sind möglich. Die Technik bleibt sauber.'],[120,'Locker',3,'Weiterbewegen und durchatmen.']);P.push([s-n*180,'Auslaufen',2,'Langsamer werden, bis der Atem wieder ruhig ist.']);return P}
 const b=k.art=='sanft'?3:5;if(s<=360)return[[s,'Gleichmäßig',b,'Bleib in einem Tempo, bei dem du noch reden kannst.']];
 return[[s-120,'Gleichmäßig',b,'Bleib in einem Tempo, bei dem du noch in ganzen Sätzen reden kannst.'],[120,'Auslaufen',2,'Langsamer werden, bis der Atem wieder ruhig ist.']]}
return{FRAGEN,bauen,pruef,phasen,TAG:['','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],ZIEL:{muskel:'Muskeln aufbauen',fett:'Abnehmen',ausdauer:'Ausdauer verbessern',gesund:'Fit und beweglich bleiben'}}})();
