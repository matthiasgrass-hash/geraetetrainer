# Baut body3d.bin aus den CC0-Modelldaten von MakeHuman (siehe tools/README.md)
from base import *;import trimesh,gzip,sys
from look import render
used=np.unique(Q);NB=[set() for _ in V0]
for f in Q:
    for a,b in zip(f,np.roll(f,1)):
        if a!=b:NB[a].add(b);NB[b].add(a)
E_=np.array([(i,j) for i in used for j in NB[i]]);deg=np.bincount(E_[:,0],minlength=len(V0)).clip(1)
def smooth(V,mask,n):
    V=V.copy()
    for _ in range(n):
        A=np.zeros_like(V);np.add.at(A,E_[:,0],V[E_[:,1]]);A/=deg[:,None];V+=(mask*.6)[:,None]*(A-V)*(deg>1)[:,None]
    return V
F=np.vstack([Q[:,:3],Q[:,[0,2,3]]]);F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
nrm=lambda V:trimesh.Trimesh(V,F,process=False).vertex_normals
def sdf(P,poly):
    poly=np.array(poly,float);d=np.full(len(P),1e9);ins=np.zeros(len(P),bool);n=len(poly)
    for i in range(n):
        a,b=poly[i],poly[(i+1)%n];e=b-a;w=P-a;t=np.clip((w@e)/(e@e),0,1);d=np.minimum(d,np.linalg.norm(w-t[:,None]*e,axis=1))
        c=((a[1]>P[:,1])!=(b[1]>P[:,1]))
        with np.errstate(divide='ignore',invalid='ignore'):ins^=c&(P[:,0]<(b[0]-a[0])*(P[:,1]-a[1])/(b[1]-a[1])+a[0])
    return np.where(ins,d,-d)
g=lambda *a:np.clip(sum(np.clip(wt(chain(f'{a[0]}.{s}')),0,1) for s in'LR'),0,1)
ARM=g('upperarm01');FORE=g('lowerarm01')
def fields(V):
    N=nrm(V);P=np.c_[np.abs(V[:,0]),V[:,1]];nz=N[:,2];nx=N[:,0]*np.sign(V[:,0]);arm=(ARM-.45)*1.2;tor=-(ARM-.55)*1.2;Fr=lambda k=0:(nz+k)*.6;Bk=lambda k=0:(k-nz)*.6
    m=lambda *a:np.minimum.reduce(a);p=lambda s:sdf(P,s)
    return dict(
    brust=m(p([(.07,5.95),(.7,6.08),(1.4,6),(1.8,5.6),(1.65,5),(1.15,4.5),(.5,4.42),(.07,4.62)]),Fr(.1),tor+.12),
    schultern=m(p([(1.7,6.45),(2.2,6.45),(2.9,5.9),(2.9,5),(2.55,4.45),(2.25,4.85),(1.95,5.4),(1.7,5.9)]),(ARM-.2)*1.2),
    bizeps=m(p([(1.7,5.1),(2.2,4.8),(2.5,4.4),(2.95,4.3),(3.05,3.8),(2.7,3.4),(2.2,3.45),(1.8,4.2)]),Fr(0),arm),
    trizeps=m(p([(1.7,5.2),(2.25,4.85),(2.55,4.4),(3,4.35),(3.1,3.8),(2.75,3.4),(2.2,3.5),(1.8,4.3)]),Bk(0),arm),
    bauch=m(np.maximum(p([(-1,4.35),(.5,4.28),(.6,3.4),(.58,2.3),(.35,1.4),(-1,1.05)]),p([(.72,4.0),(1.6,3.75),(1.6,2.3),(.95,1.85),(.72,2.4)])),Fr(-.05),tor),
    lat=m(p([(1.75,5.3),(1.05,4.95),(.62,4.3),(.3,3.5),(.16,2.75),(.7,2.85),(1.6,3.2),(1.9,4.2),(1.95,4.9)]),Bk(.3),tor+.05),
    ruecken=m(p([(-1,7.2),(.3,7.1),(.62,6.6),(1.45,6.5),(1.6,6.1),(1,5.15),(.5,4.4),(.12,3.6),(-1,3.6)]),Bk(.25),tor),
    strecker=m(p([(-1,3.45),(.1,3.35),(.1,2.62),(.75,2.72),(.7,2.2),(.45,1.8),(-1,1.7)]),Bk(0),tor),
    po=m(p([(.06,1.55),(.5,1.75),(1.1,1.75),(1.5,1.35),(1.65,.7),(1.4,.3),(.8,.12),(.06,.2)]),Bk(0),tor),
    huefte=m(p([(.9,2.15),(1.6,2.15),(2.2,1.5),(2.3,.2),(1.85,-.1),(1.5,.5),(1.2,1.3)]),(nx-.5)*.8,tor),
    quads=m(p([(.75,.8),(1.1,1.05),(1.6,.95),(2.2,.1),(2.2,-2.4),(1.7,-2.72),(1.15,-2.6),(.88,-1.7),(.68,-.5)]),Fr(.1),tor),
    beinbeuger=m(p([(.1,0),(.8,-.05),(1.5,.12),(2.2,-.1),(2.2,-2.6),(1.6,-2.8),(1.1,-2.75),(.6,-1.4)]),Bk(-.05),tor),
    adduktoren=m(p([(0,.45),(.5,.62),(.62,-.4),(.84,-1.6),(1.02,-2.25),(.6,-2.3),(0,-.6)]),Fr(.35),tor),
    waden=m(p([(1,-3.4),(1.5,-3.3),(2.1,-3.4),(2.7,-4.4),(2.5,-5.4),(2.05,-6),(1.65,-5.9),(1,-5.2)]),Bk(.35)))
