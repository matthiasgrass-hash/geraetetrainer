# Setzt das App-Symbol zusammen, siehe appsymbol.js
import os,sys
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
N=1024
def bg():   # ein Farbverlauf von hell nach dunkel, oben etwas Licht
    y,x=np.mgrid[0:N,0:N]/N;t=np.clip(y*.85+x*.15,0,1)[...,None];l=np.clip(1-np.hypot(x-.5,y-.3)/.6,0,1)[...,None]
    a=np.array((62,170,245))*(1-t)+np.array((10,48,128))*t+l*l*np.array((60,48,20))
    return Image.fromarray(np.clip(a,0,255).astype('uint8')).convert('RGBA')
def cut(n,cx,y0,y1):   # Ausschnitt ohne Boden
    a=Image.open(os.path.join(sys.argv[1],n));h=y1-y0;return a.crop((cx-h,y0,cx+h,y1))
def put(o,im,cx,top,s):
    im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);L=Image.new('RGBA',(N,N));L.paste(im,(round(cx-im.width/2),round(top)))
    sh=Image.new('RGBA',(N,N),(4,20,60,255));sh.putalpha(L.getchannel('A').filter(ImageFilter.GaussianBlur(34)).point(lambda v:v*.5));o.alpha_composite(sh);o.alpha_composite(L)
def gloss(o,f=1):   # Glanz: heller Bogen oben, der nach unten ausläuft
    k=Image.new('L',(N*2,N*2));ImageDraw.Draw(k).ellipse((-900,-1700,N*2+900,860),fill=255);k=np.asarray(k.resize((N,N),Image.LANCZOS))/255
    y=np.mgrid[0:N,0:N][0]/N;g=k*(.42-.30*np.clip(y/.42,0,1))
    w=np.full((N,N,4),255,'uint8');w[...,3]=(g*f*255).astype('uint8');o.alpha_composite(Image.fromarray(w));return o
S=3400/500;m=lambda n,top,bot:cut(n,1700,round(top*S),round(bot*S))
def bild(z,dy):   # z = Größe der Figuren, dy = Verschiebung nach unten
    o=gloss(bg(),.9);s=1024/1300*z;put(o,m('m1.png',22,235),512-190*z,60+dy,s);put(o,m('f1.png',20,235),512+200*z,60+dy+110*z,s);return gloss(o,.28).convert('RGB')
I=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','icons');o=bild(1,0)
for n,z in(('symbol-512',512),('symbol-192',192),('apple-touch-icon',180),('favicon',64)):o.resize((z,z),Image.LANCZOS).save(f'{I}/{n}.png',optimize=True)
# runde Symbole: Köpfe innerhalb des Kreises
bild(.82,95).resize((512,512),Image.LANCZOS).save(f'{I}/symbol-rund-512.png',optimize=True)
