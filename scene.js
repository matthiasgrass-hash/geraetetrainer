// Zeichnet Mensch + Gerät für eine Bewegungsposition p (0 = Start, 1 = Ende). Boden y=280, Blick nach rechts.
// Pose: hip, t (Rumpfneigung), hd Hand-Ziel | hl Hand relativ zum Rumpf | ua,fa Winkel; ft Knöchel-Ziel | th,sh Winkel; fd Fußwinkel
const L=(x1,y1,x2,y2,w,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const fr=(a,b,c,d,w=7)=>L(a,b,c,d,w,'var(--steel)'),pad=(a,b,c,d,w=13)=>L(a,b,c,d,w,'var(--pad)'),cab=(a,b,c,d)=>L(a,b,c,d,2,'var(--cable)'),grip=(x,y,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--pad)" stroke="var(--cable)" stroke-width="2"/>`,roll=(x,y,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--pad)"/>`,wheel=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="var(--deep)" stroke="var(--steel)" stroke-width="4"/>`;
const stack=(x,p)=>{let s=fr(x,60,x+38,60,6)+fr(x,60,x,280,5)+fr(x+38,60,x+38,280,5)+L(x+19,62,x+19,270,2,'var(--cable)');for(let i=0;i<11;i++)s+=`<rect x="${x+4}" y="${268-i*10-(i>5?p*34:0)}" width="30" height="8" rx="1.5" fill="var(--pad)"/>`;return s};
const mast=(x,p)=>stack(x+12,p)+fr(x,36,x,280,9);
const seat=(x1,x2,y=230)=>fr((x1+x2)/2,y,(x1+x2)/2,278)+fr((x1+x2)/2-24,279,(x1+x2)/2+24,279)+pad(x1,y,x2,y);
const T0={th:90,sh:0};
const SC={
brustpresse:{a:{hip:[128,212],t:-8,hd:[152,150],...T0},b:{hd:[195,144]},bg:p=>stack(18,p)+fr(60,64,180,64)+seat(108,170)+pad(103,212,92,126),m:j=>fr(180,64,j.ha[0],j.ha[1],6)+grip(...j.ha)},
schraegpresse:{a:{hip:[138,212],t:-30,hd:[134,146],...T0},b:{hd:[164,90]},bg:p=>stack(18,p)+fr(60,70,190,70)+seat(122,180)+pad(112,212,76,148),m:j=>fr(190,70,j.ha[0],j.ha[1],6)+grip(...j.ha)},
latzug:{a:{hip:[130,212],t:-6,hd:[146,53],...T0},b:{t:-12,hd:[137,122]},bg:p=>mast(236,p)+fr(146,36,236,36,9)+seat(108,162)+fr(236,190,182,190,5),m:j=>cab(146,38,...j.ha)+wheel(146,36)+grip(j.ha[0],j.ha[1],8)+roll(182,192)},
klimmzug:{a:{hip:[140,202],t:0,hd:[156,42],th:0,sh:-90},b:{hip:[140,146]},bg:p=>mast(240,1-p)+fr(130,40,240,40,8),m:j=>fr(240,j.kn[1]+14,100,j.kn[1]+14,6)+pad(80,j.kn[1]+14,155,j.kn[1]+14,11)+grip(156,42)},
rudern:{a:{hip:[108,212],t:14,hd:[200,170],ft:[216,232],fd:170},b:{t:-4,hd:[133,178]},bg:p=>mast(262,p)+fr(80,252,262,252)+fr(100,252,100,280)+pad(80,231,140,231)+fr(232,200,232,252,9)+wheel(256,176),m:j=>cab(250,174,...j.ha)+grip(...j.ha)},
facepull:{a:{hip:[108,150],t:-2,hd:[186,66],ft:[106,274],es:-1},b:{hd:[136,50]},bg:p=>mast(262,p)+wheel(256,54),m:j=>cab(248,54,...j.ha)+grip(...j.ha)},
rueckenstrecker:{a:{hip:[160,166],t:125,hl:[14,24],ft:[86,266],fd:110},b:{t:37},bg:()=>fr(60,280,250,280)+fr(180,196,200,280)+fr(180,196,96,280,5)+pad(184,170,166,196,16),m:()=>roll(74,256,9)},
schulterpresse:{a:{hip:[132,212],t:-4,hd:[156,118],...T0},b:{hd:[143,52]},bg:p=>stack(18,p)+fr(56,110,92,110)+seat(112,174)+pad(107,212,102,122),mb:j=>fr(62,110,j.ha[0],j.ha[1]-2,6),m:j=>grip(...j.ha)},
bizepsmaschine:{a:{hip:[108,212],t:10,ua:48,fa:62,...T0},b:{fa:165},bg:p=>stack(236,p)+seat(88,140)+fr(166,200,196,280)+fr(196,279,250,279)+pad(134,168,166,197,15),m:j=>fr(...j.el,...j.ha,5)+grip(...j.ha)+wheel(...j.el)},
kabelcurl:{a:{hip:[120,148],t:0,ua:0,fa:14,ft:[118,274]},b:{ua:8,fa:142},bg:p=>mast(262,p)+wheel(254,264),m:j=>cab(247,262,...j.ha)+grip(...j.ha)},
trizepskabel:{a:{hip:[122,152],t:12,ua:6,fa:118,ft:[122,274]},b:{fa:12},bg:p=>mast(262,p)+fr(184,36,262,36,9),m:j=>cab(184,40,...j.ha)+wheel(184,36)+grip(...j.ha)},
dips:{a:{hip:[132,212],t:4,hd:[152,164],...T0},b:{hd:[148,214]},bg:p=>stack(18,p)+seat(112,174)+pad(107,212,112,134),mb:j=>fr(62,180,...j.ha,6),m:j=>grip(...j.ha)},
crunch:{a:{hip:[132,212],t:-6,hl:[-20,20],...T0},b:{t:42},bg:p=>stack(18,p)+seat(112,172)+pad(106,212,102,180)+fr(210,280,210,250,5),mb:j=>fr(104,172,j.sh[0]-14,j.sh[1]-14,6)+fr(j.sh[0]-14,j.sh[1]-14,...j.ha,6),m:j=>grip(...j.ha)+roll(206,256,8)},
beinheben:{a:{hip:[130,138],t:0,ua:8,fa:90,th:4,sh:0},b:{th:98,sh:15},bg:()=>fr(92,40,92,280,9)+fr(66,280,190,280)+fr(92,120,180,120)+pad(107,140,107,62),m:j=>pad(134,114,182,114,11)+grip(180,103)},
beinpresse:{a:{hip:[112,222],t:-52,hd:[116,240],ft:[196,138],fd:225},b:{ft:[162,172]},bg:()=>fr(96,262,270,88,6)+fr(260,98,260,280)+fr(60,280,280,280)+fr(90,252,90,280)+pad(98,238,38,190,15)+pad(104,241,128,241),mb:j=>{const[x,y]=j.an;return pad(x-34,y-42,x+38,y+30,9)+fr(x+4,y-6,x+34,y-36,8)+`<circle cx="${x+36}" cy="${y-22}" r="27" fill="var(--pad)" stroke="var(--steel)" stroke-width="4"/><circle cx="${x+36}" cy="${y-22}" r="6" fill="var(--steel)"/>`}},
hackenschmidt:{a:{hip:[144,146],t:-16,hl:[-2,20],ft:[186,258],fd:112},b:{hip:[158,194]},bg:()=>fr(62,40,130,280,6)+fr(60,280,250,280)+fr(150,280,232,268,5)+pad(158,262,226,276,8),mb:j=>pad(j.hip[0]-22,j.hip[1]+6,j.sh[0]-22,j.sh[1]-8,14),m:j=>pad(j.sh[0]-8,j.sh[1]-16,j.sh[0]+12,j.sh[1]-14,10)},
beinstrecker:{a:{hip:[128,205],t:-12,hd:[126,212],th:90,sh:-4},b:{sh:80},bg:p=>stack(18,p)+seat(106,176,222)+pad(102,205,86,132),m:j=>{const n=j.nS;return fr(...j.kn,...j.an,5)+wheel(...j.kn)+roll(j.an[0]+n[0]*14-j.dS[0]*8,j.an[1]+n[1]*14-j.dS[1]*8)}},
beinbeugersitz:{a:{hip:[128,205],t:-12,hd:[126,212],th:90,sh:78},b:{sh:-14},bg:p=>stack(18,p)+seat(106,172,222)+pad(102,205,86,132),m:j=>{const n=j.nS;return fr(...j.kn,...j.an,5)+wheel(...j.kn)+roll(172,188,9)+roll(j.an[0]-n[0]*14-j.dS[0]*6,j.an[1]-n[1]*14-j.dS[1]*6)}},
beinbeugerlieg:{a:{hip:[176,190],t:90,hd:[262,238],th:-90,sh:-88,fd:0,es:-1},b:{sh:-185,fd:-90},bg:()=>fr(150,214,150,280)+fr(236,214,236,280)+fr(80,280,270,280)+pad(122,211,276,211,14)+fr(262,214,262,240,5),m:j=>{const n=j.nS;return fr(...j.kn,...j.an,5)+wheel(...j.kn)+roll(j.an[0]-n[0]*14-j.dS[0]*6,j.an[1]-n[1]*14-j.dS[1]*6)+grip(262,238)}},
hipthrust:{a:{hip:[160,234],t:-56.5,hd:[160,216],ft:[226,274]},b:{hip:[173,191],t:-90,hd:[165,176]},bg:()=>fr(72,215,72,280)+fr(40,280,300,280)+pad(70,212,100,212,18)+fr(290,280,290,180),m:j=>fr(290,190,j.hip[0]+8,j.hip[1]-24,6)+pad(j.hip[0]-4,j.hip[1]-22,j.hip[0]+18,j.hip[1]-22,15)},
kickback:{a:{hip:[148,150],t:24,hd:[244,112],th:30,sh:-12,fl:[150,274]},b:{th:-32,sh:-38},bg:p=>mast(262,p)+wheel(254,266)+fr(262,112,244,112,6),m:j=>cab(246,264,...j.an)+L(j.an[0]-5,j.an[1]-4,j.an[0]+6,j.an[1]-6,7,'var(--pad)')},
wadenstehend:{a:{hip:[146,136],t:0,hl:[4,22],ft:[146,260],fd:112},b:{hip:[150,118],ft:[150,242],fd:48},bg:p=>stack(18,p)+fr(60,280,230,280)+`<rect x="154" y="262" width="54" height="18" rx="2" fill="var(--pad)"/>`,mb:j=>fr(60,j.sh[1]-26,j.sh[0],j.sh[1]-18,7),m:j=>pad(j.sh[0]-12,j.sh[1]-16,j.sh[0]+10,j.sh[1]-16,12)},
wadensitzend:{a:{hip:[118,208],t:2,hd:[176,186],ft:[181,262],fd:112},b:{ft:[183,244],fd:50},bg:()=>seat(96,146,226)+fr(120,280,290,280)+`<rect x="189" y="264" width="50" height="16" rx="2" fill="var(--pad)"/>`,m:j=>fr(280,236,j.kn[0]-4,j.kn[1]-22,7)+fr(280,236,280,280)+pad(j.kn[0]-18,j.kn[1]-20,j.kn[0]+4,j.kn[1]-20,14)+`<circle cx="236" cy="${(j.kn[1]+214)/2-10}" r="17" fill="var(--pad)" stroke="var(--steel)" stroke-width="4"/>`},
// Frontansicht: Punkte als Abstand zur Mittelachse x=180
butterfly:{f:1,a:{el:[74,130],ha:[80,88]},b:{el:[24,134],ha:[15,92]},bg:p=>fr(180,40,180,280,9)+pad(180,90,180,205,44)+pad(160,226,200,226,20)+fr(94,48,266,48,8),m:j=>[1,-1].map(s=>fr(180+s*86,48,180+s*(j.ha[0]+5),j.ha[1]-14,5)+pad(180+s*(j.el[0]+4),j.el[1]-2,180+s*(j.ha[0]+4),j.ha[1],9)).join('')},
reversefly:{f:1,back:1,a:{el:[36,132],ha:[15,120]},b:{el:[62,126],ha:[96,116]},bg:()=>fr(180,40,180,280,9)+fr(94,48,266,48,8)+pad(160,226,200,226,20),m:j=>[1,-1].map(s=>fr(180+s*86,48,180+s*j.ha[0],j.ha[1],5)+grip(180+s*j.ha[0],j.ha[1])).join('')},
seitheben:{f:1,a:{el:[38,160],ha:[34,184]},b:{el:[68,120],ha:[92,126]},bg:()=>fr(180,40,180,280,9)+pad(180,90,180,205,44)+pad(160,226,200,226,20)+fr(140,72,220,72,8),m:j=>[1,-1].map(s=>fr(180+s*40,72,180+s*(j.el[0]+13),j.el[1]-6,5)+pad(180+s*(j.el[0]+13),j.el[1]-4,180+s*(j.ha[0]+14),j.ha[1]-6,11)).join('')},
abduktor:{f:1,a:{el:[40,160],ha:[34,200],kn:[14,220],an:[14,270]},b:{kn:[54,216],an:[60,264]},bg:()=>pad(180,90,180,205,50)+pad(150,226,210,226,22)+fr(180,236,180,280,9)+fr(130,280,230,280),m:j=>[1,-1].map(s=>fr(180,262,180+s*(j.kn[0]+20),j.kn[1]+14,5)+pad(180+s*(j.kn[0]+18),j.kn[1]-14,180+s*(j.kn[0]+19),j.kn[1]+14,11)).join('')},
adduktor:{f:1,a:{el:[40,160],ha:[34,200],kn:[60,216],an:[64,264]},b:{kn:[20,220],an:[20,270]},bg:()=>pad(180,90,180,205,50)+pad(150,226,210,226,22)+fr(180,236,180,280,9)+fr(130,280,230,280),m:j=>[1,-1].map(s=>fr(180,262,180+s*(j.kn[0]-14),j.kn[1]+14,5)+pad(180+s*(j.kn[0]-14),j.kn[1]-12,180+s*(j.kn[0]-14),j.kn[1]+14,10)).join('')}};
const lerp=(a,b,p)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*p):a+(b-a)*p,dir=a=>[Math.sin(a*Math.PI/180),Math.cos(a*Math.PI/180)],add=(a,d,k)=>[a[0]+d[0]*k,a[1]+d[1]*k];
const ik=(r,t,a,b,s)=>{let dx=t[0]-r[0],dy=t[1]-r[1],d=Math.min(Math.hypot(dx,dy),a+b-.2);d=Math.max(d,8);const g=Math.atan2(dy,dx),k=g+s*Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))));return[[r[0]+a*Math.cos(k),r[1]+a*Math.sin(k)],[r[0]+d*Math.cos(g),r[1]+d*Math.sin(g)]]};
const unit=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};
function scene(e,p){
 const S=SC[e.id],hot=k=>e.m.includes(k),q={},B={...S.a,...S.b};for(const k in S.a)q[k]=lerp(S.a[k],B[k],p);
 const C='var(--body)',F='var(--far)',Y='var(--hit)',floor=L(10,284,350,284,3,'var(--deep)');
 if(S.f){
  const j={sh:[29,118],hp:[13,205],kn:[17,220],an:[17,270],...q},P=(k,s)=>[180+s*j[k][0],j[k][1]],two=f=>f(1)+f(-1);
  const limb=(a,b,w,c=C)=>two(s=>L(...P(a,s),...P(b,s),w,c));
  let o=floor+S.bg(p)+L(180,92,180,108,14,C)+`<ellipse cx="180" cy="74" rx="16" ry="20" fill="${C}"/><path d="M147 118Q149 106 180 106Q211 106 213 118L202 170L203 212H157L158 170Z" fill="${C}"/><path d="M158 194H202L205 216H155Z" fill="var(--pad)"/>`;
  if(S.back)o+=`<path d="M164 74a16 20 0 0 1 32 0l-3 8h-26z" fill="var(--pad)"/>`;
  if(hot('brust'))o+=two(s=>`<ellipse cx="${180+s*13}" cy="131" rx="13" ry="11" fill="${Y}"/>`);
  if(hot('ruecken'))o+=`<path d="M180 106L202 116L184 158H176L158 116Z" fill="${Y}"/>`;
  o+=limb('hp','kn',24)+limb('kn','an',16)+two(s=>L(...P('an',s),P('an',s)[0]+s*4,P('an',s)[1]+7,14,'var(--pad)'));
  if(hot('huefte')||hot('adduktoren')){const k=hot('huefte')?6:-6;o+=two(s=>L(180+s*(j.hp[0]+k),j.hp[1]+2,180+s*(j.kn[0]+k),j.kn[1]-1,9,Y))}
  o+=limb('sh','el',15)+limb('el','ha',12);
  if(hot('schultern'))o+=two(s=>`<circle cx="${180+s*30}" cy="118" r="10" fill="${Y}"/>`);
  return o+S.m(j)+two(s=>`<circle cx="${P('ha',s)[0]}" cy="${P('ha',s)[1]}" r="7" fill="${C}"/>`);
 }
 const j={hip:q.hip},u=dir(180-q.t),nT=[-u[1],u[0]];j.sh=add(j.hip,u,78);
 if(q.hl)q.hd=add(add(j.sh,u,-q.hl[0]),nT,q.hl[1]);
 if(q.hd)[j.el,j.ha]=ik(j.sh,q.hd,44,42,S.a.es||1);else{j.el=add(j.sh,dir(q.ua),44);j.ha=add(j.el,dir(q.fa),42)}
 if(q.ft)[j.kn,j.an]=ik(j.hip,q.ft,64,62,-1);else{j.kn=add(j.hip,dir(q.th),64);j.an=add(j.kn,dir(q.sh),62)}
 const toe=(a,g)=>L(...a,...add(a,dir(g),18),12,'var(--pad)'),fd=q.fd??(q.sh!=null?q.sh+90:90);
 const dU=unit(j.sh,j.el),nU=[dU[1],-dU[0]],dH=unit(j.hip,j.kn),nH=[dH[1],-dH[0]];j.dS=unit(j.kn,j.an);j.nS=[j.dS[1],-j.dS[0]];
 const o2=a=>[a[0]+7,a[1]-3],head=add(j.sh,u,31),seg=(r,d,n,x,y,k,w)=>L(...add(add(r,d,x),n,k),...add(add(r,d,y),n,k),w,Y);
 let o=floor+S.bg(p)+(S.mb?S.mb(j,p):'');
 // hintere Gliedmaßen
 if(q.fl){const[k,a]=ik(j.hip,q.fl,64,62,-1);o+=L(...j.hip,...k,20,F)+L(...k,...a,14,F)+toe(a,90)}
 else o+=L(...o2(j.hip),...o2(j.kn),20,F)+L(...o2(j.kn),...o2(j.an),14,F);
 o+=L(...o2(j.sh),...o2(j.el),13,F)+L(...o2(j.el),...o2(j.ha),11,F);
 // Rumpf und Kopf
 o+=L(...j.sh,...add(j.sh,u,20),13,C)+`<ellipse cx="${head[0]}" cy="${head[1]}" rx="15" ry="18" transform="rotate(${q.t} ${head[0]} ${head[1]})" fill="${C}"/>`+L(...add(head,nT,14),...add(add(head,nT,17),u,-3),5,C)+L(...add(j.hip,u,4),...add(j.sh,u,-4),31,C);
 if(hot('brust'))o+=seg(j.sh,u,nT,-24,-10,9,14);
 if(hot('bauch'))o+=seg(j.hip,u,nT,12,44,10,11);
 if(hot('lat'))o+=seg(j.sh,u,nT,-42,-14,-8,14);
 if(hot('ruecken'))o+=seg(j.sh,u,nT,-22,0,-9,12);
 if(hot('strecker'))o+=seg(j.hip,u,nT,8,38,-10,11);
 // vorderes Bein
 o+=toe(j.an,fd)+L(...j.kn,...j.an,16,C)+L(...j.hip,...j.kn,24,C)+L(...j.hip,...add(j.hip,dH,26),27,'var(--pad)')+L(...add(j.hip,u,2),...add(j.hip,u,8),31,'var(--pad)');
 if(hot('po'))o+=`<circle cx="${j.hip[0]-nT[0]*7+dH[0]*3}" cy="${j.hip[1]-nT[1]*7+dH[1]*3}" r="12" fill="${Y}"/>`;
 if(hot('quads'))o+=seg(j.hip,dH,nH,18,54,6,12);
 if(hot('beinbeuger'))o+=seg(j.hip,dH,nH,18,54,-6,12);
 if(hot('waden'))o+=seg(j.kn,j.dS,j.nS,12,32,-4,12);
 // vorderer Arm
 o+=(S.m&&e.id!='beinheben'?S.m(j,p):'')+L(...j.sh,...j.el,16,C)+L(...j.el,...j.ha,12,C);
 if(hot('schultern'))o+=`<circle cx="${j.sh[0]}" cy="${j.sh[1]}" r="11" fill="${Y}"/>`;
 if(hot('bizeps'))o+=seg(j.sh,dU,nU,14,34,3,10);
 if(hot('trizeps'))o+=seg(j.sh,dU,nU,12,34,-3,10);
 return o+(e.id=='beinheben'?S.m(j,p)+seg(j.hip,u,nT,8,46,10,11):'')+`<circle cx="${j.ha[0]}" cy="${j.ha[1]}" r="7" fill="${C}"/>`;
}
