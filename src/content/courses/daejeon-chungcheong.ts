/**
 * 대전 · 충청 기업 AI 교육 (2026-12-04) — '대전 기업 AI 교육' '충청 AI 교육' 검색어.
 * 실제 출강 기록(거래 정산 자료 지역 칸 — 대전)과 사례 lig-nex1. LIG D&A는 제한 고객이 아니라 장소와 함께 써도 된다.
 * 도시 이름만 바꾼 페이지 금지 — 세종 · 충청은 '출강 범위'로만 쓰고 실적처럼 쓰지 않는다.
 */
import type { Course } from './types'

export default {
  slug: 'daejeon-chungcheong',
  kind: 'region',
  title: '대전 · 충청 기업 AI 교육 — 연구소 · 사업장 출강 과정 | 네이티브캠퍼스',
  description:
    '대전 · 세종 · 충청 연구소와 사업장으로 출강하는 기업 AI 교육. LIG D&A 전사 생성형 AI 과정을 2026년 4~5월 대전에서 2일 과정 4개 차수로 운영했습니다. 사내 자료 없이 가상 데이터로 실습합니다.',
  h1: '대전 · 충청 기업 AI 교육, 연구소로 갑니다',
  kicker: '대전 · 세종 · 충청',
  answer:
    '네이티브캠퍼스는 대전 · 세종 · 충청의 연구소와 사업장으로 출강해 생성형 AI와 AI 에이전트 실습 교육을 합니다. LIG D&A 전사 생성형 AI 과정은 2026년 4~5월 대전에서 2일 과정 4개 차수, 모두 8일을 진행했습니다. 보안 기준상 사내 자료 없이, 업무지시서 한 장으로 AI에게 엑셀 취합 · 대시보드 · 실행 프로그램을 맡기는 실습을 했습니다.',
  fits: [
    '방산 · 연구소처럼 사내 자료를 실습에 가져올 수 없는 보안 환경일 때',
    '직무가 제각각인 전 직원을 같은 기준으로, 차수를 나눠 가르쳐야 할 때',
    '대전 · 충청 사업장에서 하루 6시간씩 이틀 실습을 원할 때',
  ],
  moduleIds: ['genai-basics', 'ai-policy', 'agent-workspace', 'agent-instructions', 'excel-tool-build', 'dashboard-build', 'win-app-build', 'report-automation'],
  plans: [
    { name: '2일(하루 6시간)', detail: '에이전트 원리와 업무지시서 쓰기를 익히고, 엑셀 취합 프로그램 · 대시보드 · 리서치 보고서를 만듭니다.' },
    { name: '차수 운영', detail: '같은 2일 과정을 차수로 반복하고, 차수마다 실습 데이터를 바꿔 진행합니다.' },
    { name: '보안 환경', detail: '공개 자료와 가상 데이터만 쓰고, 회사가 허용한 도구 안에서 진행합니다.' },
  ],
  cases: [
    {
      company: 'LIG D&A',
      text: '전사 생성형 AI 과정 — 2026년 4~5월 대전, 2일 과정 4개 차수(8일), 하루 6시간',
      href: '/cases/lig-nex1',
    },
  ],
  faq: [
    { q: '보안 구역 안에서도 교육할 수 있나요?', a: '네. 사내 자료 대신 공개 자료와 가상 데이터로 실습을 짜고, 쓸 수 있는 도구와 네트워크는 미리 협의합니다.' },
    { q: '대전 · 충청까지 오시면 출장비가 붙나요?', a: '네. 지방 출장비는 견적서에 따로 적습니다. 강사 · 튜터 단가는 수도권과 같습니다.' },
    { q: '수백 명도 되나요?', a: '네. 한 차수는 80명까지이고, 많으면 같은 내용을 차수로 나눕니다. LIG D&A는 4개 차수로 운영했습니다.' },
  ],
  facts: [
    { label: '기간', value: '2일 · 차수 반복' },
    { label: '대상', value: '전 직원' },
    { label: '인원', value: '한 차수 80명까지' },
    { label: '방식', value: '출강 · 가상 데이터 실습' },
  ],
  // 2일 중 하루의 구성 예시 — 칸은 과정표 모듈 시간 그대로(모두 1시간)
  day: {
    title: '하루 6시간은 이렇게 흘러갑니다',
    note: '2일 과정 중 하루의 구성 예시입니다. 원리와 업무지시서를 익힌 뒤, 가상 데이터로 도구를 하나씩 만들어 갑니다.',
    blocks: [
      { module: 'genai-basics', hours: 1, kind: 'learn' },
      { module: 'agent-workspace', hours: 1, kind: 'learn' },
      { module: 'agent-instructions', hours: 1, kind: 'learn' },
      { module: 'excel-tool-build', hours: 1, kind: 'learn' },
      { module: 'dashboard-build', hours: 1, kind: 'learn' },
      { module: 'report-automation', hours: 1, kind: 'learn' },
    ],
  },
  related: ['/courses/all-employees', '/cases/lig-nex1'],
} satisfies Course
