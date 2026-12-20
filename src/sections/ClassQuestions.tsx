import { useEffect, useRef, useState } from 'react'
import './ClassQuestions.css'

const sample = import.meta.env.PROD ? '/sample' : '/sample.html'
const scenes = [['work','수강생 답변'],['gallery','실습 결과물'],['questions','수업 질문']]
export function ClassQuestions() {
  useEffect(() => {
    if (location.hash !== '#class-questions') return
    const show = () => document.getElementById('class-questions')?.scrollIntoView({ behavior: 'instant' })
    // 위쪽 실습 이미지가 뒤늦게 열려도 시안 위치를 맞춘다.
    const resize = new ResizeObserver(show)
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    function stop() {
      resize.disconnect()
      events.forEach(event => window.removeEventListener(event, stop))
    }
    resize.observe(document.body)
    events.forEach(event => window.addEventListener(event, stop))
    const timer = window.setTimeout(stop, 7000)
    return () => {
      clearTimeout(timer)
      stop()
    }
  }, [])
  const [selected, select] = useState(0)
  const [paused, pause] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  const motion = () => frame.current?.contentWindow?.postMessage({ type: 'class-preview', paused }, location.origin)
  useEffect(motion, [paused])
  const screen = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = screen.current!
    const resize = new ResizeObserver(() => el.style.setProperty('--scale', String(el.clientWidth / 1350)))
    resize.observe(el)
    return () => resize.disconnect()
  }, [])
  const url = sample + '#' + scenes[selected][0]
  return (
    <section id="class-questions" className="section cq" aria-labelledby="cq-title">
      <div className="wrap cq-layout">
        <div className="cq-intro">
          <p className="eyebrow">실시간 화이트보드</p>
          <h2 className="title" id="cq-title">질문이 오가는<br/><span className="blue">참여형 AI 교육.</span></h2>
          <p className="subtitle">실습하다 막힌 곳을 올리면 강사가 그 자리에서 시연합니다. 같은 과제도 동료들은 어떻게 풀었는지 한 화면에서 비교해 봅니다.</p>
          <a className="nc-btn nc-btn--primary" href={url} target="_blank" rel="noopener" aria-label="샘플 화이트보드 보기 (새 탭)">샘플 화이트보드 보기 <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
        </div>
        <div className="cq-visual">
          <div className="cq-screen" ref={screen}>
            <a href={url} target="_blank" rel="noopener" aria-label={scenes[selected][1]+' 크게 보기 (새 탭)'}>
              <iframe title="화이트보드 수업 미리보기" ref={frame} onLoad={motion} src={sample + '?preview#' + scenes[selected][0]} tabIndex={-1} aria-hidden="true" loading="lazy"/>
            </a>
          </div>
          <div className="cq-foot" aria-hidden="true"></div>
          <div role="group" aria-label="수업 장면 선택" className="cq-days">
            {scenes.map(([id,name], i) => <button key={id} aria-pressed={selected === i} onClick={() => select(i)}>{name}</button>)}
            <button className="cq-play" aria-label={paused?'수업 장면 재생':'수업 장면 일시정지'} onClick={()=>pause(!paused)}>
              <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={paused?'M5 3L17 10 5 17Z':'M5 4h3v12H5zM12 4h3v12h-3z'}/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
