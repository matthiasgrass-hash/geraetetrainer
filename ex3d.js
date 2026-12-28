// Übungen in 3D: setzt den Körper aus body3d.bin mit Muskelrelief (relief/) in die Haltungen aus scene.js und home.js.
// Die gezeichneten Geräte werden dabei zu Körpern (Rohre, Polster, Scheiben). Fehlt WebGL, zeigt die App weiter die Zeichnung.
const EX3=(()=>{
const PX=140,FL=284,PI=Math.PI,{sin,cos,hypot,min,max}=Math;
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],sc=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>hypot(...a),nor=a=>sc(a,1/(len(a)||1)),mixv=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const perp=(v,e)=>sub(v,sc(e,dot(v,e)));
// Matrizen zeilenweise 3x3
const mul=(A,B)=>{const M=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)M.push(A[r*3]*B[c]+A[r*3+1]*B[c+3]+A[r*3+2]*B[c+6]);return M},app=(M,v)=>[M[0]*v[0]+M[1]*v[1]+M[2]*v[2],M[3]*v[0]+M[4]*v[1]+M[5]*v[2],M[6]*v[0]+M[7]*v[1]+M[8]*v[2]],T3=M=>[M[0],M[3],M[6],M[1],M[4],M[7],M[2],M[5],M[8]],cols=(a,b,c)=>[a[0],b[0],c[0],a[1],b[1],c[1],a[2],b[2],c[2]];
const axis=(a,t)=>{const c=cos(t),s=sin(t),k=1-c,[x,y,z]=a;return[c+x*x*k,x*y*k-z*s,x*z*k+y*s,y*x*k+z*s,c+y*y*k,y*z*k-x*s,z*x*k-y*s,z*y*k+x*s,c+z*z*k]};
const rx=t=>axis([1,0,0],t*PI/180),ry=t=>axis([0,1,0],t*PI/180),rz=t=>axis([0,0,1],t*PI/180);
const swing=(a,b)=>{const x=crs(a,b),l=len(x);return l<1e-6?axis([1,0,0],dot(a,b)<0?PI:0):axis(sc(x,1/l),Math.atan2(l,dot(a,b)))};
// ---------- Haltungen ----------
// Zeichnung (x nach rechts, y nach unten) -> Raum (x seitlich, y hoch, z nach vorn). Die Figur schaut nach +z.
const W=(p,x=0)=>[x,(FL-p[1])/PX,(p[0]-180)/PX],U=a=>[180+a[2]*PX,FL-a[1]*PX];
/* Zusatzangaben je Übung: yaw Blickwinkel (0 = von vorn, 90 = von der Seite, 180 = von hinten), hx Handabstand, g Griff
   (pron Handrücken oben, sup Handfläche oben, neu Daumen oben, flach am Boden, frei), eo Ellbogen nach außen, fx Fußabstand, ko Knie nach außen, c Rücken runden, hd Kopfneigung */
