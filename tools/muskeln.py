# Baut relief-*.webp: Muskelrelief für die Übungsfiguren (Normalen, Furchen, Muskelnummern) auf den UV-Flächen des MakeHuman-Modells
from make import *
from PIL import Image
from scipy.interpolate import PchipInterpolator
from scipy import ndimage as nd
S=int(sys.argv[1]) if len(sys.argv)>1 else 1024
G=['','brust','schultern','bizeps','trizeps','bauch','lat','ruecken','strecker','po','huefte','quads','beinbeuger','adduktoren','waden','sehne','haar']
VT=[];QT=[];grp=''
for l in open('base.obj'):
    if l.startswith('vt '):VT.append([float(x) for x in l.split()[1:3]])
    elif l.startswith('g '):grp=l[2:].strip()
    elif l.startswith('f ') and grp=='body':
        a=[int(x.split('/')[1])-1 for x in l.split()[1:]];QT.append(a if len(a)==4 else a+[a[2]])
VT=np.array(VT);QT=np.array(QT)
FQ=np.vstack([Q[:,:3],Q[:,[0,2,3]]]);FT=np.vstack([QT[:,:3],QT[:,[0,2,3]]]);ok=(FQ[:,0]!=FQ[:,1])&(FQ[:,1]!=FQ[:,2])&(FQ[:,0]!=FQ[:,2]);FQ=FQ[ok];FT=FT[ok]
# Texel -> Dreieck
tri=np.full((S,S),-1);bar=np.zeros((S,S,3))
for i,t in enumerate(FT):
    p=VT[t]*[S,-S]+[-.5,S-.5];lo=np.floor(p.min(0)).astype(int).clip(0,S-1);hi=np.ceil(p.max(0)).astype(int).clip(0,S-1)
    X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1));d=(p[1,1]-p[2,1])*(p[0,0]-p[2,0])+(p[2,0]-p[1,0])*(p[0,1]-p[2,1])
    if abs(d)<1e-9:continue
    a=((p[1,1]-p[2,1])*(X-p[2,0])+(p[2,0]-p[1,0])*(Y-p[2,1]))/d;b=((p[2,1]-p[0,1])*(X-p[2,0])+(p[0,0]-p[2,0])*(Y-p[2,1]))/d;c=1-a-b
    s=(a>=-.02)&(b>=-.02)&(c>=-.02);tri[Y[s],X[s]]=i;bar[Y[s],X[s]]=np.stack([a[s],b[s],c[s]],1).clip(0,1)
M=tri>=0;T=FQ[tri[M]];Bc=bar[M];Bc/=Bc.sum(1)[:,None];it=lambda A:(A[T]*Bc[...,None]).sum(1) if A.ndim>1 else (A[T]*Bc).sum(1)
V=male;mesh=trimesh.Trimesh(V,F,process=False);Nv=mesh.vertex_normals;leg=trimesh.Trimesh(V,F[ARM[F].max(1)<.35],process=False);armm=trimesh.Trimesh(V,F[ARM[F].min(1)>.05],process=False)
P=it(V);P[:,0]=np.abs(P[:,0]);Np=it(Nv);sx=np.sign(it(V)[:,0]);Np[:,0]*=np.where(sx==0,1,sx)
def ray(m,o,d):
    l,_,_=m.ray.intersects_location(np.array([o],float),np.array([d],float),multiple_hits=False)
    if not len(l):raise Exception(f'kein Treffer {o}')
    return l[0]
wh=lambda y:mesh if y>4.3 else leg
f=lambda x,y:ray(wh(y),(x,y,20),(0,0,-1));b=lambda x,y:ray(wh(y),(x,y,-20),(0,0,1))
def s(z,y):
    # unter der Achsel ist das Netz ausgeschnitten: dann etwas tiefer ansetzen
    for i in range(12):
        try:return ray(leg,(20,y-.06*i,z),(-1,0,0))
        except Exception:pass
    raise Exception(f'Seite {z} {y}')
