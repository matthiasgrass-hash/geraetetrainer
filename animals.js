// Verwandlung ab 24 Sekunden: Gorilla Gustav (dunkel) und Panda Lisa (hell) mit goldener Aura.
// Beide benutzen dieselben 19 Gelenke wie die Hauptfigur, deshalb bewegt sie der Code aus dance.js.
const ANIMALS=(()=>{
const sin=Math.sin,cos=Math.cos,PI=Math.PI,TAU=2*PI,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],nor=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],lerp=(a,b,u)=>a.map((v,k)=>v+(b[k]-v)*u);
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const normals=(p,ix)=>{const m=new Float32Array(p.length);for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[a,b,c]){m[k]+=x;m[k+1]+=y;m[k+2]+=z}}
 for(let i=0;i<m.length;i+=3){const l=Math.hypot(m[i],m[i+1],m[i+2])||1;m[i]/=l;m[i+1]/=l;m[i+2]/=l}return m};
// ---- Baukasten: Kugeln, Schläuche, Ringe und Zylinder, jeweils an Knochen gebunden
// bind: Knochennummer oder Funktion (x,y,z) -> [[Knochen,Gewicht],...]; Farbe [r,g,b], Glanz 0..1 (über 1 = leuchtet)
function kit(scale){
 const p=[],c=[],bi=[],bw=[],ix=[];let shade=null;
 const grid=(nu,nv,wrap,f,col,gl,bind)=>{const b0=p.length/3,q=[];let vol=0;for(let i=0;i<=nu;i++)for(let j=0;j<nv;j++)q.push(f(i/nu,j/nv));
  const id=(i,j)=>i*nv+j%nv,t=[];for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)t.push([id(i,j),id(i+1,j),id(i+1,j+1)],[id(i,j),id(i+1,j+1),id(i,j+1)]);
  const o=q[0];for(const[a,b,d]of t)vol+=dot(sub(q[a],o),crs(sub(q[b],o),sub(q[d],o)));
  for(const[a,b,d]of t)vol>0?ix.push(b0+a,b0+b,b0+d):ix.push(b0+a,b0+d,b0+b);
  for(const v of q){const w=typeof bind=='number'?[[bind,1]]:bind(...v),k=shade?shade(v):1;p.push(v[0]*scale,v[1]*scale-1,v[2]*scale);c.push(col[0]*k,col[1]*k,col[2]*k,gl>1?255:gl*200);for(let i=0;i<4;i++){bi.push(w[i]?w[i][0]:0);bw.push(w[i]?Math.round(w[i][1]*255):0)}}};
 const rot=([x,y,z],r)=>{if(!r)return[x,y,z];let a=r[2]||0;[x,y]=[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];a=r[1]||0;[x,z]=[x*cos(a)+z*sin(a),z*cos(a)-x*sin(a)];a=r[0]||0;return[x,y*cos(a)-z*sin(a),y*sin(a)+z*cos(a)]};
 // Achse y auf Richtung d legen
 const aim=(v,d)=>{const s=Math.abs(d[1])>.99?[1,0,0]:[0,1,0],x=nor(crs(s,d)),z=crs(x,d);return[0,1,2].map(k=>x[k]*v[0]+d[k]*v[1]+z[k]*v[2])};
 const lathe=(prof,{at=[0,0,0],r,s=[1,1,1],d,n=20},col,gl,bind)=>grid(prof.length-1,n,true,(u,v)=>{const[R,y]=prof[Math.round(u*(prof.length-1))],a=v*TAU;let q=[R*cos(a)*s[0],y*s[1],R*sin(a)*s[2]];q=d?aim(q,d):rot(q,r);return[q[0]+at[0],q[1]+at[1],q[2]+at[2]]},col,gl,bind);
 const arc=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),ball={};
 const ell=(at,s,col,gl,bind,r)=>{const n=Math.max(...s)>.35?20:Math.max(...s)>.12?12:7;lathe(ball[n]=ball[n]||arc(n,u=>[Math.max(1e-4,sin(u*PI)),-cos(u*PI)]),{at,s,r,n:n*2-2},col,gl,bind)};
 const torus=(R,t,o,col,gl,bind)=>lathe(arc(o.m||10,u=>[R+t*cos(u*TAU),t*sin(u*TAU)]),{n:28,...o},col,gl,bind);
 const cyl=(r,h,o,col,gl,bind,r2=r)=>lathe([[1e-4,-h/2],[r,-h/2],[r,-h/2],[r2,h/2],[r2,h/2],[1e-4,h/2]],o,col,gl,bind);
 const tube=(P,r,col,gl,bind,rf)=>{const m=P.length-1,L=m*(r>.1?7:5),at=t=>{const i=Math.min(m-1,Math.floor(t*m)),u=t*m-i,a=P[i-1]||lerp(P[1],P[0],2),b=P[i],d=P[i+1],e=P[i+2]||lerp(P[m-1],P[m],2);return[0,1,2].map(k=>.5*(2*b[k]+(d[k]-a[k])*u+(2*a[k]-5*b[k]+4*d[k]-e[k])*u*u+(3*b[k]-a[k]-3*d[k]+e[k])*u*u*u))};
  let x=null;const fr=arc(L,t=>{const o=at(t),d=nor(sub(at(Math.min(1,t+.01)),at(Math.max(0,t-.01))));if(!x)x=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];x=nor(sub(x,d.map(v=>v*dot(x,d))));return[o,x,crs(d,x),d]});
  const cap=4;grid(L+2*cap,r>.1?18:9,true,(u,v)=>{const i=Math.round(u*(L+2*cap)),k=i<cap?cap-i:i>L+cap?i-L-cap:0,[o,X,Y,d]=fr[Math.min(L,Math.max(0,i-cap))],e=k/cap*PI/2,R=r*(rf?rf(Math.min(1,Math.max(0,(i-cap)/L))):1),a=v*TAU,q=Math.max(1e-4,cos(e))*R,h=sin(e)*R*(i<cap?-1:1);return[0,1,2].map(j=>o[j]+X[j]*q*cos(a)+Y[j]*q*sin(a)+d[j]*h)},col,gl,bind)};
 return{ell,torus,cyl,tube,lathe,arc,shade(f){shade=f},done(){const P=new Float32Array(p),I=new Uint16Array(ix);return{p:P,n:normals(P,I),c:Uint8Array.from(c),bi:new Uint8Array(bi),bw:new Uint8Array(bw),ix:I}}}}
