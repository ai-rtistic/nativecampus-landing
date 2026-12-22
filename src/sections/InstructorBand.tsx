import { instructor } from '../content/home'

export function InstructorBand() {
  return (
    <section className="stage instructor" aria-labelledby="instructor-title">
      <div className="wrap instructor__in">
        <div className="instructor__text reveal">
          <p className="stage-label">{instructor.eyebrow}</p>
          <h2 id="instructor-title" className="stage-title">
            {instructor.title}
          </h2>
          <p className="stage-sub">{instructor.sub}</p>
          <p className="instructor__pick">{instructor.pick}</p>
          <p className="instructor__name">
            <b>{instructor.name}</b> <span>{instructor.role}</span>
          </p>
          <a className="link-more link-more--stage" href="/about">
            {instructor.more}
          </a>
        </div>
        <img className="instructor__photo" src={instructor.photo} alt={`${instructor.name} 강사`} width={900} height={1125} loading="lazy" />
      </div>
    </section>
  )
}
