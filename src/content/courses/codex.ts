/** 코덱스 교육 (2026-12-04) — '코덱스(Codex) 교육' 검색어. 근거: 한세실업 2026년 Codex 기준 4회 16시간 + 주 1회 후속 코칭
 *  (사례 hansae: 권한 '승인 요청', exe 패키징, 테크팩 · 감사 증빙 · 생산실적 도구), 카탈로그 agent-setup(Codex)·agent-instructions(AGENTS.md) */
import type { Course } from './types'

export default {
  slug: 'codex',
  kind: 'topic',
  title: '코덱스(Codex) 교육 — 파일을 다루는 업무 도구를 직접 만드는 과정 | 네이티브캠퍼스',
  description:
    '코덱스(Codex) 기업 교육. ChatGPT 데스크톱의 Codex로 엑셀 취합 도구, VBA, 실행 파일을 만들고 AGENTS.md 업무지시서와 Skills로 반복 업무를 맡깁니다. 한세실업 4회 16시간 과정을 운영했습니다.',
  h1: '코덱스(Codex) 교육',
  kicker: 'Codex · AGENTS.md · Skills',
  answer:
    '네이티브캠퍼스의 코덱스 교육은 ChatGPT 데스크톱의 Codex로 파일을 읽고 고치는 업무 도구를 직접 만드는 과정입니다. 팀 규칙은 AGENTS.md 업무지시서에 적고, 반복 절차는 Skills로 묶은 뒤 엑셀 취합 도구 · VBA · 실행 파일까지 만듭니다. 한세실업 원가 · 내부회계 실무자와 4회 16시간 과정을 진행했습니다.',
  fits: [
    '회사가 ChatGPT를 쓰는데 Codex는 아직 켜 보지 않았을 때',
    '파일 여러 개를 열어 옮겨 적는 일을 프로그램으로 바꾸고 싶을 때',
    'Claude Code가 아니라 ChatGPT 환경에서 에이전트 실습을 해야 할 때',
    '만든 도구를 Codex가 없는 팀원도 그대로 쓰게 하고 싶을 때',
  ],
  moduleIds: [
    'agent-workspace',
    'agent-setup',
    'agent-instructions',
    'agent-skills',
    'excel-tool-build',
    'vba-macro',
    'win-app-build',
    'win-app-package',
    'browser-extension',
    'excel-tool-security',
  ],
  plans: [
    {
      name: '반나절(4시간)',
      detail: '작업 폴더를 만들고 AGENTS.md에 팀 규칙을 적은 뒤, 엑셀 취합 도구 하나를 끝까지 완성합니다.',
    },
    {
      name: '4회 16시간',
      detail: '에이전트와 Skills로 손을 푼 뒤 HTML · VBA 도구를 만들고, 실행 파일과 브라우저 확장 프로그램, 저장과 보안 점검으로 넓혀 갑니다.',
    },
    {
      name: '후속 코칭',
      detail: '과정이 끝난 뒤 주 1회 코칭으로 각자 기획안대로 도구를 마무리합니다.',
    },
  ],
  cases: [
    {
      company: '한세실업',
      text: '2026년 Codex 기준 4회 16시간과 주 1회 후속 코칭 — 테크팩 PDF 정리, 감사 증빙 수집, 생산실적 취합 도구를 만들었습니다.',
      href: '/cases/hansae',
    },
  ],
  faq: [
    {
      q: 'Codex는 ChatGPT 대화창과 무엇이 다른가요?',
      a: '대화창은 답을 글로 돌려줍니다. Codex는 작업 폴더의 파일을 읽고, 코드를 쓰고, 직접 실행해서 결과 파일을 남깁니다.',
    },
    {
      q: 'Codex에 권한을 줘도 안전한가요?',
      a: '첫 회차에 권한을 "승인 요청"으로 바꾸고 전체 액세스는 끈 채 시작합니다. 실습에는 가상 · 공개 · 승인된 샘플만 씁니다.',
    },
    {
      q: '만든 도구는 Codex가 없어도 쓸 수 있나요?',
      a: '네. 검증을 마친 프로그램은 실행 파일(exe)로 묶어 두고, 다음에는 Codex 없이 그대로 씁니다.',
    },
    {
      q: '클로드 코드 교육과 무엇을 골라야 하나요?',
      a: '귀사가 허용한 환경을 먼저 봅니다. 업무지시서와 Skills로 일을 맡기는 방식은 두 도구가 같아서, 배우는 흐름은 크게 다르지 않습니다.',
    },
  ],
  facts: [
    { label: '기간', value: '반나절 ~ 4회 16시간' },
    { label: '대상', value: 'ChatGPT를 쓰는 팀' },
    { label: '인원', value: '한 차수 80명까지' },
    { label: '방식', value: '실습 + 코칭' },
  ],
  // 반나절 구성 예시 — 칸은 과정표 모듈 시간 그대로(모두 1시간)
  day: {
    title: '반나절 4시간은 이렇게 흘러갑니다',
    note: '반나절 구성 예시입니다. 작업 폴더와 업무지시서를 갖춘 뒤, 반복 절차를 Skill로 묶고 엑셀 취합 도구 하나를 끝까지 만듭니다.',
    blocks: [
      { module: 'agent-workspace', hours: 1, kind: 'learn' },
      { module: 'agent-instructions', hours: 1, kind: 'learn' },
      { module: 'agent-skills', hours: 1, kind: 'learn' },
      { module: 'excel-tool-build', hours: 1, kind: 'learn' },
    ],
  },
  // 4회 16시간으로 넓힐 때 — 한세실업 과정의 흐름(VBA · 실행 파일 · 확장 프로그램 · 저장과 보안)
  extend: {
    title: '4회 16시간으로 넓히면',
    note: '반나절 구성에 VBA, 실행 파일, 브라우저 확장 프로그램, 저장과 보안 점검을 더합니다.',
    moduleIds: ['vba-macro', 'win-app-build', 'win-app-package', 'browser-extension', 'excel-tool-security'],
    example: {
      text: '한세실업 원가 · 내부회계 실무자와 2026년 Codex 기준 4회 16시간 과정을 진행했습니다.',
      href: '/cases/hansae',
    },
  },
  related: ['/courses/chatgpt', '/courses/claude', '/cases/hansae'],
} satisfies Course
