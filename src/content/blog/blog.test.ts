/**
 * 블로그 글 읽기 (2026-12-09) — posts/<주소>.md 하나가 글 하나. 머리말이 빠지면 빌드가 멈춘다.
 */
import { describe, expect, it } from 'vitest'
import { loadPosts, POSTS } from './index'

const md = (front: string, body = '본문 첫 문단.') => `---\n${front}\n---\n\n${body}`
const ok = 'title: 문서화가 먼저입니다\ndescription: 에이전트에게 일을 맡기기 전에 할 일.\ndate: 2026-12-09\ntags: [AI 에이전트, 문서화]'

describe('loadPosts', () => {
  it('파일 이름이 주소(slug)가 되고, 머리말이 글 정보가 된다', () => {
    const [p] = loadPosts({ './posts/ai-agent-documentation.md': md(ok) })
    expect(p).toMatchObject({
      slug: 'ai-agent-documentation',
      title: '문서화가 먼저입니다',
      description: '에이전트에게 일을 맡기기 전에 할 일.',
      date: '2026-12-09',
      tags: ['AI 에이전트', '문서화'],
    })
    expect(p.blocks).toEqual([{ t: 'p', text: ['본문 첫 문단.'] }])
  })

  it('새 글이 먼저 오도록 날짜 내림차순', () => {
    const posts = loadPosts({
      './posts/old.md': md(ok.replace('2026-12-09', '2026-11-01')),
      './posts/new.md': md(ok),
    })
    expect(posts.map((p) => p.slug)).toEqual(['new', 'old'])
  })

  it('그림 주소는 public/blog/<주소>/ 아래로 바꾼다 — 바깥 주소와 /로 시작하는 주소는 그대로', () => {
    const [p] = loadPosts({ './posts/a.md': md(ok, '![가](01.png)\n\n![나](/og/default.png)\n\n![다](https://x.test/y.png)') })
    expect(p.blocks.map((b) => (b.t === 'img' ? b.src : ''))).toEqual(['/blog/a/01.png', '/og/default.png', 'https://x.test/y.png'])
  })

  it("'자주 묻는 질문' 소제목 아래 ### 질문과 답을 FAQ로 뽑는다", () => {
    const [p] = loadPosts({
      './posts/a.md': md(ok, '본문.\n\n## 자주 묻는 질문\n\n### 꼭 문서부터 써야 하나요?\n\n네. 짧아도 됩니다.\n\n### 도구는요?\n\n- 아무거나\n- 됩니다'),
    })
    expect(p.faq).toEqual([
      { q: '꼭 문서부터 써야 하나요?', a: '네. 짧아도 됩니다.' },
      { q: '도구는요?', a: '아무거나 됩니다' },
    ])
  })

  it.each([
    ['제목이 없으면', ok.replace(/title: .*\n/, '')],
    ['설명이 없으면', ok.replace(/description: .*\n/, '')],
    ['날짜 형식이 틀리면', ok.replace('2026-12-09', '12월 9일')],
  ])('%s 멈춘다', (_n, front) => {
    expect(() => loadPosts({ './posts/a.md': md(front) })).toThrow(/a\.md/)
  })

  it('주소는 영문 소문자·숫자·하이픈만', () => {
    expect(() => loadPosts({ './posts/AI_글.md': md(ok) })).toThrow(/주소/)
  })

  it('한 날짜 안에서도 순서가 매번 같다 — 주소 순', () => {
    const posts = loadPosts({ './posts/b.md': md(ok), './posts/a.md': md(ok) })
    expect(posts.map((p) => p.slug)).toEqual(['a', 'b'])
  })
})

describe('실제 글', () => {
  it('설명은 검색 결과에 잘리지 않을 길이(160자 이하)', () => {
    for (const p of POSTS) expect(p.description.length, p.slug).toBeLessThanOrEqual(160)
  })
})
