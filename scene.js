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
butterfly:{f:1,a:{el:[74,130],ha:[80,88]},b:{el:[24,134],ha:[15,92]},bg:p=>fr(180,40,180,280,9)+pad(180,130,180,198,60)+pad(160,226,200,226,20)+fr(94,48,266,48,8),m:j=>[1,-1].map(s=>fr(180+s*86,48,180+s*(j.ha[0]+5),j.ha[1]-14,5)+pad(180+s*(j.el[0]+4),j.el[1]-2,180+s*(j.ha[0]+4),j.ha[1],9)).join('')},
reversefly:{f:1,back:1,a:{el:[36,132],ha:[15,120]},b:{el:[62,126],ha:[96,116]},bg:()=>fr(180,40,180,280,9)+fr(94,48,266,48,8)+pad(160,226,200,226,20),m:j=>[1,-1].map(s=>fr(180+s*86,48,180+s*j.ha[0],j.ha[1],5)+grip(180+s*j.ha[0],j.ha[1])).join('')},
seitheben:{f:1,a:{el:[38,160],ha:[34,184]},b:{el:[68,120],ha:[92,126]},bg:()=>fr(180,40,180,280,9)+pad(180,130,180,198,60)+pad(160,226,200,226,20)+fr(140,72,220,72,8),m:j=>[1,-1].map(s=>fr(180+s*40,72,180+s*(j.el[0]+13),j.el[1]-6,5)+pad(180+s*(j.el[0]+13),j.el[1]-4,180+s*(j.ha[0]+14),j.ha[1]-6,11)).join('')},
abduktor:{f:1,a:{el:[40,160],ha:[34,200],kn:[14,220],an:[14,270]},b:{kn:[54,216],an:[60,264]},bg:()=>pad(180,130,180,198,60)+pad(150,226,210,226,22)+fr(180,236,180,280,9)+fr(130,280,230,280),m:j=>[1,-1].map(s=>fr(180,262,180+s*(j.kn[0]+20),j.kn[1]+14,5)+pad(180+s*(j.kn[0]+18),j.kn[1]-14,180+s*(j.kn[0]+19),j.kn[1]+14,11)).join('')},
adduktor:{f:1,a:{el:[40,160],ha:[34,200],kn:[60,216],an:[64,264]},b:{kn:[20,220],an:[20,270]},bg:()=>pad(180,130,180,198,60)+pad(150,226,210,226,22)+fr(180,236,180,280,9)+fr(130,280,230,280),m:j=>[1,-1].map(s=>fr(180,262,180+s*(j.kn[0]-14),j.kn[1]+14,5)+pad(180+s*(j.kn[0]-14),j.kn[1]-12,180+s*(j.kn[0]-14),j.kn[1]+14,10)).join('')}};
const lerp=(a,b,p)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*p):a+(b-a)*p,dir=a=>[Math.sin(a*Math.PI/180),Math.cos(a*Math.PI/180)],add=(a,d,k)=>[a[0]+d[0]*k,a[1]+d[1]*k];
const ik=(r,t,a,b,s)=>{let dx=t[0]-r[0],dy=t[1]-r[1],d=Math.min(Math.hypot(dx,dy),a+b-.2);d=Math.max(d,8);const g=Math.atan2(dy,dx),k=g+s*Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))));return[[r[0]+a*Math.cos(k),r[1]+a*Math.sin(k)],[r[0]+d*Math.cos(g),r[1]+d*Math.sin(g)]]};
const unit=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};

// ---------- Körperformen ----------
// Profil je Körperteil: [Position 0..1 entlang des Knochens, Dicke vorn, Dicke hinten]
const MAN={torso:[[-.1,11,13],[.06,14,16],[.25,12.5,12],[.45,12.5,11.5],[.7,17,14],[.86,16,15],[1.02,9,12]],
 thigh:[[-.1,11,12],[.08,14,15],[.35,15,13.5],[.65,12.5,11],[.9,9,8.5],[1.04,8,7]],shin:[[-.05,7.5,7],[.12,8,9.5],[.3,7.5,11.5],[.5,6.5,9.5],[.78,5,5.5],[1.02,4.8,5]],
 arm:[[-.16,6,6],[.02,10,9.5],[.25,9.5,9],[.5,9.5,9],[.8,6.8,7],[1.04,5.8,6]],fore:[[-.06,5.5,5.500],[.2,8,7],[.45,7,6.5],[.8,4.6,4.8],[1.02,4,4.2]],neck:7.5};