A0,A1,A2=np.array([1.98,5.74,.21]),np.array([2.68,3.27,.19]),np.array([3.2,1.51,2.07]);L0,L1,L2=np.array([1.1,1.25,-.04]),np.array([1.48,-3.04,.31]),np.array([1.96,-7.46,.19])
def cyl(m,p,q,fw):
    ax=(q-p)/np.linalg.norm(q-p);e=np.array(fw,float);e-=ax*(e@ax);e/=np.linalg.norm(e);l=np.array([1.,0,0]);l-=ax*(l@ax)+e*(l@e);l/=np.linalg.norm(l)
    def g(t,a):
        a=np.radians(a);d=e*np.cos(a)+l*np.sin(a);o=p+(q-p)*t;h,_,_=m.ray.intersects_location(np.array([o]),np.array([d]),multiple_hits=False);return h[0]
    return g
a=cyl(armm,A0,A1,(0,0,1));r=cyl(armm,A1,A2,(0,1,0));l=cyl(leg,L0,L1,(0,0,1));k=cyl(leg,L1,L2,(0,0,1))
BU=[] # (Muskelname, Gruppe, Punkte, halbe Breite, Form)
def m(n,g,w,*L,p=.55):
    for pts in L:BU.append((n,g,pts,w*(1.22 if g!='sehne' else 1),p*.85))
