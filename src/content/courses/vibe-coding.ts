/** 바이브코딩 교육 — 근거: 프리셋 pbl(공통 교육 + 코칭)·intro, 한화솔루션(바이브코딩으로 화면 만들기·결과물 22건),
 *  네이버페이(바이브코딩 프로젝트, 제한 고객 — 장소 쓰지 않음), LIG D&A(AI 코딩 에이전트 실습), 과정표 도구 실무(바이브코딩 · 현대카드) */
import type { Course } from './types'

export default {
  slug: 'vibe-coding',
  kind: 'topic',
  title: '바이브코딩 교육 — 코딩 없이 내 업무 도구를 완성하는 실습 | 네이티브캠퍼스',
  description:
    '바이브코딩 기업 교육. 말로 지시해 엑셀 취합 도구, 대시보드, 실행 프로그램, 문서 챗봇을 만들고 1:1 코칭으로 완성합니다. 한화솔루션 비개발 직무 20여 명이 결과물 22건을 만들었습니다.',
  h1: '바이브코딩 교육',
  kicker: '비개발 직무 · 1일부터 · 1:1 코칭',
  answer:
    '바이브코딩은 코드를 직접 쓰지 않고 AI에게 말로 지시해 프로그램을 만드는 방식입니다. 네이티브캠퍼스의 바이브코딩 교육은 1일 7시간에서 2일 + 코칭 동안 엑셀 취합 도구, 대시보드, 실행 프로그램처럼 매달 쓰는 도구를 만듭니다. 한화솔루션과 네이버페이에서 바이브코딩 프로젝트 과정을 운영했습니다.',
  fits: [
    '개발 요청 순번을 기다리기엔 작은 업무 도구가 필요할 때',
    '지난 AI 교육 뒤 자리에서 쓰는 도구가 하나도 없을 때',
    '양식이 다른 엑셀 여러 개를 매달 손으로 합치고 있을 때',
    'AI가 만든 화면이 매번 달라 팀에서 같이 쓰기 어려울 때',
  ],
  moduleIds: [
    'agent-workspace',
    'agent-instructions',
    'excel-tool-build',
    'excel-tool-refine',
    'dashboard-build',
    'design-system',
    'win-app-build',
    'project-planning',
  ],
  plans: [
    {
      name: '1일(7시간)',
      detail: '작업 폴더, 업무지시서, Skills를 익힙니다. 엑셀 취합 도구를 만들어 검증하고 시연까지 합니다.',
    },
    {
      name: '공통 교육 2일 + 코칭 2회',
      detail: '하루 6시간씩 대시보드, 문서 챗봇, 기획서를 익힙니다. 코칭 시간에는 각자 과제를 끝까지 만듭니다.',
    },
    {
      name: '프로젝트형',
      detail: '사전학습 2주와 오프라인 3일로 진행합니다. 기획서 피드백 2회를 거쳐 1인 1과제를 완성하고 전원 시연합니다.',
    },
  ],
  cases: [
    {
      company: '한화솔루션',
      text: '비개발 직무 20여 명, 결과물 22건 — 월 1회 2시간 30분 걸리던 엑셀 6개 집계가 20분으로(참가자 보고서 기준)',
      href: '/cases/hanwha-solutions',
    },
    {
      company: '네이버페이',
      text: '1기 15명 4일, 2기 31명 공통 교육과 1:1 코칭 — 직무별 현업 과제를 끝까지 완성',
      href: '/cases/naverpay',
    },
    {
      company: 'LIG D&A',
      text: '코드 대신 업무지시서로 AI 코딩 에이전트에게 대시보드와 엑셀 취합 프로그램을 맡긴 실습',
      href: '/cases/lig-nex1',
    },
    {
      company: '현대카드',
      text: '팀 단위 도구 실무 과정 중 바이브코딩 실습',
    },
  ],
  faq: [
    {
      q: '코딩을 전혀 몰라도 되나요?',
      a: '네. 수강생은 만들 것을 말로 정리하고, 나온 결과를 원본과 대조합니다. 코드 작성은 AI 몫입니다. 한화솔루션 과정 참가자도 영업·물류·인사·재무 담당자였습니다.',
    },
    {
      q: '만든 도구는 어디서 돌아가나요?',
      a: '브라우저에서 여는 HTML 도구로 시작합니다. Windows 실행 파일(.exe)이나 크롬 확장 프로그램으로도 만듭니다. 실행 파일은 AI 없이도 돌아가게 묶습니다.',
    },
    {
      q: 'AI가 만든 숫자를 믿어도 되나요?',
      a: '그대로 믿지 않도록 가르칩니다. 새 달 파일로 다시 돌려 건수와 합계를 원본과 맞춰 봅니다.',
    },
    {
      q: '비용은 어떻게 정해지나요?',
      a: '교육 시간과 인원에 따라 붙는 기술 튜터 수로 정합니다. 출강은 하루 최소 4시간으로 계산합니다. 금액은 문의 주시면 견적서로 드립니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 직접 이야기하고 짭니다. 귀사 업무에서 만들 도구를 함께 고르고 실습 예제로 씁니다. 위 구성은 출발점일 뿐입니다.',
    },
  ],
  // 구성 예시(1일 7시간 · 공통 교육 2일 + 코칭 2회), 대상은 kicker(비개발 직무), 방식은 과정표 project 줄(실습 + 1:1 코칭), 한 차수 정원(pricing CAPACITY)
  facts: [
    { label: '기간', value: '1일 7시간 ~ 2일 + 코칭' },
    { label: '대상', value: '비개발 직무' },
    { label: '인원', value: '한 차수 40명 기준' },
    { label: '방식', value: '실습 + 1:1 코칭' },
  ],
  // 구성 예시 '1일(7시간)' = 작업 폴더 · 업무지시서 · Skills → 엑셀 취합 도구 만들기 · 검증 → 시연. 유쳐 intro 프리셋과 같은 7개 모듈(모두 1시간)
  day: {
    title: '하루 7시간은 이렇게 흘러갑니다',
    note: '1일 7시간 구성 예시입니다. 만든 취합 도구는 원본과 건수 · 합계를 맞춰 검증합니다. 귀사 업무에서 고른 도구로 예제를 바꿉니다.',
    blocks: [
      { module: 'agent-workspace', hours: 1, kind: 'learn' },
      { module: 'agent-instructions', hours: 1, kind: 'learn' },
      { module: 'agent-skills', hours: 1, kind: 'learn' },
      { module: 'excel-tool-build', hours: 1, kind: 'learn' },
      { module: 'excel-tool-refine', hours: 1, kind: 'learn' },
      { module: 'build-lab', hours: 1, kind: 'learn' },
      { module: 'demo', hours: 1, kind: 'learn' },
    ],
  },
  // 구성 예시 '공통 교육 2일 + 코칭 2회' — 대시보드 · 문서 챗봇 · 기획서. 디자인 가이드 · Windows 프로그램은 moduleIds에 있고 하루 시간표에 안 들어간 모듈
  extend: {
    title: '공통 교육 2일과 코칭으로 넓히면',
    note: '하루 6시간씩 이틀 동안 대시보드, 문서 챗봇, 기획서를 익힙니다. 이어지는 코칭 시간에 각자 과제를 끝까지 만듭니다. Windows 실행 프로그램도 더할 수 있습니다.',
    moduleIds: ['dashboard-build', 'design-system', 'rag-chatbot-experience', 'project-planning', 'win-app-build'],
    example: {
      text: '네이버페이에서는 두 기수 46명이 공통 교육과 1:1 코칭을 거쳐 직무별 현업 과제를 완성했습니다.',
      href: '/cases/naverpay',
    },
  },
  related: ['/courses/project', '/courses/ai-agent', '/cases/hanwha-solutions'],
} satisfies Course