const joints=(J,s)=>J.map(([x,y,z])=>[x*s,y*s-1,z*s]),mir=J=>J.map(([x,y,z])=>[-x,y,z]);

// ---- Panda Lisa
const PS=.535,PA=[[.55,1.85,0],[.74,1.68,.01],[.96,1.48,.03],[1.3,1.14,.08]],PL=[[.3,.88,0],[.33,.52,.04],[.33,.2,.02]];
const PJ=joints([[0,1.0,0],[0,1.25,0],[0,1.6,0],[0,2.05,0],[0,2.2,0],...PA,...mir(PA),...PL,...mir(PL)],PS);
function lisa(){const K=kit(PS),{ell,torus,cyl,tube,arc}=K,w=hex('#fff8f0'),d=hex('#3a2a4d'),t=hex('#12b5b0'),y=hex('#ffd23f'),pk=hex('#ff5fa2'),pl=hex('#ff9cc8'),li=hex('#8f5bff'),bam=hex('#8ccf4d'),bd=hex('#5f9e2f'),wh=hex('#ffffff'),ink=hex('#17131c');
 const bod=(x,y)=>{const a=smooth(.95,1.3,y),b=smooth(1.35,1.75,y);return[[0,1-a],[1,a*(1-b)],[2,a*b]]};
 // Schatten unter dem Kopf und dem Tutu
 K.shade(([x,y,z])=>1-.34*smooth(1.6,1.98,y)*smooth(2.05,1.95,y)-.3*smooth(1.0,.8,y)*smooth(.55,.75,y));
 ell([0,1.38,0],[.74,.8,.66],w,.25,bod);K.shade(null);ell([0,1.32,0],[.757,.68,.677],t,.35,bod);
 for(let i=0;i<26;i++){const a=i/26*TAU;ell([.8*cos(a),1.0+.03*(i%2),.72*sin(a)],[.25,.045,.13],i%2?pk:pl,.3,0,[0,-a,-.28])}
 tube([[-.62,1.72,.28],[-.3,1.62,.6],[0,1.58,.67],[.3,1.62,.6],[.62,1.72,.28]],.04,y,.3,bod);
 for(const g of[1,-1])ell([g*.055,1.42,.665],[.072,.1,.03],pk,.5,1,[-.04,0,g*-.62]);ell([0,1.37,.668],[.05,.075,.03],pk,.5,1);
 const m=g=>g>0?0:4,mb=(g,f)=>(x,y,z)=>f(x,y,z).map(([b,v])=>[b+(b>=13?(g>0?0:3):b>=5?m(g):0),v]);
 for(const g of[1,-1]){const X=([a,b,c])=>[g*a,b,c];
  const arm=mb(g,(x,y)=>{const q=(Math.abs(x)-.55)*.7+(1.85-y)*.7,a=smooth(.0,.3,q),b=smooth(.42,.7,q),e=smooth(1.0,1.14,q);return[[5,1-a],[6,a*(1-b)],[7,b*(1-e)],[8,b*e]]});
  tube([PA[0],PA[1],PA[2],lerp(PA[2],PA[3],.5),PA[3]].map(X),.195,d,.4,arm);ell(X([1.38,1.06,.09]),[.225,.21,.22],d,.4,m(g)+8);
  torus(.2,.07,{at:X([1.19,1.25,.06]),d:nor(X([.34,-.34,.05]))},y,.4,m(g)+7);
  const leg=mb(g,(x,y)=>{const a=smooth(.62,.42,y);return[[13,1-a],[14,a]]});
  tube([PL[0],PL[1],PL[2]].map(X),.225,d,.4,leg);
  for(let i=0;i<6;i++)torus(.232+.007*i,.06,{at:X([.33,.56-.055*i,.03]),m:8},i%2?y:li,.2,leg);
  const f=g>0?15:18,R=[0,g*.25,0];ell(X([.35,.17,.14]),[.21,.17,.34],wh,.6,f,R);ell(X([.35,.06,.14]),[.23,.065,.37],pk,.5,f,R);for(const k of[0,1,2])tube([[-.09,.3-.035*k],[0,.337-.035*k],[.09,.3-.035*k]].map(([a,b])=>X([.36+.025*k+a,b,.14+.1*k])),.017,li,.3,f)
  // Gesicht
  ell([g*.6,3.2,-.02],[.26,.26,.15],d,.4,4);ell([g*.6,3.19,.08],[.15,.15,.09],pl,.3,4);
  ell([g*.33,2.68,.6],[.21,.25,.14],d,.4,4,[-.05,g*.38,g*-.45]);ell([g*.3,2.71,.7],[.13,.155,.075],wh,.8,4,[0,g*.3,0]);ell([g*.28,2.7,.768],[.075,.1,.025],ink,.9,4,[0,g*.25,0]);ell([g*.3,2.75,.79],[.027,.033,.012],wh,2,4);
  for(const k of[0,1,2])tube([[g*(.37+.035*k),2.84-.035*k,.7-.03*k],[g*(.46+.05*k),2.93-.06*k,.71-.05*k]],.016,ink,.4,4);
  ell([g*.53,2.42,.5],[.12,.075,.05],hex('#ffb0c8'),.2,4,[0,g*.8,0]);ell([.36+g*.15,3.17,.5],[.16,.11,.07],pk,.5,4,[0,.4,g*.45])}
 // Bambushantel in der linken Pfote; die Stange zeigt hier nach vorn und liegt bei angewinkeltem Arm quer
 const H=[1.45,1.0,.09],bar=(z,r,h,c)=>cyl(r,h,{at:[H[0],H[1],H[2]+z],d:[0,0,1],n:22},c,.6,8);bar(0,.075,.72,bam);for(const g of[1,-1]){bar(g*.24,.09,.04,bd);bar(g*.35,.22,.11,bam);bar(g*.35,.17,.13,bd);bar(g*.44,.15,.08,bam)}
 for(const k of[-1,0,1])ell([1.53,.93,.09+k*.1],[.075,.075,.06],d,.4,8);
 ell([0,2.62,.05],[.83,.7,.68],w,.25,4);ell([0,2.42,.63],[.27,.2,.17],wh,.3,4);ell([0,2.5,.79],[.085,.06,.05],ink,1,4);tube([[0,2.45,.81],[0,2.38,.81]],.014,ink,.3,4);tube([[-.14,2.4,.765],[-.07,2.345,.8],[0,2.38,.812],[.07,2.345,.8],[.14,2.4,.765]],.018,ink,.3,4);ell([0,2.315,.785],[.05,.045,.02],pk,.6,4);
 torus(.735,.075,{at:[0,3.0,.02],r:[-.12,0,0],s:[.93,1.35,.76],n:44},t,.35,4);ell([.36,3.15,.55],[.065,.065,.06],y,.4,4);ell([0,1.15,-.72],[.17,.17,.15],d,.4,0);
 return[K.done()]}

