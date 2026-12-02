import type { CSSProperties } from 'react'
import { why } from '../content/home'

/**
 * 사진 장면 — 둥근 틀 안에서 실제 현장 사진이 넘어가고, 사진마다 사실 하나(data-fx="pin").
 * 전체 화면으로 덮지 않는다(오너: 너무 크면 부담스럽다).
 * 주장을 나열하지 않고 한 장에 증거 하나. JS가 없거나 움직임 줄이기면 사진 세 장이 차례로 놓인다.
 */
export function PhotoScene() {
  return (
    <section className="pin pin--always shots" data-fx="pin" style={{ '--n': why.scenes.length } as CSSProperties} aria-label="교육 현장과 숫자">
      <div className="pin__in">
        <div className="wrap">
          <div className="shots__frame">
            {why.scenes.map((s, i) => (
              <figure key={s.src} className="shots__item" style={{ '--k': i, ...('pos' in s && s.pos ? { '--pos': s.pos } : {}) } as CSSProperties}>
                <img src={s.src} alt={`${s.tag} 교육 현장 (얼굴 가림)`} width={1600} height={1200} loading="lazy" />
                <span className="shots__where caption">현장 · {s.tag}</span>
                <figcaption>
                  <p className="shots__big">{s.big}</p>
                  <p className="shots__line">{s.line}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="caption muted shots__note">{why.sceneNote}</p>
        </div>
      </div>
    </section>
  )
}
