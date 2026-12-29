"""characters/의 PNG를 화면에 쓸 작은 WebP로 바꾼다.
사용(design 폴더에서): python tools/make_webp.py characters prototype/img   (필요: pillow)"""
import sys, os, json
from PIL import Image

POSE = 640
LINE = (400, 480)


def save(im, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=88, method=6)


def line_cat(im, scale):
    """나란히 세웠을 때 발 높이와 몸 크기가 맞게 아래쪽 가운데로 맞춘다."""
    im = im.crop(im.getbbox())
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    c = Image.new('RGBA', LINE, (255, 255, 255, 0))
    c.alpha_composite(im, ((LINE[0] - im.width) // 2, LINE[1] - im.height))
    return c


def run(src, dst):
    man = json.load(open(f'{src}/poses.json', encoding='utf8'))
    for k, v in man.items():
        for p in v['poses']:
            im = Image.open(f"{src}/{k}/{p['file']}.png")
            save(im.resize((POSE, POSE), Image.LANCZOS), f"{dst}/{k}/{p['file']}.webp")
        save(line_cat(Image.open(f'{src}/lineup/{k}.png'), .8), f'{dst}/lineup/{k}.webp')
    # lineup/gye.png는 꼬리에 제미나이 표시가 겹쳐 있어 인사 포즈로 대신한다
    save(line_cat(Image.open(f'{src}/gye/wave.png'), .57), f'{dst}/lineup/gye.webp')


if __name__ == '__main__':
    run(*sys.argv[1:3])