// ---- Gorilla Gustav: Körper aus gustav3d.bin, Fell und Zubehör entstehen hier
const GS=.468;let GJ=null;
function gustav(raw){
 const[n,nt]=new Uint32Array(raw,0,2);let o=8;const take=(T,k)=>{const a=new T(raw,o,k);o+=a.byteLength;return a},j=take(Int16Array,57),q=take(Int16Array,n*3),ix=take(Uint16Array,nt*3).slice(),ao=take(Uint8Array,n),skin=take(Uint8Array,n),silver=take(Uint8Array,n),bi=take(Uint8Array,n*4),bw=take(Uint8Array,n*4);
 GJ=joints(Array.from({length:19},(_,i)=>[0,1,2].map(k=>j[i*3+k]/8000)),GS);
 const P=Float32Array.from(q,(v,i)=>v/8000*GS-(i%3==1?1:0)),N=normals(P,ix),C=new Uint8Array(n*4),fur=hex('#1d2230'),sk=hex('#666d86'),sv=hex('#9aa4b8'),gold=hex('#ffc02e');
 for(let i=0;i<n;i++){const a=.3+.7*ao[i]/255,s=skin[i]/255,c=lerp(lerp(fur,sv,silver[i]/255*.6),sk,s);C.set([c[0]*a,c[1]*a,c[2]*a,60+90*s],i*4)}
 const body={p:P,n:N,c:C,bi,bw,ix};
 // Fell: jede Strähne ist ein schmales Dreieck, nach unten gekämmt
 let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,area=new Float32Array(nt);let sum=0;
 for(let i=0;i<nt;i++){const[a,b,c]=[0,1,2].map(k=>{const v=ix[i*3+k]*3;return[P[v],P[v+1],P[v+2]]});sum+=Math.hypot(...crs(sub(b,a),sub(c,a)));area[i]=sum}
 const M=26000,f={p:new Float32Array(M*9),n:new Float32Array(M*9),c:new Uint8Array(M*12),bi:new Uint8Array(M*12),bw:new Uint8Array(M*12),ix:null};let k=0;
 for(let g=0;g<M*3&&k<M;g++){const r=rnd()*sum;let lo=0,hi=nt-1;while(lo<hi){const m=lo+hi>>1;area[m]<r?lo=m+1:hi=m}
  let a=rnd(),b=rnd();if(a+b>1){a=1-a;b=1-b}const e=1-a-b,v=[ix[lo*3],ix[lo*3+1],ix[lo*3+2]],top=a>b?(a>e?0:2):(b>e?1:2),i=v[top],w=[a,b,e],mix=A=>[0,1,2].map(d=>A[v[0]*3+d]*a+A[v[1]*3+d]*b+A[v[2]*3+d]*e);
  if(skin[i]>110||rnd()<skin[i]/128)continue;const at=mix(P),nn=nor(mix(N)),x=Math.abs(at[0]/GS),y=(at[1]+1)/GS,z=at[2]/GS;if(z>.36&&y>2.3&&x<.3&&y<3.35)continue;
  const crest=y>3.28,dn=crest?[(rnd()-.5)*.5,.9,-.75]:y>3.05?[(rnd()-.5)*.3,.15,-1]:[(rnd()-.5)*.5,-1,(rnd()-.5)*.5],h=dot(dn,nn),t=nor(dn.map((q,d)=>q-nn[d]*h)),L=GS*(crest?.24:y>2.25&&x>.6?.21:y>2.6?.16:x>1.1&&y<1.9?.19:.14)*(.55+.8*rnd()),dir=nor(t.map((q,d)=>q+nn[d]*(crest?.8:.42))),s=nor(crs(nn,dir)),W=GS*.017,br=(.6+.8*rnd())*(.35+.65*ao[i]/255);
  // Kamm und Schultern glühen golden
  const gl=Math.max(crest?.95:0,.5*smooth(2.45,2.75,y)*smooth(.5,.9,x))*rnd()**.35,base=lerp(lerp(hex0,sv,silver[i]/255*.75),gold,gl*.45),tip=lerp(lerp(hex1,sv,silver[i]/255*.75),gold,gl);
  for(let d=0;d<3;d++){f.p[k*9+d]=at[d]-nn[d]*.006-s[d]*W;f.p[k*9+3+d]=at[d]-nn[d]*.006+s[d]*W;f.p[k*9+6+d]=at[d]+dir[d]*L}
  for(let q=0;q<3;q++){f.n.set(nn,k*9+q*3);const c=q<2?base:tip,u=q<2?.7*br:1.15*br;f.c.set([c[0]*u,c[1]*u,c[2]*u].map(m=>Math.min(255,m)),k*12+q*4);f.c[k*12+q*4+3]=90;f.bi.set(bi.subarray(i*4,i*4+4),k*12+q*4);f.bw.set(bw.subarray(i*4,i*4+4),k*12+q*4)}k++}
 f.count=k*3;
 // Zubehör
 const K=kit(GS),{ell,torus,cyl,tube}=K,tooth=hex('#fff4dc'),gum=hex('#7e1f2e'),st=hex('#aab4c6'),le=hex('#9c1d2e'),ink=hex('#17131c'),cone=(at,r,h,up,rz)=>K.lathe([[r,0],[r*.8,h*.35],[r*.45,h*.7],[1e-4,h]],{at,r:[up?0:PI,0,rz],n:12},tooth,.8,4);
 for(const s of[1,-1]){ell([s*.132,3.15,.655],[.046,.036,.036],hex('#ffd24a'),2,4);ell([s*.125,3.148,.689],[.014,.018,.006],ink,.5,4);
  cone([s*.128,2.87,.845],.036,.19,false,s*.06);cone([s*.112,2.535,.8],.031,.15,true,s*-.08);
  for(const[x,z]of[[.03,.9],[.078,.885]])ell([s*x,2.845,z],[.025,.036,.018],tooth,.8,4);for(const[x,z]of[[.025,.835],[.067,.825]])ell([s*x,2.565,z],[.021,.032,.017],tooth,.8,4);for(const z of[.74,.67,.6])ell([s*.15,2.835,z],[.022,.034,.03],tooth,.8,4);
  const a=[s*1.375,1.215,.455],d=nor([s*-.14,-.6,.44]),b=s>0?7:11;K.lathe([[.212,-.085],[.222,-.085],[.222,.085],[.212,.085]],{at:a,d,n:28},st,1,b);for(const e of[-.085,.085])torus(.215,.026,{at:a.map((v,k)=>v+d[k]*e)},st,1,b);
  for(let i=0;i<5;i++)torus(.066,.022,{at:[s*(1.6+.03*i+.02*i*i),1.2-.13*i+.012*i*i,.47+.02*i],r:[PI/2,i%2*1.4+.3,s*.2],s:[1,1,1.4],n:16,m:7},st,1,b)}
 ell([0,2.7,.5],[.165,.17,.1],hex('#2a070d'),.1,4);ell([0,2.858,.76],[.14,.025,.14],gum,.6,4);ell([0,2.565,.68],[.13,.03,.13],gum,.6,4);tube([[0,2.6,.52],[0,2.635,.66],[0,2.615,.79]],.062,hex('#d2495c'),.8,4);
 torus(.56,.1,{at:[0,1.1,0],s:[1,1.55,.86],n:48},le,.7,0);torus(.13,.035,{at:[0,1.1,.565],r:[PI/2,0,0],s:[1.25,1,1]},hex('#ffcf57'),1,0);cyl(.022,.26,{at:[.03,1.1,.59],n:10},hex('#ffcf57'),1,0);
 return[body,f,K.done()]}