const X3={
brustpresse:{hx:.29,eo:.8,ha:p=>[0,.09*p]},schraegpresse:{hx:.27,eo:.8,ha:p=>[.05*p,.04*p]},
latzug:{hx:.36,eo:.7,ha:p=>[.075*(1-p),.02],rw:.24},klimmzug:{hx:.3,eo:.7,fx:.09},
rudern:{hx:.05,g:'neu',eo:.25,rope:.72,fx:.12,hd:8,hd2:0,c:6,c2:-4,ha:p=>[0,.04*(1-p)]},
facepull:{hx:.07,hx2:.24,g:'neu',ax:[0,-1,.2],eo:1.1,rope:.7,stand:.9,ha:p=>[0,.03*(1-p)-.03*p],pole:[1,.25,-.2]},
rueckenstrecker:{g:'frei',hx:-.09,eo:.9,fx:.11,pw:.19,dz:-.02,floor:null},
schulterpresse:{hx:.27,eo:.7,ha:p=>[.09*p,.02]},bizepsmaschine:{hx:.15,g:'sup',eo:.1,pw:.22},
kabelcurl:{hx:.19,g:'sup',eo:.15,stand:1},trizepskabel:{hx:.12,eo:.2,stand:.85},
dips:{hx:.26,g:'neu',ax:[0,-.2,-1],pole:[.15,.25,-1],tw:.26,yaw:118,ha:p=>[-.05*p-.04*(1-p),0]},crunch:{hx:.2,c:0,c2:22,eo:.3,tw:.2,hd:0,hd2:40},
beinheben:{hx:.25,g:'neu',ax:[0,-.9,.3],eo:0,tp:.27,tpw:.05,c:0,c2:14,fx:.07,skip:(b,m)=>0},
beinpresse:{hb:1,hx:.24,g:'neu',ax:[0,-.79,-.62],fx:.13,ko:.2,c:-6,hd:-38,pw:.2,bw:.2},
hackenschmidt:{hb:1,hx:.2,g:'neu',ax:[0,-1,.2],eo:.3,fx:.15,fy:14,ko:.25,tp:.17,tpw:.05,floor:null,bw:.26,ha:()=>[.02,0]},
beinstrecker:{hb:1,hx:.23,g:'neu',ax:[0,0,-1],yaw:48,rw:.19},beinbeugersitz:{hb:1,hx:.23,g:'neu',ax:[0,0,-1],rw:.19,yaw:112},
beinbeugerlieg:{ko:.03,so:.03,hx:.13,eo:.6,hd:62,rw:.2,pw:.18,yaw:115},hipthrust:{g:'frei',hx:.17,eo:.6,fx:.14,ko:.2,hd:-40,hd2:-62,c:0,c2:-6,yaw:70,pw:.3,mw:.17,ha:()=>[.03,0]},
kickback:{hx:.17,eo:.4,one:1,mw:.05,fx:.09,stand:.6},wadenstehend:{hb:1,hx:.2,g:'neu',ax:[0,-1,0],eo:.3,tp:.17,tpw:.05,floor:null,fx:.09,toe:1,stand:1,bw:.2,rel:1},
wadensitzend:{hb:1,hx:.14,g:'neu',ax:[0,-1,0],floor:null,fx:.09,bw:.2,px:.2,mw:.2},
kniebeuge:{g:'frei',hx:.1,fx:.17,fy:16,ko:.35,stand:p=>1-p,ha:p=>[.05,.12*p+.05],eo:.3,hd2:12,rel:0,yaw:62},
ausfallschritt:{g:'frei',hx:.19,eo:1.4,fx:.1,yaw:60,ha:()=>[-.06,-.06],pole:[1,0,-.7]},
wandsitz:{g:'flach',top:.6,hx:.13,ha:()=>[0,.1],yaw:50,noeq:1,add:t=>[t.block(t.W([96,150]),[.62,1.0,.035],'wall')]},
bruecke:{top:.03,floor:.035,g:'flach',hx:.27,eo:.4,fx:.13,yaw:66,pw:.32,hd:-88,hd2:-80,c2:-10},beincurlboden:{top:.03,floor:.035,g:'flach',hx:.27,eo:.4,fx:.12,yaw:66,pw:.32,hd:-88,hd2:-80},einbeinbruecke:{top:.03,floor:.035,g:'flach',hx:.27,eo:.4,fx:.1,yaw:66,pw:.32,hd:-88,hd2:-80},
wadenheben:{g:'flach',top:1.42,hx:.2,eo:.3,fx:.09,toe:1,stand:1,floor:null,bw:.24,d:[0,1,0],n:1,skip:b=>b.k=='r',add:t=>[t.block(t.W([212,150]),[.6,1.0,.035],'wall')]},
liegestuetz:{str:1,g:'flach',dy:-.07,dy2:-.01,hx:.27,eo:.7,fx:.09,hd:55,hd2:70,yaw:58},knieliegestuetz:{kneel:-.5,g:'flach',dy:-.07,dy2:-.01,hx:.27,eo:.7,fx:.08,hd:45,hd2:65,yaw:58,pw:.3},breitliegestuetz:{str:1,g:'flach',dy:-.12,dy2:-.01,hx:.42,eo:1.3,fx:.09,hd:55,hd2:70,yaw:40,d:[.25,0,1]},engeliegestuetz:{str:1,g:'flach',dy:-.08,dy2:-.01,hx:.09,eo:.35,fx:.09,hd:55,hd2:70,yaw:105,d:[-.35,0,1]},hochliegestuetz:{str:1,g:'flach',dy:-.09,dy2:-.01,hx:.27,eo:.7,fx:.08,hd:68,hd2:85,yaw:58,fw:.15,floor:null},tischliegestuetz:{str:1,g:'flach',top:.555,hx:.27,eo:.7,fx:.09,hd:42,hd2:55,yaw:58,fw:.32,pw:.36},
bergsteiger:{g:'flach',dy:.085,dt:11,floor:null,feet:(p,s)=>{const k=s?p:1-p;return[s?-.08:.08,.212+.05*k+.13*sin(k*PI),-.88+.94*k]},hx:.22,eo:.3,fx:.08,hd:55,yaw:60},pike:{dy:0,dy2:.05,top:.03,g:'flach',hx:.27,eo:.8,fx:.1,hd:118,hd2:128,pw:.32,yaw:64},plank:{top:.03,str:1,g:'flach',hx:.17,eo:.1,fx:.08,hd:62,yaw:58,pw:.32,dy:-.02,ha:()=>[0,.05]},superman:{pole:[1,.25,0],g:'flach',hx:.2,eo:.2,fx:.1,floor:null,hd:62,hd2:45,pw:.32,yaw:58,top:p=>.03+.3*p,c2:-10},
stuhldips:{g:'flach',top:.536,ha:[0,-.02],hx:.2,eo:.1,dy:-.02,fx:.1,fw:.2,yaw:118,d:[0,0,1],pw:.27},
tischrudern:{hx:.24,eo:.6,fx:.1,fw:.34,pw:.38,yaw:112,hd:-78,ha:()=>[-.035,0],skip:(b,m)=>0,edge:1},
handtuchcurl:{hx:.07,g:'neu',eo:.2,fw:.15,fx:.09,yaw:50,skip:(b,m)=>m,pw:.2,add:t=>[0,1].map(s=>t.shape('p',t.r.ha[s],t.add(t.r.an[1],[s?-.05:.05,-.09,.06]),.012,.035,'mat'))},
crunchboden:{g:'frei',hx:.13,eo:1.4,fx:.1,ko:.15,c:0,c2:16,hd:-78,hd2:-35,pw:.32,yaw:60},fahrrad:{g:'frei',hx:.13,eo:1.4,c:18,dt:-5,dy:-.025,hd:-40,pw:.32,yaw:62,floor:null,flex:28,twist:p=>-34*cos(p*PI),feet:(p,s)=>{const k=s?1-p:p;return[s?-.09:.09,.25+.25*k+.05*sin(k*PI),.96-.52*k]}},
beinhebenliegend:{top:.03,g:'flach',hx:.25,eo:.4,fx:.06,ko:.05,hd:-86,pw:.32,yaw:62},reversecrunch:{top:.03,g:'flach',hx:.27,eo:.4,fx:.06,ko:.08,hd:-86,c2:-14,pw:.32,yaw:62},
rucksacktrizeps:{hx:.07,eo:.25,fw:.15,yaw:122,hd:4,skip:(b,m)=>m,add:t=>bag(t,.16)},rucksackcurl:{hx:.07,g:'sup',eo:.2,stand:1,yaw:48,skip:(b,m)=>m,add:t=>bag(t,.02)},
vierkick:{top:.03,g:'flach',dy:-.06,hx:.2,eo:.1,fx:.1,hd:58,pw:.3,yaw:118,floor:null},feuerhydrant:{top:.03,g:'flach',dy:-.06,hx:.2,eo:.1,fx:.1,ax2:.1,hd:58,pw:.3,yaw:138,floor:null,kick:1},
kreuzheben:{hx:.2,eo:.1,fx:.12,stand:p=>1-p*.4,yaw:116,skip:(b,m)=>m,hd2:50,add:t=>[0,1].flatMap(s=>{const c=t.r.ha[s],b=(a,l,w,k)=>t.shape('z',t.add(c,[a-l,0,0]),t.add(c,[a+l,0,0]),w,0,k);return[b(0,.1,.032,'water'),b(.115,.02,.014,'steel')]})}};
// Rucksack an den Händen
const bag=(t,back)=>{const c=t.mixv(t.r.ha[0],t.r.ha[1],.5),o=t.add(c,[0,-.24,-back]);return[t.block(o,[.13,.17,.075],'bag',.05),t.block(t.add(o,[0,-.05,.075]),[.09,.08,.03],'mat',.025),t.block(t.add(o,[0,.1,.072]),[.1,.006,.012],'steel'),...[1,-1].map(s=>t.shape('z',t.add(c,[s*.1,0,0]),t.add(o,[s*.08,.17,0]),.011,0,'grip')),t.bar(c,.1,.012,'grip')]};
// Übungen in Vorderansicht: Haltung direkt im Raum
const sg2=f=>[f(1,0),f(-1,1)],foot=(x,z,k={})=>sg2(g=>({to:[g*x,.122,z],pole:[g*.12,.4,1],R:ry(g*8),floor:0,...k})),L1=(a,b,p)=>a+(b-a)*p;
const seatOn=(back,p)=>t=>[t.block([0,.36,.12],[.17,.045,.24],'pad',.03),t.block([0,.18,.1],[.03,.16,.03],'steel'),t.block([0,.015,.08],[.2,.015,.03],'steel'),...(back?[t.block([0,.84,-.18],[.15,.3,.04],'pad',.03),t.block([0,.8,-.27],[.03,.8,.03],'steel'),t.block([0,.015,-.1],[.03,.015,.4],'steel')]:[])];
const plates=(t,z,p)=>[...[.13,-.13].map(s=>t.block([s,.8,z],[.014,.8,.014],'steel')),t.block([0,1.6,z],[.145,.02,.02],'steel'),t.block([0,.9,z],[.005,.68,.005],'cable'),...Array.from({length:11},(_,i)=>t.block([0,.06+i*.072+(i>5?p*.24:0),z],[.115,.031,.07],'pad',.008))];
const sitP=(o,p)=>({hip:[0,.51,0],R:rx(-4),C:rx(-4),H:rx(0),leg:foot(.15,.46),...o}),HIPS=(h,z=0)=>sg2(g=>({to:[g*.165,h,z],pole:[g,.1,-.55],g:'frei',ax:[0,.3*g,1]}));
Object.assign(X3,{
butterfly:{yaw:28,pose:p=>sitP({arm:sg2(g=>({to:[g*L1(.62,.05,p),L1(1.0,1.02,p),L1(.12,.52,p)-.05*sin(p*PI)*0+.12*sin(p*PI)],pole:[g*.8,-.35,-.5],g:'neu',ax:[0,-1,0]}))}),noeq:1,add:t=>[...seatOn(1)(t),...plates(t,-.48,t.p),t.block([0,1.6,-.24],[.3,.022,.03],'steel'),...[0,1].flatMap(s=>{const g=s?-1:1,h=t.r.ha[s],a=[g*.28,1.6,-.22],b=[h[0]+g*.03,1.42,h[2]];return[t.shape('q',a,b,.016,.016,'steel'),t.shape('q',b,[h[0]+g*.0,h[1]-.09,h[2]],.014,.014,'steel'),t.shape('z',t.add(h,[0,-.09,0]),t.add(h,[0,.09,0]),.018,0,'grip')]})]},
reversefly:{yaw:152,pose:p=>sitP({R:rx(5),C:rx(5),leg:foot(.2,.4,{pole:[0,.4,1]}),arm:sg2(g=>({to:[g*L1(.07,.66,p),1.04,L1(.6,.0,p)+.14*sin(p*PI)],pole:[g*.8,-.3,-.4],g:'neu',ax:[0,-1,0]}))}),noeq:1,add:t=>[...seatOn(0)(t),t.block([0,.9,.2],[.13,.2,.04],'pad',.03),t.block([0,.8,.29],[.03,.8,.03],'steel'),...plates(t,.72,t.p),t.block([0,1.6,.3],[.3,.022,.03],'steel'),...[0,1].flatMap(s=>{const g=s?-1:1,h=t.r.ha[s],a=[g*.28,1.6,.3],b=[h[0],1.42,h[2]];return[t.shape('q',a,b,.016,.016,'steel'),t.shape('q',b,t.add(h,[0,-.09,0]),.014,.014,'steel'),t.shape('z',t.add(h,[0,-.09,0]),t.add(h,[0,.09,0]),.018,0,'grip')]})]},
seitheben:{yaw:30,pose:p=>sitP({arm:sg2(g=>({to:[g*L1(.27,.52,p),L1(.8,1.13,p),L1(.33,.3,p)],pole:[g*1,-.05,-.25],g:'neu',ax:[0,-1,.2]}))}),noeq:1,add:t=>[...seatOn(1)(t),...plates(t,-.48,t.p),t.block([0,1.2,-.26],[.26,.022,.025],'steel'),...[0,1].flatMap(s=>{const g=s?-1:1,e=t.r.el[s],h=t.r.ha[s],o=[g*.05,.05,0];return[t.shape('q',[g*.25,1.2,-.26],t.add(e,[g*.09,.02,-.02]),.016,.016,'steel'),t.shape('p',t.add(e,[g*.07,0,-.01]),t.add(t.mixv(e,h,.45),[g*.07,0,0]),.022,.045,'pad'),t.shape('z',t.add(h,[0,-.07,0]),t.add(h,[0,.07,0]),.014,0,'grip'),t.shape('q',t.add(e,[g*.09,0,0]),t.add(h,[g*.03,-.06,0]),.01,.01,'steel')]})]},
...Object.fromEntries([['abduktor',7,38,1],['adduktor',40,7,-1]].map(([id,a,b,d])=>[id,{yaw:d>0?58:22,pitch:13,pose:p=>{const f=L1(a,b,p)*PI/180;return sitP({R:rx(-9),C:rx(-9),H:rx(-2),leg:sg2(g=>({th:[g*sin(f),.03,cos(f)],sh:[g*sin(f)*.25,-1,.08],pole:[g*sin(f),.3,1],R:ry(g*(8+f*40))})),arm:sg2(g=>({to:[g*.25,.52,d>0?-.12:.12],pole:[g*.4,-.1,-1],g:'neu',ax:[0,0,-1]}))})},noeq:1,add:t=>[...seatOn(1)(t),...plates(t,-.48,t.p),...[0,1].flatMap(s=>{const g=s?-1:1,k=t.r.kn[s],u=t.nor(t.sub(k,t.r.hp[s])),n=[g*u[2],0,-g*u[0]],c=t.add(t.add(k,t.sc(u,-.07)),t.sc(n,d*.105));return[t.shape('p',t.add(c,t.sc(u,-.1)),t.add(c,t.sc(u,.1)),.075,.022,'pad'),t.shape('q',[0,.24,.1],t.add(c,[0,-.16,0]),.016,.016,'steel'),t.shape('q',t.add(c,[0,-.17,0]),c,.012,.012,'steel'),t.shape('z',[g*.25,.52,d>0?-.2:.03],[g*.25,.52,d>0?-.03:.22],.014,0,'grip'),t.shape('q',[g*.25,.52,d>0?-.12:.04],[g*.15,.36,d>0?0:.04],.01,.01,'steel')]})]}])),
seitbein:{yaw:12,g:'frei',pose:p=>({stand:1,hip:[-.03*p,.98,0],R:rz(-4*p),C:rz(3*p),H:rz(0),arm:HIPS(1.06),leg:[{to:[L1(.1,.62,p),L1(.122,.3,p),.01],pole:[.1,0,1],R:mul(rz(L1(0,30,p)),ry(4)),floor:p?undefined:0},{to:[-.09,.122,0],pole:[-.05,0,1],R:ry(-6),floor:0}]}),noeq:1},
sumo:{yaw:20,g:'frei',pose:p=>({stand:1-p,hip:[0,L1(.9,.56,p),L1(0,-.1,p)],R:rx(L1(0,16,p)),C:rx(L1(0,12,p)),H:rx(4*p),arm:sg2(g=>({to:[g*.03,L1(1.28,1.0,p)+.04,L1(.27,.27,p)],pole:[g,-.55,0],g:'frei',ax:[0,.4*g,.4]})),leg:sg2(g=>({to:[g*.38,.122,0],pole:[g*.75,.2,.75],R:ry(g*38),floor:0,turn:1}))}),noeq:1},
hampelmann:{yaw:14,g:'frei',pose:p=>{const a=L1(9,168,p)*PI/180,u=.07*sin(p*PI);return{hip:[0,L1(1.0,.96,p)+u,0],R:rx(0),C:rx(2),H:rx(0),arm:sg2(g=>({to:[g*(.19+sin(a)*.6),L1(1.0,.96,p)+u+.56-cos(a)*.62,.06],pole:[g*.3,0,-1],g:'frei',ax:[0,-sin(p*PI),-cos(p*PI)]})),leg:sg2(g=>({to:[g*L1(.09,.4,p),.125+u*1.2,0],pole:[g*.2,0,1],R:mul(rz(g*8*p),ry(g*12)),floor:u<.01?0:undefined}))}},noeq:1},
seitstuetz:{yaw:14,g:'flach',pitch:12,pose:p=>{const h=L1(.27,.355,p),b=L1(17,13,p),R=rz(90-b);return{hip:[0,h,0],R:rz(90-L1(6,13,p)),C:rz(90-L1(24,13,p)),H:rz(88-b),arm:[{to:[.02,h+.17,.05],pole:[-.3,.9,-.6],g:'frei',ax:[0,0,1]},{to:[-.58,0,.34],pole:[0,-1,-.6],g:'flach',d:[.1,0,1]}],leg:[{to:[.86,.19,.03],pole:[0,.1,1],flex:12},{to:[.86,.075,-.02],pole:[0,.1,1],flex:12}]}},noeq:1,add:t=>[t.block([.1,.006,.08],[1.05,.008,.36],'mat',.006)]},
muschel:{yaw:10,g:'flach',pitch:16,pose:p=>{const R=rz(90),k=L1(0,1,p);return{hip:[.1,.165,0],R:mul(rz(90),ry(6*p)),C:R,H:rz(78),arm:[{to:[-.38,0,.34],pole:[-.4,.6,.2],g:'flach',d:[-.6,0,.5]},{to:[-1.0,.05,.12],pole:[0,-.2,1],g:'flach',d:[-1,0,.1],n:[0,-1,0]}],leg:[{to:[.66,.2,-.16],pole:[.1,k*1.1+.02,1-k*.55],flex:14,turn:1},{to:[.66,.075,-.16],pole:[.1,0,1],flex:14,turn:1}]}},noeq:1,add:t=>[t.block([-.1,.006,.05],[1.05,.008,.4],'mat',.006)]}});

