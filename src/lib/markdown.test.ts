/**
 * 블로그 마크다운 (2026-12-09) — 글 파일 하나를 화면 블록으로. 쓰는 문법만 받는다(src/content/blog/README.md).
 */
import { describe, expect, it } from 'vitest'
import { parseFrontmatter, parseInline, parseMarkdown } from './markdown'

describe('머리말(frontmatter)', () => {
  it('--- 사이의 키: 값과 [목록]을 읽고 본문을 돌려준다', () => {
    const { meta, body } = parseFrontmatter('---\ntitle: 제목: 부제\ndate: 2026-12-09\ntags: [AI 에이전트, 문서화]\n---\n\n본문')
    expect(meta).toEqual({ title: '제목: 부제', date: '2026-12-09', tags: ['AI 에이전트', '문서화'] })
    expect(body.trim()).toBe('본문')
  })
  it('따옴표로 감싼 값은 따옴표를 뗀다', () => {
    expect(parseFrontmatter('---\ntitle: "따옴표 제목"\n---\n').meta.title).toBe('따옴표 제목')
  })
  it('머리말이 없으면 meta는 비고 본문은 그대로', () => {
    expect(parseFrontmatter('본문만')).toEqual({ meta: {}, body: '본문만' })
  })
})

describe('글 안 꾸밈(inline)', () => {
  it('굵게·코드·링크·기울임', () => {
    expect(parseInline('가 **굵게** 나 `code` 다 [링크](/x) 라 *기울임*')).toEqual([
      '가 ',
      { b: ['굵게'] },
      ' 나 ',
      { code: 'code' },
      ' 다 ',
      { a: '/x', text: ['링크'] },
      ' 라 ',
      { em: ['기울임'] },
    ])
  })
  it('코드 안의 별표는 꾸밈이 아니다', () => {
    expect(parseInline('`a**b**`')).toEqual([{ code: 'a**b**' }])
  })
})

describe('블록', () => {
  it('소제목·문단·목록', () => {
    const b = parseMarkdown('## 소제목\n\n첫 줄\n이어지는 줄\n\n- 하나\n- 둘\n\n1. 첫째\n2. 둘째\n\n### 작은 제목')
    expect(b).toEqual([
      { t: 'h2', text: ['소제목'], id: '소제목' },
      { t: 'p', text: ['첫 줄 이어지는 줄'] },
      { t: 'ul', items: [['하나'], ['둘']] },
      { t: 'ol', items: [['첫째'], ['둘째']] },
      { t: 'h3', text: ['작은 제목'] },
    ])
  })
  it('그림 한 줄은 figure — 큰따옴표 안은 설명(캡션)', () => {
    expect(parseMarkdown('![고리 그림](01-loop.png "에이전트가 도는 고리")')).toEqual([
      { t: 'img', src: '01-loop.png', alt: '고리 그림', caption: '에이전트가 도는 고리' },
    ])
  })
  it('그림 설명 안에 큰따옴표가 있어도 그림이다', () => {
    expect(parseMarkdown('![화면](02.png "이렇게 "보고서 정리해 줘"라고 시킨 화면")')).toEqual([
      { t: 'img', src: '02.png', alt: '화면', caption: '이렇게 "보고서 정리해 줘"라고 시킨 화면' },
    ])
  })
  it('그림처럼 시작하지만 문법이 깨진 줄은 문단이 된다 — 멈추지 않는다', () => {
    expect(parseMarkdown('![깨짐(x.png\n다음 줄')).toEqual([{ t: 'p', text: ['![깨짐(x.png 다음 줄'] }])
  })
  it('인용은 줄을 살린다 — 요약 상자·할 일 목록', () => {
    expect(parseMarkdown('> **요약**\n> 첫 문장.\n> ☐ 할 일')).toEqual([{ t: 'quote', lines: [[{ b: ['요약'] }], ['첫 문장.'], ['☐ 할 일']] }])
  })
  it('표 — 머리줄과 구분줄 다음이 칸', () => {
    expect(parseMarkdown('| 항목 | 값 |\n| --- | --- |\n| 가 | **나** |')).toEqual([
      { t: 'table', head: [['항목'], ['값']], rows: [[['가'], [{ b: ['나'] }]]] },
    ])
  })
  it('인용·코드 블록·가로줄', () => {
    expect(parseMarkdown('> 인용 한 줄\n> 둘째 줄\n\n```md\n# 제목\n- 목록\n```\n\n---')).toEqual([
      { t: 'quote', lines: [['인용 한 줄'], ['둘째 줄']] },
      { t: 'code', lang: 'md', code: '# 제목\n- 목록' },
      { t: 'hr' },
    ])
  })
  it('본문 맨 앞의 # 제목은 버린다 — 제목은 머리말에서', () => {
    expect(parseMarkdown('# 글 제목\n\n본문')).toEqual([{ t: 'p', text: ['본문'] }])
  })
  it('같은 소제목이 두 번 나오면 id가 겹치지 않는다', () => {
    const ids = parseMarkdown('## 정리\n\n## 정리').map((b) => (b.t === 'h2' ? b.id : ''))
    expect(ids).toEqual(['정리', '정리-2'])
  })
})
