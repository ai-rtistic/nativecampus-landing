/**
 * 블로그 그림 크기 (2026-12-09) — 그림에 width·height가 있어야 늦게 뜨는 그림이 자리를 밀지 않고,
 * 목차·#앵커로 뛰었을 때 제자리에 선다. 크기 표는 npm run build가 public/blog에서 새로 만든다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { readSizes } from '../../../scripts/blog-image-sizes.mjs'
import { Markdown } from '../../components/Markdown'
import { loadPosts, POSTS } from '.'
import sizes from './image-sizes.gen.json'

describe('그림 크기 표', () => {
  it('public/blog의 그림과 맞는다 (다르면 npm run build를 다시)', () => {
    expect(sizes).toEqual(readSizes('public/blog'))
  })
  it('PNG 머리에서 크기를 읽는다', () => {
    expect(readSizes('public/blog')['/blog/ai-agent-documentation/01-loop.png']).toEqual([2160, 1216])
  })
})

describe('글의 그림', () => {
  it('지금 글의 본문 그림은 모두 크기를 갖는다', () => {
    const imgs = POSTS.flatMap((p) => p.blocks.filter((b) => b.t === 'img'))
    expect(imgs.length).toBeGreaterThan(0)
    for (const b of imgs) expect(b).toMatchObject({ width: expect.any(Number), height: expect.any(Number) })
  })
  it('크기 표에 있으면 img에 width·height, 없으면 넣지 않는다', () => {
    const [p] = loadPosts({ './posts/a.md': '---\ntitle: t\ndescription: d\ndate: 2026-12-09\n---\n\n![가](x.png)\n\n![나](y.png)' }, { '/blog/a/x.png': [800, 450] })
    const html = renderToString(<Markdown blocks={p.blocks} />)
    expect(html).toMatch(/<img[^>]*src="\/blog\/a\/x.png"[^>]*width="800"[^>]*height="450"/)
    expect(html).toMatch(/<img(?![^>]*width)[^>]*src="\/blog\/a\/y.png"/)
  })
})
