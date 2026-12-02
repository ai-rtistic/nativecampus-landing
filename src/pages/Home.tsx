import { useState } from 'react'
import { Page } from '../components/Page'
import { Hero } from '../sections/Hero'
import { ProofStrip } from '../sections/ProofStrip'
import { MadeGrid } from '../sections/MadeGrid'
import { HowFlow } from '../sections/HowFlow'
import { AudienceBento } from '../sections/AudienceBento'
import { CatalogExplorer } from '../sections/CatalogExplorer'
import { Field } from '../sections/Field'
import { InstructorBand } from '../sections/InstructorBand'
import { Faq } from '../sections/Faq'
import { Finale } from '../sections/Finale'
import { QuoteCalendar, type Carry } from '../sections/QuoteCalendar'
import { Contact } from '../sections/Contact'

/**
 * 랜딩 (2026-12-03 개편) — 무엇을 하는 곳인지 → 근거 → 보여 주기 → 짜는 방식 → 대상·과정 → 현장 → 강사 → 질문 → 그리고 하나 더(견적) → 문의
 * 경쟁사 25곳 비교: 범주가 보이는 꼬리표 + 짧은 약속 + 같은 화면의 근거가 가장 잘 읽혔다.
 */
export function Home() {
  const [carry, setCarry] = useState<Carry | null>(null)
  return (
    <Page tone="paper">
      <Hero />
      <ProofStrip />
      <MadeGrid />
      <HowFlow />
      <AudienceBento />
      <CatalogExplorer />
      <Field />
      <InstructorBand />
      <Faq />
      <Finale />
      <QuoteCalendar onSend={setCarry} />
      <Contact carry={carry} />
    </Page>
  )
}
