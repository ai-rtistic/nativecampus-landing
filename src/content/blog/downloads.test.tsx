/**
 * 블로그 글의 내려받기 (2026-12-11, 유튜브 3편 실습 자료) — 글에 `@[버튼 글](파일 "받을 때 이름")` 한 줄을 쓰면
 * 파일 이름·크기와 내려받기 버튼이 나온다. 파일은 public/downloads/에 두고, 크기는 npm run build가 표로 만든다.
 */
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { readFileSizes } from '../../../scripts/blog-image-sizes.mjs'
import { Markdown } from '../../components/Markdown'
import { formatBytes, parseMarkdown } from '../../lib/markdown'
import { loadPosts } from '.'
import fileSizes from './file-sizes.gen.json'

const post = (body: string) => `---\ntitle: t\ndescription: d\ndate: 2026-12-11\n---\n\n${body}`

describe('내려받기 문법', () => {
  it('@[버튼 글](파일 "받을 때 이름") 한 줄이 내려받기 블록이 된다', () => {
    expect(parseMarkdown('@[실습 자료 내려받기](vibe-coding-practice.zip "바이브코딩-실습자료.zip")')).toEqual([
      { t: 'file', label: '실습 자료 내려받기', src: 'vibe-coding-practice.zip', name: '바이브코딩-실습자료.zip' },
    ])
  })
  it('받을 때 이름을 안 쓰면 파일 이름 그대로', () => {
    expect(parseMarkdown('@[받기](data/sales.csv)')).toEqual([{ t: 'file', label: '받기', src: 'data/sales.csv', name: 'sales.csv' }])
  })
  it('문장 속 @[ ]는 문단 그대로', () => {
    expect(parseMarkdown('메일은 @[이름] 형식')).toEqual([{ t: 'p', text: ['메일은 @[이름] 형식'] }])
  })
})

describe('글에서 파일 찾기', () => {
  it('파일 이름만 쓰면 /downloads/ 아래이고, 크기 표의 바이트 수가 붙는다', () => {
    const [p] = loadPosts({ './posts/a.md': post('@[받기](x.zip "실습.zip")') }, {}, { '/downloads/x.zip': 2_400_000 })
    expect(p.blocks).toEqual([{ t: 'file', label: '받기', src: '/downloads/x.zip', name: '실습.zip', bytes: 2_400_000 }])
  })
  it('public/downloads에 없는 파일을 쓰면 빌드가 멈춘다 — 깨진 버튼을 내보내지 않는다', () => {
    expect(() => loadPosts({ './posts/a.md': post('@[받기](none.zip)') }, {}, {})).toThrow(/public\/downloads/)
  })
})

describe('화면', () => {
  it('파일 이름·크기와 download 속성이 붙은 버튼', () => {
    const html = renderToString(<Markdown blocks={[{ t: 'file', label: '실습 자료 내려받기', src: '/downloads/x.zip', name: '바이브코딩-실습자료.zip', bytes: 2_400_000 }]} />)
    expect(html).toContain('바이브코딩-실습자료.zip')
    expect(html).toContain('2.4MB')
    expect(html).toMatch(/<a[^>]*href="\/downloads\/x.zip"[^>]*download="바이브코딩-실습자료.zip"[^>]*>실습 자료 내려받기<\/a>/)
  })
  it('크기 표기', () => {
    expect(formatBytes(900)).toBe('900B')
    expect(formatBytes(12_345)).toBe('12KB')
    expect(formatBytes(2_400_000)).toBe('2.4MB')
    expect(formatBytes(15_000_000)).toBe('15MB')
  })
})

describe('파일 크기 표', () => {
  it('public/downloads의 파일과 맞는다 (다르면 npm run build를 다시)', () => {
    expect(fileSizes).toEqual(readFileSizes('public/downloads'))
  })
  it('폴더가 없으면 빈 표', () => {
    expect(readFileSizes('public/no-such-dir')).toEqual({})
  })
})