const REST={d:[[-.067,-.728,.682],[-.029,-.708,.706]],n:[[-.933,-.197,-.302],[-.945,-.211,-.25]]};
const flip=v=>[-v[0],v[1],v[2]];
const SOHLE=[[0,-.122,-.075],[0,-.122,.13],[0,-.112,.2]];
/* o: hip, R Becken, C Brustkorb, H Kopf, arm[l,r]={to Griffpunkt, pole, g, ax Griffachse, up, fo}, leg[l,r]={to Knöchel, pole, R Fuß} */
function rig(o,sex,J,M,again=0){
 const put=(i,R,at)=>{const t=sub(at,app(R,J[i]));for(let r=0;r<3;r++){M[i*12+r*4]=R[r*3];M[i*12+r*4+1]=R[r*3+1];M[i*12+r*4+2]=R[r*3+2];M[i*12+r*4+3]=t[r]}return at},to=(R,at,a,b)=>add(at,app(R,sub(J[b],J[a])));
 const blend=(A,B,k)=>{const D=mul(T3(A),B),tr=max(-1,min(1,(D[0]+D[4]+D[8]-1)/2)),t=Math.acos(tr);if(t<1e-4)return A;const a=nor([D[7]-D[5],D[2]-D[6],D[3]-D[1]]);return mul(A,axis(a,t*k))};
 const out={sh:[],el:[],wr:[],ha:[],hp:[],kn:[],an:[],ax:[],hf:[]};
 if(o.knie){const[s,x,y,z,tief]=o.knie,l=len(sub(J[17],J[16]));if(tief)o.hip=[o.hip[0],0,z-Math.sqrt(max(0,l*l-(min(tief,y+l*.998)-y)**2))];const h=add(o.hip,app(o.R,[J[s?16:13][0],0,0]));o.hip=add(o.hip,[0,y+Math.sqrt(max(.01,l*l-(Math.abs(h[0])-Math.abs(x))**2-(h[2]-z)**2))-h[1],0]);
  for(const g of s==2?[0,1]:[s]){const X=g?-Math.abs(x):Math.abs(x),H=add(o.hip,app(o.R,[J[g?16:13][0],0,0]));o.leg[g]={th:sub([X,y,z],H),sh:[0,.02,-1],pole:[0,-1,.3],flex:52,...o.leg[g]}}}
 // Laufband: Becken so hoch, dass der tiefere Fuß auf dem Band steht
 if(o.lauf){const[y0,g,u]=o.lauf;let m=9;for(const s of[0,1]){const L=o.leg[s],i=s?16:13,A=add(add(o.hip,app(o.R,[J[i][0],0,0])),add(sc(nor(L.th),len(sub(J[i+1],J[i]))),sc(nor(L.sh),len(sub(J[i+2],J[i+1])))));for(const v of SOHLE){const q=add(A,app(L.R,v));m=min(m,q[1]-y0-g*q[2])}}o.hip=add(o.hip,[0,u-m,0])}
 if(o.stand){const L=o.leg[o.auf]||o.leg.find(l=>l.to&&l.floor!==undefined)||o.leg.find(l=>l.to),h=add(o.hip,app(o.R,[J[o.lang&&L==o.leg[0]?13:16][0],0,0])),l=len(sub(J[17],J[16]))+len(sub(J[18],J[17])),y=(L.floor!==undefined&&!o.toe?.122:L.to[1])-(o.lang&&L.R?.122+min(...SOHLE.map(v=>app(L.R,v)[1])):0)+Math.sqrt(max(0,(l*(o.lang?.9985:.994))**2-(h[0]-L.to[0])**2-(h[2]-L.to[2])**2));const d=(y-h[1])*o.stand;o.hip=add(o.hip,[0,d,0]);for(const A of o.arm)if(A.rel)A.to=add(A.to,[0,d,0])}
 // Liegestütze: Becken so weit vor, dass die Beine gestreckt sind oder die Knie auf der Matte bleiben
 if(o.str||o.kneel){const L=o.leg[1],l1=len(sub(J[17],J[16])),l=o.kneel?l1:(l1+len(sub(J[18],J[17])))*.998,h=add(o.hip,app(o.R,[J[16][0],0,0])),T=o.kneel?[-.09,.062,o.kneel]:[...L.to];
  if(!o.kneel&&L.floor!==undefined)for(let k=0;k<2;k++){const t=L.floor-T[1]-min(...[[0,-.122,-.075],[0,-.122,.13],[0,-.112,.2]].map(v=>app(L.R,v)[1]));if(Math.abs(t)<.14)T[1]+=t}
  const z=T[2]+Math.sqrt(max(.01,l*l-(h[0]-T[0])**2-(h[1]-T[1])**2));o.hip=add(o.hip,[0,0,z-h[2]]);
  if(o.kneel)for(const s of[0,1]){const g=s?-1:1,H=add(o.hip,app(o.R,[J[s?16:13][0],0,0]));o.leg[s]={th:sub([g*.09,.062,o.kneel],H),sh:[0,.3,-1],pole:[0,-1,.3],flex:40}}}
 const mid=sc(add(J[13],J[16]),.5),p0=put(0,o.R,add(o.hip,app(o.R,sub(J[0],mid)))),R1=blend(o.R,o.C,.5),p1=put(1,R1,to(o.R,p0,0,1)),R2=o.C,p2=put(2,R2,to(R1,p1,1,2)),R3=blend(R2,o.H,.55),p3=put(3,R3,to(R2,p2,2,3)),p4=put(4,o.H,to(R3,p3,3,4));out.head=add(p4,app(o.H,[0,.08,.02]));out.chest=p2;
 const bend=(a,b,l1,l2,pole)=>{const v=sub(b,a),d=max(.05,min(len(v),(l1+l2)*.998)),e=nor(v),y=nor(perp(pole,e)),c=max(-1,min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)));return[add(a,add(sc(e,c*l1),sc(y,l1*Math.sqrt(1-c*c)))),add(a,sc(e,d)),y]};
 // Beine zuerst: Hände können danach am eigenen Bein greifen (to als Funktion der fertigen Gelenke)
 for(const s of[0,1]){const i=s?16:13,L=o.leg[s],l1=len(sub(J[i+1],J[i])),l2=len(sub(J[i+2],J[i+1])),H=to(o.R,p0,0,i),e1=nor(sub(J[i+1],J[i])),e2=nor(sub(J[i+2],J[i+1])),sd=[1,0,0];
  let K,A,y;const fit=t=>{[K,A,y]=bend(H,t,l1,l2,L.pole)};
  const goal=typeof L.to=='function'?L.to(out):L.to;if(L.th){K=add(H,sc(nor(L.th),l1));A=add(K,sc(nor(L.sh),l2));y=L.pole;if(L.th&&len(crs(L.th,L.sh))>.05)y=nor(sub(K,mixv(H,A,.5)))}else fit(goal);
  // Sohle auf den Boden setzen
  if(L.floor!==undefined&&!L.th&&L.R)for(let k=0;k<2;k++){let lo=9;for(const v of[[0,-.122,-.075],[0,-.122,.13],[0,-.112,.2]])lo=min(lo,A[1]+app(L.R,v)[1]);const t=L.floor-lo;if(Math.abs(t)<.14){L.to=add(L.to,[0,t,0]);fit(L.to)}}
  const b1=nor(sub(K,H)),b2=nor(sub(A,K)),x=nor(crs(y,sub(A,H)).map(v=>v)),px=app(o.R,sd),sx=dot(x,px)<0&&!L.turn?sc(x,-1):x,X=nor(mixv(nor(perp(px,b1)),sx,min(1,len(crs(b1,b2))*(L.turn?6:2.2))));
  const fr=(b,q)=>{const u=nor(perp(q,b));return cols(b,u,crs(b,u))};
  const Th=mul(fr(b1,X),T3(fr(e1,sd))),Sh=mul(fr(b2,X),T3(fr(e2,sd)));put(i,Th,H);const n=put(i+1,Sh,to(Th,H,i,i+1));let FR=L.R||mul(Sh,rx(L.flex||0));
  // Fußgelenk nur so weit beugen und strecken, wie es ein Mensch kann
  if(L.R){const z=app(FR,[0,0,1]),g=Math.atan2(dot(z,b2),dot(z,app(FR,[0,0,1]).map((_,c)=>Sh[c*3+2])))*180/PI,t=g>58?g-58:g<-46?g+46:0;if(t)FR=mul(axis(app(FR,[1,0,0]),-t*PI/180),FR)}
  put(i+2,FR,to(Sh,n,i+1,i+2));out.hp[s]=H;out.kn[s]=K;out.an[s]=A;out.hf[s]=FR}
 for(const s of[0,1])out.sh[s]=to(R2,p2,2,s?9:5);
 for(const s of o.erst?[1,0]:[0,1]){const i=s?9:5,m=s?flip:v=>v,sg=s?-1:1,A=o.arm[s],a1=nor(sub(J[i+2],J[i])),a2=nor(sub(J[i+3],J[i+2])),l1=len(sub(J[i+2],J[i])),l2=len(sub(J[i+3],J[i+2]));
  const h0=nor(crs(a1,a2)),d0=nor(m(REST.d[sex])),n0=nor(perp(m(REST.n[sex]),d0)),s0=crs(d0,n0);
  let S=to(R2,p2,2,i);
  // Hebt sich der Arm, geht das Schulterblatt mit
  const tgt=typeof A.to=='function'?A.to(out):A.to,lift=max(0,dot(nor(sub(tgt,S)),app(R2,[0,1,0])));S=add(S,app(R2,[-sg*.018*lift,.045*lift,0]));
  let d=nor(sub(tgt,S)),wr=tgt,E,D,N,Q,y;
  for(let k=0;k<4;k++){
   if(A.g=='flach'){D=nor(A.d||[0,0,1]);N=A.n||[0,-1,0];wr=add(tgt,add(sc(D,-.09),sc(N,-.034)))}
   else if(A.g=='frei'){D=d;Q=perp(sc(A.ax||[sg,0,0],sg),D);Q=nor(Q);N=crs(Q,D);wr=sub(tgt,sc(D,.09))}
   else{Q=sc(nor(A.ax),sg);D=nor(perp(d,Q));N=crs(Q,D);wr=sub(tgt,add(sc(D,.098),sc(N,.03)))}
   [E,wr,y]=bend(S,wr,l1,l2,A.pole);d=nor(sub(wr,E))}
  if(!Q||A.g=='flach')Q=crs(D,N);
  const b1=nor(sub(E,S)),hn=nor(crs(b1,d)),h=len(crs(b1,d))>.05?hn:nor(crs(y,b1).map(v=>-v));
  const Ful=mul(cols(b1,h,crs(b1,h)),T3(cols(a1,h0,crs(a1,h0)))),Sw=mul(swing(app(R2,a1),b1),R2);
  // Drehung des Oberarms zur Schulter hin auslaufen lassen
  const U1=blend(Sw,Ful,.45),q=put(i,U1,S);put(i+1,Ful,to(U1,q,i,i+1));
  let Fo=mul(cols(d,h,crs(d,h)),T3(cols(a2,h0,crs(a2,h0)))),Ha=mul(cols(D,N,Q),T3(cols(d0,n0,s0)));
  const v0=nor(perp(app(Fo,s0),d)),v1=nor(perp(app(Ha,s0),d)),tw=Math.atan2(dot(crs(v0,v1),d),dot(v0,v1));Fo=mul(axis(d,tw*.55),Fo);
  put(i+2,Fo,E);put(i+3,Ha,wr);out.sh[s]=S;out.el[s]=E;out.wr[s]=wr;out.ha[s]=add(wr,add(sc(D,.098),sc(N,.03)));out.ax[s]=Q;out.miss=max(out.miss||0,A.g=='frei'?0:len(sub(out.ha[s],tgt)))}
 // Reichen die Arme nicht bis zur Auflage, senkt sich der Oberkörper
 if(o.side&&out.miss>.007&&again<8&&o.arm.every(a=>a.g=='flach')){const u=app(o.R,[0,1,0]);
  if(Math.abs(u[1])<.75&&u[2]>0){const d=rx(min(9,(out.miss-.004)*.75/.5*180/PI));o.R=mul(d,o.R);o.C=mul(d,o.C)}else o.hip=add(o.hip,[0,-(out.miss-.004)*.8,0]);
  return rig(o,sex,J,M,again+1)}
 return out}
