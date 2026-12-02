import { useState } from 'react'
import { Page } from '../components/Page'
import { Hero } from '../sections/Hero'
import { ProofStrip } from '../sections/ProofStrip'
import { WhyVerified } from '../sections/WhyVerified'
import { MadeGrid } from '../sections/MadeGrid'
import { TimeSaved } from '../sections/TimeSaved'
import { Process } from '../sections/Process'
import { HowFlow } from '../sections/HowFlow'
import { AudienceBento } from '../sections/AudienceBento'
import { CatalogExplorer } from '../sections/CatalogExplorer'
import { Field } from '../sections/Field'
import { InstructorBand } from '../sections/InstructorBand'
import { Faq } from '../sections/Faq'
import { Glance } from '../sections/Glance'
import { Finale } from '../sections/Finale'
import { QuoteCalendar, type Carry } from '../sections/QuoteCalendar'
import { Contact } from '../sections/Contact'

/**
 * 랜딩 (2026-12-03 개편) — 검증된 AI 기업교육 → 왜 검증됐는가(맡긴 곳·다시 부른 곳·숫자·교육 이력) → 만든 사람 → 설계 방식 → 대상·과정 → 사례(결과물) → 현장 → 진행 순서 → 질문 → 그리고 하나 더(견적) → 문의
 * 경쟁사 25곳 비교: 범주가 보이는 꼬리표 + 짧은 약속 + 같은 화면의 근거가 가장 잘 읽혔다.
 */
export function Home() {
  const [carry, setCarry] = useState<Carry | null>(null)
  return (
    <Page tone="paper">
      <Hero />
      <ProofStrip />
      <WhyVerified />
      <InstructorBand />
      <HowFlow />
      <AudienceBento />
      <CatalogExplorer />
      <TimeSaved />
      <MadeGrid />
      <Field />
      <Process />
      <Glance />
      <Faq />
      <Finale />
      <QuoteCalendar onSend={setCarry} />
      <Contact carry={carry} />
    </Page>
  )
}
