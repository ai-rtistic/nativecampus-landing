/** 직무별 AI 교육 — 사실 근거: 과정표 job 줄, 대상 job-specific, 사례 samsung-ds · cosmax(파트너 경유 · 과제 유형만) */
import type { Course } from './types'

export default {
  slug: 'job-specific',
  kind: 'audience',
  title: '직무별 AI 교육 — 부서 업무가 곧 실습 예제 | native campus',
  description:
    '직무별 AI 교육은 인사 · 재무 · 영업 · 구매 · 마케팅 부서 업무를 본뜬 예제로 실습합니다. 반나절~1일로 하거나 주 1회씩 4주로 나눕니다. 삼성전자 DS부문 · 현대캐피탈 · 코스맥스 직무별 과정을 맡았습니다.',
  h1: '직무별 AI 교육, 부서 업무로 실습합니다',
  kicker: '직무 · 부서 단위 · 반나절~4주',
  answer:
    '부서 단위로 나눠, 그 부서의 실제 업무를 예제로 실습하는 AI 교육입니다. 인사 · 재무 · 영업 · 구매 · 마케팅마다 예제를 따로 만듭니다. 삼성전자 DS부문 · 현대캐피탈 · 코스맥스 · 카카오엔터테인먼트 직무별 과정을 운영했습니다.',
  fits: [
    '공통 교육은 끝났는데 부서 업무에 쓰는 법을 모를 때',
    '반복 보고서, 엑셀 취합, 규정 문의가 부서마다 쌓여 있을 때',
    '하루를 통째로 빼기 어려워 주 1회씩 나눠야 할 때',
  ],
  moduleIds: ['data-collect', 'data-analysis', 'dashboard-build', 'report-automation', 'vba-macro', 'custom-ai-gems', 'rag-chatbot-experience', 'ppt-automation'],
  plans: [
    { name: '반나절~1일', detail: '먼저 공통 기법을 배웁니다. 이어서 부서 업무를 본뜬 과제를 조별로 풉니다.' },
    { name: '주 1회 4주', detail: '한 주 동안 배운 것을 업무에 써 봅니다. 다음 시간에 막힌 곳을 같이 풉니다.' },
    {
      name: '부서별 예제',
      detail: '인사는 근태 분석과 규정 질의응답 챗봇을 다룹니다. 재무는 예산 대비 실적 대시보드, 구매는 협력사 평가표를 만듭니다.',
    },
  ],
  cases: [
    {
      company: '삼성전자 DS부문',
      text: '인사 조직의 하루 과정을 6개 차수로 운영한 뒤 재경 · 구매 · 영업 등 Staff 직무로 넓혔습니다. 과제 유형은 실적 대시보드, 협력사 평가, 엑셀 취합 자동화입니다.',
      href: '/cases/samsung-ds',
    },
    { company: '현대캐피탈', text: 'HR 직무, 그리고 노무 · 법률 · 감사 직무에 맞춘 생성형 AI 과정을 따로 운영했습니다.' },
    {
      company: '코스맥스',
      text: '연구소와 지원 부서 16명이 각자 업무 데이터로 분석 과제를 했습니다. 과제 유형은 측정 데이터 자동 계산과 보고 대시보드입니다.',
      href: '/cases/cosmax',
    },
    { company: '카카오엔터테인먼트', text: '생성형 AI 기초와 실무를 다루는 과정을 맡았습니다.' },
  ],
  faq: [
    {
      q: '부서마다 내용을 다르게 짤 수 있나요?',
      a: '네. 부서별로 차수를 나눕니다. 실습 예제는 그 부서 업무를 본떠 만듭니다. 담당자와 직접 이야기하며 예제를 고릅니다.',
    },
    {
      q: '나눠서 들을 수 있나요?',
      a: '네. 주 1회씩 4주로 나눌 수 있습니다. 한 주 동안 업무에 써 보고, 다음 시간에 막힌 곳을 풉니다.',
    },
    {
      q: '부서 실제 자료로 실습하나요?',
      a: '아니요. 실습은 업무를 본뜬 가상 데이터로 합니다. 사내 자료는 귀사가 허용한 도구와 환경에서만 씁니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 직접 이야기하고, 바로 시간표를 고칩니다. 과정표는 고르는 메뉴가 아니라 출발점입니다.',
    },
  ],
  // 과정표 줄(유쳐 content.ts courseLineup job: 반나절~1일 · 주 1회 4주 · 부서 단위 · 직무 사례 실습)과 한 차수 정원(pricing CAPACITY)
  facts: [
    { label: '기간', value: '반나절~1일 · 주 1회 4주' },
    { label: '대상', value: '부서 단위' },
    { label: '인원', value: '한 차수 80명까지' },
    { label: '방식', value: '직무 사례 실습' },
  ],
  // 구성 예시에 시간이 적힌 하루가 없어 시간표는 두지 않는다. 앞 모듈(취합 · 분석 · 대시보드)이 기본, 뒤 모듈을 부서와 기간에 맞춰 붙인다
  extend: {
    title: '주 1회 4주로 나누면',
    note: '한 주에 한 번 모입니다. 배운 것을 일주일 동안 업무에 써 보고, 다음 시간에 막힌 곳을 같이 풉니다. 인사는 규정 질의응답 챗봇, 재무는 실적 대시보드처럼 부서마다 붙이는 모듈이 다릅니다.',
    moduleIds: ['report-automation', 'vba-macro', 'rag-chatbot-experience', 'ppt-automation'],
    example: {
      text: '삼성전자 DS부문은 인사 조직 하루 과정을 6개 차수로 운영한 뒤 재경 · 구매 · 영업 직무로 넓혔습니다. 과제 유형은 실적 대시보드, 협력사 평가, 엑셀 취합 자동화였습니다.',
      href: '/cases/samsung-ds',
    },
  },
  related: ['/courses/project', '/courses/modules', '/cases/samsung-ds'],
} satisfies Course