const lerp=(a,b,p)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*p):typeof a=='number'?a+(b-a)*p:a,D2=a=>[0,-cos(a*PI/180),sin(a*PI/180)];
// Haltung aus der Seitenansicht
function side(S,x,p){
 const q={},B={...S.a,...S.b};for(const k in S.a)q[k]=lerp(S.a[k],B[k],p);
 const t=q.t+(x.dt||0),c=lerp(x.c||0,x.c2??x.c??0,p),hip=add(W(q.hip),[0,lerp(x.dy||0,x.dy2??x.dy??0,p),lerp(x.dz||0,x.dz2??x.dz??0,p)]),u=[0,cos(t*PI/180),sin(t*PI/180)],nT=[0,-u[2],u[1]],sh2=add(q.hip&&hip,sc(u,78/PX)),hd=lerp(x.hd??max(-75,min(70,(q.ht??t)*.85)),x.hd2??x.hd??max(-75,min(70,(q.ht??t)*.85)),p);
 const o={side:1,str:x.str,kneel:x.kneel,stand:typeof x.stand=='function'?x.stand(p):x.stand,toe:x.toe,hip,R:rx(t-c),C:rx(t+c*.6),H:rx(hd),arm:[],leg:[]};
 for(const s of[0,1]){const sg=s?-1:1,hx=lerp(x.hx??.2,x.hx2??x.hx??.2,p),eo=x.eo??.35;let to,pole;
  if(q.hd||q.hl){to=q.hl?add(sh2,add(sc(u,-q.hl[0]/PX),sc(nT,q.hl[1]/PX))):W(q.hd);const a=U(sh2),b=U(to),dx=b[0]-a[0],dy=b[1]-a[1],n=hypot(dx,dy)||1,e=S.a.es||1;pole=add([sg*eo,0,0],[0,-dx/n*e,-dy/n*e]);if(x.pole)pole=[sg*x.pole[0],x.pole[1],x.pole[2]]}
  else{const e=add(sh2,sc(D2(q.ua),44/PX));to=add(e,sc(D2(q.fa),(42+10)/PX));pole=add([sg*eo*.3,0,0],sub(e,mixv(sh2,to,.5)))}
  if(x.ha){const h=typeof x.ha=='function'?x.ha(p,s):x.ha;to=add(to,[0,h[0],h[1]])}
  const g=x.g||'pron';if(x.g=='flach')to=[to[0],typeof x.top=='function'?x.top(p):x.top||0,to[2]];o.arm.push({rel:!q.hd||x.rel,to:add(to,[sg*hx,0,0]),pole,g,ax:g=='neu'?(x.ax||[0,-1,0]):[sg*(g=='sup'?-1:1),x.at||0,0],n:x.n?[0,0,1]:undefined,d:x.d&&[sg*x.d[0],x.d[1],x.d[2]]})}
 // Das Knie zeigt dorthin, wo beim Becken vorn ist, sonst verdreht sich der Oberschenkel im Liegen
 const front=t=>{const f=app(o.R,[0,0,1]);return add(f,sc(app(o.R,[0,1,0]),max(0,dot(nor(sub(t,hip)),f))*1.1))};
 const fd=q.fd??(q.sh!=null?q.sh+90:90);
 for(const s of[0,1]){const sg=s?-1:1,far=!s&&q.fl,fx=x.fx??.1,f=far?S.fg??90:fd,R=mul(ry(sg*(x.fy??6)),rx(90-f)),kp=[sg*(x.ko??.12),0,0],fl=x.floor===null?undefined:x.floor??0;
  if(q.kn&&x.kick){const f=p*62*PI/180;o.leg.push(s?{th:[-sin(f),-cos(f),0],sh:[-.08*p,-.12,-1],pole:[0,0,1],flex:35}:{to:W(q.fl,fx),pole:[.05,.3,1],R})}else if(q.kn)o.leg.push(far?{to:W(q.fl,sg*fx),pole:add(kp,[0,.3,1]),R,floor:fl}:{to:W(q.an,sg*(x.ax2??fx)),pole:x.kp||add(sub(W(q.kn),hip),[sg*(x.ko??.1),0,0]),R});
  else if(q.ft||far){const T=x.feet?x.feet(p,s):W(far?q.fl:q.ft,sg*fx);o.leg.push({to:T,pole:add(kp,x.kp||front(T)),R:x.flex===undefined?R:null,flex:x.flex,floor:fl})}
  else o.leg.push({th:add(D2(q.th),[sg*(x.ko??.12),0,0]),sh:add(D2(q.sh),[sg*(x.so??0),0,0]),pole:[0,.4,1],R})}
 // Oberkörper um die Längsachse drehen, Arme und Kopf gehen mit
 if(x.twist){const g=x.twist(p),L=mul(rx(t),mul(ry(g),rx(-t))),L2=mul(rx(t),mul(ry(g*.8),rx(-t)));o.C=mul(L,o.C);o.H=mul(L2,o.H);for(const a of o.arm){a.to=add(sh2,app(L,sub(a.to,sh2)));a.pole=app(L,a.pole)}}
 return o}
