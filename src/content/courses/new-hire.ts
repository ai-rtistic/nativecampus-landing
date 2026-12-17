/** 신입사원 AI 교육 — 사실 근거: 과정표 newhire 줄, 대상 new-hire, 사례 bank-of-korea(파트너 경유 · 과제 유형만) */
import type { Course } from './types'

export default {
  slug: 'new-hire',
  kind: 'audience',
  title: '신입사원 AI 교육 — 입사 첫 달부터 쓰는 생성형 AI | 네이티브캠퍼스',
  description:
    '신입사원 AI 교육을 입문 교육 일정 안에 하루로 넣습니다. 보안 수칙과 프롬프트를 배우고 메일 · 보고서 · 엑셀을 실습한 뒤 팀 과제로 마무리합니다. 롯데케미칼 · 미래에셋증권 · 한국은행 신입 과정을 맡았습니다.',
  h1: '신입사원 AI 교육, 부서 배치 전 하루',
  kicker: '신입 · 1일 과정',
  answer:
    '네이티브캠퍼스의 신입사원 AI 교육은 입문 교육 일정에 하루 8시간을 넣는 생성형 AI 과정입니다. 사내 보안 기준을 먼저 잡고 메일 · 보고서 · 엑셀을 AI로 다룬 뒤 팀 과제로 묶습니다. 롯데케미칼 · 미래에셋증권 · 한국은행 신입 과정을 운영했습니다.',
  fits: [
    '입문 교육 일정 중 하루를 AI에 쓰고 싶을 때',
    '신입이 사내 자료를 외부 AI에 넣기 전에 기준을 알려야 할 때',
    '부서에 가기 전에 메일 · 회의록 · 엑셀 기본기를 맞추고 싶을 때',
    '교육 마지막에 동기들과 결과물 하나를 함께 내게 하고 싶을 때',
  ],
  moduleIds: ['genai-basics', 'ai-policy', 'prompt-engineering', 'ai-writing', 'deep-research', 'data-analysis', 'data-collect', 'dashboard-build'],
  plans: [
    { name: '1일(8시간)', detail: '배우는 시간 6시간, 팀 과제 2시간입니다. 팀마다 주제를 정해 조사하고 초안을 써서 공유합니다.' },
    { name: '여러 날', detail: '데이터 수집과 분석, 보고서 작성까지 넓힙니다. 매일 팀 프로젝트를 이어 가고 마지막 날 발표합니다.' },
  ],
  cases: [
    {
      company: '롯데케미칼',
      text: '신입사원 하루 8시간 과정입니다. 보안 수칙과 프롬프트를 배우고 메일 · 보고서 · 엑셀 실습 뒤 팀 과제를 냈습니다.',
    },
    { company: '미래에셋증권', text: '신입 과정에서 뉴스 데이터를 모으고 대시보드로 정리하는 실습을 했습니다.' },
    {
      company: '한국은행',
      text: '신입 행원 4일 28시간 과정입니다. 과제 유형은 장별 보고서 자동 작성과 공개 통계 분석 보고서였습니다.',
      href: '/cases/bank-of-korea',
    },
  ],
  faq: [
    {
      q: '입문 교육 일정에 맞출 수 있나요?',
      a: '네. 기본은 하루 8시간입니다. 일정이 더 있으면 데이터 분석과 보고서 실습, 팀 프로젝트를 더합니다.',
    },
    {
      q: '신입에게 사내 자료를 쓰게 하나요?',
      a: '아니요. 실습은 가상 데이터로 합니다. 사내 자료는 귀사가 허용한 도구와 환경에서만 다룹니다.',
    },
    {
      q: '한 기수 인원이 많아도 되나요?',
      a: '최소 인원은 없습니다. 한 차수는 40명이 기준입니다. 35명까지 기술 튜터 2명, 40명까지 3명이 붙습니다. 40명을 조금 넘으면 한 차수로 맞출 수 있고 많이 넘으면 차수를 나눕니다. 인원을 적어 문의해 주세요.',
    },
    {
      q: '신입은 무엇을 챙기면 되나요?',
      a: '노트북과 사내 계정, 인터넷 연결이 필요합니다. 보안 때문에 준비가 어려우면 미리 협의해 맞춥니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 직접 이야기하고 짭니다. 귀사의 입문 교육 흐름에 맞춰 시간표를 고칩니다.',
    },
  ],
  // 과정표 줄(유쳐 content.ts courseLineup newhire: 1일 · 신입 기수 단위 · 강의 + 실습)과 한 차수 정원(pricing CAPACITY)
  facts: [
    { label: '기간', value: '1일 8시간' },
    { label: '대상', value: '신입 기수 단위' },
    { label: '인원', value: '한 차수 40명 기준' },
    { label: '방식', value: '강의 + 실습' },
  ],
  // 구성 예시 '배우는 시간 6시간, 팀 과제 2시간'을 과정표 모듈 시간으로 펼친 것. 순서는 moduleIds 순서
  day: {
    title: '하루는 이렇게 흘러갑니다',
    note: '1일 8시간 구성 예시입니다. 입문 교육 일정에 맞춰 순서와 시간을 고칩니다.',
    blocks: [
      { module: 'genai-basics', hours: 1, kind: 'learn' },
      { module: 'ai-policy', hours: 1, kind: 'learn' },
      { module: 'prompt-engineering', hours: 2, kind: 'learn' },
      { module: 'ai-writing', hours: 1, kind: 'learn' },
      { module: 'deep-research', hours: 1, kind: 'learn' },
      { label: '팀 과제', hours: 2, kind: 'team', text: '팀마다 주제를 정해 조사하고 초안을 써서 공유합니다.' },
    ],
  },
  extend: {
    title: '며칠이 더 있으면',
    note: '데이터 수집과 분석, 보고서 작성까지 넓힙니다. 매일 팀 프로젝트를 이어 가고 마지막 날 발표합니다.',
    moduleIds: ['data-collect', 'data-analysis', 'dashboard-build'],
    end: { tag: '마지막 날', title: '팀 프로젝트 발표', text: '매일 이어 온 과제를 발표합니다' },
    example: { text: '한국은행 신입 행원 과정은 4일 28시간이었습니다. 과제 유형은 장별 보고서 자동 작성과 공개 통계 분석 보고서였습니다.', href: '/cases/bank-of-korea' },
  },
  related: ['/courses/all-employees', '/courses/ai-agent', '/cases/bank-of-korea'],
} satisfies Course
