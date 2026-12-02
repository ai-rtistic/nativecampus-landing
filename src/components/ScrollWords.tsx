import type { CSSProperties } from 'react'

/** 스크롤에 맞춰 단어가 하나씩 진해지는 문장 (data-fx="through", 단어마다 --i) */
export function ScrollWords({ lines, as: Tag = 'p', id }: { lines: string[]; as?: 'p' | 'h2'; id?: string }) {
  const words = lines.map((line) => line.split(' '))
  let i = 0
  return (
    <Tag id={id} className="words" data-fx="through" style={{ '--n': words.flat().length } as CSSProperties}>
      {words.map((line, li) => (
        <span key={lines[li]} className="words__line">
          {line.map((w, wi) => (
            <span key={`${li}-${wi}`} className="words__w" style={{ '--i': i++ } as CSSProperties}>
              {w}{' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
