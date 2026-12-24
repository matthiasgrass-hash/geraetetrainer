// Rendert die 3D-Symbole für Mann und Frau aus body3d.bin. Aufruf: node tools/symbole.js ZIELORDNER (braucht Playwright), danach tools/symbole.py
const{chromium}=require('playwright'),fs=require('fs'),R=__dirname+'/../',out=process.argv[2];
const PATCH=`window.SYM=(sex,o,yaw,col,view,tail)=>{
 const cur={};for(const k of MOVE.POSE)cur[k]=0;Object.assign(cur,o);bones(cur,joint[sex],M);const S=cv.width;gl.viewport(0,0,S,S);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(u.pr);
 gl.uniform2f(u.rot,Math.cos(yaw),Math.sin(yaw));gl.uniform3fv(u.fit,view);gl.uniform4fv(u.B,M);gl.uniform3fv(u.body,col.skin);gl.uniform3fv(u.wear,col.wear);gl.uniform3fv(u.hit,col.pants);gl.uniform3fv(u.rim,col.rim);
 const q0=N[sex],p=Float32Array.from(P[sex]),big=col.big;for(let i=0;i<n;i++){let t=0;for(const m in big)t+=field[m][i]/255*big[m];for(let k=0;k<3;k++)p[i*3+k]+=q0[i*3+k]*t}
 const q=norm(p),neck=joint[sex][3],top=new Uint8Array(n);for(let i=0;i<n;i++){let w=0,t=0;for(let j=0;j<4;j++){w+=bw[i*4+j];if(bi[i*4+j]<3)t+=bw[i*4+j]}const x=p[i*3],y=p[i*3+1]-neck[1],scoop=p[i*3+2]>neck[2]?-.13+x*x*9:-.05+x*x*3;const e=Math.min((scoop-y)*9,(t/w-.5)*1.2);top[i]=Math.max(cloth[sex][i],Math.max(0,Math.min(255,128+e*255)))}
 // Finger zur Faust einziehen
 for(let i=0;i<n;i++)for(const H of[8,12]){let w=0,t=0;for(let j=0;j<4;j++){w+=bw[i*4+j];if(bi[i*4+j]==H)t+=bw[i*4+j]}if(t/w>.5){const J=joint[sex][H],E=joint[sex][H-1],l=Math.hypot(...J.map((v,k)=>v-E[k])),d=J.map((v,k)=>(v-E[k])/l),a=d.reduce((g,v,k)=>g+v*(p[i*3+k]-J[k]),0);const g=[0,1,2].map(k=>p[i*3+k]-J[k]-d[k]*a),na=a>.03?.03+.055*(1-Math.exp(-(a-.03)/.055)):a,sq=a>.05?Math.max(.0,Math.sqrt(Math.max(0,1-((na-.045)/.05)**2))):1;for(let k=0;k<3;k++)p[i*3+k]=J[k]+d[k]*na+g[k]*(.9*sq+.1)}}
 const qq=norm(p);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.ix);
 at('p',mk(p),3,gl.FLOAT,false);at('n',mk(qq),3,gl.FLOAT,false);at('ao',buf.ao[sex],1,gl.UNSIGNED_BYTE,true);at('cl',col.tank?mk(top):buf.cl[sex],1,gl.UNSIGNED_BYTE,true);at('bi',buf.bi,4,gl.UNSIGNED_BYTE,false);at('bw',buf.bw,4,gl.UNSIGNED_BYTE,true);at('hi',mk(Uint8Array.from(cloth[sex],(v,i)=>Math.max(0,Math.min(v,128+(joint[sex][1][1]+col.waist-p[i*3+1])*2500)))),1,gl.UNSIGNED_BYTE,true);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.ix);
 gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
 // Haare: Kopfhaut etwas aufdicken, dazu Pferdeschwanz aus Kugeln
 let y1=-9,z0=9,z1=-9;for(let i=0;i<n;i++)if(p[i*3+1]>y1)y1=p[i*3+1];const h=.27;for(let i=0;i<n;i++)if(p[i*3+1]>y1-h*.6&&Math.abs(p[i*3])<.12){z0=Math.min(z0,p[i*3+2]);z1=Math.max(z1,p[i*3+2])}
 const on=i=>{const f=(p[i*3+2]-z0)/(z1-z0),y=(y1-p[i*3+1])/h;return Math.abs(p[i*3])<.13&&y<(f>.72?.24:f>.5?.24+(.72-f)*1.1:f>.34?.42:col.back)};
 const X=[],Y=[],I=[],map={};const vx=i=>map[i]??=(X.push(...[0,1,2].map(k=>p[i*3+k]+q[i*3+k]*col.thick)),Y.push(q[i*3],q[i*3+1],q[i*3+2]),X.length/3-1);
 for(let i=0;i<idx.length;i+=3){const t=[idx[i],idx[i+1],idx[i+2]];if(t.every(on))I.push(...t.map(vx))}
 for(const[x,y,z,r]of tail||[]){const b=X.length/3,m=16;for(let a=0;a<=m;a++)for(let c=0;c<=m;c++){const A=a/m*Math.PI,C=c/m*2*Math.PI,e=[Math.sin(A)*Math.cos(C),Math.cos(A),Math.sin(A)*Math.sin(C)];X.push(x+e[0]*r,y1-y+e[1]*r,z0+z+e[2]*r);Y.push(...e);if(a<m&&c<m){const s=b+a*(m+1)+c;I.push(s,s+1,s+m+1,s+1,s+m+2,s+m+1)}}}
 const c=X.length/3,f=(v,k=1)=>new Uint8Array(c*k).fill(v),bi4=f(0,4),bw4=f(0,4);for(let i=0;i<c;i++){bi4[i*4]=4;bw4[i*4]=255}
 gl.uniform3fv(u.body,col.hair);gl.uniform3fv(u.rim,col.hair.map(v=>v+.25));mk(new Uint16Array(I),gl.ELEMENT_ARRAY_BUFFER);
 at('p',mk(new Float32Array(X)),3,gl.FLOAT,false);at('n',mk(new Float32Array(Y)),3,gl.FLOAT,false);at('ao',mk(f(255)),1,gl.UNSIGNED_BYTE,true);at('cl',mk(f(0)),1,gl.UNSIGNED_BYTE,true);at('hi',mk(f(0)),1,gl.UNSIGNED_BYTE,true);at('bi',mk(bi4),4,gl.UNSIGNED_BYTE,false);at('bw',mk(bw4),4,gl.UNSIGNED_BYTE,true);
 gl.disable(gl.CULL_FACE);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0);gl.enable(gl.CULL_FACE);return cv.toDataURL()};`;
