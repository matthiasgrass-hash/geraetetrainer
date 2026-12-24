from base import *;import trimesh,sys
from PIL import Image,ImageDraw
def render(V,name,cols=None):
    F=np.vstack([Q[:,:3],Q[:,[0,2,3]]]);F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
    m=trimesh.Trimesh(V,F,process=False);N=m.vertex_normals;S=48;ims=[]
    y1=V[Q.ravel(),1].max()+.3;H=int((y1-V[Q.ravel(),1].min()+.3)*S);Wd=int(10*S)
    for sg in(1,-1):
        X,Y=np.meshgrid(np.arange(Wd),np.arange(H));o=np.stack([sg*((X.ravel()/S)-5),y1-Y.ravel()/S,np.full(X.size,30.*sg)],1);d=np.tile([0,0,-1.*sg],(len(o),1))
        loc,ri,ti=m.ray.intersects_location(o,d,multiple_hits=False)
        im=np.full((X.size,3),255.);b=trimesh.triangles.points_to_barycentric(m.triangles[ti],loc);n=(N[F[ti]]*b[:,:,None]).sum(1);n/=np.linalg.norm(n,axis=1)[:,None]
        l=np.clip(n@np.array([-.4*sg,.6,.7*sg]),0,1)*.6+.35;c=np.full((len(ti),3),225.)
        if cols is not None:c=(cols[F[ti]]*b[:,:,None]).sum(1)
        im[ri]=c*l[:,None];I=Image.fromarray(im.reshape(H,Wd,3).clip(0,255).astype('uint8'));D=ImageDraw.Draw(I)
        if cols is None:
            for y in range(-9,10):
                yy=(y1-y)*S;D.line([(0,yy),(Wd,yy)],fill=(255,120,120));D.text((2,yy),str(y),fill=(200,0,0))
            for x in range(-4,5):D.line([(Wd/2+x*S,0),(Wd/2+x*S,H)],fill=(170,170,255));D.text((Wd/2+x*S+1,1),str(x),fill=(0,0,200))
        ims.append(I)
    o=Image.new('RGB',(Wd*2,H));o.paste(ims[0],(0,0));o.paste(ims[1],(Wd,0));o.save(name)
if __name__=='__main__':
    print(len(Q),len(np.unique(Q)))
    for s in('female','male'):
        V=build(s);render(V,s+'.png')
        for b in('upperarm01.L','lowerarm01.L','upperleg01.L','lowerleg01.L','foot.L','neck01','spine03','clavicle.L'):print(s,b,joint(V,b,'head').round(2))
