"""Baut gustav3d.bin: Gorilla Gustav als glatte Körperform mit 19 Gelenken (numpy, scikit-image, scipy, fast-simplification).
Aufruf: python tools/gustav.py   Das Fell, Zähne, Gürtel und Ketten erzeugt animals.js erst in der App."""
import gzip,os
import fast_simplification
import numpy as np,json
from skimage.measure import marching_cubes
h=.021;lo=np.array([-2.,-.06,-.95]);n=(np.array([4.,3.95,2.15])/h).astype(int)
ax=[lo[i]+h*np.arange(n[i]) for i in range(3)]
# nur x>=0 rechnen und spiegeln
hx=np.arange(0,2.0,h).astype('f4');X,Y,Z=np.meshgrid(hx,ax[1].astype('f4'),ax[2].astype('f4'),indexing='ij')
def ell(c,r,rz=0,rx=0,m=True):
    x,y,z=X-c[0],Y-c[1],Z-c[2]
    if rz:a=np.float32(rz);x,y=x*np.cos(a)+y*np.sin(a),-x*np.sin(a)+y*np.cos(a)
    if rx:a=np.float32(rx);y,z=y*np.cos(a)+z*np.sin(a),-y*np.sin(a)+z*np.cos(a)
    k=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2);g=np.sqrt((x/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2)+1e-6
    return k*(k-1)/g
def cap(a,b,r1,r2):
    a,b=np.array(a,'f4'),np.array(b,'f4');d=b-a;t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/(d@d),0,1)
    return np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(r1+(r2-r1)*t)
def u(a,b,k):q=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-q)+a*q-k*q*(1-q)
def sub(a,b,k):q=np.clip(.5-.5*(a+b)/k,0,1);return a*(1-q)-b*q+k*q*(1-q)
def U(L,k):
    d=L[0]
    for e in L[1:]:d=u(d,e,k)
    return d
body=U([ell((0,2.1,-.12),(.74,.66,.5)),ell((.5,1.95,-.12),(.42,.62,.38),.25),ell((0,1.45,.0),(.52,.55,.42)),ell((0,1.05,-.02),(.5,.36,.4)),cap((0,2.85,-.12),(.78,2.66,-.1),.3,.26),cap((0,2.6,.05),(0,3.02,.24),.42,.34)],.16)
body=u(body,ell((.36,2.31,.27),(.42,.25,.19),.16),.07)
for i,y in enumerate((1.84,1.62,1.41,1.21)):body=u(body,ell((.15,y,.375-.012*i),(.155,.108,.085)),.05)
for i in range(4):body=u(body,ell((.47,1.92-.15*i,.27-.02*i),(.17,.05,.12),.5),.04)
arm=U([ell((1.0,2.5,-.04),(.42,.42,.4),.3),cap((1.05,2.4,0),(1.5,1.78,.06),.27,.23)],.1)
arm=u(arm,ell((1.27,2.12,.2),(.2,.34,.19),.6),.045);arm=u(arm,ell((1.42,2.12,-.14),(.2,.36,.2),.6),.05)
fore=u(cap((1.5,1.76,.06),(1.36,1.16,.5),.25,.17),ell((1.57,1.56,.22),(.23,.36,.24),0,-.55),.08);fore=u(fore,ell((1.4,1.52,.3),(.19,.32,.19),0,-.6),.05)
arm=u(arm,fore,.06);body=u(body,arm,.09)
leg=U([cap((.4,1.05,-.02),(.74,.62,.16),.36,.27),cap((.74,.62,.16),(.74,.2,-.02),.25,.17),ell((.8,.45,-.06),(.2,.26,.2))],.08);leg=u(leg,ell((.62,.86,.22),(.25,.3,.18),.6),.05);body=u(body,leg,.09)
# Fäuste und Füße
hand=ell((1.33,.98,.64),(.22,.21,.2));
for k in range(4):
    x=1.18+.1*k;hand=u(hand,cap((x,1.06-.01*k,.79),(x,.88,.84),.066,.062),.018);hand=u(hand,cap((x,.88,.84),(x,.85,.68),.06,.055),.018)
