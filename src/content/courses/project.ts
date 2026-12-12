/** 프로젝트형 AI 교육 — 사실 근거: 과정표 project 줄, method.project, 프리셋 pbl, 사례 hanwha-solutions · naverpay(과제 유형만) · hansae · sk-es · nexon-korea */
import type { Course } from './types'

export default {
  slug: 'project',
  kind: 'audience',
  title: '프로젝트형 AI 교육(PBL) — 1인 1과제를 1:1 코칭으로 완성 | 네이티브캠퍼스',
  description:
    '프로젝트형 AI 교육(PBL)은 수강생마다 자기 업무 과제 하나를 정해 기획부터 완성까지 강사와 기술 튜터가 1:1로 코칭합니다. 15~30명, 2일 + 코칭부터 4주까지. 한화솔루션 · 네이버페이 · SK E&S 과정을 맡았습니다.',
  h1: '프로젝트형 AI 교육, 끝나면 업무 도구가 남습니다',
  kicker: 'PBL · 1:1 코칭 · 15~30명',
  answer:
    '네이티브캠퍼스의 프로젝트형 AI 교육은 수강생마다 자기 업무 과제 하나를 정하고 강사와 기술 튜터가 기획부터 완성까지 1:1로 코칭하는 과정입니다. 15~30명이 2일 + 코칭이나 4주 동안 진행합니다. 끝나면 실제로 쓰는 업무 도구가 남습니다. 한화솔루션 · 네이버페이 · 한세실업 · SK E&S · 넥슨코리아 과정을 운영했습니다.',
  fits: [
    '강의는 들었는데 다음 날 업무로 이어지지 않았을 때',
    '개발 부서에 맡기기엔 작고 손으로 하기엔 반복되는 일이 있을 때',
    '핵심 인재 15~30명이 각자 결과물을 내야 할 때',
    '교육 성과를 시연과 발표로 확인하고 싶을 때',
  ],
  moduleIds: ['task-discovery', 'project-planning', 'agent-instructions', 'agent-skills', 'dashboard-build', 'rag-chatbot-experience', 'build-lab', 'demo'],
  plans: [
    {
      name: '2일 + 코칭 2회',
      detail: '공통 이론 교육 6시간을 2회 듣습니다. 이어서 6시간 코칭 2회 동안 각자 과제를 만들고 마지막에 결과를 발표합니다.',
    },
    {
      name: '4주',
      detail: '첫 주에 진단하고 과제를 확정합니다. 둘째 · 셋째 주는 온라인 코칭으로 만들고 넷째 주에 팀 표준 절차를 정리해 발표합니다. 넥슨코리아 10개 조가 이 순서로 진행했습니다.',
    },
    {
      name: 'PoC 멘토링',
      detail: '과제 기획서와 착수 워크숍으로 시작합니다. 1:1 멘토링마다 기록과 다음 할 일을 남기고 사이사이 메신저로 질문을 받습니다.',
    },
  ],
  cases: [
    {
      company: '한화솔루션',
      text: '비개발 직무 20여 명이 사전학습 2주와 오프라인 3일 동안 1인 1과제로 업무 도구 22건을 만들었습니다.',
      href: '/cases/hanwha-solutions',
    },
    {
      company: '네이버페이',
      text: '두 기수 46명 과정입니다. 결제 · 정산 · 법무 · CS 담당자가 문서 질의응답 챗봇, 업무 데이터 대시보드 같은 유형의 과제를 완성했습니다.',
      href: '/cases/naverpay',
    },
    {
      company: '한세실업',
      text: '원가 · 내부회계 실무자가 반복 업무 도구를 만들었습니다. 그중 하나가 테크팩 PDF의 표를 원가 계산 엑셀로 옮기는 도구입니다.',
      href: '/cases/hansae',
    },
    {
      company: 'SK E&S',
      text: '직원이 자기 업무용 AI 에이전트를 만드는 멘토링을 2025년과 2026년 두 해 맡았습니다.',
      href: '/cases/sk-es',
    },
  ],
  faq: [
    {
      q: 'AI PBL이란 무엇인가요?',
      a: 'PBL(Project-Based Learning)은 강의를 듣는 대신 과제를 끝까지 풀면서 배우는 방식입니다. AI PBL에서는 수강생이 자기 반복 업무를 과제로 고르고, AI와 함께 그 일을 줄이는 도구를 만듭니다. 순서는 공통 교육, 과제 기획, 제작과 코칭, 발표입니다.',
    },
    {
      q: '일반 AI 강의와 무엇이 다른가요?',
      a: '강의는 모두 같은 예제를 따라 하고, PBL은 저마다 다른 결과물을 냅니다. 대신 시간이 더 들고 수강생마다 과제 하나가 필요합니다. 먼저 기본기를 넓히려면 전 직원 교육이 맞습니다.',
    },
    {
      q: '코딩을 몰라도 되나요?',
      a: '네. 코드는 AI가 씁니다. 수강생은 만들 것을 정하고 결과가 맞는지 확인합니다. 한화솔루션 참가자도 모두 비개발 직무였습니다.',
    },
    {
      q: '과제는 어떻게 정하나요?',
      a: '반복 업무나 불편한 일 가운데 하나를 고릅니다. 문제와 기능, 쓸 데이터를 기획서로 적고 강사 피드백을 받습니다.',
    },
    {
      q: '코칭은 어떻게 진행되나요?',
      a: '강사와 기술 튜터가 자리를 돌며 수강생을 한 명씩 봅니다. 강사는 과제 방향을 잡고, 튜터는 막힌 실습을 그 자리에서 풉니다.',
    },
    {
      q: '사내 데이터를 써야 하나요?',
      a: '실습은 가상 데이터로 합니다. 사내 자료는 귀사가 허용한 도구와 환경에서만 다룹니다. SK E&S 과제도 보안 환경에 맞춰 데이터를 골랐습니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 과제와 일정을 직접 정합니다. 위 구성은 출발점입니다. 귀사 상황에 맞춰 다시 짭니다.',
    },
  ],
  // 과정표 줄(유쳐 content.ts courseLineup project: 2일 + 코칭 · 4주 · PoC 멘토링 · 핵심 인재 15~30명 · 실습 + 1:1 코칭)
  facts: [
    { label: '기간', value: '2일 + 코칭 · 4주' },
    { label: '대상', value: '핵심 인재' },
    { label: '인원', value: '15~30명' },
    { label: '방식', value: '실습 + 1:1 코칭' },
  ],
  // 구성 예시 '공통 이론 교육 6시간'의 하루를 moduleIds 앞 6개(모두 1시간)로 펼친 것. 제작 실습 · 시연은 코칭 쪽
  day: {
    title: '공통 교육 하루는 이렇게 흘러갑니다',
    note: '공통 교육 6시간 하루의 구성 예시입니다. 과제를 찾고 기획한 뒤, 만들 때 쓸 기법을 익힙니다. 귀사 과제에 맞춰 모듈을 바꿉니다.',
    blocks: [
      { module: 'task-discovery', hours: 1, kind: 'learn' },
      { module: 'project-planning', hours: 1, kind: 'learn' },
      { module: 'agent-instructions', hours: 1, kind: 'learn' },
      { module: 'agent-skills', hours: 1, kind: 'learn' },
      { module: 'dashboard-build', hours: 1, kind: 'learn' },
      { module: 'rag-chatbot-experience', hours: 1, kind: 'learn' },
    ],
  },
  // 구성 예시 '2일 + 코칭 2회' — 코칭 시간에 각자 과제를 만들고 마지막에 발표
  extend: {
    title: '코칭으로 이어지면',
    note: '코칭은 6시간씩 2회입니다. 각자 자기 과제를 만들고 강사와 기술 튜터가 한 명씩 봅니다. 마지막에 결과를 시연합니다.',
    moduleIds: ['build-lab', 'demo'],
    example: {
      text: '한화솔루션에서는 비개발 직무 20여 명이 사전학습 2주와 오프라인 3일을 거쳐 업무 도구 22건을 완성했습니다.',
      href: '/cases/hanwha-solutions',
    },
  },
  related: ['/courses/vibe-coding', '/courses/ai-agent', '/cases/hanwha-solutions'],
} satisfies Course