def cloth(V,sex):
    P=np.c_[np.abs(V[:,0]),V[:,1]];off=.5-ARM*1.2
    if sex=='female':
        shorts=sdf(P,[(-1,1.45),(3,1.55),(3,-1.25),(-1,-1.25)]);top=sdf(P,[(-1,2.95),(2,2.95),(1.75,3.9),(1.28,4.45),(1.12,5.6),(.72,5.6),(.62,4.75),(.3,4.5),(-1,4.42)])
        return np.minimum(np.maximum(shorts,top),off)
    return np.minimum(sdf(P,[(-1,1.95),(3,2),(3,-1.35),(-1,-1.35)]),off)
def ball(V,c,r):return np.exp(-((V-c)**2).sum(1)/r**2)
def ready(sex):
    V=build(sex);m=np.zeros(len(V));isu=np.isin(np.arange(len(V)),used)
    for s in(1,-1):
        c=isu&(V[:,0]*s>.4)&(V[:,0]*s<1.4)&(V[:,1]>(2.8 if sex=='female' else 4))&(V[:,1]<(4.2 if sex=='female' else 5))&(ARM<.3);i=np.where(c)[0][V[c,2].argmax()];m=np.maximum(m,1.6*ball(V,V[i],.3))
        e=joint(V,'eye.L' if s>0 else 'eye.R','head');m=np.maximum(m,ball(V,e,.24)*1.1)
    y=-.55 if sex=='female' else .5
    m=np.maximum(m,ball(V,np.array([0,y+.1,.35]),.45)*1.2)
    return smooth(V,np.clip(m,0,1),22)
def ao(V):
    m=trimesh.Trimesh(V,F,process=False);N=m.vertex_normals;r=np.random.default_rng(1);n=96;D=r.normal(size=(n,3));D/=np.linalg.norm(D,axis=1)[:,None];A=np.ones(len(V))
    acc=np.zeros(len(used));w=np.zeros(len(used))
    for d in D:
        c=N[used]@d;s=c>.05;hit=m.ray.intersects_any(V[used][s]+N[used][s]*.03,np.tile(d,(s.sum(),1)));acc[s]+=c[s]*(~hit);w[s]+=c[s]
    A[used]=acc/w.clip(1e-6);return A
def firm(V,C,sex):
    # Stoff spannt glatt über den Körper
    k=np.clip(C*2.5,0,1);V=smooth(V,k,14)
    if sex=='female':
        isu=np.isin(np.arange(len(V)),used);Nz=nrm(V)[:,2]
        for s in(1,-1):
            c=isu&(V[:,0]*s>.4)&(V[:,0]*s<1.4)&(V[:,1]>2.9)&(V[:,1]<4.2)&(ARM<.3);p=V[np.where(c)[0][V[c,2].argmax()]].copy()
            d=np.hypot(V[:,0]-p[0],V[:,1]-p[1]);fr=isu&(ARM<.3)&(Nz>.15);r=fr&(d>.34)&(d<.75)&(V[:,0]*s>.1)
            f=lambda M:np.c_[np.ones(len(M)),M[:,0]-p[0],M[:,1]-p[1],(M[:,0]-p[0])**2,(M[:,1]-p[1])**2,(M[:,0]-p[0])*(M[:,1]-p[1])]
            q=np.linalg.lstsq(f(V[r]),V[r,2],rcond=None)[0];w=np.clip((.6-d)/.3,0,1);w=w*w*(3-2*w)*fr;V[:,2]+=w*(f(V)@q-V[:,2])
        V=smooth(V,k*(V[:,1]>2.5),14)
    return V
