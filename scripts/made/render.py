"""결과물 예시 화면 그리기 — python3 scripts/made/render.py (Playwright). scripts/made/*.html → public/images/made/*.webp (1020×714)"""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
from PIL import Image

HERE = Path(__file__).parent
OUT = HERE.parent.parent / 'public' / 'images' / 'made'
PAGES = {'agents.html': 'multi-agent.webp', 'chat.html': 'doc-chat.webp'}

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1120, 'height': 784}, device_scale_factor=2)
        for src, out in PAGES.items():
            await pg.goto((HERE / src).resolve().as_uri())
            await pg.evaluate('document.fonts.ready')
            png = HERE / (src + '.png')
            await pg.screenshot(path=str(png))
            Image.open(png).convert('RGB').resize((1020, 714), Image.LANCZOS).save(OUT / out, 'WEBP', quality=88, method=6)
            png.unlink()
            print(out, (OUT / out).stat().st_size)
        await b.close()

asyncio.run(main())