hand=u(hand,cap((1.13,1.0,.62),(1.2,.96,.87),.07,.06),.025)
foot=ell((.8,.12,.14),(.22,.13,.34));
for k in range(4):foot=u(foot,cap((.7+.105*k,.1,.38-.02*k),(.71+.115*k,.07,.53-.045*k),.068,.055),.02)
foot=u(foot,cap((.62,.1,.2),(.53,.07,.38),.075,.065),.03);foot=np.maximum(foot,-(Y+.0))
body=u(u(body,hand,.05),foot,.06)
# Kopf
head=U([ell((0,3.2,.28),(.36,.34,.4)),ell((0,3.46,.12),(.15,.26,.34),0,.35),ell((.24,3.0,.36),(.17,.26,.26))],.1)
face=cap((0,3.225,.675),(.25,3.275,.575),.088,.085);face=u(face,ell((.24,3.04,.56),(.12,.12,.13)),.06);face=u(face,ell((0,3.1,.6),(.14,.2,.16)),.06)
face=u(face,ell((0,2.97,.74),(.235,.125,.19)),.05);face=u(face,ell((.065,3.04,.86),(.085,.066,.07)),.025);face=u(face,cap((.03,3.12,.78),(.17,3.02,.8),.03,.03),.03)
face=u(face,cap((.235,2.76,.3),(.1,2.47,.72),.1,.095),.06);face=u(face,ell((0,2.45,.72),(.19,.1,.13)),.05)
head=u(head,face,.06)
head=sub(head,ell((0,2.705,.8),(.175,.165,.36)),.03);head=sub(head,ell((.062,3.035,.925),(.03,.024,.04)),.02);head=sub(head,ell((.135,3.155,.7),(.078,.05,.07),-.15),.035)
head=u(head,ell((.375,3.1,.2),(.05,.09,.07)),.03)
d=u(body,head,.05)
d=np.concatenate([d[:0:-1],d],0);v,f,_,_=marching_cubes(d,0);v=v*h+np.array([-(len(hx)-1)*h,lo[1],lo[2]])
v,f=fast_simplification.simplify(v.astype('f4'),f.astype('i4'),target_reduction=.83)
v=v.astype('f8')
# Normalen, AO grob über Glättung des Feldes
from scipy.ndimage import gaussian_filter as gf,map_coordinates as mc
G=np.gradient(gf(d,.8));q=((v-np.array([-(len(hx)-1)*h,lo[1],lo[2]]))/h).T;N=np.stack([mc(g,q,order=1) for g in G],1);N/=np.linalg.norm(N,axis=1)[:,None]
ao=sum(np.clip(mc(d,((v+N*s-np.array([-(len(hx)-1)*h,lo[1],lo[2]]))/h).T,order=1,mode='nearest')/s,0,1)*w for s,w in((.05,.3),(.12,.4),(.28,.3)))
x,y,z=np.abs(v[:,0]),v[:,1],v[:,2]
ss=lambda a,b,t:(lambda t:t*t*(3-2*t))(np.clip((t-a)/(b-a),0,1))
front=ss(.12,.4,N[:,2])*ss(.0,.12,z)
chest=front*ss(.72,.6,x)*ss(2.62,2.5,y)*ss(1.98,2.06,y)
belly=front*ss(.36,.27,x)*ss(1.08,1.2,y)*ss(2.1,1.98,y)
fc=ss(.4,.52,z)*ss(.33,.27,x)*ss(2.32,2.4,y)*ss(3.4,3.34,y)*ss(.6,.4,(y<2.42)*1.)*1.
hands=ss(1.2,1.12,y+.25*(z-.55)*-1)*(x>.95)*ss(.42,.5,z);feet=ss(.24,.17,y)*(z>-.1)
ear=(np.hypot((x-.39)/.06,(y-3.1)/.1)<1)*(z>.12)*(x>.36)
skin=np.clip(np.maximum.reduce([chest,belly,fc,hands,feet,ear*1.]),0,1)
silver=ss(.1,-.25,N[:,2])*ss(1.2,1.5,y)*ss(2.7,2.4,y)