const hex0=hex('#1c2130'),hex1=hex('#39425a');

// ---- Bewegungen (b = Taktschläge, 118 pro Minute)
const up=x=>Math.max(0,sin(x)),snap=x=>Math.tanh(3*sin(x)),arm=(s,p,q=p,u=0)=>({[s+'a']:p[0]+(q[0]-p[0])*u,[s+'b']:p[1]+(q[1]-p[1])*u,[s+'t']:p[2]+(q[2]-p[2])*u,[s+'e']:p[3]+(q[3]-p[3])*u}),both=(p,q,u)=>({...arm('L',p,q,u),...arm('R',p,q,u)});
const JAB=[.12,1.25,-.1,-.5],HIT=[-.12,.68,-.09,.94],OFF=[.13,.8,-.54,-.04],FLEX=[1.41,.11,-1.79,.9],WIDE=[.35,.19,-.43,-.5],HIGH=[1.87,.08,-1.78,.36],PRESS=[.73,.19,-1.45,1.16],HIP=[.17,-.03,.75,1.46],REACH=[1.17,-.13,-1.13,.47],LOW=[-.17,.2,.02,.53],CURL=[-.08,.24,-.72,1.68],SIDE=[.75,-.05,-.21,.04],FRONT=[.32,.98,0,.66];
const MOVES=[[
 // Lisa: Seitkick mit Hantel drücken
 b=>{const k=up(b*PI/2),s=Math.floor(b/2)%2?1:-1,h=.5-.5*cos(b*PI);return{px:-.03*s,py:.015*sin(b*TAU)-.01,pt:.07*s*k,cr:-.06*s*k,...(s<0?{Rfx:-.2*k,Rfy:.13*k,Rfz:.05*k,Rk:.5*k,Rp:-.3*k}:{Lfx:.2*k,Lfy:.13*k,Lfz:.05*k,Lk:.5*k,Lp:-.3*k}),...arm('L',PRESS,REACH,h),zoom:1.1,...arm("R",HIP),hr:.08*s,hy:.1*s}},
 // Hampelmann
 b=>{const o=.5-.5*cos(b*PI),j=up(b*TAU)*.07;return{py:j-.01,Lfy:j,Rfy:j,Lfx:.12*o,Rfx:-.12*o,...both(LOW,REACH,o),zoom:1.2,hr:.07*sin(b*PI/2)}},
 // Knie heben und Curls
 b=>{const l=up(b*PI),r=up(b*PI+PI);return{py:.012*cos(b*TAU),px:.025*(r-l),Lfy:.15*l,Lfz:.1*l,Lp:.3*l,Rfy:.15*r,Rfz:.1*r,Rp:.3*r,...arm('L',LOW,CURL,r),...arm('R',LOW,CURL,l),cy:.18*(l-r),hr:.07*(r-l)}},
 // Hüftschwung, Arme zur Seite und nach vorn
 b=>{const s=snap(b*PI/2),u=.5+.5*snap(b*PI/2+.6);return{px:.06*s,py:-.015-.012*cos(b*TAU),pt:-.12*s,cr:.14*s,hr:.1*s,cy:.15*s,...both(SIDE,FRONT,u),zoom:1}},
 // Boxen
 b=>{const s=.5+.5*snap(b*PI);return{...arm('L',CURL,FRONT,s),...arm('R',CURL,FRONT,1-s),cy:.25*(1-2*s),py:-.015-.012*cos(b*TAU),px:.03*sin(b*PI/2),hr:.06*sin(b*PI),zoom:.7}},
 // Twist
 b=>{const s=sin(b*PI);return{pr:.45*s,cy:-.6*s,hy:.2*s,py:-.03-.015*cos(b*PI),...both(LOW,CURL,.5+.3*s),Lk:.2*s,Rk:-.2*s,zoom:.4}},
 // beide Arme hoch und wippen
 b=>{const s=sin(b*PI/2);return{px:.05*s,pt:-.08*s,cr:.12*s,hr:.12*s,py:-.01-.015*cos(b*TAU),...arm('L',REACH,PRESS,.5+.5*sin(b*PI)),...arm('R',REACH,SIDE,.5-.5*sin(b*PI)),Lfy:.05*up(b*PI/2),Rfy:.05*up(b*PI/2+PI),zoom:1.1}},
 // Kniebeugen mit Curl
 b=>{const q=.5-.5*cos(b*PI/2);return{py:-.07*q,cb:.12*q,Lk:.35*q,Rk:.35*q,...both(CURL,FRONT,q),hr:.08*sin(b*PI/2),zoom:.6}},
],[
 // Gustav: brüllt mit ausgebreiteten Armen
 b=>{const q=sin(b*PI*5)*smooth(1,2,b)*smooth(8,6.5,b),i=smooth(0,1.5,b);return{py:-.05*i+.004*q,cb:.12-.3*i,hb:.15-.35*i+.03*q,hy:.07*q,cy:.03*q,...both(HIT,WIDE,i),zoom:1.5,Lw:.1*q,Rw:.1*q,Lk:.15,Rk:.15}},
 // trommelt auf die Brust
 b=>{const l=.5+.5*snap(b*TAU),r=1-l;return{py:-.025-.012*cos(b*2*TAU),cy:.13*(l-r),cb:-.08,hb:-.16,hr:.05*(r-l),zoom:.7,...arm('L',OFF,HIT,l),...arm('R',OFF,HIT,r)}},
 // doppelter Bizeps
 b=>{const p=.5+.5*sin(b*PI),s=snap(b*PI/4);return{...both(FLEX,HIGH,.22*p),zoom:1.1,cr:.07*s,cy:.12*s,hy:.35*s,cb:-.08,py:-.03+.012*p,pt:-.03*s}},
 // stampft auf, dass der Boden bebt
 b=>{const l=up(b*PI),r=up(b*PI+PI),z=Math.exp(-6*(b%1))*sin(b*50)*.008;return{px:.05*(r-l),py:.01*(l+r)+z,Lfy:.13*l,Rfy:.13*r,Lk:.2*l,Rk:.2*r,pt:.07*(l-r),cr:.06*(r-l),...both(WIDE,OFF,.35+.35*sin(b*PI)),zoom:1.3,hb:.08,hy:.15*(l-r)}},
 // boxt nach vorn
 b=>{const s=.5+.5*snap(b*PI);return{...arm('L',HIT,JAB,s),...arm('R',HIT,JAB,1-s),cy:.3*(1-2*s),px:.03*sin(b*PI/2),py:-.03-.015*cos(b*TAU),hb:.05,zoom:.9}},
 // springt und reißt die Fäuste hoch
 b=>{const p=b/2%1,q=p<.5?sin(p*PI):0,j=p>=.5?sin((p-.5)*TAU)*.1:0,u=smooth(.4,.6,p)*smooth(1,.85,p);return{py:-.1*q+j,Lfy:j,Rfy:j,cb:.2*q-.1*u,hb:-.15*u,Lk:.2*q,Rk:.2*q,...both(OFF,HIGH,u),zoom:1.4}},
 // schüttelt den Kopf wild und wiegt die Hüfte
 b=>{const s=sin(b*PI);return{px:.05*s,pt:-.08*s,cr:.1*s,hb:.25*up(b*TAU)-.12,hr:.15*s,...both(WIDE,OFF,.5+.4*sin(b*PI)),py:-.04-.015*cos(b*TAU),zoom:1.3}},
 // ein Arm Bizeps, der andere stößt in die Luft
 b=>{const s=Math.floor(b/2)%2,u=.5-.5*cos(b*PI);return{...arm(s?'L':'R',FLEX,HIGH,u),...arm(s?'R':'L',OFF,WIDE,.5),cr:(s?-.1:.1)*u,hy:s?.35:-.35,py:-.03-.012*cos(b*TAU),px:(s?.04:-.04),zoom:1.4}},
]];
MOVES[0].kit={arms:[[PRESS,REACH,LOW,CURL,SIDE,FRONT],[PRESS,REACH,LOW,CURL,SIDE,FRONT,HIP,HIP]],k:.6,zoom:1.1,fix:true};MOVES[1].kit={arms:[[HIT,OFF,FLEX,WIDE,HIGH],[HIT,OFF,FLEX,WIDE,HIGH]],k:.75,zoom:1.4};
// ---- Grafik: eigener Shader für die Figuren, ein zweiter für Aura, Blitze und Funkeln
const VS=`attribute vec3 p,n;attribute vec4 c,bi,bw;uniform vec4 B[57];uniform vec2 rot;uniform vec3 fit;varying vec3 N,V;varying vec4 K;
 vec3 r(vec3 v){return vec3(v.x*rot.x+v.z*rot.y,v.y,v.z*rot.x-v.x*rot.y);}
 void main(){vec4 X=vec4(0.),Y=X,Z=X,g=bw/dot(bw,vec4(1.));for(int i=0;i<4;i++){int k=int(bi[i]+.5)*3;X+=B[k]*g[i];Y+=B[k+1]*g[i];Z+=B[k+2]*g[i];}
 vec4 o=vec4(p,1.),m=vec4(n,0.);vec3 q=r(vec3(dot(X,o),dot(Y,o),dot(Z,o)));N=r(vec3(dot(X,m),dot(Y,m),dot(Z,m)));V=vec3(-q.x,.1-q.y,6.-q.z);K=c;float w=1.-q.z/6.;gl_Position=vec4(q.x*fit.x,q.y*fit.y+fit.z*w,-q.z*.3*w,w);}`;
