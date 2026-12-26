# Kulissen für das Figurfenster: jedes Bild enthält links die dunkle (Mann), rechts die helle Fassung (Frau).
# Aufruf: python3 tools/kulissen.py <Ordner mit studio.png, berge.png, strand.png, wald.png, stadt.png>
import sys,os
from PIL import Image,ImageFilter
Q=sys.argv[1];O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','bg')
for n in('studio','berge','strand','wald','stadt'):
    im=Image.open(f'{Q}/{n}.png').convert('RGB');w,h=im.size
    for k,m in enumerate('mf'):
        c=im.crop((k*w//2+(5 if k else 0),0,(k+1)*w//2-(0 if k else 5),h)).filter(ImageFilter.UnsharpMask(1.5,40,2))
        c.save(f'{O}/k-{n}-{m}.webp',quality=72,method=6)
        c.crop((90,190,90+580,190+580)).resize((144,144),Image.LANCZOS).save(f'{O}/k-{n}-{m}-k.webp',quality=76,method=6)