// ---------- Geräte ----------
const TONE={'var(--steel)':'steel','var(--pad)':'pad','var(--cable)':'cable','var(--link)':'link','var(--deep)':'deep','#fff':'link'};
// Liest die Zeichnung eines Geräts und macht daraus Körper. b: {k:'r'ohr|'p'olster|'z'ylinder, a, b, w, x halbe Breite}
function solid(svg,x,hx){const L=[];
 for(const m of svg.matchAll(/<path d="M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)" stroke="([^"]+)" stroke-width="([\d.]+)"/g)){const[a,b,c,d,,w]=m.slice(1).map(Number),t=TONE[m[5]];if(!t)continue;
  L.push({k:t=='cable'?'c':t=='steel'?'r':'p',t,a:W([a,b]),b:W([c,d]),w:w/PX/2,x:t=='pad'||t=='link'?x.pw??.17:0})}
 for(const m of svg.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([\d.]+)" fill="([^"]+)"( stroke="[^"]+")?/g)){const[a,b,r]=m.slice(1).map(Number),t=TONE[m[4]];if(!t)continue;const g=r<9&&m[5]&&t=='pad';
  L.push(g?{k:'g',t:'grip',a:W([a,b])}:r>=15?{k:'d',t,a:W([a,b]),w:r/PX,x:.03}:{k:'z',t:r<8?'steel':t=='deep'?'steel':'foam',a:W([a,b]),w:r/PX,x:t=='deep'?.02:x.rw??.19})}
 for(const m of svg.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"( rx="[\d.]+")? fill="([^"]+)"/g)){const[a,b,w,h]=m.slice(1).map(Number),t=TONE[m[6]];if(t)L.push({k:'b',t,a:W([a+w/2,b+h/2]),h:[w<=31&&h<9?.12:x.bw??.2,h/PX/2,w/PX/2]})}
 return L}
// ---------- WebGL ----------
const VS=`attribute vec3 p;attribute vec2 uv;attribute float ao,cl,hr;attribute vec4 fn;varying vec4 K;attribute vec4 bi,bw;uniform vec4 B[57];uniform mat4 view;uniform vec4 sh;varying vec3 X,Y,Z,V;varying vec2 T;varying float A,C,H,G;
void main(){vec4 a=vec4(0.),b=a,c=a,g=bw/dot(bw,vec4(1.));for(int i=0;i<4;i++){int k=int(bi[i]+.5)*3;a+=B[k]*g[i];b+=B[k+1]*g[i];c+=B[k+2]*g[i];}
vec4 o=vec4(p,1.);vec3 q=vec3(dot(a,o),dot(b,o),dot(c,o));if(sh.w>0.){float t=max(q.y,0.);q=vec3(q.x+sh.x*t,.002,q.z+sh.z*t);}
X=a.xyz;Y=b.xyz;Z=c.xyz;V=q;T=uv;A=ao;C=cl;H=hr;G=p.y;K=vec4(dot(a.xyz,fn.xyz),dot(b.xyz,fn.xyz),dot(c.xyz,fn.xyz),fn.w);gl_Position=view*vec4(q,1.);}`;
const LIGHT=`uniform vec3 eye,key,fill,rim;vec3 lit(vec3 c,vec3 n,vec3 q,float a,float gl,float sp){vec3 v=normalize(eye-q);float k=max(dot(n,key),0.),f=max(dot(n,fill),0.),s=n.y*.5+.5,fr=pow(1.-max(dot(n,v),0.),3.);
float h=pow(max(dot(n,normalize(key+v)),0.),gl)*sp;return c*(k*.72+f*.24+s*.2+.19)*a+vec3(h)*a+rim*fr*.42*a;}`;
const FS=`precision highp float;varying vec3 X,Y,Z,V;varying vec2 T;varying float A,C,H,G;varying vec4 K;uniform sampler2D nm,lm,hm;uniform vec3 body,wear,hit,hair;uniform float flat_,shade,fem;${LIGHT}
void main(){if(shade>0.){gl_FragColor=vec4(0.,0.,0.,shade);return;}
vec3 r=texture2D(nm,T).xyz*2.-1.;vec3 n=normalize(vec3(dot(X,r),dot(Y,r),dot(Z,r)));if(K.w>.02)n=normalize(mix(n,normalize(K.xyz),min(1.,K.w*1.5)));float lu=texture2D(lm,T).r*1.133;vec2 h=texture2D(hm,T).ra;
float cw=smoothstep(.49,.515,C),top=cw*fem*smoothstep(.2,.25,G);lu=mix(lu,1.,max(top,cw*.35));h*=1.-top*.45;float a=mix(.3,1.,A*A*.4+A*.6)*mix(1.,lu,.92-.24*fem);
vec3 c=mix(body,wear,cw*.94);c=mix(c,mix(body,hit,.42),h.y*(1.-cw*.35)*step(h.x,.5)*.8);c=mix(c,hit,smoothstep(.25,.75,h.x)*(1.-cw*.12));
float w=smoothstep(mix(.34,.47,fem),mix(.72,.53,fem),H);c=mix(c,hair,w);float hs=smoothstep(.25,.75,h.x);
gl_FragColor=vec4(lit(c,n,V,mix(a,.55+.45*A,w),mix(34.,20.,w),mix(.2,.1,w)+hs*.1),1.);}`;
const PV=`attribute vec3 c,n;uniform mat4 view;uniform vec3 X,Y,Z,O;uniform vec4 h;uniform vec4 sh;varying vec3 N,V;void main(){vec3 l=c*(h.xyz-h.w)+n*h.w,q=O+X*l.x+Y*l.y+Z*l.z;if(sh.w>0.){float t=max(q.y,0.);q=vec3(q.x+sh.x*t,.002,q.z+sh.z*t);}N=X*n.x+Y*n.y+Z*n.z;V=q;gl_Position=view*vec4(q,1.);}`;
const PF=`precision highp float;varying vec3 N,V;uniform vec3 col;uniform vec2 gs;uniform float shade,disc;${LIGHT}
void main(){if(shade>0.){gl_FragColor=vec4(0.,0.,0.,shade);return;}if(disc>0.){float d=length(V.xz)/disc;gl_FragColor=vec4(col,.5*(1.-smoothstep(.25,1.,d)));return;}gl_FragColor=vec4(lit(col,normalize(N),V,1.,gs.x,gs.y),1.);}`;
let gl,cv,P,Q,B,D,tex={},mask={},fits={},ok=false;
const css=k=>{const x=getComputedStyle(document.documentElement).getPropertyValue(k).trim();return[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255)};
const img=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u});
const bytes=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u);return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()};
async function load(){
 if(!window.DecompressionStream)throw Error('alt');cv=document.createElement('canvas');cv.width=cv.height=8;gl=cv.getContext('webgl',{antialias:true,alpha:true,stencil:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)throw Error('kein WebGL');
 const[raw,uvr,nf,nm,lm,id]=await Promise.all([bodyRaw(),bytes('relief/relief3d.bin'),...['female.webp','male.webp','lum.webp','id.png'].map(x=>img('relief/relief-'+x))]);
 const[n,nq]=new Uint32Array(raw,0,2);let o=8;const take=(T,c)=>{const a=new T(raw,o,c);o+=a.byteLength;return a};
 const pos=[take(Int16Array,n*3),take(Int16Array,n*3)],joint=[take(Int16Array,57),take(Int16Array,57)].map(a=>Array.from({length:19},(_,i)=>[0,1,2].map(k=>a[i*3+k]/30000)));take(Uint16Array,nq*4);const ao=[],cl=[];for(const s of[0,1]){ao[s]=take(Uint8Array,n);cl[s]=take(Uint8Array,n)}take(Uint8Array,n*14);const bi=take(Uint8Array,n*4),bw=take(Uint8Array,n*4);
 const[N,NQ]=new Uint32Array(uvr,0,2),map=new Uint16Array(uvr,8,N),uv=new Uint16Array(uvr,8+N*2,N*2),qd=new Uint16Array(uvr,8+N*6,NQ*4),idx=new Uint16Array(NQ*6);for(let i=0;i<NQ;i++){const[a,b,c,d]=qd.subarray(i*4,i*4+4);idx.set([a,b,c,a,c,d],i*6)}
 const ex=(a,k)=>{const r=new a.constructor(N*k);for(let i=0;i<N;i++)for(let j=0;j<k;j++)r[i*k+j]=a[map[i]*k+j];return r};
 const pts=pos.map(a=>Float32Array.from(a,v=>v/30000)),hr=pts.map((p,s)=>scalp(p,n,s)),fw=[new Float32Array(n),new Float32Array(n)],fist=pts.map((p,s)=>curl(p,n,s,joint[s],bi,bw,fw[s]));
 const fn=fist.map((p,s)=>{const m=new Float32Array(n*4);for(let i=0;i<idx.length;i+=3){const[a,b,c]=[map[idx[i]],map[idx[i+1]],map[idx[i+2]]];if(!(fw[s][a]+fw[s][b]+fw[s][c]))continue;const P=k=>[p[k*3],p[k*3+1],p[k*3+2]],q=crs(sub(P(b),P(a)),sub(P(c),P(a)));for(const k of[a,b,c])for(let j=0;j<3;j++)m[k*4+j]+=q[j]}for(let i=0;i<n;i++){const l=hypot(m[i*4],m[i*4+1],m[i*4+2]);if(l){for(let j=0;j<3;j++)m[i*4+j]/=l;m[i*4+3]=fw[s][i]}}return m});
 const c2=document.createElement('canvas');c2.width=id.width;c2.height=id.height;const cx=c2.getContext('2d',{willReadFrequently:true});cx.drawImage(id,0,0);const px=cx.getImageData(0,0,id.width,id.height).data,ids=new Uint8Array(id.width*id.height);for(let i=0;i<ids.length;i++)ids[i]=px[i*4];
 D={N,idx,uv,joint,ids,iw:id.width,bi:ex(bi,4),bw:ex(bw,4),ao:ao.map(a=>ex(a,1)),cl:cl.map(a=>ex(a,1)),p:[0,1].map(s=>[ex(pts[s],3),ex(fist[s],3)]),hr:hr.map(a=>ex(a,1)),fn:fn.map(a=>ex(a,4)),im:[nf,nm,lm],eye:[[.0357,.8676,.127],[.0334,.8765,.137]]};
 init();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});cv.addEventListener('webglcontextrestored',()=>{init();ok=true;dispatchEvent(new Event('ex3d'))});ok=true}
