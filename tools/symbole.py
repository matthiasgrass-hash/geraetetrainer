# Schneidet die gerenderten Symbole zu: python tools/symbole.py ORDNER (Pillow). Ergebnis: icons/mann.webp, icons/frau.webp
import sys,os
from PIL import Image
d=sys.argv[1];z=os.path.join(os.path.dirname(__file__),'..','icons')
for n in('mann','frau'):
    i=Image.open(f'{d}/{n}.png').convert('RGBA');a=i.getchannel('A').point(lambda v:255 if v>250 else 0);i.putalpha(a)
    x0,y0,x1,_=i.getbbox();s=max(x1-x0,1);m=(x0+x1)//2;h=s
    i=i.crop((m-h//2,y0,m+h//2,y0+h))
    i.resize((192,192),Image.LANCZOS).save(f'{z}/{n}.webp',quality=88,method=6)
