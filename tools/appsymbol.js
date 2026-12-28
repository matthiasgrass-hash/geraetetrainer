// Beide Figuren (ohne Gesicht) für das App-Symbol: node tools/appsymbol.js ORDNER, danach python tools/appsymbol.py ORDNER
const{chromium}=require('playwright'),fs=require('fs'),http=require('http');const R=__dirname+'/../',O=process.argv[2]+'/';
const html=`<!doctype html><html data-look=dark><style>:root{--fig:#f3f5f8;--figrim:#cfe9ff;--hit:#ff4a3d;--ex-wear:#12304f;--ex-hair:#2a201c;--ex-steel:#9fb2c0;--ex-pad:#2b3742;--ex-floor:#000000}:root[data-look=light]{--fig:#f3f5f8;--figrim:#cfe9ff;--hit:#ff4a3d;--ex-wear:#12304f;--ex-hair:#4a2c22}canvas{width:3400px;height:3400px}</style><body><script src=data.js></script><script src=scene.js></script><script src=home.js></script><script src=figure3d.js></script><script src=ex3d.js></script></body></html>`;
// Köpfe ohne Gesicht: der vordere Kopf wird zu einer glatten Fläche (Abstand zur Kopfmitte über alle Richtungen gemittelt)
function FACE(p,n,s){let y1=-9;for(let i=0;i<n;i++)y1=Math.max(y1,p[i*3+1]);let z0=9,z1=-9;for(let i=0;i<n;i++)if(p[i*3+1]>y1-.1){z0=Math.min(z0,p[i*3+2]);z1=Math.max(z1,p[i*3+2])}
 const c=[0,y1-.125,(z0+z1)/2-.005],st=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},bins=new Map(),V=[];
 for(let i=0;i<n;i++){const v=[0,1,2].map(k=>p[i*3+k]-c[k]);if(Math.abs(v[0])>.13||v[1]<-.2)continue;const r=Math.hypot(...v),d=v.map(q=>q/r),yaw=Math.abs(Math.atan2(d[0],d[2])),el=Math.asin(d[1]);if(r>.24)continue;
  if(yaw<1.35&&el>-1.05){const k=Math.round(Math.atan2(d[0],d[2])*14)+','+Math.round(el*14),o=bins.get(k);if(!o||o.r<r)bins.set(k,{r,d,w:Math.cos(el)})}
  const w=(1-st(WB,WE,yaw))*st(-1.02,-.72,el)*(1-st(.75,1.05,el));if(w>0)V.push([i,d,w])}
 const L=[...bins.values()],R=d=>{let a=0,b=0;for(const o of L){const w=o.w*Math.exp(SCHARF*(d[0]*o.d[0]+d[1]*o.d[1]+d[2]*o.d[2]-1));a+=w*o.r;b+=w}return a/b},P=d=>{const l=Math.hypot(...d);d=d.map(q=>q/l);const r=R(d);return d.map((q,k)=>c[k]+q*r)};
 const m=new Float32Array(n*4);for(const[i,d,w]of V){const a=P(d),u=P([d[0]+.02,d[1],d[2]]),o=P([d[0],d[1]+.02,d[2]]),x=u.map((q,k)=>q-a[k]),y=o.map((q,k)=>q-a[k]),N=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],l=Math.hypot(...N)||1;for(let k=0;k<3;k++){p[i*3+k]+=(a[k]-p[i*3+k])*w;m[i*4+k]=N[k]/l}m[i*4+3]=w}return m}
const tausch=(s,a,b)=>{if(!s.includes(a))throw Error('nicht gefunden: '+a);return s.replace(a,()=>b)};
const glatt=s=>{s=tausch(s,"let gl,cv,P,Q,",FACE.toString().replace('WB','.95').replace('WE','1.3').replace('SCHARF','7')+"\nlet gl,cv,P,Q,");
 s=tausch(s,"fw=[new Float32Array(n)","gl0=pts.map((p,s)=>FACE(p,n,s)),fw=[new Float32Array(n)");
 s=tausch(s,"m[i*4+3]=fw[s][i]}}return m});","m[i*4+3]=fw[s][i]}}return gl0[s]});");
 s=tausch(s,"if(x.g=='flach'||x.g=='frei'){gl.disableVertexAttribArray(P.a.fn);gl.vertexAttrib4f(P.a.fn,0,0,1,0)}else ","");
 s=tausch(s,"float a=mix(.3,1.,A*A*.4+A*.6)*mix(1.,lu,.92-.24*fem)","float gs=K.w*step(HALS,G);lu=mix(lu,1.,gs);float a=mix(mix(.3,1.,A*A*.4+A*.6),1.,gs)*mix(1.,lu,.4)");
 s=tausch(s,"HALS",".62");
 s=s.replace(/for\(const s of\[1,-1\]\)\{const E=D\.eye[^\n]*?'eye'\)\)\}/,'');return s};
http.createServer((q,r)=>{const f=q.url.slice(1);if(!f){r.writeHead(200,{'content-type':'text/html'});return r.end(html)}r.writeHead(fs.existsSync(R+f)?200:404,{'content-type':{js:'text/javascript',webp:'image/webp',png:'image/png'}[f.split('.').pop()]||'application/octet-stream'});r.end(f=='ex3d.js'?glatt(fs.readFileSync(R+f,'utf8')):fs.existsSync(R+f)?fs.readFileSync(R+f):'')}).listen(0,async function(){
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),g=await b.newPage({viewport:{width:2000,height:2000}});g.on('pageerror',e=>console.log(e.message));await g.goto('http://localhost:'+this.address().port+'/');
const L=await g.evaluate(async()=>{await EX3.load();const{rx,ry,mul,sg2,foot,HIPS}=EX3.T,out={};SC.ico={a:{},b:{}};
for(const[n,look,yaw,m]of[['m0','dark',0,['brust']],['f0','light',0,['schultern']],['m1','dark',-16,['brust']],['f1','light',18,['schultern']]]){document.documentElement.dataset.look=look;const c=document.createElement('canvas');document.body.replaceChildren(c);
EX3.X3.ico={yaw:0,pitch:3,noeq:1,g:'frei',pose:()=>({stand:1,lang:1,hip:[0,.98,0],R:rx(0),C:rx(-3),H:mul(ry(0),rx(0)),arm:sg2(g=>({to:o=>EX3.T.add(o.hp[g>0?0:1],[g*.11,.1,.02]),pole:[g,.05,-.35],g:'frei',ax:[0,.3*g,1]})),leg:foot(.12,0)})};
EX3.draw(c,{id:'ico',m,s:[]},0,-yaw*Math.PI/180);out[n]=c.toDataURL()}return out});
for(const k in L)fs.writeFileSync(O+k+'.png',Buffer.from(L[k].split(',')[1],'base64'));await b.close();process.exit()});