const WOMAN={torso:[[-.1,10,14],[.06,12.5,17],[.24,11.5,12.5],[.44,9.5,9.5],[.6,11.5,10.5],[.74,15,12],[.88,12.5,12],[1.02,7,9.5]],
 thigh:[[-.1,11,13],[.08,14,16.5],[.35,14,13.5],[.65,11.5,10.5],[.9,8.2,7.8],[1.04,7.2,6.5]],shin:[[-.05,7,6.5],[.12,7.2,8.5],[.3,6.6,10],[.5,5.6,8.4],[.78,4.4,4.8],[1.02,4.2,4.4]],
 arm:[[-.14,4.5,4.5],[.02,7.8,7.5],[.25,7.2,7.2],[.5,6.8,7],[.8,5.2,5.5],[1.04,4.6,4.8]],fore:[[-.06,4.5,4.500],[.2,6,5.6],[.45,5.2,5],[.8,3.7,3.8],[1.02,3.3,3.4]],neck:5.5};
const f1=v=>v.toFixed(1);
// geschlossene weiche Kurve durch Punkte (Catmull-Rom)
function curve(P){const n=P.length,g=i=>P[(i+n)%n];let d=`M${f1(P[0][0])} ${f1(P[0][1])}`;for(let i=0;i<n;i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${f1(b[0]+(c[0]-a[0])/6)} ${f1(b[1]+(c[1]-a[1])/6)} ${f1(c[0]-(e[0]-b[0])/6)} ${f1(c[1]-(e[1]-b[1])/6)} ${f1(c[0])} ${f1(c[1])}`}return d+'Z'}
const shape=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`,SHADE='rgba(28,12,48,.17)',dot=(a,r,c)=>`<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${r}" fill="${c}"/>`;
const val=(P,t,i)=>{for(let k=1;k<P.length;k++)if(t<=P[k][0]){const a=P[k-1],b=P[k];return a[i]+(b[i]-a[i])*Math.max(0,(t-a[0])/(b[0]-a[0]))}return P[P.length-1][i]};
const cut=(P,x,y)=>[[x,val(P,x,1),val(P,x,2)],...P.filter(q=>q[0]>x+.03&&q[0]<y-.03),[y,val(P,y,1),val(P,y,2)]];
const pt=(a,b,n,t,o)=>[a[0]+(b[0]-a[0])*t+n[0]*o,a[1]+(b[1]-a[1])*t+n[1]*o];
// Körperteil mit Schattenseite; g = Zugabe für Kleidung
function part(a,b,n,P,c,g=0,shade=1){const F=P.map(q=>pt(a,b,n,q[0],q[1]+g)),K=P.map(q=>pt(a,b,n,q[0],-q[2]-g)).reverse();
 return shape(curve([...F,...K]),c)+(shade?shape(curve([...P.map(q=>pt(a,b,n,q[0],-q[2]*.25)),...K]),SHADE):'')}
// Muskelbauch, der der Körperkontur folgt; side 1 = vorn, -1 = hinten
function belly(a,b,n,P,x,y,side,depth){const O=[],I=[];for(let i=0;i<=6;i++){const t=x+(y-x)*i/6,o=val(P,t,side>0?1:2)-.8,d=depth*Math.sin(Math.PI*i/6)**.7;O.push(pt(a,b,n,t,side*o));if(i&&i<6)I.unshift(pt(a,b,n,t,side*(o-d)))}return glow(curve([...O,...I]))}
const glow=d=>shape(d,'var(--hit)','stroke="#fff" stroke-opacity=".75" stroke-width="1.4"');
const place=(a,g,h)=>`<g transform="translate(${f1(a[0])} ${f1(a[1])}) rotate(${f1(g)})">${h}</g>`;
const shoe=(a,g,c='var(--shoe)')=>place(a,90-g,`<path d="M-7-6L5-7C8-3 13-2 18 1Q21 3 20 7H-8Q-9 0-7-6Z" fill="${c}"/><path d="M-8 6.500H20.500V8.500Q20 9.500 18 9.500H-6Q-8 9.500-8 8Z" fill="var(--pad)"/><path d="M6-3L10-.5M3-1.500L7 1" stroke="var(--pad)" stroke-width="1.200" stroke-linecap="round" opacity=".55"/>`);
const hand=(a,d,c,k=1)=>place(a,Math.atan2(d[1],d[0])*180/Math.PI,`<g transform="scale(${k})"><path d="M-6-4.500C-1-6.500 6-6.500 8-3Q9.500 1 7 4.500C3 7-3 6-6 4.500Z" fill="${c}"/><path d="M3-5.500Q4 0 2 5M6-4.500Q7 0 5 4.500" stroke="${SHADE}" stroke-width="1.300" fill="none"/></g>`);
const FACE='M-2-19C7-19.500 12.500-15 13-7.500Q12.300-5 13.200-3L16.800 2.600Q16.800 4 14 4.300L14.800 6.300L13.700 7.600L14.500 9.300L13.300 10.800Q14 15.500 9 16.300Q3 16 0 12.500L-6 13C-13 9-16.500 2-16-6C-15-14.500-9-19-2-19Z';
const FEAT='<path d="M8.300-5.200Q10.500-6.600 12.600-5.400" stroke="var(--hair)" stroke-width="1.500" fill="none" stroke-linecap="round"/><ellipse cx="10.800" cy="-2.200" rx="1.200" ry="1.600" fill="#2b1a18"/><path d="M10.800 7.700L14 7.500" stroke="#9c4a45" stroke-width="1.300" stroke-linecap="round"/><path d="M-3-1.500Q1.500-4 1.500 0Q1 4-1.500 4.500Q-4 3-3-1.500Z" fill="var(--skin)" stroke="rgba(90,40,30,.45)" stroke-width="1"/><path d="M-6 13C-1 14 1 10 0 5C-6 8-11 8-14 4C-12 9-10 11-6 13Z" fill="'+SHADE+'"/>';
const HAIR_M='M13.300-9.500C13.500-17 7-22 0-21.800C-10-22-17.500-15-17-5C-16.800 1-15 6-12.500 9L-7.500 8Q-7 3-5-1L-2-2.500Q-1-7 1-9.500Q7-8.500 13.300-9.500Z';
const HAIR_W='M13.200-8C14-17 7-22 0-21.800C-10-22-17.500-15-17-5C-16.500 1-14 4-10 4Q-6 1-3.500-2Q2-6 5-13Q8-9.500 13.200-8Z';
// Figur (data-fig) und Modus (data-look) sind getrennt
const isWoman=()=>document.documentElement.dataset.fig=='f',isLight=()=>document.documentElement.dataset.look=='light';
function scene(e,p){
 if(e.kard)p=.5-.5*Math.cos(p*2*Math.PI); // Kreisbewegung als Hin und Her
 const S=SC[e.id],hot=k=>e.m.includes(k),q={},B={...S.a,...S.b};for(const k in S.a)q[k]=lerp(S.a[k],B[k],p);
 const w=isWoman(),H=w?WOMAN:MAN,sk='var(--skin)',sk2='var(--skin2)',top='var(--shirt)',lg='var(--leg)',lg2='var(--leg2)',floor=L(10,284,350,284,3,'var(--deep)'),hk=w?.84:1;
 if(S.f)return front(S,q,p,w,H,hot,floor,hk);
 const j={hip:q.hip},u=dir(180-q.t),nT=[-u[1],u[0]];j.sh=add(j.hip,u,78);
 if(q.hl)q.hd=add(add(j.sh,u,-q.hl[0]),nT,q.hl[1]);
 if(q.hd)[j.el,j.ha]=ik(j.sh,q.hd,44,42,S.a.es||1);else{j.el=add(j.sh,dir(q.ua),44);j.ha=add(j.el,dir(q.fa),42)}
 if(q.kn){j.kn=q.kn;j.an=q.an}else if(q.ft)[j.kn,j.an]=ik(j.hip,q.ft,64,62,-1);else{j.kn=add(j.hip,dir(q.th),64);j.an=add(j.kn,dir(q.sh),62)}
 const N=(a,b)=>{const d=unit(a,b);return[d[1],-d[0]]},fd=q.fd??(q.sh!=null?q.sh+90:90);j.dS=unit(j.kn,j.an);j.nS=[j.dS[1],-j.dS[0]];
 const leg=(h,k,a,near)=>{const c=near?sk:sk2,l=near?lg:lg2,n1=N(h,k),n2=N(k,a);
  return w?part(k,a,n2,cut(H.shin,.8,1.02),c)+part(k,a,n2,cut(H.shin,-.05,.88),l,.4,near)+dot(k,7.4,l)+part(h,k,n1,H.thigh,l,.4,near)
   :part(k,a,n2,H.shin,c,0,near)+part(k,a,n2,cut(H.shin,.84,1.02),'var(--shoe)',.6)+dot(k,7.8,c)+part(h,k,n1,H.thigh,c,0,near)+part(h,k,n1,cut(H.thigh,-.1,.56),l,1.6,near)};
 const arm=(s,l,h,near)=>{const c=near?sk:sk2;return part(l,h,N(l,h),H.fore,c,0,near)+dot(l,w?4.700:5.900,c)+part(s,l,N(s,l),H.arm,c,0,near)};
 const o2=a=>[a[0]+7,a[1]-3],uh=dir(180-(q.ht??q.t)),nh=[-uh[1],uh[0]],head=add(j.sh,uh,w?29:31); // ht = Kopf anders geneigt als der Rumpf
 let o=floor+S.bg(p)+(S.mb?S.mb(j,p):'');
 // hintere Gliedmaßen
 if(q.fl){const[k,a]=ik(j.hip,q.fl,64,62,-1);o+=shoe(a,S.fg??90,'var(--shirt2)')+leg(j.hip,k,a,0)}
 else o+=shoe(o2(j.an),fd,'var(--shirt2)')+leg(o2(j.hip),o2(j.kn),o2(j.an),0);
 o+=arm(o2(j.sh),o2(j.el),o2(j.ha),0)+hand(o2(j.ha),unit(j.el,j.ha),sk2,hk);
 // Pferdeschwanz fällt immer nach unten
 if(w){const a=add(add(head,nh,-13),uh,11),m=add(a,nh,-9),dn=(q.ht??q.t)<-55?[-1,0]:[0,1],at=(x,y)=>[m[0]+dn[1]*x+dn[0]*y,m[1]-dn[0]*x+dn[1]*y];o+=shape(curve([a,add(m,dn,1),at(-3,13),at(1,27),at(5,15),add(add(a,dn,8),nh,1)]),'var(--hair)')+dot(a,3.2,'var(--shirt2)')}
 // Hals, Rumpf, Kopf
 o+=L(...add(j.sh,u,-2),...add(add(head,uh,-9),nh,-3),H.neck*2,sk)+L(...add(add(j.sh,u,3),nT,-3),...add(add(head,uh,-11),nh,-5),H.neck,SHADE);
 o+=part(j.hip,j.sh,nT,cut(H.torso,-.1,.19),lg,0)+part(j.hip,j.sh,nT,cut(H.torso,.14,1.02),top,.4);
 o+=place(head,q.ht??q.t,`<g transform="scale(${w?.92:1})">`+shape(FACE,sk)+FEAT+shape(w?HAIR_W:HAIR_M,'var(--hair)')+'</g>');
 const T=(k,x,y,s,d)=>hot(k)?belly(j.hip,j.sh,nT,H.torso,x,y,s,d):'';
 const abs=T('bauch',.16,.62,1,10);
 o+=T('brust',.6,.98,1,14)+abs+T('lat',.32,.84,-1,14)+T('ruecken',.64,1.02,-1,13)+T('strecker',.1,.5,-1,10);
 // vorderes Bein
 const nH=N(j.hip,j.kn),dH=unit(j.hip,j.kn),G=(k,a,b,n,P,x,y,s,d)=>hot(k)?belly(a,b,n,P,x,y,s,d):'';
 o+=shoe(j.an,fd)+leg(j.hip,j.kn,j.an,1);
 if(hot('po')){const c=add(add(j.hip,nT,-5),dH,4),nX=S.po?nH:nT;o+=glow(curve([[-12,-3],[-6,-11],[5,-10],[10,0],[5,10],[-7,9]].map(([x,y])=>[c[0]+nX[0]*x+dH[0]*y,c[1]+nX[1]*x+dH[1]*y])))}
 o+=G('quads',j.hip,j.kn,nH,H.thigh,.16,.9,1,13)+G('beinbeuger',j.hip,j.kn,nH,H.thigh,.2,.92,-1,12)+G('waden',j.kn,j.an,j.nS,H.shin,.04,.62,-1,12);
 // vorderer Arm
 const nU=N(j.sh,j.el),stand=e.id=='beinheben';
 o+=(S.m&&!stand?S.m(j,p):'')+arm(j.sh,j.el,j.ha,1);
 if(hot('schultern'))o+=part(j.sh,j.el,nU,cut(H.arm,-.14,.42).map(([t,a,b],i,z)=>i==z.length-1?[t+.05,1.5,1.5]:[t,a-.6,b-.6]),'var(--hit)',0,0).replace('/>','stroke="#fff" stroke-opacity=".75" stroke-width="1.4"/>');
 o+=G('bizeps',j.sh,j.el,nU,H.arm,.22,.92,1,w?8:10)+G('trizeps',j.sh,j.el,nU,H.arm,.14,.9,-1,w?8:10);
 return o+(stand?S.m(j,p)+abs:'')+hand(j.ha,unit(j.el,j.ha),sk,hk);
}
function front(S,q,p,w,H,hot,floor,hk){
 const j={sh:[w?25:29,118],hp:[13,205],kn:[17,220],an:[17,270],...q,...S.fn?.(p)},P=(k,s)=>{const v=s<0&&j[k+'2']||j[k];return[180+s*v[0],v[1]]},two=f=>f(1)+f(-1),sk='var(--skin)',lg='var(--leg)';
 const N=(a,b,s)=>{const d=unit(a,b);return[d[1]*s,-d[0]*s]},sym=P=>P.map(([t,a,b])=>[t,(a+b)/2,(a+b)/2]);
 const tors=w?'M172 103C165 110 156 110 152 118C152 134 158 150 163 164C158 178 155 190 155 206H205C205 190 202 178 197 164C202 150 208 134 208 118C204 110 195 110 188 103Q180 109 172 103Z':'M169 103C160 111 150 109 146 119C145 140 155 160 159 178L157 206H203L201 178C205 160 215 140 214 119C210 109 200 111 191 103Q180 110 169 103Z';
 const hair='var(--hair)',ht=`translate(180 74) scale(${w?.92:1})`;
 // z = stehende Figur (verkleinert), dy = Körper senkt sich
 let o=floor+S.bg(p)+(S.tf?`<g transform="${S.tf}">`:S.z?`<g transform="translate(${180-180*S.z} ${f1(283-338*S.z+(S.dy||0)*p*S.z)}) scale(${S.z})">`:'');
 if(w&&!S.back)o+=shape('M166 62C160 80 164 96 168 102L192 102C196 96 200 80 194 62Z',hair);
 o+=L(180,90,180,106,H.neck*2.1,sk)+L(180,95,180,99,H.neck*2,SHADE)+shape(tors,'var(--shirt)')+shape(w?'M197 164C202 150 208 134 208 118C204 110 198 110 194 107C196 130 190 150 188 164L192 206H205C205 190 202 178 197 164Z':'M201 178C205 160 215 140 214 119C211 111 204 110 199 107C202 135 194 155 191 176L194 206H203Z',SHADE)+shape('M156 190H204L206 217H154Z',lg);
 o+=`<g transform="${ht}">`+(S.back?shape('M0-21C11-21 16-13 15.500-3C15 8 9 17 0 17C-9 17-15 8-15.500-3C-16-13-11-21 0-21Z',hair)+(w?shape('M-4-6C-8 6-6 22 0 34C6 22 8 6 4-6Z',hair)+`<path d="M-5-5H5" stroke="var(--shirt2)" stroke-width="4" stroke-linecap="round"/>`:'')
  :shape('M0-20C10-20 15-13 14.500-3C14 6 8 18 0 18.500C-8 18-14 6-14.500-3C-15-13-10-20 0-20Z',sk)+two(s=>`<ellipse cx="${s*14.500}" cy="0" rx="2.500" ry="4" fill="${sk}"/><path d="M${s*3.500}-4.500Q${s*6.500}-6.500 ${s*9.500}-4.500" stroke="${hair}" stroke-width="1.500" fill="none" stroke-linecap="round"/><ellipse cx="${s*6.300}" cy="-1" rx="1.700" ry="1.400" fill="#2b1a18"/>`)+`<path d="M1-1L2.200 5Q0 6.500-1.800 5.200" stroke="rgba(90,40,30,.5)" stroke-width="1.200" fill="none" stroke-linecap="round"/><path d="M-4 10Q0 12.500 4 10" stroke="#9c4a45" stroke-width="1.700" fill="none" stroke-linecap="round"/>`+shape('M5-16C12-6 10 8 0 18.500C8 18 14 6 14.500-3C15-10 12-16 5-16Z',SHADE)
  +shape(w?'M-15.500 4C-19-14-10-23 1-23C12-23 19-14 15.500 4C15-5 11-11 3-15C-4-9-13-7-15.500 4Z':'M-15.500-2C-18-16-10-23 1-23C12-23 18-15 15.500-2Q14-8 12-12Q0-9-11-13Q-14-8-15.500-2Z',hair))+'</g>';
 if(hot('brust'))o+=two(s=>glow(curve([[2.500,120],[12,116],[w?21:25,120],[w?21:25,131],[14,138],[3,135]].map(([x,y])=>[180+s*x,y]))));
 if(hot('bauch'))o+=two(s=>glow(curve([[1.500,146],[11,147],[13,168],[10,192],[1.500,199]].map(([x,y])=>[180+s*x,y]))));
 if(hot('ruecken'))o+=glow('M180 105C188 111 196 113 203 118C196 132 188 148 180 164C172 148 164 132 157 118C164 113 172 111 180 105Z');
 // Beine: Oberschenkel zeigen nach vorn und sind verkürzt
 o+=two(s=>{const k=P('kn',s),a=P('an',s),n=N(k,a,s),h=P('hp',s),c=w?lg:sk;
  return part(k,a,n,sym(H.shin),c)+(w?part(k,a,n,cut(sym(H.shin),.84,1.02),sk,0,0):part(k,a,n,cut(sym(H.shin),.84,1.02),'var(--shoe)',.6,0))
   +shape(curve([[-7,-5],[7,-5],[9+s*1.500,6],[8+s*2,13],[-8+s*2,13],[-9+s*1.500,6]].map(([x,y])=>[a[0]+x,a[1]+y])),'var(--shoe)')+L(a[0]-7+s*2,a[1]+13,a[0]+7+s*2,a[1]+13,3,'var(--pad)')
   +L(...h,...k,w?23:25,lg)+(w?dot(k,9.500,lg):dot([k[0],k[1]+3],10,sk))+L(k[0]-4,k[1]+6,k[0]+4,k[1]+6,1.400,SHADE)});
 if(hot('huefte')||hot('adduktoren')){const out=hot('huefte');o+=two(s=>{const h=P('hp',s),k=P('kn',s),d=unit(h,k),n=[d[1]*s,-d[0]*s],m=out?1:-1,r=n[0]*s<0?-1:1;
  return glow(curve([[0,3],[.3,11],[.75,10.500],[1.050,5],[.8,3],[.3,2]].map(([t,x])=>pt(h,k,n,t,x*m*r))))})}
 o+=two(s=>{const a=P('sh',s),b=P('el',s),c=P('ha',s),A=sym(H.arm);
  return part(b,c,N(b,c,s),sym(H.fore),sk)+dot(b,w?4.900:6,sk)+part(a,b,N(a,b,s),A,sk)+(hot('schultern')?glow(curve([[-.16,4],[.03,8.500],[.25,8],[.48,1],[.48,-1],[.25,-8],[.03,-8.500],[-.16,-4]].map(([t,x])=>pt(a,b,N(a,b,s),t,x*(w?.8:1))))):'')});
 return o+S.m(j)+two(s=>hand(P('ha',s),unit(P('el',s),P('ha',s)),sk,hk))+(S.z||S.tf?'</g>':'');
}
