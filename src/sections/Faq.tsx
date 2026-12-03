import { faq } from '../content/home'

export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="wrap spec">
        <div className="spec__head">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-title" className="title">
            {faq.title}
          </h2>
        </div>
        <div className="spec__body">
          <FaqList items={faq.items} />
        </div>
      </div>
    </section>
  )
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} className="faq__item">
          <summary>
            <h3 className="faq__q">{f.q}</h3>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}
