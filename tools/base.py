import numpy as np,json
def load():
    V=[];F=[];g=''
    for l in open('base.obj'):
        if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '):g=l[2:].strip()
        elif l.startswith('f ') and g=='body':F.append([int(x.split('/')[0])-1 for x in l.split()[1:]])
    return np.array(V),np.array([f if len(f)==4 else f+[f[2]] for f in F])
V0,Q=load()
def target(n):
    D=np.zeros_like(V0)
    for l in open(n+'.target'):
        if l[0]!='#' and l.strip():
            a=l.split();D[int(a[0])]=[float(x) for x in a[1:4]]
    return D
SK=json.load(open('default.mhskel'));B=SK['bones'];W0=json.load(open('default_weights.mhw'))['weights']
def wt(names):
    w=np.zeros(len(V0))
    for n in names:
        for i,x in W0.get(n,[]):w[i]+=x
    return w
kids={}
for k,b in B.items():kids.setdefault(b['parent'],[]).append(k)
def chain(n):return [n]+[c for k in kids.get(n,[]) for c in chain(k)]
def joint(V,b,e):return V[SK['joints'][B[b][e]]].mean(0)
def rot(V,b,w,deg):
    p=joint(V,b,'head');a=np.radians(deg);R=np.array([[np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1]])
    # Winkel gewichtet statt linear mischen, damit die Schulter nicht einfällt
    out=V.copy();ang=a*w;c,s=np.cos(ang),np.sin(ang);d=V-p
    out[:,0]=p[0]+c*d[:,0]-s*d[:,1];out[:,1]=p[1]+s*d[:,0]+c*d[:,1];return out
def build(sex):
    V=V0.copy()
    T=[('caucasian-%s-young',1),('universal-%s-young-averagemuscle-averageweight',1)]
    T+=[('universal-female-young-maxmuscle-averageweight',.35),('female-young-averagemuscle-averageweight-idealproportions',.7)] if sex=='female' else [('universal-male-young-maxmuscle-averageweight',.8),('male-young-maxmuscle-averageweight-idealproportions',.7)]
    for n,k in T:V+=k*target(n%sex if '%' in n else n)
    for s,sg in(('L',1),('R',-1)):
        for b,d in(('shoulder01',6),('upperarm01',20),('lowerarm01',4)):V=rot(V,f'{b}.{s}',np.clip(wt(chain(f'{b}.{s}')),0,1),-sg*d)
    return V
