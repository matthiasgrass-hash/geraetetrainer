// Drehbare 3D-Figur (WebGL ohne Bibliothek). Fehlt WebGL oder das Modell, liefert figure3d() null und die App zeigt die gezeichnete Karte.
const M3=['brust','schultern','bizeps','trizeps','bauch','lat','ruecken','strecker','po','huefte','quads','beinbeuger','adduktoren','waden'];
// Blickwinkel, aus dem ein Muskel gut zu sehen ist (0 = vorn, PI = hinten)
const VIEW3={brust:.3,schultern:.45,bizeps:.35,bauch:.25,quads:.35,adduktoren:.1,huefte:1.15,trizeps:2.75,lat:2.75,ruecken:2.85,strecker:2.85,po:2.7,beinbeuger:2.75,waden:2.7};
async function figure3d(cv,{onPick,onTurn}){
 const gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false});
 if(!gl||!window.DecompressionStream)return null;
 const res=await fetch('body3d.bin');if(!res.ok)return null;
 const raw=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const[n,nq]=new Uint32Array(raw,0,2);let o=8;const take=(T,c)=>{const a=new T(raw,o,c);o+=a.byteLength;return a};
 const pos=[take(Int16Array,n*3),take(Int16Array,n*3)],quad=take(Uint16Array,nq*4),ao=[],cloth=[];
 ao[0]=take(Uint8Array,n);cloth[0]=take(Uint8Array,n);ao[1]=take(Uint8Array,n);cloth[1]=take(Uint8Array,n);
 const field={};for(const m of M3)field[m]=take(Uint8Array,n);
 const idx=new Uint16Array(nq*6);for(let i=0;i<nq;i++){const[a,b,c,d]=quad.subarray(i*4,i*4+4);idx.set([a,b,c,a,c,d],i*6)}
 const P=pos.map(p=>Float32Array.from(p,v=>v/30000));
 const N=P.map(p=>{const m=new Float32Array(n*3);for(let i=0;i<idx.length;i+=3){const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3,ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[a,b,c]){m[k]+=x;m[k+1]+=y;m[k+2]+=z}}
  for(let i=0;i<m.length;i+=3){const l=Math.hypot(m[i],m[i+1],m[i+2])||1;m[i]/=l;m[i+1]/=l;m[i+2]/=l}return m});
 const VS=`attribute vec3 p,n;attribute float ao,cl,hi;uniform vec2 rot;uniform vec2 fit;varying vec3 N,V;varying float A,C,H;
 vec3 r(vec3 v){return vec3(v.x*rot.x+v.z*rot.y,v.y,v.z*rot.x-v.x*rot.y);}
 void main(){vec3 q=r(p);N=r(n);V=vec3(-q.x,.1-q.y,6.-q.z);A=ao;C=cl;H=hi;float w=1.-q.z/6.;gl_Position=vec4(q.x*fit.x,(q.y-.0)*fit.y,-q.z*.3*w,w);}`;
 const FS=`precision highp float;varying vec3 N,V;varying float A,C,H;uniform vec3 body,wear,hit,rim;
 void main(){vec3 n=normalize(N),v=normalize(V);float a=A*A*.35+A*.65;
 float cw=smoothstep(.49,.515,C),h=smoothstep(.485,.525,H),edge=h*(1.-smoothstep(.525,.56,H));
 vec3 c=mix(body,wear,cw);c=mix(c,hit,h);c=mix(c,mix(hit,vec3(1.),.55),edge*.6);
 float key=max(dot(n,normalize(vec3(-.55,.6,.75))),0.),fil=max(dot(n,normalize(vec3(.8,.1,.5))),0.),sky=n.y*.5+.5;
 float spec=pow(max(dot(n,normalize(normalize(vec3(-.55,.7,.75))+v)),0.),mix(26.,46.,h))*mix(.16,.3,h);
 float fr=pow(1.-max(dot(n,v),0.),3.);
 vec3 col=c*(key*.62+fil*.16+sky*.22+.25)*mix(.34,1.,a)+spec*a+rim*fr*.5*a;
 gl_FragColor=vec4(col,1.);}`;
 let u,buf,sex=0,sel=null,yaw=.3,goal=null,vel=0,raf=0,dead=false;
 const css=k=>{const x=getComputedStyle(document.documentElement).getPropertyValue(k).trim();return[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255)};
 const at=(nm,b,size,type,norm)=>{const l=gl.getAttribLocation(u.pr,nm);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,type,norm,0,0)};
 const none=new Uint8Array(n),mk=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
 function init(){
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error('link');gl.useProgram(pr);
  u={pr};for(const k of['rot','fit','body','wear','hit','rim'])u[k]=gl.getUniformLocation(pr,k);
  buf={p:P.map(d=>mk(d)),n:N.map(d=>mk(d)),ao:ao.map(d=>mk(d)),cl:cloth.map(d=>mk(d)),none:mk(none),f:{}};for(const m of M3)buf.f[m]=mk(field[m]);
  mk(idx,gl.ELEMENT_ARRAY_BUFFER);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
 }
 const S=.93,fit=()=>[S*cv.clientHeight/cv.clientWidth,S];
 function render(){raf=0;if(dead||!cv.clientWidth)return;
  if(goal!==null){const d=goal-yaw;if(Math.abs(d)<.004){yaw=goal;goal=null}else yaw+=d*.13}
  else if(Math.abs(vel)>.0008){yaw+=vel;vel*=.94}else vel=0;
  const D=Math.min(2,devicePixelRatio||1),W=Math.round(cv.clientWidth*D),H=Math.round(cv.clientHeight*D);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
  gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform2f(u.rot,Math.cos(yaw),Math.sin(yaw));gl.uniform2fv(u.fit,fit());
  gl.uniform3fv(u.body,css('--fig'));gl.uniform3fv(u.wear,css('--figwear'));gl.uniform3fv(u.hit,css('--hit'));gl.uniform3fv(u.rim,css('--figrim'));
  at('p',buf.p[sex],3,gl.FLOAT,false);at('n',buf.n[sex],3,gl.FLOAT,false);at('ao',buf.ao[sex],1,gl.UNSIGNED_BYTE,true);at('cl',buf.cl[sex],1,gl.UNSIGNED_BYTE,true);at('hi',buf.f[sel]||buf.none,1,gl.UNSIGNED_BYTE,true);
  gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);onTurn(Math.cos(yaw)>=0);
  if(goal!==null||vel)ask();}
 const ask=()=>{if(!raf&&!dead)raf=requestAnimationFrame(render)};
 const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 // auf kürzestem Weg drehen
 function turn(a){const T=2*Math.PI;let d=(a-yaw)%T;if(d>Math.PI)d-=T;if(d<-Math.PI)d+=T;vel=0;if(calm()){yaw+=d;goal=null}else goal=yaw+d;ask()}
 // Tippen: vorderstes Dreieck unter dem Finger suchen
 function hitAt(x,y){const p=P[sex],c=Math.cos(yaw),s=Math.sin(yaw),[fx,fy]=fit(),X=new Float32Array(n),Y=new Float32Array(n),Z=new Float32Array(n);
  for(let i=0;i<n;i++){const a=p[i*3],b=p[i*3+1],d=p[i*3+2],z=d*c-a*s,w=1-z/6;X[i]=(a*c+d*s)*fx/w;Y[i]=b*fy/w;Z[i]=z}
  let best=-9,r=null;for(let i=0;i<idx.length;i+=3){const a=idx[i],b=idx[i+1],d=idx[i+2],A=(X[b]-X[a])*(Y[d]-Y[a])-(X[d]-X[a])*(Y[b]-Y[a]);if(A<=0)continue;
   const w1=((X[b]-x)*(Y[d]-y)-(X[d]-x)*(Y[b]-y))/A,w2=((X[d]-x)*(Y[a]-y)-(X[a]-x)*(Y[d]-y))/A,w3=1-w1-w2;if(w1<0||w2<0||w3<0)continue;const z=w1*Z[a]+w2*Z[b]+w3*Z[d];if(z>best){best=z;r=[a,b,d,w1,w2,w3]}}
  if(!r)return null;let m=null,v=108;for(const k of M3){const f=field[k],q=f[r[0]]*r[3]+f[r[1]]*r[4]+f[r[2]]*r[5];if(q>v){v=q;m=k}}return m}
 function pick(e){const b=cv.getBoundingClientRect();for(const[dx,dy]of[[0,0],[-9,0],[9,0],[0,-9],[0,9],[-14,-14],[14,14],[14,-14],[-14,14]]){const m=hitAt((e.clientX-b.left+dx)/b.width*2-1,1-(e.clientY-b.top+dy)/b.height*2);if(m){onPick(m);return}}}
 let d0=null;
 cv.addEventListener('pointerdown',e=>{if(e.button)return;d0={x:e.clientX,y:e.clientY,l:e.clientX,m:false};goal=null;vel=0;try{cv.setPointerCapture(e.pointerId)}catch{}});
 cv.addEventListener('pointermove',e=>{if(!d0)return;if(!d0.m&&Math.hypot(e.clientX-d0.x,e.clientY-d0.y)>8)d0.m=true;if(d0.m){vel=(e.clientX-d0.l)*.011;yaw+=vel;d0.l=e.clientX;const v=vel;vel=0;ask();d0.v=v;d0.t=e.timeStamp}});
 cv.addEventListener('pointerup',e=>{if(!d0)return;const d=d0;d0=null;if(!d.m)pick(e);else if(!calm()&&e.timeStamp-d.t<60){vel=Math.max(-.12,Math.min(.12,d.v));ask()}});
 cv.addEventListener('pointercancel',()=>d0=null);
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:-.4,ArrowRight:.4}[e.key];if(k){e.preventDefault();turn((goal??yaw)+k)}});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true});
 cv.addEventListener('webglcontextrestored',()=>{dead=false;raf=0;init();ask()});
 const ro=new ResizeObserver(()=>{if(raf)cancelAnimationFrame(raf);render()});
 init();ro.observe(cv);
 return{select(m,look){sel=m;if(look)turn(VIEW3[m]);ask()},setWoman(w){sex=w?0:1;ask()},flip(){turn(Math.cos(goal??yaw)>=0?Math.PI-.3:.3)},redraw:ask};
}
