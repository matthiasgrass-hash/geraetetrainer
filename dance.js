// Bewegung der 3D-Figur: nach 6 Sekunden ohne Berührung zufällig gemischte Dehnübungen, ab 18 Sekunden Tanzen, ab 24 Sekunden völlig verrückt, ab 30 Sekunden die Verwandlung (animals.js).
// Eine Haltung ist eine Liste von Abweichungen vom ruhigen Stand (Winkel im Bogenmaß, Längen: Figur = 2 hoch).
const MOVE=(()=>{
const FIDGET=6,DANCE=18,CRAZY=24,STAR=30,SWAP=1.6,BPM=118,FAST=158;
const POSE=['px','py','pz','pr','pt','pb','cy','cr','cb','hy','hr','hb','La','Lb','Lt','Le','Lw','Ra','Rb','Rt','Re','Rw','Lfx','Lfy','Lfz','Lk','Lp','Rfx','Rfy','Rfz','Rk','Rp','spin','zoom'];
// p Becken, c Oberkörper, h Kopf (y drehen, r seitlich, b vor), L/R Arme (a heben, b nach vorn, t drehen, e beugen, w Hand), Füße (f Ort, k Knie nach außen, p Spitze)
const sin=Math.sin,cos=Math.cos,PI=Math.PI,up=x=>Math.max(0,sin(x)),snap=x=>Math.tanh(3*sin(x))/Math.tanh(3);
// Dehnübungen: langsam hineingehen, halten und leicht nachgeben. w = ruhiges Atmen, links und rechts wechseln über mirror()
const w=t=>.5-.5*cos(t*2.1);
const FID=[
 // Seite: ein Arm über den Kopf, die andere Hand an der Hüfte
 t=>({Ra:2.2,Rt:-.9,Re:.6,La:.42,Lt:1,Le:1,cr:.3+.07*w(t),pt:.07,hr:.12,px:-.04,zoom:1}),
 // ganzen Körper lang machen, auf die Zehen
 t=>({La:2.25,Ra:2.25,Lt:-.9,Rt:-.9,Le:.5,Re:.5,cb:-.1,hb:-.18,py:.045*w(t),Lp:.32*w(t),Rp:.32*w(t),Lfy:.03*w(t),Rfy:.03*w(t),zoom:1}),
 // Schulter: Arm quer vor die Brust ziehen
 t=>({Ra:-.5-.06*w(t),Rb:1.35,Re:.55,La:.05,Lb:1.05,Lt:.35,Le:1.95,cy:.16,hy:-.3}),
 // Trizeps: Hand hinter den Kopf, die andere zieht am Ellbogen
 t=>({Ra:2.35,Rt:-1.2,Re:2.5,La:2.1,Lt:-1.35,Le:1.75+.1*w(t),cr:.1+.04*w(t),hb:.12,zoom:.7}),
 // Nacken: Kopf zur Seite neigen, Gegenarm lang
 t=>({hr:.38+.08*w(t),hy:.08,Ra:.16,cr:-.03,La:.05}),
 // Oberschenkel vorn: Ferse zum Po, anderer Arm hält die Balance
 t=>({Rfy:.6,Rfz:-.34,Rp:1.5,Rb:-.62,Ra:.05,Re:.75,La:1.25,Lt:0,Le:.5,px:.055,cb:-.05,pb:.04+.03*w(t)}),
 // Wade: großer Schritt nach hinten, Ferse am Boden
 t=>({Rfz:-.42,Lfz:.16,pz:-.02+.03*w(t),py:-.09,pb:.16,Lb:.5,Rb:.42,Le:.75,Re:.75,La:-.02,Ra:-.1,Lt:.2,Rt:.2}),
 // Rückseite: locker nach vorn beugen, Arme hängen
 t=>({pb:.75+.1*w(t),cb:.75,hb:.3,pz:-.13,Lb:1.45,Rb:1.45,Le:.5,Re:.5,La:-.05,Ra:-.05,Lk:.05,Rk:.05}),
 // Innenseite: tiefer Schritt zur Seite
 t=>({Lfx:.2,Rfx:-.24,px:.13+.02*w(t),py:-.17-.03*w(t),pz:-.06,pb:.22,cb:.08,Lk:.35,Lb:.42,Le:.7,La:.1,Rb:.42,Re:.75,Ra:-.12,hy:.15}),
 // Rumpf langsam drehen, Hände vor der Brust
 t=>({cy:.62+.12*w(t),hy:.35,La:.85,Ra:.85,Lb:.35,Rb:.35,Lt:-.1,Rt:-.1,Le:2.2,Re:2.2}),
 // Brust öffnen: Arme weit nach hinten
 t=>({La:1.02,Ra:1.02,Lb:-.55-.12*w(t),Rb:-.55-.12*w(t),Le:.5,Re:.5,cb:-.2,hb:-.16,zoom:.4}),
 // Oberschenkel hinten: Ferse vorn aufsetzen, Oberkörper vorbeugen
 t=>({Lfz:.3,Lp:-.55,pz:-.12,py:-.07,pb:.5+.08*w(t),cb:.25,hb:-.1,Lb:.95,Rb:.95,Le:.65,Re:.65,La:0,Ra:0,Rk:.12}),
 // Po: Knie zur Brust ziehen
 t=>({Lfy:.52+.03*w(t),Lfz:.2,Lp:.25,px:-.05,Lb:.62,Rb:.62,La:-.08,Ra:-.2,Le:.95,Re:.95,Lt:.2,Rt:.3,cb:.14,hb:.1}),
 // Hüfte weit kreisen
 t=>({px:.055*sin(t*2.6),pz:.04*cos(t*2.6),py:-.02,pt:.1*sin(t*2.6),cr:-.1*sin(t*2.6),La:.42,Ra:.42,Lt:1,Rt:1,Le:1.1,Re:1.1}),
];
// b = Taktschläge
const DAN=[
 // Seitschritt
 b=>{const s=snap(b*PI/2),k=sin(b*PI);return{px:.085*s,py:-.045-.02*cos(b*2*PI),pt:-.07*s,cr:.1*s,cy:.22*s,hr:.08*s,hy:.15*s,Lfx:s<0?-.05:.02,Rfx:s>0?.05:-.02,Rfy:.035*up(b*PI)*(s>0),Lfy:.035*up(b*PI)*(s<0),La:.35,Ra:.35,Lb:.35*k,Rb:-.35*k,Le:.9,Re:.9,Lt:.1,Rt:.1}},
 // Disco: abwechselnd nach oben und unten zeigen
 b=>{const h=.5+.5*snap(b*PI/2+.4),u=1-h;return{px:.05*(h-u),py:-.035-.02*cos(b*2*PI),pt:.1*(u-h),cr:.12*(h-u),cy:.15*(h-u),hy:-.45*(h-u),hr:.1*(h-u),Ra:2*h+.25,Rt:-1*h+.9*u,Re:-.25*h+.9*u,Rb:.25*h,La:.4,Lt:1,Le:1,Rk:.25*u,Rp:.3*u,zoom:1}},
 // Floss
 b=>{const s=snap(b*PI),f=snap(b*PI/2+.01);return{px:-.075*s,py:-.03,pt:.12*s,cr:-.06*s,La:.55*s-.05,Ra:-.55*s-.05,Lb:.42*f,Rb:.42*f,Le:-.45,Re:-.45,hy:.1*s,Lk:.1,Rk:.1}},
 // Twist
 b=>{const s=sin(b*PI);return{pr:.5*s,cy:-.75*s,hy:.25*s,py:-.075-.03*cos(b*PI/2),px:.03*sin(b*PI/2),Lk:.3*s+.1,Rk:-.3*s+.1,La:.4,Ra:.4,Lb:.3+.25*s,Rb:.3-.25*s,Le:1.05,Re:1.05,cb:.1}},
 // Hände hoch
 b=>{const s=sin(b*PI/2);return{px:.07*s,py:-.04-.028*cos(b*2*PI),pt:-.08*s,cr:.14*s,La:1.75-.25*s,Ra:1.75+.25*s,Lt:-1.35,Rt:-1.35,Le:.35+.3*sin(b*PI),Re:.35-.3*sin(b*PI),hr:.12*s,hb:-.1,zoom:1}},
 // Ententanz
 b=>{const f=.5+.5*sin(b*4*PI),q=.5-.5*cos(b*PI/2);return{La:.55+.4*f,Ra:.55+.4*f,Lt:.9,Rt:.9,Le:1.75,Re:1.75,py:-.03-.09*q,pz:-.03*q,cb:.1+.18*q,hb:.25*snap(b*2*PI)-.1*q,pt:.06*sin(b*PI*2)*q,Lk:.25,Rk:.25}},
 // Roboter
 b=>{const n=Math.floor(b),q=x=>[1,-1,.3,-1,-.4,1][((n+x)%6+6)%6];return{cy:.4*q(0),hy:-.6*q(1),cr:.08*q(2),La:q(0)>0?1.1:.2,Lt:q(1)>0?-1.5:.1,Le:.95,Ra:q(3)>0?1.1:.2,Rt:q(2)>0?-1.5:.1,Re:.95,py:-.03*(1+q(4)),px:.03*q(5)}},
 // John Travolta rollt die Arme und dreht sich
 b=>{const s=sin(b*PI*2),c=cos(b*PI*2);return{Lb:.75+.22*s,Rb:.75-.22*s,Le:.95+.3*c,Re:.95-.3*c,Lt:.65,Rt:.65,La:.15,Ra:.15,py:-.045-.022*cos(b*2*PI),cb:.08,px:.045*sin(b*PI),Lfy:.045*up(b*PI),Rfy:.045*up(b*PI+PI),pt:.06*sin(b*PI),spin:Math.min(1,Math.max(0,(b-1)/6))}},
 // Laufschritt
 b=>{const l=up(b*PI),r=up(b*PI+PI);return{py:-.03+.03*Math.abs(cos(b*PI)),Lfy:.17*l,Lfz:.14*l,Lp:.2*l,Rfy:.17*r,Rfz:.14*r,Rp:.2*r,Lfx:0,Lb:.7*(r-l),Rb:.7*(l-r),Le:1.4,Re:1.4,La:.12,Ra:.12,cb:.1,cy:.2*(l-r)}},
 // Armwelle von einer Hand zur anderen
 b=>{const w=p=>sin(b*PI-p);return{La:1.15+.28*w(0),Le:.45+.45*w(.8),Lw:.5*w(1.5),Lt:-.7,Ra:1.15+.28*w(4.2),Re:.45+.45*w(3.4),Rw:.5*w(2.7),Rt:-.7,cr:.1*w(2.1),py:-.03-.02*w(2.1),px:.03*w(2.1),hr:.1*w(1.5),zoom:.8}},
 // Rückwärtsgleiten
 b=>{const s=snap(b*PI/2);return{Lfz:-.09*s,Rfz:.09*s,Lp:.55*(s>0?s:0),Rp:.55*(s<0?-s:0),Lfy:.03*(s>0?s:0),Rfy:.03*(s<0?-s:0),py:-.045,cb:.12,hb:.1,Lb:.3*s,Rb:-.3*s,La:.15,Ra:.15,Le:.8,Re:.8}},
 // Charleston: Kick nach vorn und Schritt zurück
 b=>{const k=sin(b*PI/2),f=Math.max(0,k),r=Math.max(0,-k);return{Lfz:.26*f,Lfy:.12*f,Lp:-.45*f,Rfz:-.17*r,Rfy:.07*r,Rp:.6*r,py:-.045-.02*cos(b*2*PI),Lb:-.65*k,Rb:.65*k,Le:.7,Re:.7,La:.2,Ra:.2,cy:.25*k,hr:.08*k}},
 // Ägypter
 b=>{const s=snap(b*PI/2),n=.06*snap(b*PI);return{La:1.15,Lt:-1.5,Le:1.55,Ra:1.1,Rt:1.3,Re:1.45,Lw:-.5,Rw:.5,hy:.8*s,px:.06*s+n,py:-.05,cr:n,Lk:.15,Rk:.15,Lfz:.04,Rfz:-.04}},
 // Lasso
 b=>{const c=cos(b*PI*2),s=sin(b*PI*2);return{Ra:1.95+.2*c,Rb:.2*s,Rt:-.9,Re:.75+.3*s,La:.42,Lt:1,Le:1,py:-.06-.035*cos(b*2*PI),px:.05*sin(b*PI),pt:.07*sin(b*PI),Lk:.35,Rk:.35,Lfx:.05,Rfx:-.05,hr:-.08,cr:-.08,zoom:1}},
 // Schultern schütteln, dabei tiefer gehen
 b=>{const q=.5-.5*cos(b*PI/4);return{cy:.22*sin(b*PI*4),La:.75,Ra:.75,Lt:-.1,Rt:-.1,Le:.75,Re:.75,Lb:.2,Rb:.2,cb:.2*q-.08,py:-.03-.15*q,pz:-.04*q,Lk:.3,Rk:.3,hr:.1*sin(b*PI/2)}},
 // Klatschen über dem Kopf und vor dem Bauch
 b=>{const h=snap(b*PI/2)>0,c=.5+.5*cos(b*PI*2);return{...(h?{La:2.1+.3*c,Ra:2.1+.3*c,Lt:-1,Rt:-1,Le:.45,Re:.45}:{La:.35-.3*c,Ra:.35-.3*c,Lb:.75,Rb:.75,Lt:.3+.4*c,Rt:.3+.4*c,Le:.8,Re:.8}),px:.05*sin(b*PI),py:-.04,pt:-.06*sin(b*PI),zoom:1}},
];
const MAD=[
 // Luftgitarre mit Headbangen
 b=>{const s=sin(b*PI*2),h=up(b*PI*2);return{hb:.75*h-.15,cb:.3*h-.12,py:-.07-.03*h,pr:.35*sin(b*PI/2),La:.85,Lb:.35,Lt:-.75,Le:.75+.1*s,Ra:.12,Rb:.12,Rt:.75,Re:.85+.45*sin(b*PI*4),Lfx:.09,Rfx:-.09,Lk:.35,Rk:.35,px:.04*sin(b*PI/2)}},
 // Windmühle
 b=>({La:b*PI,Ra:b*PI+PI,Le:-.5,Re:-.5,Lb:.15,Rb:.15,py:-.05-.035*cos(b*2*PI),px:.08*sin(b*PI),cr:.2*sin(b*PI),hr:-.25*sin(b*PI),hy:.4*sin(b*PI/2),Lfx:.06,Rfx:-.06,zoom:1.3}),
 // Hampelmann mit Sprung
 b=>{const o=.5-.5*cos(b*PI*2),j=up(b*PI*2)*.13;return{py:j-.05*(1-Math.min(1,j*12)),Lfy:j,Rfy:j,Lfx:.17*o,Rfx:-.17*o,La:.1+1.9*o,Ra:.1+1.9*o,Lt:-.9*o,Rt:-.9*o,Le:-.2,Re:-.2,Lp:.5*o*(j>.02),Rp:.5*o*(j>.02),hr:.2*sin(b*PI),zoom:1.5}},
 // Kosaken-Kicks
 b=>{const s=sin(b*PI*2),l=Math.max(0,s),r=Math.max(0,-s);return{py:-.27+.05*Math.abs(s),pz:-.06,cb:.18,hb:-.15,Lfz:.36*l,Lfy:.13*l,Lp:-.7*l,Rfz:.36*r,Rfy:.13*r,Rp:-.7*r,Lk:.55*(1-l),Rk:.55*(1-r),La:.35,Ra:.35,Lb:1.05,Rb:1.05,Lt:1.1,Rt:1.1,Le:1.15,Re:1.15,hr:.15*s}},
 // Pirouetten
 b=>({whirl:b/2,py:.02*cos(b*2*PI)-.02,La:1.9,Ra:1.9,Lt:-1,Rt:-1,Le:.7,Re:.7,Lfy:.2,Lfz:.02,Lfx:-.03,Lk:1.1,Lp:.7,hb:-.2,zoom:1.4}),
 // Alles schütteln
 b=>{const q=(f,p)=>sin(b*PI*f+p);return{px:.06*q(4,0),pt:.16*q(4,1),pr:.4*q(3,0),cy:.5*q(4,2),cr:.18*q(3,1),hr:.35*q(4,.5),hy:.5*q(3,2),py:-.09-.03*q(4,0),La:1.1+.7*q(2,0),Ra:1.1+.7*q(2,2),Lt:-.9+.8*q(3,1),Rt:-.9+.8*q(3,3),Le:.8+.5*q(4,0),Re:.8+.5*q(4,2),Lk:.35+.4*q(4,0),Rk:.35-.4*q(4,0),Lfx:.07,Rfx:-.07,zoom:1}},
 // Körperwelle und Hüftsprünge
 b=>{const s=sin(b*PI),c=cos(b*PI),h=up(b*PI*2)*.07;return{pb:.28*s,cb:-.5*c,hb:.45*s,pz:.09*c,py:-.1+.06*s+h*.5,Lfy:h*.6,Rfy:h*.6,La:1.5+.4*s,Ra:1.5-.4*s,Lt:-1.2,Rt:-1.2,Le:.6+.5*c,Re:.6-.5*c,Lk:.2,Rk:.2,pr:.5*sin(b*PI/2),zoom:1}},
 // Gummibeine
 b=>{const s=sin(b*PI*2),c=cos(b*PI*2);return{Lk:.45+.75*s,Rk:.45+.75*s,py:-.12-.02*c,Lfx:.08,Rfx:-.08,La:.8+.15*s,Ra:.8+.15*s,Lt:-.4-.5*s,Rt:-.4-.5*s,Le:1,Re:1,cb:.1,hr:.2*sin(b*PI)}},
 // Kampfkunst-Kicks
 b=>{const k=Math.max(0,sin(b*PI)),i=Math.floor(b/2)%2,g={px:-.06*k,pt:.3*k,cr:-.35*k,Lfx:.42*k,Lfy:.5*k,Lk:.8*k,Lp:-.3*k,py:-.05,La:.7,Lb:.5,Le:1.3-.9*k,Ra:.3,Rb:.6,Re:1.5,Rt:.4,hy:.5*k,Rk:.2,zoom:1};return i?mirror(g):g},
 // Rakete: tief in die Hocke, dann hochspringen
 b=>{const p=b/2%1,q=p<.5?sin(p*PI):0,j=p>=.5?sin((p-.5)*2*PI)*.17:0;return{py:-.3*q+j,pz:-.07*q,Lfy:j,Rfy:j,Lp:j*3,Rp:j*3,cb:.3*q-.1*(j>.02),hb:-.15,La:j>.02?2.2:.15,Ra:j>.02?2.2:.15,Lb:-.3*q,Rb:-.3*q,Lt:j>.02?-1:0,Rt:j>.02?-1:0,Le:.4,Re:.4,Lk:.3*q,Rk:.3*q,zoom:1.8}},
 // Kreisel mit Sprüngen
 b=>{const j=up(b*PI*2)*.08;return{whirl:b/4,py:j-.05,Lfy:j,Rfy:j+.05*up(b*PI),La:1.2+.3*sin(b*PI*2),Ra:1.2-.3*sin(b*PI*2),Lt:-.6,Rt:-.6,Le:.45,Re:.45,cr:.15*sin(b*PI*2),hr:-.2*sin(b*PI*2),zoom:1.2}},
 // Scheibenwischer mit dem ganzen Körper
 b=>{const s=sin(b*PI),l=Math.max(0,s),r=Math.max(0,-s);return{px:.12*s,pt:-.12*s,cr:.35*s,hr:.25*s,La:1.75,Ra:1.75,Lt:-1.1,Rt:-1.1,Le:.4,Re:.4,Rfy:.13*l,Rfx:-.12*l,Lfy:.13*r,Lfx:.12*r,py:-.06,Lk:.2,Rk:.2,zoom:1.5}},
];
// ---- Zufalls-Tänzer: spiegeln, Arme und Beine verschiedener Tänze mischen, eigene Schrittfolgen erfinden
const rnd=(a=1,b=0)=>b+(a-b)*Math.random(),any=L=>L[Math.floor(Math.random()*L.length)%L.length],NEG=['px','pr','pt','cy','cr','hy','hr','spin','whirl'];
function mirror(g){const o={};for(const k in g){const c=k[0],m=c=='L'?'R'+k.slice(1):c=='R'?'L'+k.slice(1):k;o[m]=NEG.includes(k)||k=='Lfx'||k=='Rfx'?-g[k]:g[k]}return o}
const LEGS=/^(p[xyzrtb]|[LR](f[xyz]|k|p)|spin|whirl)$/;
const mix=(A,B)=>b=>{const o={},a=A(b),l=B(b);for(const k in a)if(!LEGS.test(k))o[k]=a[k];for(const k in l)if(LEGS.test(k))o[k]=l[k];o.zoom=Math.max(a.zoom||0,l.zoom||0);return o};
// Armhaltungen [heben, nach vorn, drehen, beugen]
const ARMS=[[0,0,0,0],[.42,0,1,.5],[1.9,0,-.9,-.4],[2.2,.2,-1,-.5],[1.15,0,-1.5,.9],[1.1,0,-1.5,.4],[1.1,0,0,-.45],[.55,0,.9,1.2],[.15,.75,.6,.45],[.05,1.2,0,-.4],[.1,.55,0,.9],[.1,-.5,0,.8],[1.6,0,-1.2,-.1],[.7,.5,-.6,.9]];
const STEP=[()=>({}),k=>({Lfy:.17*k,Lfz:.1*k,Lp:.3}),k=>({Lfx:.13*k,px:.05*k,pt:-.06}),k=>({py:-.15*k,pz:-.05*k,Lk:.4,Rk:.4,Lfx:.05*k,Rfx:-.05*k}),k=>({Lfz:.17*k,Lp:-.45,py:-.03*k}),k=>({Lfz:-.15*k,Lfy:.03,Lp:.5,py:-.03*k}),k=>({Lfx:.24*k,Lfy:.13*k,Lk:.4,Lp:-.2,px:-.03*k}),k=>({pr:.35,Lk:.25}),k=>({px:.07*k,pt:.13}),k=>({px:-.07*k,pt:-.13,Rk:.2})];
function jam(kit={}){const arms=kit.arms||[ARMS,ARMS],k=kit.k||1,mode=any(['gleich','wechsel','frei','frei']),st=any([1,1,1,2]),K=[],bp=rnd(.02,.006)*k,h=rnd(.22),q=rnd(1)<.3?2:1;
 for(let i=0;i<4;i++){if(mode=='wechsel'&&i%2){K.push(kit.arms?{...mirror(K[i-1]),...arm('L',any(arms[0])),...arm('R',any(arms[1]))}:mirror(K[i-1]));continue}
  const a=any(arms[0]),r=mode=='gleich'&&arms[1].includes(a)?a:any(arms[1]);let g=any(STEP)(k);if(rnd()<.5)g=mirror(g);K.push({...g,...arm('L',a),...arm('R',r),cy:rnd(.3,-.3),cr:rnd(.16,-.16),cb:rnd(.12,-.1),hy:rnd(.6,-.6),hr:rnd(.18,-.18),zoom:kit.zoom||(Math.max(a[0],r[0])>1.05?1:.3)})}
 return b=>{const g={...K[Math.floor(b/st)%4]};g.py=(g.py||0)-bp*(1.4+cos(b*q*2*PI));g.hb=(g.hb||0)+h*.4*sin(b*2*PI);return g}}
const arm=(s,p)=>({[s+'a']:p[0],[s+'b']:p[1],[s+'t']:p[2],[s+'e']:p[3]});
// liefert die nächste Überraschung aus Liste L; kit = Armhaltungen und Schrittgröße der Tiere, fix = nicht spiegeln (Hantel)
function surprise(L,next,kit){const r=rnd();let d;if(r<.4)d=next(L);else if(r<.72){const a=next(L);let l=any(L);if(l==a)l=any(L);d=mix(a,l)}else d=jam(kit);
 if(!kit?.fix&&rnd()<.5){const e=d;d=b=>mirror(e(b))}
 const w=rnd(.8,.4),u=rnd(6),v=rnd(.12);return{d:b=>{const g=d(b);g.hy=(g.hy||0)+v*sin(b*w+u);g.cr=(g.cr||0)+v*.4*sin(b*w*.7+u);return g},len:any([4,4,6,8,8])}}
// ---- 3x3-Matrizen zeilenweise
const mul=(A,B)=>{const R=[];for(let i=0;i<9;i+=3)for(let j=0;j<3;j++)R.push(A[i]*B[j]+A[i+1]*B[j+3]+A[i+2]*B[j+6]);return R};
const app=(R,v)=>[R[0]*v[0]+R[1]*v[1]+R[2]*v[2],R[3]*v[0]+R[4]*v[1]+R[5]*v[2],R[6]*v[0]+R[7]*v[1]+R[8]*v[2]];
const T3=R=>[R[0],R[3],R[6],R[1],R[4],R[7],R[2],R[5],R[8]];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],sc=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a),nor=a=>sc(a,1/(len(a)||1)),crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const axis=([x,y,z],a)=>{const c=cos(a),s=sin(a),t=1-c;return[t*x*x+c,t*x*y-s*z,t*x*z+s*y,t*x*y+s*z,t*y*y+c,t*y*z-s*x,t*x*z-s*y,t*y*z+s*x,t*z*z+c]};
const eul=(y,x,z)=>mul(axis([0,1,0],y),mul(axis([1,0,0],x),axis([0,0,1],z)));
const frame=(d,pole)=>{const y=nor(sub(pole,sc(d,dot(pole,d)))),z=crs(d,y);return[d[0],y[0],z[0],d[1],y[1],z[1],d[2],y[2],z[2]]};
const flipX=R=>[R[0],-R[1],-R[2],-R[3],R[4],R[5],-R[6],R[7],R[8]],mx=v=>[-v[0],v[1],v[2]];
// Haltung o + Gelenke J (19 Punkte) -> 19 Knochen als 3x4-Matrizen
function bones(o,J,out){
 const put=(i,R,at)=>{const t=sub(at,app(R,J[i]));for(let r=0;r<3;r++){out[i*12+r*4]=R[r*3];out[i*12+r*4+1]=R[r*3+1];out[i*12+r*4+2]=R[r*3+2];out[i*12+r*4+3]=t[r]}return at};
 const to=(R,at,a,b)=>add(at,app(R,sub(J[b],J[a])));
 const R0=eul(o.pr,o.pb,o.pt),p0=put(0,R0,add(J[0],[o.px,o.py,o.pz])),h=eul(o.cy/2,o.cb/2,o.cr/2);
 const R1=mul(R0,h),p1=put(1,R1,to(R0,p0,0,1)),R2=mul(R1,h),p2=put(2,R2,to(R1,p1,1,2)),k=eul(o.hy/2,o.hb/2,o.hr/2),R3=mul(R2,k),p3=put(3,R3,to(R2,p2,2,3)),R4=mul(R3,k);put(4,R4,to(R3,p3,3,4));
 for(const[s,i]of[['L',5],['R',9]]){
  const M=s=='R'?mx:v=>v,F=s=='R'?flipX:R=>R,u0=nor(M(sub(J[i+2],J[i]))),a=Math.atan2(u0[0],-u0[1])+o[s+'a'],b=Math.asin(u0[2])+o[s+'b'],u=[sin(a)*cos(b),-cos(a)*cos(b),sin(b)];
  const x=crs(u0,u),A=len(x)<1e-5?axis([0,0,1],0):axis(nor(x),Math.atan2(len(x),dot(u0,u)));
  const U1=mul(R2,F(mul(A,axis(u0,o[s+'t']*.35)))),Ul=mul(A,axis(u0,o[s+'t'])),U2=mul(R2,F(Ul)),hin=nor(crs(u0,[0,0,1])),El=mul(Ul,axis(hin,o[s+'e'])),E=mul(R2,F(El)),H=mul(R2,F(mul(El,axis([0,0,1],o[s+'w']))));
  const q=put(i,U1,to(R2,p2,2,i)),q1=put(i+1,U2,to(U1,q,i,i+1)),q2=put(i+2,E,to(U2,q1,i+1,i+2));put(i+3,H,to(E,q2,i+2,i+3));
 }
 // Beine: Füße bleiben, wo sie sind, die Knie gleichen aus
 for(const[s,i,sg]of[['L',13,1],['R',16,-1]]){
  const l1=len(sub(J[i+1],J[i])),l2=len(sub(J[i+2],J[i+1])),ik=(H,A,pole)=>{const v=sub(A,H),d=Math.min(len(v),(l1+l2)*.9995),e=nor(v),y=nor(sub(pole,sc(e,dot(pole,e)))),c=(l1*l1+d*d-l2*l2)/(2*l1*d),K=add(H,add(sc(e,c*l1),sc(y,l1*Math.sqrt(Math.max(0,1-c*c)))));return[nor(sub(K,H)),nor(sub(add(H,sc(e,d)),K))]};
  const P0=[0,0,1],pole=nor(add(app(axis([0,1,0],o.pr*.6),P0),[sg*o[s+'k'],0,0])),H=to(R0,p0,0,i),A=add(J[i+2],[o[s+'fx'],o[s+'fy'],o[s+'fz']]),[a1,a2]=ik(J[i],J[i+2],P0),[b1,b2]=ik(H,A,pole);
  const X=mul(frame(b1,pole),T3(frame(a1,P0))),Y=mul(frame(b2,pole),T3(frame(a2,P0)));put(i,X,H);const n=put(i+1,Y,to(X,H,i,i+1));put(i+2,eul(sg*o[s+'k']*.7,o[s+'p'],0),to(Y,n,i+1,i+2));
 }
 return out}