const T={html:'text/html',js:'text/javascript'},rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const srv=require('http').createServer((q,r)=>{const f=q.url.slice(1);if(!f){r.writeHead(200,{'content-type':'text/html'});return r.end('<canvas id=c width=1400 height=1400 style="width:350px;height:350px"></canvas><script src=dance.js></script><script src=figure3d.js></script>')}
 if(!fs.existsSync(R+f)){r.writeHead(404);return r.end()}let d=fs.readFileSync(R+f);if(f=='figure3d.js')d=String(d).replace(' function render(){raf=0;',PATCH+'\n function render(){return;');r.writeHead(200,{'content-type':T[f.split('.').pop()]||'application/octet-stream'});r.end(d)}).listen(8690);
const F=[
['mann',1,{La:1.28,Ra:1.28,Lt:-1.55,Rt:-1.55,Le:1.7,Re:1.7,hy:-.25,cb:-.06,Lfx:.05,Rfx:-.05},.12,{skin:rgb('#e2a47c'),wear:rgb('#e6eef4'),pants:rgb('#12374d'),tank:1,back:.6,waist:.0,big:{bizeps:.03,trizeps:.026,schultern:.03,brust:.026,lat:.02},rim:rgb('#8fd8ff'),hair:rgb('#24160f'),thick:.022},[1.28,1.28,-.55]],
['frau',0,{La:.5,Lt:1.05,Le:1.05,Lb:-.1,Ra:1.28,Rt:-1.55,Re:1.7,px:.03,pt:.09,cr:-.08,hr:.06,hy:.35,Lfx:.05},-.2,{skin:rgb('#f2b592'),wear:rgb('#e6eef4'),pants:rgb('#5b2f86'),back:.72,waist:.06,big:{bizeps:.012,schultern:.012,po:.006},rim:rgb('#ffe3fb'),hair:rgb('#4d2613'),thick:.024},[1.28,1.28,-.5],
 [[.02,.08,-.02,.045],[.06,.07,-.05,.045],[.1,.085,-.07,.05],[.135,.125,-.08,.052],[.155,.18,-.08,.05],[.165,.235,-.08,.044],[.17,.285,-.08,.035],[.175,.325,-.08,.022]]]];
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),g=await b.newPage();g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('http://localhost:8690/');
await g.evaluate(()=>figure3d(document.getElementById('c'),{onPick(){},onTurn(){}}));
for(const[n,...a]of F){const d=await g.evaluate(a=>SYM(...a),a);fs.writeFileSync(`${out}/${n}.png`,Buffer.from(d.split(',')[1],'base64'))}await b.close();srv.close();process.exit()})().catch(e=>{console.log(e.message);process.exit(1)});
