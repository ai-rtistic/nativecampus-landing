/** 블로그 본문 — lib/markdown의 블록을 그린다. 바깥 링크만 새 창으로 */
import type { ReactNode } from 'react'
import { formatBytes, type Block, type Inline } from '../lib/markdown'

/** 바깥 링크만 새 창 — 이 사이트 주소(https://nativecampus.com/…)는 같은 창 */
const external = (href: string) => /^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?nativecampus\.com(\/|$)/.test(href)

export function Inlines({ xs }: { xs: Inline[] }): ReactNode {
  return xs.map((x, i) => {
    if (typeof x === 'string') return x
    if ('code' in x) return <code key={i}>{x.code}</code>
    if ('b' in x)
      return (
        <strong key={i}>
          <Inlines xs={x.b} />
        </strong>
      )
    if ('em' in x)
      return (
        <em key={i}>
          <Inlines xs={x.em} />
        </em>
      )
    return (
      <a key={i} href={x.a} {...(external(x.a) ? { target: '_blank', rel: 'noopener' } : {})}>
        <Inlines xs={x.text} />
      </a>
    )
  })
}

function One({ b }: { b: Block }) {
  switch (b.t) {
    case 'h2':
      return (
        <h2 id={b.id} className="post__h2">
          <Inlines xs={b.text} />
        </h2>
      )
    case 'h3':
      return (
        <h3 className="post__h3">
          <Inlines xs={b.text} />
        </h3>
      )
    case 'p':
      return (
        <p>
          <Inlines xs={b.text} />
        </p>
      )
    case 'ul':
    case 'ol': {
      const L = b.t
      return (
        <L className={b.t === 'ul' ? 'list-dot' : 'post__ol'}>
          {b.items.map((it, i) => (
            <li key={i}>
              <Inlines xs={it} />
            </li>
          ))}
        </L>
      )
    }
    case 'quote':
      return (
        <blockquote className="quote-block post__quote">
          {b.lines.map((l, i) => (
            <p key={i}>
              <Inlines xs={l} />
            </p>
          ))}
        </blockquote>
      )
    case 'code':
      return (
        <pre className="post__code">
          <code>{b.code}</code>
        </pre>
      )
    case 'img':
      return (
        <figure className="fig post__fig">
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" />
          {b.caption ? <figcaption className="fig__cap">{b.caption}</figcaption> : null}
        </figure>
      )
    case 'table':
      return (
        <div className="post__table">
          <table>
            <thead>
              <tr>
                {b.head.map((c, i) => (
                  <th key={i} scope="col">
                    <Inlines xs={c} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>
                      <Inlines xs={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'hr':
      return <hr className="post__hr" />
    case 'file':
      return (
        <div className="post__file">
          <p className="post__file-meta">
            <span className="post__file-name">{b.name}</span>
            {b.bytes !== undefined ? <span className="post__file-size muted">{formatBytes(b.bytes)}</span> : null}
          </p>
          <a className="nc-btn nc-btn--primary" href={b.src} download={b.name}>
            {b.label}
          </a>
        </div>
      )
  }
}

export function Markdown({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <One key={i} b={b} />
      ))}
    </>
  )
}