# Vereinfachtes Skelett für die Bewegungen: jeder MakeHuman-Knochen zählt zum nächsten Vorfahren aus dieser Liste
BONES=['root','spine04','spine02','neck01','head']+[f'{b}.{s}' for s in'LR' for b in('upperarm01','upperarm02','lowerarm01','wrist')]+[f'{b}.{s}' for s in'LR' for b in('upperleg01','lowerleg01','foot')]
def skin():
    W=np.zeros((len(V0),len(BONES)))
    for b in B:
        a=b
        while a and a not in BONES:a=B[a]['parent']
        W[:,BONES.index(a or 'root')]+=wt([b])
    W/=W.sum(1).clip(1e-6)[:,None];W=smooth(W,np.ones(len(W)),6).clip(0)
    top=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,top,1);w/=w.sum(1).clip(1e-6)[:,None];return W,top,w
def joints(V,W):
    # Gelenk = Mitte des Rings, an dem zwei Knochen sich die Haut teilen
    out=[]
    for i,b in enumerate(BONES):
        a=B[b]['parent']
        while a and a not in BONES:a=B[a]['parent']
        k=(W[:,i]*W[:,BONES.index(a)] if a else ball(V,joint(V,'spine05','head'),1.2))[used];out.append((V[used]*k[:,None]).sum(0)/k.sum())
    return np.array(out)
male=ready('male');FL=fields(male);names=list(FL)
if __name__=='__main__':
    W,TOP,TW=skin();JO=[]
    out={};remap=np.zeros(len(V0),int);remap[used]=np.arange(len(used));blob=[]
    pal=np.array([[230,60,50],[250,160,40],[60,140,240],[40,190,120],[200,80,220],[60,200,220],[240,120,160],[150,110,60],[250,220,60],[120,220,80],[90,90,230],[230,90,120],[30,150,150],[170,60,60]],float)
    for sex in('female','male'):
        V=ready(sex) if sex=='female' else male.copy();C=cloth(V,sex);V=firm(V,C,sex);N=nrm(V);V=V+N*(np.clip(C*3,0,1)*.075)[:,None]
        for s,sg in(('L',1),('R',-1)):V=rot(V,f'upperleg01.{s}',np.clip(wt(chain(f'upperleg01.{s}')),0,1),-sg*4.5)
        A=ao(V);col=np.full((len(V),3),215.);col[C>0]=150
        for k,c in zip(names,pal):col[FL[k]>0]=c
        render(V,'m_'+sex+'.png',col*(.35+.65*A[:,None]))
        U=V[used];mid=[0,(U[:,1].max()+U[:,1].min())/2,0];U=U-mid;k=np.ptp(U[:,1])/2;U=U/k;J=(joints(V,W)-mid)/k;JO.append(np.round(J*30000).astype('<i2').tobytes());print(sex);[print(' ',b,np.round(j,3)) for b,j in zip(BONES,J)]
        blob+=[np.round(U*30000).astype('<i2').tobytes(),np.round(A[used]*255).clip(0,255).astype('u1').tobytes(),np.round(128+C[used]/k*900).clip(0,255).astype('u1').tobytes()]
    for n in names:blob.append(np.round(128+FL[n][used]/8.4*900).clip(0,255).astype('u1').tobytes())
    blob+=[TOP[used].astype('u1').tobytes(),np.round(TW[used]*255).astype('u1').tobytes()]
    qi=remap[Q].astype('<u2');data=np.array([len(used),len(Q)],'<u4').tobytes()+b''.join([blob[0],blob[3]]+JO+[qi.tobytes(),blob[1],blob[2],blob[4],blob[5]]+blob[6:])
    z=gzip.compress(data,9,mtime=0);open('body3d.bin','wb').write(z);print(names,len(data),len(z))
