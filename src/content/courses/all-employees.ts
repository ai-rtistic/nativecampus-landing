/** 전 직원 AI 교육 — 사실 근거: 과정표 basic 줄, 대상 all-employees, 프리셋 all-staff, 사례 lig-nex1 · samsung-ds */
import type { Course } from './types'

export default {
  slug: 'all-employees',
  kind: 'audience',
  title: '전 직원 AI 교육 — 수백 명을 같은 기준으로, 차수를 나눠 | 네이티브캠퍼스',
  description:
    '전 직원 AI 교육을 반나절에서 2일 사이로 짭니다. 보안 수칙, 프롬프트, 문서 작성, AI 에이전트 실습까지 한 기준으로 맞춥니다. 한 차수는 80명까지이고, 더 많으면 차수를 나눕니다.',
  h1: '전 직원 AI 교육, 모두 같은 출발선에서',
  kicker: '전 직원 · 반나절~2일 · 차수 운영',
  answer:
    '네이티브캠퍼스의 전 직원 AI 교육은 모든 직원이 같은 기준으로 생성형 AI를 쓰게 만드는 과정입니다. 반나절에서 2일까지 짜고, 한 차수는 80명까지이며 인원이 많으면 같은 내용을 차수로 나눠 반복합니다. LIG D&A · 셀트리온 · 삼성전자 DS부문 임직원 교육을 맡았습니다.',
  fits: [
    '전사 AI 도입 전에 모든 직원의 출발선을 맞춰야 할 때',
    '사업장이 여러 곳이라 같은 내용을 차수로 반복해야 할 때',
    'AI를 매일 쓰는 직원과 처음 쓰는 직원이 한 반에 섞일 때',
    '사내 자료를 외부 AI에 넣지 않는 기준부터 세워야 할 때',
  ],
  moduleIds: ['genai-basics', 'ai-policy', 'prompt-engineering', 'custom-ai-gems', 'ai-writing', 'deep-research', 'agent-workspace', 'agent-first-result'],
  plans: [
    { name: '반나절(4시간)', detail: 'AI 원리와 보안 수칙을 먼저 봅니다. 이어서 사내 활용 기준을 정하고, 프롬프트를 2시간 실습합니다.' },
    { name: '1일(7시간)', detail: '반나절 구성에 두 가지를 더합니다. 내 업무 전용 AI 만들기, 그리고 메일 · 회의록 작성 실습입니다.' },
    { name: '2일', detail: '첫날 구성 뒤에 AI 에이전트를 다룹니다. 작업 폴더 정리부터 뉴스 브리핑 대시보드까지 직접 만듭니다.' },
  ],
  cases: [
    {
      company: 'LIG D&A',
      text: '전사 임직원 2일 과정을 4개 차수로 운영했습니다. 사내 자료 없이 공개 논문과 가상 데이터로 대시보드와 엑셀 취합 프로그램을 만들었습니다.',
      href: '/cases/lig-nex1',
    },
    {
      company: '삼성전자 DS부문',
      text: '하루 과정을 여러 차수로 반복했습니다. 오전에는 강의, 오후에는 조별로 직무 과제를 골라 가상 데이터로 풀었습니다.',
      href: '/cases/samsung-ds',
    },
    { company: '셀트리온', text: '임직원을 대상으로 생성형 AI 실무 교육을 진행했습니다.' },
  ],
  faq: [
    {
      q: '수백 명도 할 수 있나요?',
      a: '네. 한 차수는 80명까지 받습니다. 그보다 많으면 같은 내용으로 차수를 나눕니다. 60명을 넘으면 한 번에 할지, 나눌지 귀사가 고릅니다.',
    },
    {
      q: '실습은 누가 봐 주나요?',
      a: '강사 외에 기술 튜터가 함께 들어갑니다. 35명까지는 튜터 2명입니다. 인원이 15명 늘 때마다 튜터를 1명 더합니다.',
    },
    {
      q: '사내 데이터를 외부 AI에 넣어야 하나요?',
      a: '아니요. 실습은 가상 데이터로 합니다. 사내 자료는 귀사가 허용한 도구와 환경에서만 다룹니다. 폐쇄망 같은 보안 환경은 미리 맞춥니다.',
    },
    {
      q: '사업장이 여러 곳이면요?',
      a: '전국 사업장과 연구소로 출강합니다. 지방 출장비는 견적에 넣어 안내합니다. 온라인으로도 진행할 수 있습니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 직접 이야기하고 짭니다. 위 구성은 출발점이고, 귀사의 대상과 보안 환경에 맞춰 다시 짭니다.',
    },
  ],
  // 과정표 줄(유쳐 content.ts courseLineup basic: 반나절~2일 · 수십~수백 명 · 차수 운영 · 강의 + 실습)과 한 차수 정원(pricing CAPACITY)
  facts: [
    { label: '기간', value: '반나절~2일' },
    { label: '대상', value: '전 직원 · 차수 운영' },
    { label: '인원', value: '한 차수 80명까지' },
    { label: '방식', value: '강의 + 실습' },
  ],
  // 구성 예시 '1일(7시간)' = 반나절(원리 · 보안 수칙 · 활용 기준 · 프롬프트 2시간) + 업무 전용 AI + 메일 · 회의록. 순서는 moduleIds 순서
  day: {
    title: '하루 7시간은 이렇게 흘러갑니다',
    note: '1일 7시간 구성 예시입니다. 앞의 4시간만 떼면 반나절 과정이 됩니다. 대상과 보안 환경을 듣고 순서와 시간을 고칩니다.',
    blocks: [
      { module: 'genai-basics', hours: 1, kind: 'learn' },
      { module: 'ai-policy', hours: 1, kind: 'learn' },
      { module: 'prompt-engineering', hours: 2, kind: 'learn' },
      { module: 'custom-ai-gems', hours: 2, kind: 'learn' },
      { module: 'ai-writing', hours: 1, kind: 'learn' },
    ],
  },
  // 구성 예시 '2일' — 첫날 뒤에 에이전트(작업 폴더 → 뉴스 브리핑 대시보드). deep-research는 moduleIds에 있고 하루 시간표에 안 들어간 모듈
  extend: {
    title: '이틀로 늘리면',
    note: '둘째 날은 AI 에이전트로 넘어갑니다. 작업 폴더를 정리하는 데서 시작해 뉴스 브리핑 대시보드를 직접 만듭니다. 조사 보고서 초안 실습도 더할 수 있습니다.',
    moduleIds: ['agent-workspace', 'agent-first-result', 'deep-research'],
    example: {
      text: 'LIG D&A은 2일 과정을 4개 차수로 나눠 운영했습니다. 사내 자료 없이 공개 논문과 가상 데이터로 대시보드와 엑셀 취합 프로그램을 만들었습니다.',
      href: '/cases/lig-nex1',
    },
  },
  related: ['/courses/new-hire', '/courses/ai-agent', '/cases/lig-nex1'],
} satisfies Course