// Ablauf: step(jetzt, darf) gleitet weich zur gewünschten Haltung; moving sagt, ob weitergezeichnet werden muss
function mover(){
 const cur={};for(const k of POSE)cur[k]=0;let mad=0,since=performance.now(),last=since,f=null,star=null,at=0,bag=[],prev=null,dir=1;
 const pick=n=>Math.floor(Math.random()*n)%n;
 const next=L=>{if(!bag.length||!L.includes(bag[0])){bag=[...L];for(let i=bag.length;i>1;){const j=pick(i--);[bag[i],bag[j]]=[bag[j],bag[i]]}if(bag[0]==prev)bag.push(bag.shift())}return prev=bag.shift()};
 let todo=[],recent=[];const stretch=()=>{if(!todo.length)todo=[...FID];const L=todo.filter(x=>!recent.includes(x)),e=any(L.length?L:todo);todo=todo.filter(x=>x!=e);recent=[...recent,e].slice(-4);return e};
 return{cur,get mad(){return mad},get star(){return star},
  // Berühren beendet auch die Verwandlung sofort
  touch(){since=performance.now();f=null;if(star){star=null;mad=0;for(const n of POSE)cur[n]=0}},get since(){return since},
  step(now,ok,ready){const dt=Math.min(.05,Math.max(0,(now-last)/1000)),s=(now-since)/1000;last=now;let g={};
   if(!ok){f=null;if(star)this.touch()}
   else if(ready&&s>=STAR+SWAP){if(!star){star={at:now};f=null;dir=pick(2)?1:-1;mad=0;for(const n of POSE)cur[n]=0}const t=(now-star.at)/1000,b=t*BPM/60,a=2*PI*t/9;
    // Auftritt immer mit der ersten Bewegung, danach Überraschungen
    if(!f){at=0;f={d:ready[0],len:8}}else if(b-at>=f.len){at+=f.len;f=surprise(ready,next,ready.kit)}g=f.d(b-at);g.whirl=dir*(a-.6*sin(a))/(2*PI)}
   else if(s>=DANCE){const m=s>=CRAZY,b=m?(s-CRAZY)*FAST/60:(s-DANCE)*BPM/60;if(!f?.d||f.m!=m||b-at>=f.len){at=f?.d&&f.m==m?at+f.len:0;if(b-at>8)at=Math.floor(b);f={...surprise(m?MAD:DAN,next),m}}g=f.d(b-at)}
   else if(s>=FIDGET&&s<DANCE-.35){if(!f||s-FIDGET-f.t>f.len){
    // zufällige Reihenfolge; eine Übung kommt erst wieder, wenn alle anderen dran waren
    const e=stretch(),q=rnd()<.5,v=rnd(1.1,.9);f={i:t=>q?mirror(e(t*v)):e(t*v),t:s-FIDGET,slow:1,len:any([2.7,3,3.4])}}g=f.i(s-FIDGET-f.t)}
   mad+=((f?.m?1:0)-mad)*Math.min(1,dt*3);let m=0;const k=1-Math.exp(-dt*(f?.m?19:f?.d?13:f?.slow?3.6:7));
   // volle Armkreise nicht zurückspulen
   for(const n of['La','Ra'])cur[n]-=2*PI*Math.round((cur[n]-(g[n]||0))/(2*PI));
   for(const n of POSE){const z=g[n]||0;if(n=='spin')continue;cur[n]+=(z-cur[n])*k;m=Math.max(m,Math.abs(cur[n]))}
   // Drehung läuft vorwärts zu Ende, statt zurückzuspulen
   const z=g.spin||0;if('whirl'in g)cur.spin=(g.whirl%1+1)%1;else if(z){const a=Math.abs(z);cur.spin=a>=1?0:z>0?a*a*(3-2*a):1-a*a*(3-2*a)}else if(cur.spin){cur.spin+=dt*1.1;if(cur.spin>=1)cur.spin=0}
   if(!f&&m<.002&&!cur.spin){for(const n of POSE)cur[n]=0;return false}
   return true}}}
// Im ruhigen Stand sind die Ellbogen schon leicht gebeugt; oben steht die Beugung ab gestrecktem Arm
for(const L of[FID,DAN,MAD])L.forEach((f,i)=>L[i]=t=>{const g=f(t);for(const k of['Le','Re'])if(k in g)g[k]=Math.max(-.68,g[k]-.5);return g});
return{bones,mover,surprise,jam,FIDGET,STAR,SWAP,POSE,FID,DAN,MAD}})();