// Haaransatz: >128 = Haar, dort etwas aufgedickt
function scalp(p,n,s){const r=new Uint8Array(n);let y1=-9,z0=9,z1=-9;for(let i=0;i<n;i++)y1=max(y1,p[i*3+1]);const h=.27;for(let i=0;i<n;i++)if(p[i*3+1]>y1-h*.6&&Math.abs(p[i*3])<.12){z0=min(z0,p[i*3+2]);z1=max(z1,p[i*3+2])}
 for(let i=0;i<n;i++){const f=(p[i*3+2]-z0)/(z1-z0),y=(y1-p[i*3+1])/h,ax=Math.abs(p[i*3]);if(y>1||ax>.14)continue;const back=s?.66:.72,line=f>.8?.2:f>.52?.2+(.8-f)*(s?.55:.75)+max(0,ax-.045)*(s?1.6:2.4):f>.4?(s?.44:.42):f>.32?.42+(back-.42)*(.4-f)/.08:back,e=line-y;
  r[i]=max(0,min(255,128+e*900));const k=max(0,min(1,e*9))*(s?.009:.018),c=[0,y1-.12,(z0+z1)/2],d=nor([p[i*3],p[i*3+1]-c[1],p[i*3+2]-c[2]]);for(let j=0;j<3;j++)p[i*3+j]+=d[j]*k}
 return r}
// Hand zur Faust schließen: Finger rollen sich um einen Griff
function curl(p0,n,sex,J,bi,bw,F){const p=Float32Array.from(p0);for(const[H,m]of[[8,v=>v],[12,flip]]){const d=nor(m(REST.d[sex])),nn=nor(perp(m(REST.n[sex]),d)),sd=nor(m(crs(nor(REST.d[sex]),nor(perp(REST.n[sex],nor(REST.d[sex]))))));
  for(let i=0;i<n;i++){let w=0,t=0;for(let j=0;j<4;j++){w+=bw[i*4+j];if(bi[i*4+j]==H)t+=bw[i*4+j]}if(t/w<.4)continue;const v=[0,1,2].map(k=>p[i*3+k]-J[H][k]);let a=dot(v,d),b=dot(v,nn),c=dot(v,sd);const th=max(0,min(1,(-c-.045)/.02))*max(0,min(1,(.15-a)/.02))*max(0,min(1,(a-.03)/.03));
   const kn=.104,r=.03;if(a>kn&&th<.5){const g=min((a-kn)/r,4.1),R=r-b;c*=.93;a=kn+R*sin(g);b=r-R*cos(g)}
   else if(th>0){const g=th*min(1.5,(-c-.045)*24),R=.03;const c2=-.045-(-c-.045)*(1-th*.72);b=b+th*.05*min(1,(-c-.045)*22);a=a+th*.02;c=c2}
   F[i]=max(min(1,max(0,(dot(v,d)-kn)/.012)),th);for(let k=0;k<3;k++)p[i*3+k]=J[H][k]+d[k]*a+nn[k]*b+sd[k]*c}}return p}
function init(){
 const prog=(v,f)=>{const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const u={p,a:{}};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(p,i).name.replace('[0]','');u[n]=gl.getUniformLocation(p,n)}for(let i=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES)-1;i>=0;i--){const n=gl.getActiveAttrib(p,i).name;u.a[n]=gl.getAttribLocation(p,n)}return u};
 P=prog(VS,FS);Q=prog(PV,PF);const mk=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
 const box=ball(),rod=tube();
 B={ix:mk(D.idx,gl.ELEMENT_ARRAY_BUFFER),uv:mk(D.uv),bi:mk(D.bi),bw:mk(D.bw),ao:D.ao.map(a=>mk(a)),cl:D.cl.map(a=>mk(a)),hr:D.hr.map(a=>mk(a)),fn:D.fn.map(a=>mk(a)),p:D.p.map(a=>a.map(b=>mk(b))),box:{v:mk(box.v),i:mk(box.i,gl.ELEMENT_ARRAY_BUFFER),n:box.i.length},rod:{v:mk(rod.v),i:mk(rod.i,gl.ELEMENT_ARRAY_BUFFER),n:rod.i.length}};
 const tx=im=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);par(gl.LINEAR_MIPMAP_LINEAR);return t};
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);tex={n:[tx(D.im[0]),tx(D.im[1])],l:tx(D.im[2])};mask={};gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)}
function par(m){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)}
// Welche Muskeln leuchten: rot = Hauptmuskel, Alpha = arbeitet mit
const ORDER=['','brust','schultern','bizeps','trizeps','bauch','lat','ruecken','strecker','po','huefte','quads','beinbeuger','adduktoren','waden'];
function hits(e){const k=e.m+'|'+e.s;if(!mask[k]){const L=ORDER.map(m=>e.m.includes(m)?255:0),S=ORDER.map(m=>e.s.includes(m)?255:0),a=new Uint8Array(D.ids.length*2);for(let i=0;i<D.ids.length;i++){a[i*2]=L[D.ids[i]]||0;a[i*2+1]=S[D.ids[i]]||0}
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE_ALPHA,D.iw,D.iw,0,gl.LUMINANCE_ALPHA,gl.UNSIGNED_BYTE,a);gl.generateMipmap(gl.TEXTURE_2D);par(gl.LINEAR_MIPMAP_LINEAR);const K=Object.keys(mask);if(K.length>24){gl.deleteTexture(mask[K[0]]);delete mask[K[0]]}mask[k]=t}return mask[k]}
// Kugel mit auseinandergezogenen Achteln = Quader mit runden Kanten
function ball(){const v=[],i=[],a=[0,.25,.5,.75,1],R=[...a.map(x=>[x*PI/2,1]),...a.map(x=>[PI/2+x*PI/2,-1])],C=[];for(let q=0;q<4;q++)for(const x of a)C.push([q*PI/2+x*PI/2,q]);
 for(const[t,sy]of R)for(const[f,q]of C)v.push([1,-1,-1,1][q],sy,[1,1,-1,-1][q],sin(t)*cos(f),cos(t),sin(t)*sin(f));const w=C.length;for(let r=0;r<R.length-1;r++)for(let c=0;c<w;c++){const A=r*w+c,b=r*w+(c+1)%w;i.push(A,b,A+w,b,b+w,A+w)}
 const e=(R.length-1)*w;i.push(0,5,10,0,10,15,e,e+10,e+5,e,e+15,e+10);return{v:new Float32Array(v),i:new Uint16Array(i)}}