ins=a(.24,-2)
m('pec','brust',.27,[f(.75,6.22),f(1.35,6.0),a(.2,25)],[f(.35,6.05),f(1.1,5.8),a(.2,10)],[f(.12,5.7),f(.95,5.6),f(1.75,5.6)],[f(.1,5.35),f(.95,5.35),f(1.7,5.5)],[f(.12,5.0),f(.9,5.05),f(1.62,5.42)],[f(.25,4.72),f(.95,4.78),f(1.55,5.3)],[f(.6,4.55),f(1.15,4.68),f(1.55,5.15)],p=.3)
m('dv','schultern',.27,[f(1.35,6.42),a(.1,20),a(.5,62)],[f(1.7,6.4),a(.08,48),a(.52,70)],p=.45)
m('dm','schultern',.27,[b(1.95,6.35),a(.12,80),a(.54,78)],[b(1.9,6.3),a(.12,108),a(.54,84)],p=.45)
m('dh','schultern',.27,[b(1.7,6.15),a(.1,138),a(.52,92)],[b(1.4,6.05),a(.12,165),a(.5,100)],p=.45)
m('b1','bizeps',.3,[a(.22,6),a(.55,16),a(.97,0)],p=.75);m('b2','bizeps',.3,[a(.25,-42),a(.55,-34),a(.97,-12)],p=.75)
m('br','',.2,[a(.5,66),a(.72,52),a(1,30)])
m('t1','trizeps',.36,[a(.2,140),a(.45,122),a(.8,140)],p=.7);m('t2','trizeps',.36,[a(.12,-168),a(.45,-152),a(.8,-170)],p=.7);m('t3','trizeps',.2,[a(.55,-100),a(.75,-112),a(.95,-130)]);m('t3','trizeps',.16,[a(.6,98),a(.8,105),a(.96,120)]);m('ts','sehne',.2,[a(.52,170),a(.8,172),a(.98,175)],p=.3)
m('brr','',.25,[a(.8,72),r(.15,50),r(.62,25)],p=.6);m('ex1','',.2,[r(.02,85),r(.35,85),r(.8,60)]);m('ex2','',.2,[r(.05,120),r(.35,118),r(.85,95)]);m('ex3','',.2,[r(.08,160),r(.4,155),r(.85,130)]);m('fl1','',.22,[r(.08,-25),r(.35,-25),r(.8,-20)]);m('fl2','',.22,[r(.08,-70),r(.35,-65),r(.8,-60)]);m('fl3','',.22,[r(.08,-120),r(.38,-115),r(.85,-110)]);m('fl4','',.2,[r(.1,-160),r(.4,-160),r(.85,-155)])
for i,(y,h,w)in enumerate([(4.12,.24,.34),(3.55,.23,.34),(2.98,.24,.33)]):m(f'a{i}','bauch',w,[f(.36,y+h),f(.35,y),f(.34,y-h)],p=.22)
m('a4','bauch',.32,[f(.33,2.68),f(.31,2.1),f(.14,1.2)],p=.4)
m('ob','bauch',.25,[s(.55,4.12),f(1.12,3.75),f(.8,3.45)],[s(.35,3.78),f(1.2,3.3),f(.82,2.95)],[s(.15,3.4),s(.75,2.85),f(.85,2.45)],[s(-.05,3.0),s(.6,2.45),f(.85,2.0)],[s(-.1,2.6),s(.5,2.2),f(1.05,1.75)],p=.35)
for i in range(4):m(f's{i}','',.17,[s(.1-.02*i,5.0-.42*i),s(.5,4.86-.42*i),s(.86-.06*i,4.62-.4*i)],p=.5)
m('la','lat',.27,[b(1.72,5.12),b(1.2,4.85),b(.6,4.45)],[b(1.75,5.02),b(1.2,4.5),b(.42,3.95)],[s(-.28,4.85),b(1.25,4.15),b(.3,3.4)],[s(-.2,4.7),b(1.3,3.8),b(.35,2.9)],[s(-.1,4.5),s(-.25,3.75),b(.6,2.7)],[s(0,4.35),s(-.05,3.6),b(1.0,2.75)],p=.3)
m('tr1','ruecken',.24,[b(.15,7.5),b(.6,6.85),b(1.5,6.42)],[b(.1,7.0),b(.6,6.6),b(1.6,6.3)],[f(.62,7.0),f(.85,6.68),f(1.5,6.5)],p=.35);m('tr2','ruecken',.22,[b(.06,6.55),b(.8,6.32),b(1.5,6.2)],[b(.06,6.15),b(.7,6.05),b(1.3,6.08)],p=.3)
m('tr3','ruecken',.22,[b(.06,5.75),b(.6,5.8),b(1.1,5.95)],[b(.06,5.3),b(.5,5.5),b(.95,5.85)],[b(.06,4.85),b(.4,5.15),b(.8,5.7)],[b(.05,4.35),b(.25,4.75),b(.6,5.4)],p=.3)
m('inf','ruecken',.24,[b(1.0,5.6),b(1.4,5.72),b(1.8,5.85)],[b(.92,5.3),b(1.35,5.48),b(1.8,5.72)],p=.4);m('tm','ruecken',.2,[b(.95,4.98),b(1.35,5.14),b(1.75,5.38)],p=.5)
m('es1','strecker',.22,[b(.2,3.9),b(.24,2.9),b(.15,1.85)],p=.35);m('es2','strecker',.2,[b(.55,3.3),b(.55,2.7),b(.38,1.95)],p=.4)
m('gx','po',.33,[b(.4,2.1),b(1.0,1.7),s(-.2,.85)],[b(.2,1.75),b(.85,1.3),s(-.22,.45)],[b(.14,1.4),b(.75,.9),l(.33,128)],[b(.13,1.05),b(.65,.6),l(.4,140)],[b(.14,.75),b(.55,.35),l(.36,162)],p=.3)
m('gm','huefte',.27,[s(-.3,2.25),s(-.12,1.6),s(.05,.7)],[s(.05,2.35),s(.05,1.6),s(.1,.7)],p=.4);m('tfl','huefte',.25,[f(1.35,2.1),s(.55,1.3),s(.35,.2)],p=.55)
m('it','sehne',.15,[s(.18,.2),l(.55,98),l(1.0,85)],p=.2)
m('rf','quads',.36,[l(.03,12),l(.45,8),l(.86,2)],p=.65);m('vl','quads',.4,[l(.18,62),l(.52,58),l(.93,34)],p=.6);m('vm','quads',.36,[l(.42,-42),l(.78,-46),l(.98,-26)],p=.7);m('qs','sehne',.2,[l(.84,2),l(.97,2),k(.07,2)],p=.3)
m('sa','',.14,[f(1.25,1.95),l(.28,-34),l(.62,-78),k(.05,-85)],p=.25)
m('ad','adduktoren',.3,[f(.35,.95),l(.32,-52),l(.52,-66)],[l(.2,-82),l(.38,-84),l(.68,-88)],[l(.25,-112),l(.45,-112),l(.95,-104)],p=.5)
m('bf','beinbeuger',.34,[l(.27,152),l(.6,146),l(1.02,112)],p=.5);m('vlb','beinbeuger',.2,[l(.55,122),l(.75,118),l(.98,104)]);m('st','beinbeuger',.32,[l(.27,-172),l(.6,-172),l(1.02,-126)],p=.5);m('sm','beinbeuger',.26,[l(.42,-140),l(.7,-142),l(1.0,-116)],p=.55)
m('gc1','waden',.42,[k(-.02,-158),k(.2,-142),k(.46,-160)],p=.6);m('gc2','waden',.4,[k(-.02,158),k(.19,142),k(.42,160)],p=.6);m('so','waden',.22,[k(.2,102),k(.42,112),k(.68,150)],[k(.25,-98),k(.45,-106),k(.7,-150)]);m('ac','sehne',.17,[k(.48,180),k(.75,180),k(.97,180)],p=.12)
m('ta','',.24,[k(.05,34),k(.3,28),k(.8,2)],p=.55);m('pe','',.2,[k(.06,78),k(.35,76),k(.85,92)],p=.45)
m('scm','',.17,[s(.12,7.45),f(.42,6.95),f(.12,6.45)],p=.35)
names=sorted({x[0] for x in BU});n=len(P);v1=np.full(n,-9.);v2=v1.copy();w1=np.full(n,-9.);who=np.zeros(n,int);gid=np.zeros(n,int);fib=np.zeros(n);tt=np.zeros(n);tree=mesh.nearest
import scipy.spatial as sp
kd=sp.cKDTree(V[used])
for bi_,(nm,g_,pts,w,pw) in enumerate(BU):
    pts=np.array(pts);c=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))];c/=c[-1];C=PchipInterpolator(c,pts)(np.linspace(0,1,28))
    C=np.array([trimesh.proximity.closest_point(mesh,C)[0]][0]);nn=Nv[used][kd.query(C)[1]]
    lo,hi=C.min(0)-w-.05,C.max(0)+w+.05;I=np.where(((P>lo)&(P<hi)).all(1))[0]
    D=np.linalg.norm(P[I,None]-C[None],axis=2)
    # auf die Strecke genau
    j=D.argmin(1);best=np.full(len(I),9.);tb=np.zeros(len(I));q=np.zeros((len(I),3))
    for o in(-1,0):
        j0=(j+o).clip(0,26);A_=C[j0];e=C[j0+1]-A_;u=(((P[I]-A_)*e).sum(1)/(e*e).sum(1).clip(1e-9)).clip(0,1);qq=A_+u[:,None]*e;d=np.linalg.norm(P[I]-qq,axis=1);z=d<best;best[z]=d[z];tb[z]=((j0+u)/27)[z];q[z]=qq[z]
    wd=w*np.sin(np.pi*tb.clip(.012,.988))**pw;val=1-best/wd;ax=np.gradient(C,axis=0)[(tb*27).astype(int)];side=np.cross(ax,Np[I]);side/=np.linalg.norm(side,axis=1)[:,None].clip(1e-6);off=((P[I]-q)*side).sum(1)
    good=(Np[I]*nn[(tb*27).round().astype(int)]).sum(1)>.05;val=np.where(good,val,-9)
    k_=names.index(nm)+1;same=who[I]==k_
    # v1 bester, w1 bester eines anderen Muskels, v2 zweitbester überhaupt
    up=val>v1[I];o1=v1[I].copy();ow=w1[I].copy()
    v2[I]=np.where(up,o1,np.maximum(v2[I],val));w1[I]=np.where(up,np.where(same,ow,o1),np.where(same,ow,np.maximum(ow,val)))
    U=I[up];v1[U]=val[up];who[U]=k_;gid[U]=G.index(g_);fib[U]=off[up]+bi_*.37;tt[U]=tb[up]
