/** 고객 사례 9편 — 랜딩 벤토·사례 목록·사례 상세·과정 페이지가 쓴다. 순서가 목록 순서다 */
import type { Case } from './types'
import hanwha from './hanwha-solutions'
import samsung from './samsung-ds'
import nexon from './nexon-korea'
import naverpay from './naverpay'
import skes from './sk-es'
import hansae from './hansae'
import lig from './lig-nex1'
import cosmax from './cosmax'
import bok from './bank-of-korea'

export type { Case } from './types'

export const CASES: Case[] = [hanwha, samsung, nexon, naverpay, skes, hansae, lig, cosmax, bok]

export const findCase = (slug: string) => CASES.find((c) => c.slug === slug)

export type CaseCard = { slug: string; company: string; industry: string; line: string; stat: { n: string; label: string } }

export const CASE_CARDS: CaseCard[] = CASES.map((c) => ({ slug: c.slug, company: c.company, industry: c.industry, ...c.card }))