// Zylinder entlang z mit gebrochener Kante
function tube(){const v=[],i=[],m=22,R=[[0,1,0,1],[1,1,0,1],[1,1,.7,.7],[1,1,1,0],[1,-1,1,0],[1,-1,.7,-.7],[1,-1,0,-1],[0,-1,0,-1]];for(const[r,z,nr,nz]of R)for(let k=0;k<=m;k++){const a=k/m*2*PI,x=cos(a),y=sin(a);v.push(x*r,y*r,z,x*nr,y*nr,nz)}for(let r=0;r<R.length-1;r++)for(let k=0;k<m;k++){const A=r*(m+1)+k;i.push(A,A+m+1,A+1,A+1,A+m+1,A+m+2)}return{v:new Float32Array(v),i:new Uint16Array(i)}}
const at=(l,b,n,t=gl.FLOAT,z=false,st=0,of=0)=>{if(l===undefined||l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,t,z,st,of)};
// Körper aus a nach b (Achse Z) oder achsenparallel
function shape(k,a,b,w,x,t){const d=sub(b,a),l=len(d),Z=l>1e-5?sc(d,1/l):[0,0,1],X=Math.abs(Z[0])>.9?nor(crs([0,1,0],Z)):nor(perp([1,0,0],Z)),Y=crs(Z,X),O=mixv(a,b,.5);return k=='p'?{m:'box',X,Y,Z,O,h:[x,w,l/2+w*.6,min(w*.75,.03)],t}:k=='q'?{m:'box',X,Y,Z,O,h:[x,w,l/2,min(w*.5,.012)],t}:{m:'rod',X,Y,Z,O,h:[w,w,l/2,min(w*.3,l/2,.012)],t}}
const bar=(c,hx,w,t)=>shape('z',add(c,[-hx,0,0]),add(c,[hx,0,0]),w,0,t),AXB={X:[1,0,0],Y:[0,1,0],Z:[0,0,1]};
const block=(O,h,t,r=.012)=>({m:'box',...AXB,O,h:[...h,min(r,...h)],t}),globe=(O,r,t)=>({m:'box',...AXB,O,h:[r,r,r,r],t});
function gear(S,x,o,r,p,hx){
 const m=(a,b=a)=>U(sc(add(a[0],b[1]),.5)),dn=(a,b)=>{const v=[b[0]-a[0],b[1]-a[1]],l=hypot(...v)||1;return[v[0]/l,v[1]/l]},j={hip:U(o.hip),sh:m(r.sh),el:m(r.el),ha:m(r.ha),kn:x.one?U(r.kn[1]):m(r.kn),an:x.one?U(r.an[1]):m(r.an)};j.dS=dn(j.kn,j.an);j.nS=[j.dS[1],-j.dS[0]];
 const L=[],put=(svg,mv)=>{for(const b of solid(svg,x,hx)){if(x.skip?.(b,mv,p))continue;const sp=mv?x.tw:x.fw;
  if(b.k=='r'){const w=max(.014,b.w*.8);for(const s of sp?[sp,-sp]:[0])L.push(shape('q',add(b.a,[s,0,0]),add(b.b,[s,0,0]),w,w,b.t))}
  else if(b.k=='c'){if(x.rope&&mv)for(const s of[0,1]){const k=mixv(b.a,[0,j3(r.ha)[1],j3(r.ha)[2]],x.rope);if(!s)L.push(shape('z',b.a,k,.006,0,'cable'));L.push(shape('z',k,r.ha[s],.011,0,'grip'))}else L.push(shape('z',b.a,b.b,.006,0,'cable'))}
  else if(b.k=='p'){if(mv&&x.tp)for(const s of[1,-1])L.push(shape('p',add(b.a,[s*x.tp,0,0]),add(b.b,[s*x.tp,0,0]),b.w,x.tpw||.05,b.t));else{const f=[x.one&&mv?r.an[1][0]:0,0,0];L.push(shape('p',add(b.a,f),add(b.b,f),b.w,mv?x.mw??b.x:b.x,b.w<.02&&!x.one?'mat':b.t))}}
  else if(b.k=='g'){if(x.rope)continue;if(x.g=='neu'){if(mv)for(const s of[0,1])L.push(shape('z',add(r.ha[s],sc(r.ax[s],-.075)),add(r.ha[s],sc(r.ax[s],.075)),.014,0,'grip'))}else if(!x.nobar)L.push(bar([0,b.a[1],b.a[2]],hx+.09,.014,'grip'))}
  else if(b.k=='z')L.push(bar([x.one&&b.t=='foam'?r.an[1][0]:0,b.a[1],b.a[2]],b.x,b.w,b.t));
  else if(b.k=='d')for(const s of[1,-1])L.push(bar([s*(x.px??.26),b.a[1],b.a[2]],b.x,b.w,b.t),bar([s*(x.px??.26),b.a[1],b.a[2]],b.x+.008,b.w*.25,'steel'));
  else L.push(block(b.a,b.h,b.t))}},j3=a=>mixv(a[0],a[1],.5);
 if(!x.noeq){put(S.bg(p),0);put((S.mb?S.mb(j,p):'')+(S.m?S.m(j,p):''),1)}
 if(x.hb)for(const s of[0,1])L.push(shape('z',add(r.ha[s],sc(r.ax[s],-.075)),add(r.ha[s],sc(r.ax[s],.075)),.014,0,'grip'));
 if(x.add)L.push(...x.add({o,r,p,j,hx,shape,bar,block,globe,W,add,sub,sc,mixv,nor}));
 return L}
function tail(r,H,s){const at=add(r.head,app(H,[0,.055,-.155])),L=[bar(at,.012,.026,'band')],dn=[0,-1,0],bk=app(H,[0,0,-1]);let q=at,v=nor(add(bk,sc(dn,.15)));for(let i=0;i<30;i++){const k=i/29;L.push(globe(q,.04*Math.pow(sin(PI*(.12+.8*k)),.6)*(1.12-.35*k),'hair'));q=add(q,sc(v,.0102));if(q[1]<.03)q[1]=.03;v=nor(add(v,sc(dn,.11)))}return L}
const mat4=(yaw,pitch,c,s,asp,ox,oy,mir)=>{ // Kamera schaut aus Entfernung F auf c
 const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch),R=[cy,0,-sy],F=[sy*cp,sp,cy*cp],Up=[-sy*sp,cp,-cy*sp],Z=5.2,n=1.5,f=9,A=(f+n)/(n-f),Bz=2*f*n/(n-f),e=add(c,sc(F,Z)),r=[dot(R,e),dot(Up,e),dot(F,e)],k=s*Z,row=[[R[0]*k/asp,R[1]*k/asp,R[2]*k/asp,-r[0]*k/asp],[Up[0]*k,Up[1]*k,Up[2]*k,-r[1]*k],[F[0]*A,F[1]*A,F[2]*A,-r[2]*A+Bz],[-F[0],-F[1],-F[2],r[2]]];for(let i=0;i<4;i++){row[0][i]+=ox*row[3][i];row[1][i]+=oy*row[3][i]}
 if(mir){for(const q of row)q[0]*=-1;for(const q of[e,R,Up,F])q[0]*=-1}
 return{m:new Float32Array([0,1,2,3].flatMap(i=>row.map(q=>q[i]))),eye:e,R,Up,F}};
const at4=(m,p)=>{const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w,(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w]};
const look=e=>X3[e.id]||{},yawOf=e=>look(e).yaw??(e.m.some(m=>['lat','ruecken','strecker','po','beinbeuger','waden','trizeps'].includes(m))?122:52);
function pose(e,p){const S=SC[e.id],x=look(e);return x.pose?x.pose(p):side(S,x,p)}
const M=new Float32Array(228);
function frameOf(e,sex,yaw,asp,mir){if(Object.keys(fits).length>400)fits={};const k=e.id+sex+'|'+yaw.toFixed(2)+'|'+asp.toFixed(2)+(mir?'m':'');if(fits[k])return fits[k];const x=look(e),pit=(x.pitch??9)*PI/180,v=mat4(yaw,pit,[0,0,0],.2,asp,0,0,mir);let a=[9,9],b=[-9,-9];const see=(p,m)=>{const q=at4(v.m,p);for(const i of[0,1]){a[i]=min(a[i],q[i]-m/(i?1:asp));b[i]=max(b[i],q[i]+m/(i?1:asp))}};
 for(const p of[0,.35,.7,1]){const o=pose(e,p),r=rig(o,sex,D.joint[sex],M);see(r.head,.035);see(o.hip,.03);for(const s of[0,1]){for(const n of['sh','el','kn','an'])see(r[n][s],.022);see(r.ha[s],.03);see(add(r.an[s],app(r.hf[s],[0,-.12,.17])),.01)}for(const q of x.see||[])see(q,.01)}
 // Bis zu welcher Größe passt alles ins Bild?
 const z=min(1.84/(b[0]-a[0]),1.8/(b[1]-a[1]),x.max??5.2);return fits[k]={s:.2*z,ox:-(a[0]+b[0])/2*z,oy:-(a[1]+b[1])/2*z,pit}}
let toneOf,toneC;function tone(){const k=isWoman()+'|'+isLight();if(toneC&&toneOf==k)return toneC;toneOf=k;
 const c={body:css('--fig'),wear:css('--ex-wear'),hit:css('--hit'),hair:css('--ex-hair'),rim:css('--figrim'),steel:css('--ex-steel'),pad:css('--ex-pad'),floor:css('--ex-floor')};
 return toneC=Object.assign(c,{cable:[.13,.14,.16],grip:c.pad.map(q=>q*.7),foam:c.pad,deep:c.pad,link:c.wear,mat:c.wear.map((q,i)=>q*.7+c.rim[i]*.25),wall:c.floor.map(q=>q*.8+.12),water:[.45,.68,.85],bag:c.wear,band:c.hit,eye:c.body.map(q=>q*.93)})}
