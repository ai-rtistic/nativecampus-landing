import { Page } from "../components/Page";
import { Crumbs } from "../components/Crumbs";
import { Contact } from "../sections/Contact";
import { FaqList } from "../sections/Faq";
import { CASE_CARDS, type Case } from "../content/cases";
import { COURSE_LINKS } from "../content/courses/links";
import { FigureBlock, Photo } from "../components/Figures";
import { Updated } from "../components/PageMeta";

export function CaseDetail({ c }: { c: Case }) {
  const related = c.related
    .map((s) => CASE_CARDS.find((x) => x.slug === s)!)
    .filter(Boolean);
  return (
    <Page tone="paper" current="/cases" contact="#contact">
      <article>
        <div className="wrap">
          <Crumbs
            items={[
              { name: "고객 사례", path: "/cases" },
              { name: c.company, path: `/cases/${c.slug}` },
            ]}
          />
          <header className="spec-hero story-hero">
            <p className="eyebrow">
              {c.company} · {c.industry}
            </p>
            <p className="chips">
              {c.tags.map((t) => (
                <span key={t} className="nc-chip">
                  {t}
                </span>
              ))}
            </p>
            <h1 className="title">{c.h1}</h1>
            <p className="subtitle muted">{c.lede}</p>
            <Updated />
          </header>
        </div>

        {c.hero ? (
          <div className="wrap">
            <Photo {...c.hero} className="story-hero__photo" top />
          </div>
        ) : null}

        {c.numbers.length > 0 ? (
          <section className="story-numbers" aria-label="숫자로 남은 것">
            <div className="wrap">
              <ul
                className={`story-numbers__list story-numbers__list--${c.numbers.length}`}
              >
                {c.numbers.map((n) => (
                  <li key={n.label}>
                    <b>{n.n}</b>
                    <span>{n.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <div className="wrap">
          <div className="story">
            <dl className="story-facts">
              <div>
                <dt>대상</dt>
                <dd>{c.facts.who}</dd>
              </div>
              <div>
                <dt>기간</dt>
                <dd>{c.facts.when}</dd>
              </div>
              <div>
                <dt>규모</dt>
                <dd>{c.facts.size}</dd>
              </div>
              <div>
                <dt>형식</dt>
                <dd>{c.facts.format}</dd>
              </div>
            </dl>

            {c.sections.map((s, i) => (
              <section
                key={s.h}
                className="story-ch"
                aria-labelledby={`ch-${i + 1}`}
              >
                <p className="story-ch__no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 id={`ch-${i + 1}`} className="story-ch__h">
                  {s.h}
                </h2>
                {s.p.map((b, j) =>
                  typeof b === "string" ? (
                    <p key={j}>{b}</p>
                  ) : (
                    <FigureBlock key={j} f={b} />
                  ),
                )}
                {s.list ? (
                  <ul className="list-dot">
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : null}
                {s.quote ? (
                  <blockquote className="quote-block">
                    <p>{s.quote.text}</p>
                    <cite className="caption muted">{s.quote.who}</cite>
                  </blockquote>
                ) : null}
              </section>
            ))}
          </div>
        </div>

        <section
          className="story-more story-more--soft"
          aria-labelledby="made-title"
        >
          <div className="wrap">
            <div className="cd-sec" style={{ paddingTop: 0 }}>
              <div className="cd-sec__head">
                <h2 id="made-title" className="cd-sec__h">
                  {c.partner || c.restricted ? "실습 과제 유형" : "만든 것"}
                </h2>
                {c.partner || c.restricted ? (
                  <p className="cd-sec__sub">
                    계약에 따라 결과물 대신 과제 유형만 적습니다.
                  </p>
                ) : null}
              </div>
              <ul className="made">
                {c.made.map((m) => (
                  <li key={m.name}>
                    <p className="made__name">{m.name}</p>
                    {m.text ? <p className="body-sm muted">{m.text}</p> : null}
                  </li>
                ))}
              </ul>
              {c.next ? (
                <p className="body next">
                  <span className="eyebrow">다음으로 </span>
                  {c.next}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="story-more" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="cd-sec" style={{ paddingTop: 0 }}>
              <div className="cd-sec__head">
                <h2 id="faq-title" className="cd-sec__h">
                  자주 묻는 질문
                </h2>
              </div>
              <div>
                <FaqList items={c.faq} />
                {c.courses.length > 0 ? (
                  <p className="links-row">
                    <span className="eyebrow">관련 과정</span>
                    {c.courses.map((href) => (
                      <a key={href} className="arrow" href={href}>
                        {COURSE_LINKS[href] ?? href}
                      </a>
                    ))}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </article>

      <Contact
        topic={`${c.company} 사례`}
        title="비슷한 교육이 필요하신가요."
        sub="대상과 업무를 알려 주시면, 귀사에 맞춰 짜서 답합니다."
      />

      <section
        className="section section--soft"
        aria-labelledby="related-title"
      >
        <div className="wrap">
          <h2 id="related-title" className="heading">
            다른 사례
          </h2>
          <div className="nc-bento case-bento related">
            {related.map((r) => (
              <a
                key={r.slug}
                href={`/cases/${r.slug}`}
                className="nc-tile nc-span-2 case-tile"
              >
                <span className="nc-tile__tag">
                  {r.company} · {r.industry}
                </span>
                <p className="case-tile__n">{r.stat.n}</p>
                <p className="nc-tile__note case-tile__line">{r.line}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