inside=v1>0;c_=(v1*1.9).clip(0,1);h=.72*np.sqrt(c_*(2-c_))+.28*np.sqrt(v1.clip(0,1)*(2-v1.clip(0,1)))
rng=np.random.default_rng(4);noise=nd.gaussian_filter1d(rng.normal(size=4096),1.6);noise/=noise.std()
st=noise[((fib+40)*62).astype(int)%4096]*.6+noise[((fib+40)*25+900).astype(int)%4096]*.5
gap=np.where(inside,v1-np.maximum(w1,0),0) # Abstand zur Grenze zum Nachbarmuskel
sub=np.where(inside,v1-np.maximum(v2,0),0)
edge=np.exp(-(gap/.2)**2)*inside;fine=np.exp(-(sub/.13)**2)*inside
ends=np.clip(np.minimum(tt,1-tt)/.12,0,1)
tend=(gid==15)&inside
rel=np.where(inside,h*(1-.75*edge)*(1-.16*fine)+.035*st*np.clip(v1*3,0,1)*(~tend),0)
rel=np.where(tend,.25+.1*h,rel)
# Sehnen und Furchen als Helligkeit
lum=np.where(inside,1-.62*edge-.15*fine+.05*st*(~tend)+.1*(1-ends)*(1-edge),.9);lum=np.where(tend,1.05-.35*edge,lum)
def grid(x,fill=0):
    g=np.full((S,S)+x.shape[1:],fill,float);g[M]=x;return g
