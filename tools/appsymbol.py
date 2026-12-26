# Setzt das App-Symbol zusammen, siehe appsymbol.js
import os,sys
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import numpy as np
N=1024
def bg(split=True,mid=.5,slant=.18):
    y,x=np.mgrid[0:N,0:N]/N
    t=np.clip((x-(mid+slant*(.5-y)))*3.2+.5,0,1)[...,None] if split else np.clip(x,0,1)[...,None]
    def g(c0,c1,cx):
        d=np.clip(np.hypot(x-cx,y-.34)/.75,0,1)[...,None];return np.array(c0)*(1-d)+np.array(c1)*d
    a=g((46,150,225),(8,26,54),.28)*(1-t)+g((226,86,178),(58,12,52),.74)*t
    return Image.fromarray(a.astype('uint8')).convert('RGBA')
def cut(n,cx,y0,y1):   # Ausschnitt ohne Boden
    a=Image.open(os.path.join(sys.argv[1],n));h=y1-y0;return a.crop((cx-h,y0,cx+h,y1))
def put(o,im,cx,top,s,glow):
    im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);L=Image.new('RGBA',(N,N));L.paste(im,(round(cx-im.width/2),round(top)))
    a=L.getchannel('A');sh=Image.new('RGBA',(N,N),(0,0,0,255));sh.putalpha(a.filter(ImageFilter.GaussianBlur(26)).point(lambda v:v*.55));o.alpha_composite(sh)
    if glow:
        r=ImageChops.subtract(a.filter(ImageFilter.GaussianBlur(7)),a);e=Image.new('RGBA',(N,N),glow);e.putalpha(r.point(lambda v:v*.8));o.alpha_composite(e)
    o.alpha_composite(L)
def gloss(o):
    g=Image.new('L',(N,N));ImageDraw.Draw(g).ellipse((-300,-760,N+300,330),fill=34);w=Image.new('RGBA',(N,N),(255,255,255,255));w.putalpha(g.filter(ImageFilter.GaussianBlur(3)));o.alpha_composite(w);return o
S=3400/500;m=lambda n,top,bot:cut(n,1700,round(top*S),round(bot*S))
def bild(z,dy):   # z = Größe der Figuren, dy = Verschiebung nach unten
    o=bg();s=1024/1300*z;put(o,m('m1.png',22,235),512-190*z,60+dy,s,(120,210,255,255));put(o,m('f1.png',20,235),512+200*z,60+dy+110*z,s,(255,150,220,255));return gloss(o).convert('RGB')
I=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','icons');o=bild(1,0)
for n,z in(('paar-512',512),('paar-192',192),('apple-touch-icon',180),('favicon',64)):o.resize((z,z),Image.LANCZOS).save(f'{I}/{n}.png',optimize=True)
# runde Symbole: Köpfe innerhalb des Kreises
bild(.82,95).resize((512,512),Image.LANCZOS).save(f'{I}/paar-rund-512.png',optimize=True)
