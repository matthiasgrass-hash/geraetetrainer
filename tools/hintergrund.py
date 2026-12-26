import numpy as np
from PIL import Image,ImageFilter
W,H=1080,2160;rng=np.random.default_rng(7);O='/home/user/geraetetrainer/bg/'
import os;os.makedirs(O,exist_ok=True)
Y,X=np.mgrid[0:H,0:W].astype(np.float32);u=X/W;v=Y/W  # v bis 2
hx=lambda s:np.array([int(s[i:i+2],16)for i in(1,3,5)],np.float32)
def save(a,n,q=72,g=1.6):
    a=a+rng.normal(0,g,(H,W,1));im=Image.fromarray(np.clip(a,0,255).astype(np.uint8));im.save(O+n+'.webp',quality=q,method=6)
    im.resize((216,432),Image.LANCZOS).crop((0,60,216,330)).save(O+n+'-k.webp',quality=78,method=6)
# Fotos teilen, vergrößern, feines Korn
for n in('see','zen'):
    im=Image.open(f'bg/{n}.png').convert('RGB');w,h=im.size
    for k,m in enumerate('mf'):
        gain=1.15 if n=='zen' and m=='m' else 1;c=im.crop((k*w//2+(4 if k else 0),0,(k+1)*w//2-(0 if k else 4),h)).resize((W,H),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,60,2));A=np.asarray(c,np.float32)*gain;A=np.where(A>95,95+(A-95)*.25,A) if gain>1 else A;save(A,f'{n}-{m}',70 if n=='see' else 42,1.6 if n=='see' else 0)
def blobs(base,L):
    a=np.zeros((H,W,3),np.float32)+base
    for x,y,r,c,s in L:
        g=np.exp(-((u-x)**2+(v-y)**2)/(r*r))[...,None]*s;a=a*(1-g)+hx(c)*g
    return a
# Lichtpunkte
def bokeh(n,base,glow,cols,al,add):
    a=blobs(hx(base),glow);r2=np.random.default_rng(11)
    for i in range(34):
        x,y=r2.uniform(-.05,1.05),r2.uniform(0,2);R=r2.choice([.035,.06,.09,.14,.19],p=[.25,.25,.25,.15,.1]);d=np.hypot(u-x,v-y);soft=.006+.05*R*r2.uniform(.3,2)
        m=1/(1+np.exp((d-R)/soft));m=m*(.62+.38*np.clip(d/R,0,1)**5)*r2.uniform(.25,1)*al;c=hx(cols[r2.integers(len(cols))])
        a=a+m[...,None]*c*.9 if add else a*(1-m[...,None])+c*m[...,None]
    save(a,n)
bokeh('licht-m','#0a1020',[(.2,.3,.6,'#1a3f7a',.8),(.9,1.1,.6,'#3a2a86',.7),(.2,1.8,.5,'#0e4a78',.6)],['#2f8fff','#6a5cff','#38c8ff','#9a7bff','#ffb46a'],.34,True)
bokeh('licht-f','#f6eef8',[(.2,.3,.6,'#e3cfee',.8),(.9,1.1,.6,'#f3d6e4',.7),(.2,1.8,.5,'#dccbec',.6)],['#ffffff','#e7b9d8','#cdb4e8','#f7cfd9','#fff3e6'],.62,False)
# Riffelglas: jede Rippe ist eine kleine Linse vor einem unscharfen Farbfeld
def riffel(n,base,L,hi,lo):
    B=blobs(hx(base),L);rib=W/20;k=np.floor(X/rib);t=(X/rib-k)*2-1
    sx=np.clip((k+.5)*rib+t*rib*3.4,0,W-1).astype(int);sy=np.clip(Y+t*46*np.sin(k*1.7),0,H-1).astype(int);a=B[sy,sx]
    a=a*(1-.34*np.abs(t)[...,None]**3*lo)+hi*np.exp(-((t+.55)/.13)**2)[...,None]
    save(a,n,68)
riffel('glas-m','#0b151d',[(.25,.35,.42,'#1f6fb4',.95),(.8,.75,.34,'#0f3f66',.9),(.55,1.2,.26,'#d08a4a',.75),(.3,1.45,.3,'#2a4fa8',.85),(.85,1.8,.4,'#13587c',.8),(.7,.15,.2,'#7fc4ea',.6)],15,1)
riffel('glas-f','#f4ecf6',[(.25,.35,.42,'#d5bce6',.9),(.8,.75,.34,'#f3cfe0',.9),(.55,1.2,.26,'#c78fbd',.6),(.3,1.45,.3,'#e0cdf0',.9),(.85,1.8,.4,'#f0d9e6',.8),(.7,.15,.2,'#ffffff',.8)],16,.35)
# Punktekugel
def kugel(n,base,L,c1,c2,sg):
    a=blobs(hx(base),L);m=np.zeros((H,W),np.float32);cx,cy,R=.56*W,.92*W,.47*W;tl=.42
    for i,la in enumerate(np.linspace(-np.pi/2,np.pi/2,37)[1:-1]):
        N=max(6,int(92*np.cos(la)))
        for j in range(N):
            lo=2*np.pi*(j+.5*(i%2))/N;x,y,z=np.cos(la)*np.sin(lo),np.sin(la),np.cos(la)*np.cos(lo);y,z=y*np.cos(tl)-z*np.sin(tl),y*np.sin(tl)+z*np.cos(tl)
            px,py=cx+R*x,cy-R*y;s=1.3+2.3*(z+1)/2+.8*max(0,z);al=1.25*(.12+.88*((z+1)/2)**2)*(.35+.65*max(0,(-x*.45+y*.6+z*.65)));r=int(s*3)+2;x0,y0=int(px),int(py)
            if x0-r<0 or x0+r>=W or y0-r<0 or y0+r>=H:continue
            yy,xx=np.mgrid[y0-r:y0+r+1,x0-r:x0+r+1];g=al/(1+np.exp((np.hypot(xx-px,yy-py)-s)/.6));m[y0-r:y0+r+1,x0-r:x0+r+1]=np.maximum(m[y0-r:y0+r+1,x0-r:x0+r+1],g)
    f=np.clip((Y-(cy-R))/(2*R),0,1)[...,None];c=hx(c1)*(1-f)+hx(c2)*f;a=a*(1-m[...,None])+c*m[...,None];save(a,n,76,1.2)
kugel('kugel-m','#090e14',[(.56,.92,.62,'#12304a',.9),(.1,.1,.5,'#16364c',.7),(.9,1.95,.5,'#0f2548',.7)],'#a9e4ff','#3f8cff',1)
kugel('kugel-f','#faf5fb',[(.56,.92,.62,'#eadcf1',.9),(.1,.1,.5,'#efdfee',.7),(.9,1.95,.5,'#e6daf2',.7)],'#93336f','#9a7fc4',1)