const FS=`precision highp float;varying vec3 N,V;varying vec4 K;uniform vec3 rimA,rimB;uniform float flash;
 void main(){vec3 n=normalize(N),v=normalize(V),c=K.rgb*K.rgb;float key=max(dot(n,normalize(vec3(-.45,.6,.75))),0.),fil=max(dot(n,normalize(vec3(.7,.1,.6))),0.),sky=n.y*.5+.5,g=min(K.a*1.27,1.);
 float sp=pow(max(dot(n,normalize(normalize(vec3(-.45,.7,.75))+v)),0.),mix(12.,60.,g))*g*.45,e=pow(1.-max(dot(n,v),0.),2.);
 vec3 o=c*(key*.95+fil*.25+sky*.3+.2)+sp+rimA*(max(dot(n,normalize(vec3(.8,.35,-.45))),0.)*.6+e*.22)+rimB*(max(dot(n,normalize(vec3(-.8,.3,-.45))),0.)*.6+e*.22);
 if(K.a>.9)o=c*1.15;gl_FragColor=vec4(mix(sqrt(o),vec3(1.,.97,.85),flash),1.);}`;
const AV=`attribute vec2 p;varying vec2 U;void main(){U=p;gl_Position=vec4(p,.999,1.);}`;
const AF=`precision highp float;varying vec2 U;uniform float t,asp,pw,lady,flash;
 float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.3);}
 float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
 vec4 over(vec4 a,vec3 c,float k){k=clamp(k,0.,1.);float o=k+a.a*(1.-k);return vec4((c*k+a.rgb*a.a*(1.-k))/max(o,1e-4),o);}
 void main(){vec2 q=vec2(U.x*asp,U.y);float ed=smoothstep(1.,.8,abs(U.x))*smoothstep(1.,.86,U.y);
 // Flammen: oben spitz, unten rund; das Rauschen strömt nach oben und zieht Zungen in die Höhe
 float y=(q.y+.95)/1.9,wd=mix(.70,.62,lady)*pow(max(sin(3.1416*pow(clamp(y*.93+.05,0.,1.),.62)),0.),.62)+.02;
 float a=fb(vec2(q.x*3.2+q.x/(abs(q.x)+.16)*y*1.4,q.y*1.7-t*2.6)),b=fb(vec2(q.x*7.+9.,q.y*2.6-t*4.2)),d=abs(q.x)/wd-(a-.5)*1.15*(.3+y)-(b-.5)*.5;
 float fl=smoothstep(1.04,.90,d)*smoothstep(1.04,.80,y+(.5-a)*.35),inn=smoothstep(.98,.55,d);
 float puls=.88+.12*sin(t*5.);vec4 o=vec4(1.,.7,.2,0.);
 float an=atan(q.y+.05,q.x),ray=smoothstep(.15,.75,sin(an*14.+t*.5))*smoothstep(1.15,.2,length(q))*lady;o=over(o,vec3(1.,.84,.45),ray*.45);
 o=over(o,mix(vec3(1.,.62,.08),vec3(1.,.55,.35),lady),exp(-2.6*max(d-.75,0.))*.42*smoothstep(1.1,.7,y));
 o=over(o,mix(vec3(1.,.66,.05),vec3(1.,.62,.22),lady),fl*.9);o=over(o,vec3(1.,.86,.25),fl*inn*.95);o=over(o,vec3(1.,.98,.78),fl*smoothstep(.75,.2,d)*.85*puls);
 // Energieblitze: blenden sanft ein und aus
 for(int i=0;i<4;i++){float k=float(i),T=t*.62+k*.27,s=floor(T),e=smoothstep(0.,.08,fract(T))*smoothstep(.6,.2,fract(T)),sd=k*17.+s*5.3,x0=(mod(k,2.)*2.-1.)*(.38+.3*h(vec2(sd,2.))),x=q.x-x0-(ns(vec2(q.y*3.+sd,1.))-.5)*.45-(ns(vec2(q.y*13.,sd))-.5)*.13;
  float yy=smoothstep(-1.,-.6,q.y+h(vec2(sd,5.))*.5);o=over(o,mix(vec3(.45,.7,1.),vec3(1.,.55,.95),lady),e*yy*.022/(abs(x)+.02)*.8);o=over(o,vec3(.95,1.,1.),e*yy*smoothstep(.013,.004,abs(x)));}
 // aufsteigende Funken
 vec2 g=vec2(q.x*7.,q.y*5.-t*1.5),c=floor(g),f=fract(g)-.5;float r=h(c+3.);f-=(vec2(h(c),h(c+9.))-.5)*.6;float tw=.5+.5*sin(t*4.+r*40.),st=.012/(abs(f.x)*abs(f.y)*18.+dot(f,f)*2.2+.012);o=over(o,vec3(1.,.97,.75),step(.72,r)*tw*smoothstep(.12,.9,st)*smoothstep(.5,.3,max(abs(f.x),abs(f.y))));
 o.a*=pw*ed;o=over(o,vec3(1.,.97,.85),flash*exp(-dot(q,q)*2.3)*ed);gl_FragColor=o;}`;