function paint(e,p,w,h,dy=0,mir=false){
 const sex=isWoman()?0:1,x=look(e),S=SC[e.id],yaw=-yawOf(e)*PI/180+dy,asp=w/h,f=frameOf(e,sex,yaw,asp,mir),o=pose(e,p),r=rig(o,sex,D.joint[sex],M),v=mat4(yaw,f.pit,[0,0,0],f.s,asp,f.ox,f.oy,mir);
 if(cv.width<w||cv.height<h){cv.width=max(cv.width,w);cv.height=max(cv.height,h)}
 gl.viewport(0,cv.height-h,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
 const c=tone();
 const G=gear(S,x,o,r,p,x.hx??.2);if(!sex)G.push(...tail(r,o.H));for(const s of[1,-1]){const E=D.eye[sex],N=D.joint[sex][4];G.push(globe(add(sub(r.head,app(o.H,[0,.08,.02])),app(o.H,sub([E[0]*s,E[1],E[2]],N))),.0165,'eye'))}
 const key=nor(add(add(sc(v.R,-.62),sc(v.Up,.75)),sc(v.F,.6))),fil=nor(add(add(sc(v.R,.85),sc(v.Up,.1)),sc(v.F,.45))),light=q=>{gl.useProgram(q.p);gl.uniformMatrix4fv(q.view,false,v.m);gl.uniform3fv(q.eye,v.eye);gl.uniform3fv(q.key,key);gl.uniform3fv(q.fill,fil);gl.uniform3fv(q.rim,c.rim)};
 const things=(sh,a)=>{gl.uniform4fv(Q.sh,sh);gl.uniform1f(Q.shade,a);gl.uniform1f(Q.disc,0);let last;for(const g of G){if(last!=g.m){last=g.m;const b=B[g.m];at(Q.a.c,b.v,3,gl.FLOAT,false,24,0);at(Q.a.n,b.v,3,gl.FLOAT,false,24,12);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i)}for(const k of['X','Y','Z','O'])gl.uniform3fv(Q[k],g[k]);gl.uniform4fv(Q.h,g.h);gl.uniform3fv(Q.col,g.c||c[g.t]||c.pad);gl.uniform2fv(Q.gs,g.t=='steel'?[60,.55]:g.t=='hair'?[16,.12]:[24,.14]);gl.drawElements(gl.TRIANGLES,B[g.m].n,gl.UNSIGNED_SHORT,0)}};
 const human=(sh,a)=>{gl.uniform4fv(P.sh,sh);gl.uniform1f(P.shade,a);gl.uniform4fv(P.B,M);at(P.a.p,B.p[sex][x.g=='flach'||x.g=='frei'?0:1],3);if(x.g=='flach'||x.g=='frei'){gl.disableVertexAttribArray(P.a.fn);gl.vertexAttrib4f(P.a.fn,0,0,1,0)}else at(P.a.fn,B.fn[sex],4);at(P.a.uv,B.uv,2,gl.UNSIGNED_SHORT,true);at(P.a.ao,B.ao[sex],1,gl.UNSIGNED_BYTE,true);at(P.a.cl,B.cl[sex],1,gl.UNSIGNED_BYTE,true);at(P.a.hr,B.hr[sex],1,gl.UNSIGNED_BYTE,true);at(P.a.bi,B.bi,4,gl.UNSIGNED_BYTE);at(P.a.bw,B.bw,4,gl.UNSIGNED_BYTE,true);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B.ix);gl.drawElements(gl.TRIANGLES,D.idx.length,gl.UNSIGNED_SHORT,0)};
 const off=q=>{for(const k in q.a)gl.disableVertexAttribArray(q.a[k])};
 // Boden und weicher Schatten
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);light(Q);gl.uniform4fv(Q.sh,[0,0,0,0]);gl.uniform1f(Q.shade,0);gl.uniform1f(Q.disc,1.7);{const b=B.box;at(Q.a.c,b.v,3,gl.FLOAT,false,24,0);at(Q.a.n,b.v,3,gl.FLOAT,false,24,12);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);const g=block([0,-.012,0],[1.7,.01,1.7],'floor');for(const k of['X','Y','Z','O'])gl.uniform3fv(Q[k],g[k]);gl.uniform4fv(Q.h,g.h);gl.uniform3fv(Q.col,c.floor);gl.enable(gl.CULL_FACE);gl.cullFace(mir?gl.BACK:gl.FRONT);gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_SHORT,0);gl.disable(gl.CULL_FACE)}
 gl.disable(gl.DEPTH_TEST);gl.enable(gl.STENCIL_TEST);for(let i=0;i<4;i++){gl.stencilFunc(gl.NOTEQUAL,i+1,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);const k=.1+.09*i,sh=[(v.R[0]*.35-v.F[0]*.1)*(k*2.4),0,(v.R[2]*.35-v.F[2]*.1)*(k*2.4),1],a=.075;light(Q);things(sh,a);off(Q);light(P);human(sh,a);off(P)}
 gl.disable(gl.STENCIL_TEST);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
 light(P);for(const k of['body','wear','hit','hair'])gl.uniform3fv(P[k],c[k]);gl.uniform1f(P.fem,1-sex);const T=[[tex.n[sex],'nm'],[tex.l,'lm'],[hits(e),'hm']];T.forEach(([t,n],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(P[n],i)});gl.activeTexture(gl.TEXTURE0);
 gl.enable(gl.CULL_FACE);gl.cullFace(mir?gl.FRONT:gl.BACK);human([0,0,0,0],0);gl.disable(gl.CULL_FACE);off(P);light(Q);things([0,0,0,0],0);off(Q);return r}
// Zeichnet Übung e in Position p auf eine sichtbare Leinwand
function draw(c,e,p,dy,mir){if(!ok||gl.isContextLost())return false;const d=min(2,window.devicePixelRatio||1),w=Math.round((c.clientWidth||104)*d),h=Math.round((c.clientHeight||92)*d);if(!w||!h)return false;if(c.width!=w||c.height!=h){c.width=w;c.height=h}const r=paint(e,p,w,h,dy,mir);c.rig=r;const x=c.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(cv,0,0,w,h,0,0,w,h);c.miss=r.miss;return true}
// Vorschaubilder: erst zeichnen, wenn sie in die Nähe des Bildschirms kommen, und nie zu viele auf einmal
let state=0,wait=[],run=0;const EXS={};
const work=()=>{run=0;const t=performance.now();while(wait.length&&performance.now()-t<9){const c=wait.shift();if(c.isConnected&&!c.done&&c.clientWidth)c.done=draw(c,EXS[c.dataset.ex],+c.dataset.at,0)}if(wait.length)run=requestAnimationFrame(work)};
const eyeO=window.IntersectionObserver&&new IntersectionObserver(L=>{for(const x of L)if(x.isIntersecting){eyeO.unobserve(x.target);wait.push(x.target)}if(wait.length&&!run)run=requestAnimationFrame(work)},{rootMargin:'350px'});
const scan=()=>{if(state==1)for(const c of document.querySelectorAll('canvas.pic:not([data-on])')){c.dataset.on=1;eyeO.observe(c)}};
const redo=()=>{for(const c of document.querySelectorAll('canvas.pic')){c.done=false;delete c.dataset.on}scan()};
// fertig: 1 = 3D, -1 = Zeichnung
const start=()=>load().then(()=>{state=1;new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan()}).catch(()=>{state=-1;ok=false;for(const c of document.querySelectorAll('canvas.pic')){const t=document.createElement('template');t.innerHTML=flat(EXS[c.dataset.ex],+c.dataset.at);c.replaceWith(t.content)}}).then(()=>dispatchEvent(new Event('ex3d')));
const flat=(e,p)=>`<svg viewBox="0 -14 ${p==1?360:340} 306" aria-hidden="true">${scene(e,p)}</svg>`;
const pic=(e,p)=>{EXS[e.id]=e;return state<0?flat(e,p):`<canvas class="pic" data-ex="${e.id}" data-at="${p}" aria-hidden="true"></canvas>`};
// Bühne: Leinwand neben der Zeichnung, mit dem Finger drehbar
function stage(svg,cv2){let turn=0,id=null,e0=null,p0=0,m0=false;const show=(e,p,m=false)=>{if(e!=e0)turn=0;e0=e;p0=p;m0=m;const f=state<0;svg.toggleAttribute('hidden',!f);cv2.hidden=f;if(f)svg.innerHTML=scene(e,p);else if(state)draw(cv2,e,p,turn,m)};
 let x0;cv2.addEventListener('pointerdown',e=>{id=e.pointerId;x0=e.clientX;try{cv2.setPointerCapture(id)}catch{}});cv2.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;turn-=(e.clientX-x0)*.011;x0=e.clientX;draw(cv2,e0,p0,turn,m0)});for(const n of['pointerup','pointercancel'])cv2.addEventListener(n,()=>id=null);
 cv2.addEventListener('keydown',e=>{const k={ArrowLeft:.3,ArrowRight:-.3}[e.key];if(k){e.preventDefault();turn+=k;draw(cv2,e0,p0,turn,m0)}});
 addEventListener('ex3d',()=>e0&&show(e0,p0,m0));new ResizeObserver(()=>e0&&state==1&&draw(cv2,e0,p0,turn,m0)).observe(cv2);return show}
addEventListener('ex3d',()=>{if(state==1)redo()});
return{X3,T:{rx,ry,rz,mul,app,add,sub,sc,mixv,nor,sg2,foot,L1,HIPS},draw,load,start,pic,stage,get ok(){return ok}}})();
