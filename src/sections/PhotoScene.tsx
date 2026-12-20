import { useRef, useState } from 'react'
import { why } from '../content/home'

const { headline, scenes } = why

export function PhotoScene() {
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : scenes[index]

  function move(step: number) {
    setIndex((i) => (i === null ? null : (i + step + scenes.length) % scenes.length))
  }

  return (
    <section id="why" className="shots" aria-labelledby="why-title">
      <div className="wrap">
        <p className="shots__period muted">{why.period}</p>
        <h2 id="why-title" className="shots__title">
          {headline.subject} <span className="blue">{headline.count}</span>이<br />
          {headline.action}
        </h2>
        <div className="shots__grid">
          {scenes.map((scene, i) => (
            <a
              key={scene.src}
              className="shots__item"
              href={scene.src}
              aria-label={`${scene.tag} 교육 현장 사진 확대`}
              aria-haspopup="dialog"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !dialog.current?.showModal) return
                e.preventDefault()
                setIndex(i)
                dialog.current.showModal()
              }}
            >
              <img src={scene.src} alt={`${scene.tag} 교육 현장`} width={1600} height={scene.height} loading="lazy" />
              <span className="shots__plus" aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="shots__note caption muted">{why.sceneNote}</p>
      </div>

      <dialog
        ref={dialog}
        className="shots__viewer"
        aria-label="교육 현장 사진"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
      >
        <button type="button" className="shots__close" aria-label="닫기" onClick={() => dialog.current?.close()}>
          <span className="shots__plus" aria-hidden="true" />
        </button>
        {current && (
          <img
            src={current.src}
            alt={`${current.tag} 교육 현장`}
            onTouchStart={({ touches }) => {
              touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
            }}
            onTouchEnd={({ changedTouches }) => {
              if (!touch.current) return
              const dx = touch.current.x - changedTouches[0].clientX
              const dy = touch.current.y - changedTouches[0].clientY
              touch.current = null
              if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) move(Math.sign(dx))
            }}
          />
        )}
        <div className="shots__controls">
          <span aria-live="polite">{current && `${current.tag} 교육 현장`}</span>
          <button type="button" aria-label="이전 사진" onClick={() => move(-1)} />
          <button type="button" aria-label="다음 사진" onClick={() => move(1)} />
        </div>
      </dialog>
    </section>
  )
}
