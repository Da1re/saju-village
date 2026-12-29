"""택시, 창밖 풍경, 마을 지도 원본을 화면용 WebP로 만든다.
사용(design 폴더에서): python tools/make_scene.py ../private/source/poses prototype/img/scene   (필요: pillow numpy scipy)"""
import os
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from cut_poses import cut

# 기사님 얼굴. taxi-talk.png(입 벌린 그림)에서 이 네모만 떼어 말할 때 겹친다
FACE = (470, 850, 830, 1170)
WINDOW = (0, 430, 1512, 1100)
MIRROR = (1040, 500, 1440, 670)
LICENSE = (1190, 1015, 1450, 1170)


def inside(box, x, y):
    return box[0] <= x <= box[2] and box[1] <= y <= box[3]


def gaps(path):
    """와이퍼 사이처럼 떨어진 작은 창밖 조각의 한 점씩"""
    rgb = np.asarray(Image.open(path).convert('RGB')).astype(np.float32)
    lab, n = nd.label((255 - rgb).max(2) < 14)
    size = nd.sum_labels(np.ones_like(lab), lab, range(1, n + 1))
    pts = []
    for i in np.where(size > 60)[0]:
        ys, xs = np.where(lab == i + 1)
        j = len(ys) // 2
        x, y = int(xs[j]), int(ys[j])
        if inside(WINDOW, x, y) and not inside(MIRROR, x, y) and not inside(LICENSE, x, y):
            pts.append((x, y, int(size[i])))
    return pts


def face(path):
    im = Image.open(path).convert('RGB').crop(FACE)
    w, h = im.size
    y, x = np.mgrid[0:h, 0:w]
    edge = np.minimum.reduce([x, y, w - 1 - x, h - 1 - y])
    im.putalpha(Image.fromarray((np.clip(edge / 24, 0, 1) * 255).astype('uint8')))
    return im


def save(im, path, quality):
    im.save(path, 'WEBP', quality=quality, method=6)
    print(path, im.size, os.path.getsize(path) // 1024, 'KB')


def run(src, dst):
    import cut_poses
    os.makedirs(dst, exist_ok=True)
    pts = [p for p in gaps(f'{src}/taxi.png') if p[1] < 1095]
    print(pts)
    cut_poses.HOLES['taxi'] = [(x, y) for x, y, _ in pts if not inside((400, 600, 1000, 1240), x, y) or x > 905]
    _, a, col, *_ = cut(f'{src}/taxi.png', 'taxi')
    a[1100:] = 1
    a[:425] = 1
    car = Image.fromarray(np.dstack([col, a * 255]).round().clip(0, 255).astype('uint8'))
    save(car.resize((1080, 1920), Image.LANCZOS), f'{dst}/taxi.webp', 86)
    f = face(f'{src}/taxi-talk.png')
    save(f.resize((round(f.width / 1.4), round(f.height / 1.4)), Image.LANCZOS), f'{dst}/talk.webp', 86)
    save(Image.open(f'{src}/outside.png').convert('RGB').resize((1680, 720), Image.LANCZOS), f'{dst}/outside.webp', 82)
    save(Image.open(f'{src}/map.png').convert('RGB').resize((2048, 2048), Image.LANCZOS), f'{dst}/map.webp', 80)


if __name__ == '__main__':
    run(*sys.argv[1:3])
