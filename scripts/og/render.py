"""공유 카드 그림 만들기 — python3 scripts/og/render.py (Playwright + Pillow). 결과는 커밋한다.
- public/og/default.png : 사이트 기본 카드 1200×630 (scripts/og/og.html)
- public/og/cases/<slug>.jpg : 사례 사진(public/images/cases/<slug>/hero.webp)을 1200×630으로 가운데 자른 것.
  사례 사진은 AI로 재구성한 이미지라 공유 카드에도 'AI로 재구성한 이미지' 꼬리표를 찍는다(페이지 캡션과 같은 고지)
카톡·페이스북·링크드인이 webp를 못 읽는 경우가 있어 png·jpg로 둔다."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent.parent
OUT = ROOT / 'public' / 'og'
W, H = 1200, 630


FONT = (ROOT / 'public' / 'fonts' / 'NativeCampusSans.woff2').as_uri()
LABEL = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: 'NCS'; src: url('{FONT}') format('woff2-variations'); font-weight: 45 920; }}
html, body {{ margin: 0; }}
body {{ width: {W}px; height: {H}px; background: center / cover no-repeat url('__SRC__'); position: relative; font-family: 'NCS', sans-serif; }}
span {{ position: absolute; right: 24px; bottom: 22px; padding: 8px 14px; border-radius: 8px; background: rgba(11,11,12,.72); color: #f4f5f7; font-size: 22px; font-weight: 500; }}
</style></head><body><span>AI로 재구성한 이미지</span></body></html>"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        await pg.goto((Path(__file__).parent / 'og.html').as_uri())
        await pg.evaluate('document.fonts.ready')
        (OUT / 'cases').mkdir(parents=True, exist_ok=True)
        await pg.screenshot(path=str(OUT / 'default.png'))
        for hero in sorted((ROOT / 'public' / 'images' / 'cases').glob('*/hero.webp')):
            html = Path(__file__).parent / '_case.html'
            html.write_text(LABEL.replace('__SRC__', hero.as_uri()), encoding='utf-8')
            await pg.goto(html.as_uri())
            await pg.evaluate('document.fonts.ready')
            png = OUT / 'cases' / '_tmp.png'
            await pg.screenshot(path=str(png))
            Image.open(png).convert('RGB').save(OUT / 'cases' / f'{hero.parent.name}.jpg', 'JPEG', quality=82, optimize=True, progressive=True)
            png.unlink()
            html.unlink()
        await b.close()


asyncio.run(main())
for f in sorted(OUT.rglob('*.*')):
    print(f.relative_to(ROOT), f.stat().st_size // 1024, 'KB')
