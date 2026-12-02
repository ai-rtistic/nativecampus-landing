import { useState } from 'react'
import { Page } from '../components/Page'
import { StageHero } from '../sections/StageHero'
import { OnePerson } from '../sections/OnePerson'
import { AudienceBento } from '../sections/AudienceBento'
import { CatalogExplorer } from '../sections/CatalogExplorer'
import { CaseBento } from '../sections/CaseBento'
import { QuoteCalendar, type Carry } from '../sections/QuoteCalendar'
import { Faq } from '../sections/Faq'
import { Contact } from '../sections/Contact'

/** 랜딩 — 설계 6.1 순서: 무대 → 선언 → 대상 → 과정 → 사례 → 견적·일정 → 질문 → 문의 */
export function Home() {
  const [carry, setCarry] = useState<Carry | null>(null)
  return (
    <Page tone="stage">
      <StageHero />
      <OnePerson />
      <AudienceBento />
      <CatalogExplorer />
      <CaseBento />
      <QuoteCalendar onSend={setCarry} />
      <Faq />
      <Contact carry={carry} />
    </Page>
  )
}