# Gelenke in derselben Reihenfolge wie bei der Hauptfigur
L=[(1.0,2.5,-.04),(1.25,2.14,.01),(1.5,1.77,.06),(1.37,1.2,.47)];B=[(.4,1.05,-.02),(.74,.62,.16),(.74,.2,-.02)];m=lambda a:[(-p[0],)+tuple(p[1:]) for p in a]
J=np.array([(0,1.05,-.02),(0,1.45,-.02),(0,2.0,-.08),(0,2.7,.05),(0,2.95,.2)]+L+m(L)+B+m(B))
seg=lambda a,b,r:(lambda a,b:np.linalg.norm(v-a-np.clip(((v-a)@(b-a))/max(1e-9,(b-a)@(b-a)),0,1)[:,None]*(b-a),axis=1)-r)(np.array(a,float),np.array(b,float))
D=np.full((len(v),19),9.);X=v[:,0]
D[:,0]=seg((-.2,1.0,0),(.2,1.0,0),.42);D[:,1]=seg((0,1.3,0),(0,1.6,0),.5);D[:,2]=np.minimum(seg((-.55,2.2,-.05),(.55,2.2,-.05),.5),seg((-.45,2.55,-.1),(.45,2.55,-.1),.36));D[:,3]=seg((0,2.65,.0),(0,2.85,.1),.4);D[:,4]=np.minimum(seg((0,3.2,.28),(0,3.0,.5),.38),seg((0,2.9,.6),(0,2.45,.72),.24))
for o,sg in((5,1),(9,-1)):
    p=lambda q:(sg*q[0],q[1],q[2])
    D[:,o]=seg(p((1.02,2.48,-.04)),p((1.17,2.26,0)),.4);D[:,o+1]=seg(p((1.28,2.1,.02)),p((1.45,1.85,.05)),.3);D[:,o+2]=seg(p((1.55,1.68,.12)),p((1.4,1.3,.42)),.25);D[:,o+3]=seg(p((1.35,1.08,.56)),p((1.33,.9,.72)),.24)
    D[:,o:o+4][X*sg<.72]=9;D[:,o+1:o+4][X*sg<.95]=9
for o,sg in((13,1),(16,-1)):
    p=lambda q:(sg*q[0],q[1],q[2])
    D[:,o]=seg(p((.45,.98,0)),p((.7,.68,.14)),.32);D[:,o+1]=seg(p((.75,.55,.13)),p((.75,.28,0)),.23);D[:,o+2]=seg(p((.78,.1,-.05)),p((.8,.08,.5)),.16)
    D[:,o:o+3][(X*sg<.02)|(v[:,1]>1.5)|((np.abs(X)>1.06)&(v[:,1]>.6))]=9
D[:,:3][np.abs(X)>1.15]=9
D[:,:13][v[:,1]<.55]=9
W=np.exp(-np.clip(D,-.3,None)/.07);W/=W.sum(1)[:,None]
bi=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,bi,1);w/=w.sum(1)[:,None];w=np.round(w*255).clip(0,255)
u8=lambda a:np.round(np.clip(a,0,1)*255).astype('u1').tobytes()
raw=np.array([len(v),len(f)],'<u4').tobytes()+np.round(J*8000).astype('<i2').tobytes()+np.round(v*8000).astype('<i2').tobytes()+f.astype('<u2').tobytes()+u8(ao)+u8(skin)+u8(silver)+bi.astype('u1').tobytes()+w.astype('u1').tobytes()
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','gustav3d.bin');open(out,'wb').write(gzip.compress(raw,9,mtime=0));print(len(v),'Punkte',len(f),'Dreiecke',os.path.getsize(out),'Bytes')
