import { useState } from 'react'
import { Page } from '../components/Page'
import { ClassQuestions } from '../sections/ClassQuestions'
import { Hero } from '../sections/Hero'
import { ProofStrip } from '../sections/ProofStrip'
import { WhyVerified } from '../sections/WhyVerified'
import { MadeGrid } from '../sections/MadeGrid'
import { TimeSaved } from '../sections/TimeSaved'
import { Process } from '../sections/Process'
import { HowFlow } from '../sections/HowFlow'
import { AudienceBento } from '../sections/AudienceBento'
import { Field } from '../sections/Field'
import { InstructorBand } from '../sections/InstructorBand'
import { Faq } from '../sections/Faq'
import { QuoteCalendar, type Carry } from '../sections/QuoteCalendar'
import { Contact } from '../sections/Contact'

/**
 * 랜딩 (2026-12-03 밤 개편) — 검증된 AI 기업교육 → 왜 검증됐는가(현장 사진·다시 맡긴 곳·맡긴 곳과 한 교육) → 대표 강사 → 설계 방식
 * → 줄어든 시간 → 수강생이 만든 것 → 후기 → 진행 순서 → 한눈에 보기 → 견적 계산 → 질문 → 문의.
 * 과정은 숫자·로고 바로 아래로 올렸다 (2026-12-22 점검: 휴대폰에서 열 화면쯤 내려가야 과정이 나왔다).
 * HR 관점·디자인 관점 검토(같은 날)를 반영: 모듈 탐색기는 과정 페이지로, '그리고 하나 더'는 뺐다(견적은 이미 공개돼 있어 반전이 되지 않는다).
 * 배경은 흰색·연회색·검정이 번갈아 와서 구역이 갈린다.
 */
export function Home() {
  const [carry, setCarry] = useState<Carry | null>(null)
  return (
    <Page tone="paper">
      <Hero />
      <ProofStrip />
      <AudienceBento />
      <WhyVerified />
      <InstructorBand />
      <HowFlow />
      <TimeSaved />
      <MadeGrid />
      <ClassQuestions />
      <Field />
      <Process />
      <QuoteCalendar onSend={setCarry} />
      <Faq />
      <Contact carry={carry} />
    </Page>
  )
}
