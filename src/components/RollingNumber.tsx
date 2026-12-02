/**
 * 숫자 자리마다 0~9 띠를 세로로 두고 맞는 자리로 굴린다 — 견적 합계가 바뀔 때 숫자가 살아 있게 (2026-12-03 디자인 검토).
 * 글은 보이지 않는 사본(.rolling__text)이 맡는다: 화면 읽기 프로그램과 복사·붙여넣기는 이 사본을 쓴다.
 * JS가 없어도 띠의 위치는 style로 정해져 있어 맞는 숫자가 보인다. 움직임 줄이기면 굴리지 않는다(CSS).
 */
const DIGITS = '0123456789'

export function RollingNumber({ text, className }: { text: string; className?: string }) {
  const chars = [...text]
  return (
    <span className={`rolling ${className ?? ''}`}>
      <span className="rolling__text">{text}</span>
      <span className="rolling__view" aria-hidden="true">
        {chars.map((ch, i) => {
          // 오른쪽에서 센 자리로 key를 준다 — 자릿수가 늘어도 같은 자리의 띠가 이어서 굴러간다
          const key = chars.length - i
          if (!DIGITS.includes(ch)) return <span key={`c${key}`}>{ch}</span>
          return (
            <span key={`d${key}`} className="rolling__slot">
              <span className="rolling__strip" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
                {DIGITS.split('').map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
