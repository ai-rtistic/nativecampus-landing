/** AI 에이전트 교육 — 근거: 프리셋 intro·multi-agent·agent-sdk, 사례 넥슨코리아·LIG D&A·SK E&S·삼성전자 DS부문, 한세실업(Codex) */
import type { Course } from './types'

export default {
  slug: 'ai-agent',
  kind: 'topic',
  title: 'AI 에이전트 교육 — 엑셀 취합 실습과 기업별 결과물 | 네이티브캠퍼스',
  description:
    'AI 에이전트 교육. 챗봇과 에이전트의 차이부터 업무지시서, Skills, MCP 연결, 멀티에이전트, Agent SDK까지 실습합니다. 넥슨코리아·LIG D&A·SK E&S에서 에이전트 과정을 운영했습니다.',
  h1: 'AI 에이전트 교육',
  kicker: '에이전트 입문 · 멀티에이전트 · Agent SDK',
  answer:
    '네이티브캠퍼스의 AI 에이전트 교육은 파일을 읽고 일을 마무리하는 AI를 업무에 붙이는 과정입니다. 1일 7시간에서 2일 동안 업무지시서와 Skills로 반복 업무 하나를 맡기고 결과를 검증하는 법까지 익힙니다. 넥슨코리아, LIG D&A, SK E&S에서 에이전트 과정을 운영했습니다.',
  results: {
    title: 'AI 에이전트 교육에서 만든 결과물',
    note: '두 회사의 실습에는 가상 파일과 공개 자료를 썼습니다. 지점별 매출을 합칠 때는 같은 주문이 여러 파일에 있어도 한 번만 집계되는지 확인했습니다.',
    rows: [
      { company: 'LIG D&A', task: '지점별 매출 취합', before: '지점 5곳 매출 파일', after: '표준 시트 하나', href: '/cases/lig-nex1' },
      { company: '한세실업', task: '원가 자료 정리', before: '테크팩 PDF', after: '코스팅 시트 한 행', href: '/cases/hansae' },
      { company: 'LIG D&A', task: '뉴스 리서치', before: '공개 뉴스', after: '출처가 달린 기사 시트와 Word 보고서', href: '/cases/lig-nex1' },
    ],
  },
  fits: [
    '챗봇 답을 복사해 엑셀에 붙이는 일이 매일 반복될 때',
    '같은 양식과 기준을 AI에게 매번 다시 설명하고 있을 때',
    '조사·분석·검토를 여러 에이전트에게 나눠 맡기고 싶을 때',
    '팀이 쓰는 사내 프로그램 안에 에이전트를 넣고 싶을 때',
  ],
  moduleIds: [
    'agent-workspace',
    'agent-instructions',
    'agent-skills',
    'mcp-connectors',
    'harness-basics',
    'subagents',
    'multi-agent-pipeline',
    'agent-sdk',
  ],
  plans: [
    {
      name: '1일(7시간)',
      detail: '작업 폴더, 업무지시서, Skills 순으로 기본기를 잡습니다. 이어서 엑셀 취합 도구를 만들고 시연합니다.',
    },
    {
      name: '멀티에이전트 2일(하루 4시간)',
      detail: '기본기 위에 서브에이전트와 검토 에이전트를 더합니다. 조사에서 보고서까지 이어지는 흐름을 만듭니다.',
    },
    {
      name: '프로젝트 멘토링',
      detail: '직원이 자기 업무용 에이전트를 직접 만듭니다. 강사는 기획서부터 1:1로 점검하고 다음 할 일을 남깁니다.',
    },
  ],
  cases: [
    {
      company: '넥슨코리아',
      text: '사전 인터뷰로 고른 반복 업무 29건을 하루 7시간 동안 스크립트와 커맨드로',
      href: '/cases/nexon-korea',
    },
    {
      company: 'LIG D&A',
      text: '업무지시서 AGENTS.md와 Skills로 리서치 에이전트, 대시보드, 취합 프로그램 실습',
      href: '/cases/lig-nex1',
    },
    {
      company: 'SK E&S',
      text: '공시 판단, 정보보안 문의, 가스전 설비 이슈 분석 에이전트를 2026년 4~10월 멘토링',
      href: '/cases/sk-es',
    },
    {
      company: '삼성전자 DS부문',
      text: '직무별 하루 과정에서 에이전트 과정으로 이어진 반복 운영',
      href: '/cases/samsung-ds',
    },
  ],
  faq: [
    {
      q: '챗봇 교육과 무엇이 다른가요?',
      a: '챗봇은 답을 주고 끝납니다. 에이전트는 작업 폴더의 파일을 읽고 고치고 저장합니다. 그래서 질문법보다 업무지시서와 검증 절차를 오래 다룹니다.',
    },
    {
      q: '어떤 에이전트 도구로 진행하나요?',
      a: 'Claude Code, Codex 등 귀사가 쓸 수 있는 도구에 맞춥니다. 한세실업은 회사 조건이 ChatGPT 데스크톱이어서 교안을 Codex 기준으로 다시 만들었습니다.',
    },
    {
      q: '코딩을 몰라도 되나요?',
      a: '입문 과정은 사전 지식 없이 시작합니다. 코드는 에이전트가 쓰고, 수강생은 지시와 검토를 맡습니다. Agent SDK 과정만 에이전트 기본기를 먼저 권합니다.',
    },
    {
      q: '사내 데이터를 에이전트에 넣어야 하나요?',
      a: '아닙니다. 실습은 가상 데이터로 합니다. 실제 자료는 귀사가 허용한 도구와 환경 안에서만 다룹니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 직접 이야기하고 짭니다. 위 구성은 출발점이고, 귀사 업무를 들은 뒤 다시 짭니다.',
    },
  ],
  // 구성 예시(1일 7시간 · 멀티에이전트 2일), 유쳐 intro 프리셋 대상(전 직무 실무자), 과정표 basic 줄 방식(강의 + 실습), 한 차수 정원(pricing CAPACITY)
  facts: [
    { label: '기간', value: '1일 7시간 ~ 2일' },
    { label: '대상', value: '전 직무 실무자' },
    { label: '인원', value: '한 차수 40명 기준' },
    { label: '방식', value: '강의 + 실습' },
  ],
  // 구성 예시 '1일(7시간)' = 작업 폴더 · 업무지시서 · Skills → 엑셀 취합 도구 → 시연. 유쳐 intro 프리셋과 같은 7개 모듈(모두 1시간)
  day: {
    title: '하루 7시간은 이렇게 흘러갑니다',
    note: '1일 7시간 구성 예시입니다. 기본기 세 가지를 먼저 잡고 이어서 엑셀 취합 도구를 만들어 시연합니다. 귀사 업무에 맞춰 실습 예제를 바꿉니다.',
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
  // 구성 예시 '멀티에이전트 2일(하루 4시간)' — 기본기 위에 서브에이전트 · 검토 에이전트 · 조사→보고서 흐름(유쳐 multi-agent 프리셋의 멀티에이전트 모듈)
  extend: {
    title: '멀티에이전트로 넓히면',
    note: '하루 4시간씩 이틀로 진행합니다. 에이전트 기본기 위에 서브에이전트와 검토 에이전트를 올리고 조사에서 보고서까지 한 흐름으로 돌립니다.',
    moduleIds: ['subagents', 'multi-agent-design', 'multi-agent-pipeline', 'agent-review-loop'],
    example: {
      text: '넥슨코리아는 반복 업무 29건을 다룬 하루 7시간 과정에서 시작했습니다. 이어서 10개 조가 4주 동안 팀 과제를 풀었습니다.',
      href: '/cases/nexon-korea',
    },
  },
  related: ['/courses/claude', '/courses/vibe-coding', '/courses/modules'],
} satisfies Course