function stage(gl,parts){
 const prog=(v,f)=>{const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));gl.attachShader(pr,x)}gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('link');return pr};
 const loc=(p,k)=>Object.fromEntries(k.map(n=>[n,gl.getUniformLocation(p,n)])),mk=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
 const P=prog(VS,FS),A=prog(AV,AF),pu=loc(P,['rot','fit','B','rimA','rimB','flash']),au=loc(A,['t','asp','pw','lady','flash']),quad=mk(new Float32Array([-1,-1,3,-1,-1,3]));
 const G=parts.map(m=>({p:mk(m.p),n:mk(m.n),c:mk(m.c),bi:mk(m.bi),bw:mk(m.bw),ix:m.ix&&mk(m.ix,gl.ELEMENT_ARRAY_BUFFER),count:m.ix?m.ix.length:m.count}));
 const only=k=>{for(let i=0;i<8;i++)i<k?gl.enableVertexAttribArray(i):gl.disableVertexAttribArray(i)};
 return{aura(t,asp,pw,lady,flash){gl.useProgram(A);only(0);const l=gl.getAttribLocation(A,'p');gl.enableVertexAttribArray(l);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.uniform1f(au.t,t);gl.uniform1f(au.asp,asp);gl.uniform1f(au.pw,pw);gl.uniform1f(au.lady,lady);gl.uniform1f(au.flash,flash);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);only(0)},
  figure(M,yaw,fit,lady,flash){gl.useProgram(P);gl.disable(gl.CULL_FACE);gl.uniform2f(pu.rot,cos(yaw),sin(yaw));gl.uniform3fv(pu.fit,fit);gl.uniform4fv(pu.B,M);gl.uniform1f(pu.flash,flash);gl.uniform3fv(pu.rimA,lady?[.32,.2,.05]:[1.3,.72,.1]);gl.uniform3fv(pu.rimB,lady?[.32,.12,.2]:[1.1,.55,.12]);
   for(const g of G){for(const[k,s,t,z]of[['p',3,gl.FLOAT,false],['n',3,gl.FLOAT,false],['c',4,gl.UNSIGNED_BYTE,true],['bi',4,gl.UNSIGNED_BYTE,false],['bw',4,gl.UNSIGNED_BYTE,true]]){const l=gl.getAttribLocation(P,k);gl.bindBuffer(gl.ARRAY_BUFFER,g[k]);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,t,z,0,0)}if(g.ix){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ix);gl.drawElements(gl.TRIANGLES,g.count,gl.UNSIGNED_SHORT,0)}else gl.drawArrays(gl.TRIANGLES,0,g.count)}only(0);gl.enable(gl.CULL_FACE)}}}
// i: 0 = Lisa, 1 = Gustav
let raw=null;
return{names:['Panda Lisa','Gorilla Gustav'],MOVES,stage,joints:i=>i?GJ:PJ,async build(i){if(!i)return lisa();if(!raw){const r=await fetch('gustav3d.bin');if(!r.ok)throw Error('gustav');raw=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}return gustav(raw)}}})();