i_=nd.distance_transform_edt(~M,return_distances=False,return_indices=True);ext=lambda g:g[i_[0],i_[1]]
R=ext(grid(rel));R=nd.gaussian_filter(R,S/1024*.9);Lu=nd.gaussian_filter(ext(grid(lum)),S/1024*.45);IDg=ext(grid(np.where(inside,gid,0).astype(float))).round().astype('u1')
out={}
for sex,amp in(('female',.075),('male',.15)):
    if sex=='male':X=male.copy()
    else:X=ready('female')
    C=cloth(X,sex);X=firm(X,C,sex);Nn=nrm(X);X=X+Nn*(np.clip(C*3,0,1)*.075)[:,None]
    for s_,sg in(('L',1),('R',-1)):X=rot(X,f'upperleg01.{s_}',np.clip(wt(chain(f'upperleg01.{s_}')),0,1),-sg*4.5)
    Nn=nrm(X);np.save(sex+'_x.npy',X)
    cl=np.clip(it(C)*7,0,1);q=it(X);nq=it(Nn);nq/=np.linalg.norm(nq,axis=1)[:,None]
    # Relief unter Stoff schwächer; Gradient der Höhe auf der Fläche
    H=ext(grid(rel*(1-cl*np.where((sex=='female')&(q[:,1]>2.5),1,.4))));H=nd.gaussian_filter(H,S/1024*.9);PG=ext(grid(q));gy,gx=np.gradient(H);py=np.gradient(PG,axis=0);px=np.gradient(PG,axis=1)
    er=nd.binary_erosion(M,iterations=2);gx,gy,px,py=[z[M] for z in(gx,gy,px,py)]
    E=(px*px).sum(1);F_=(px*py).sum(1);G_=(py*py).sum(1);det=(E*G_-F_*F_).clip(1e-12);g=px*((G_*gx-F_*gy)/det)[:,None]+py*((E*gy-F_*gx)/det)[:,None]
    g*=er[M][:,None];ln=np.linalg.norm(g,axis=1)[:,None];g=g/np.maximum(1,ln*amp/1.1)
    nn=nq-g*amp;nn/=np.linalg.norm(nn,axis=1)[:,None]
    out[sex]=ext(grid(nn*.5+.5));Image.fromarray((out[sex]*255).round().astype('u1')).save(f'relief-{sex}.webp',quality=82,method=6)
Image.fromarray((Lu*225).clip(0,255).astype('u1')).save('relief-lum.webp',quality=80,method=6)
Image.fromarray(np.where(ext(grid(inside*1.))>.5,IDg,0).astype('u1')).save('relief-id.png',optimize=True)
np.savez('uv.npz',VT=VT,QT=QT)
# relief3d.bin: Eckpunkte an den UV-Nähten verdoppelt. Kopf: Anzahl Punkte, Anzahl Vierecke; dann Punktnummer in body3d.bin, uv, Vierecke
import gzip
re_=np.zeros(len(V0),int);re_[used]=np.arange(len(used));pa=np.stack([re_[Q].ravel(),QT.ravel()],1);uq,inv=np.unique(pa,axis=0,return_inverse=True);inv=inv.ravel()
d_=np.array([len(uq),len(Q)],'<u4').tobytes()+uq[:,0].astype('<u2').tobytes()+(VT[uq[:,1]]*[1,-1]+[0,1]).__mul__(65535).round().clip(0,65535).astype('<u2').tobytes()+inv.astype('<u2').tobytes()
open('relief3d.bin','wb').write(gzip.compress(d_,9,mtime=0));print('Punkte',len(uq))
for sex in('female','male'):
    X=np.load(sex+'_x.npy');U=X[used];mid=(U[:,1].max()+U[:,1].min())/2;kk=np.ptp(U[:,1])/2;e_=(joint(X,'eye.L','head')-[0,mid,0])/kk;print(sex,'Auge',e_.round(4))
