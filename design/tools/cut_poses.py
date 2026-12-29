"""제미나이 포즈 시트(가로 3 x 세로 2, 흰 배경)를 한 포즈씩 잘라 배경을 투명하게 만든다.
사용(design 폴더에서): python tools/cut_poses.py ../private/source/poses characters [id ...]   (필요: pillow numpy scipy)"""
import sys,os,json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
SIZE=832
SHEETS=[
 ('gap',['stretch','acorn','umbrella','read','hug','rest']),
 ('byeong',['wink','jump','sunglasses','run','heart','nap']),
 ('mu',['stand','rock','balance','hike','back','stone-heart']),
 ('gyeong',['grumpy','bell','knight','sit','panic','happy']),
 ('im',['float','swim','shell','bubble','surf','lounge']),
 ('eul',['dance','water','shy','walk','dandelion','bouquet']),
 ('jeong',['sleepy','candle','curious','blanket','startled','lantern']),
 ('gi',['sweet-potato','fighting','pumpkin','tumble','tired','plant']),
 ('sin',['sit','gem','float','mirror','wink','treasure']),
 ('gye',['happy','sleep','surprised','shy','grumpy','wave']),
 # 단체 그림은 가로 5 x 세로 2
 ('lineup',['gap','byeong','mu','gyeong','im','eul','jeong','gi','sin','gye'])]
HOLES={'gap':[(1905,335),(1898,528),(633,1460)],'gyeong':[(2200,460),(1508,546),(700,551),(2293,627),(1512,1267),(2272,1357)],
 'im':[(1177,1378),(1258,1396)],'eul':[(1169,1460)],'gi':[(1952,1410)],'sin':[(605,1267)],'lineup':[(2318,474),(1563,789)]}   # 몸으로 둘러싸인 배경(꼬리 고리 안쪽 등): id -> 그 안의 한 점(x, y) 목록
def cut(path,k,T=7):
    glow=k=='jeong'                       # 촛불 빛 번짐이 있는 시트
    soft=70 if glow else 14
    rgb=np.array(Image.open(path).convert('RGB')).astype(np.float32);H,W,_=rgb.shape
    d=(255-rgb).max(2)
    # 외곽선 바깥: 테두리에서 시작해 진한 색을 만날 때까지
    lab,_=nd.label(d<soft);b=np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]);out=np.isin(lab,b[b>0])
    for x,y in HOLES.get(k,[]): out|=lab==lab[y,x]
    a=np.ones((H,W),np.float32);col=rgb.copy();a[out]=0
    if glow:
        # 빛은 밝은 노란색에 투명도를 주고, 연기처럼 무채색인 곳은 회색으로 둔다
        warm=(rgb[...,0]-rgb[...,2])>8
        L=np.where(warm[...,None],np.float32([255,222,140]),np.float32([205,196,190]));m=out&(d>=T)
        a[m]=np.clip(d/(255-L).max(2),0,1)[m];col[m]=L[m]
    # 외곽선 가장자리: 둘레에서 가장 진한 칸(외곽선)의 색을 기준으로 투명도를 되살려 흰 테두리를 없앤다
    best=np.full((H,W),-1,np.float32);F=rgb.copy()
    for dy in range(-3,4):
        for dx in range(-3,4):
            if dx*dx+dy*dy>10: continue
            s=np.roll(d,(dy,dx),(0,1));m=s>best;best[m]=s[m];F[m]=np.roll(rgb,(dy,dx),(0,1))[m]
    v=255-F;ae=np.clip(((255-rgb)*v).sum(2)/np.maximum((v*v).sum(2),1),0,1)
    ring=nd.binary_dilation(out,iterations=2)&~out;ed=out&nd.binary_dilation(~out,iterations=2)
    a[ring]=ae[ring];col[ring]=F[ring]
    m=ed&(ae>a);a[m]=ae[m];col[m]=F[m]
    a[a<.03]=0
    return rgb,a,col,d,lab,out
def run(src,dst,*only):
    man={}
    for k,names in SHEETS:
        if only and k not in only: continue
        n=len(names)//2;size=SIZE if n==3 else 640
        rgb,a,col,d,*_=cut(f'{src}/{k}.png',k);H,W=a.shape
        lab,m=nd.label(nd.binary_dilation(a>.08,iterations=3));cm=nd.center_of_mass(a>.08,lab,range(1,m+1));ar=nd.sum(a>.08,lab,range(1,m+1))
        own=np.full(m+1,-1)
        for i,((y,x),A) in enumerate(zip(cm,ar),1):
            if A>=60: own[i]=int(min(y//(H/2),1))*n+int(min(x//(W/n),n-1))
        o=own[lab];os.makedirs(f'{dst}/{k}',exist_ok=True);man[k]={}
        for j,nm in enumerate(names):
            M=o==j;ys,xs=np.where(M&(a>.08));y0,y1,x0,x1=max(ys.min()-3,0),min(ys.max()+4,H),max(xs.min()-3,0),min(xs.max()+4,W)
            im=np.dstack([col,a*255*M])[y0:y1,x0:x1].round().clip(0,255).astype('uint8');im=Image.fromarray(im)
            c=Image.new('RGBA',(size,size),(255,255,255,0));c.alpha_composite(im,((size-im.width)//2,size-16-im.height));c.save(f'{dst}/{k}/{nm}.png',optimize=True);man[k][nm]=im.size
        print(k,man[k])
if __name__=='__main__': run(*sys.argv[1:])
