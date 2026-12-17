/** 챗GPT 교육 — 맞춤 GPT는 2026-12-11 종료(help.openai.com/en/articles/20001519)라 과정 문구는 ChatGPT 프로젝트로 쓴다. 지난 사례의 '맞춤 GPT'는 당시 사실이라 둔다 (2026-12-16)
 *  근거: 삼성전자 DS부문(ChatGPT 프로젝트·맞춤 GPT·데이터 분석, 파트너 경유·제한 고객 — 장소·결과물 쓰지 않음),
 *  한세실업(ChatGPT 데스크톱 Codex 4회 16시간), 카탈로그 custom-ai-gems·prompt-engineering(챗GPT 태그)·agent-workspace(Codex) */
import type { Course } from './types'

export default {
  slug: 'chatgpt',
  kind: 'topic',
  title: '챗GPT 교육 — 업무 전용 AI부터 Codex 업무 도구까지 | 네이티브캠퍼스',
  description:
    '챗GPT(ChatGPT) 기업 교육. 프롬프트, ChatGPT 프로젝트로 업무 전용 AI 만들기, 데이터 분석, ChatGPT 데스크톱 Codex로 업무 도구 만들기까지 실습합니다. 삼성전자 DS부문·한세실업 과정을 운영했습니다.',
  h1: '챗GPT(ChatGPT) 교육',
  kicker: 'ChatGPT · 프로젝트 · Codex',
  answer:
    '네이티브캠퍼스의 챗GPT 교육은 ChatGPT를 귀사의 업무 도구로 쓰는 과정입니다. 반나절부터 4회 16시간까지, 질문법에서 시작해 ChatGPT 프로젝트로 업무 전용 AI를 만들고 Codex로 파일을 다루는 업무 도구까지 만듭니다. 삼성전자 DS부문 직무별 과정과 한세실업 Codex 과정을 운영했습니다.',
  fits: [
    '회사가 ChatGPT를 도입했지만 질문 몇 번에서 멈춰 있을 때',
    '팀의 검토 기준을 ChatGPT 프로젝트에 담아 함께 쓰고 싶을 때',
    '엑셀 정리와 데이터 분석을 ChatGPT에 맡기고 싶을 때',
    'ChatGPT 데스크톱만 허용된 환경에서 자동화를 하고 싶을 때',
  ],
  moduleIds: [
    'genai-basics',
    'prompt-engineering',
    'custom-ai-gems',
    'data-analysis',
    'vba-macro',
    'agent-workspace',
    'agent-instructions',
    'agent-skills',
  ],
  plans: [
    {
      name: '반나절(4시간)',
      detail: '프롬프트 핵심 기법 2시간, ChatGPT 프로젝트로 업무 전용 AI 만들기 2시간. 만든 프로젝트는 팀과 공유합니다.',
    },
    {
      name: '1일(직무별)',
      detail: '오전에는 프롬프트, ChatGPT 프로젝트, 데이터 분석을 익힙니다. 오후 약 3시간은 조별로 직무 과제를 만듭니다.',
    },
    {
      name: 'Codex 4회(16시간)',
      detail: '에이전트와 Skills로 시작해 HTML·VBA 도구를 만듭니다. 이어서 실행 파일, 확장 프로그램, 저장·보안을 다룹니다.',
    },
  ],
  cases: [
    {
      company: '삼성전자 DS부문',
      text: 'ChatGPT 프로젝트·맞춤 GPT와 데이터 분석을 다룬 1일 과정 — 인사에서 재경·구매·영업 직무로 확대',
      href: '/cases/samsung-ds',
    },
    {
      company: '한세실업',
      text: 'ChatGPT 데스크톱 Codex 기준 4회 16시간 — 테크팩 PDF 표를 원가 엑셀로 옮기는 도구 등',
      href: '/cases/hansae',
    },
  ],
  faq: [
    {
      q: '맞춤 GPT가 종료됐는데 무엇으로 실습하나요?',
      a: 'ChatGPT 프로젝트로 실습합니다. 맞춤 GPT는 일부 기업용 워크스페이스를 빼고 2026년 12월 11일에 종료됐습니다. 프로젝트에 지침 네 가지 요소와 참고 파일을 담아 업무 전용 AI를 만들고 팀원과 함께 씁니다. 코딩은 필요 없습니다.',
    },
    {
      q: 'Codex는 일반 ChatGPT와 무엇이 다른가요?',
      a: 'Codex는 파일을 읽고 코드를 쓰고 실행합니다. 대화로 답을 받는 데서 끝나지 않습니다. 엑셀 취합 도구나 실행 파일이 결과로 남습니다.',
    },
    {
      q: 'ChatGPT 계정은 누가 준비하나요?',
      a: '귀사가 준비하는 것이 기본입니다. 로그인이 막힌 수강생은 강사가 연 교육용 워크스페이스로 초대합니다. 계정 준비가 어려우면 저희 교육용 계정을 교육 기간 동안 쓰실 수 있습니다. 이때는 비용이 추가됩니다.',
    },
    {
      q: '사내 데이터를 ChatGPT에 넣어야 하나요?',
      a: '아닙니다. 실습은 가상 자료와 공개 자료로 합니다. 한세실업 과정은 Codex 권한을 첫 화면에서 승인 요청으로 바꾸고 시작했습니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 직접 이야기하고 짭니다. 귀사가 허용한 ChatGPT 기능을 먼저 확인하고 교안을 맞춥니다. 위 구성은 고르는 목록이 아니라 출발점입니다.',
    },
  ],
  // 구성 예시(반나절 4시간 · 1일 · Codex 4회 16시간), 과정표 tool 줄(팀 단위), 유쳐 method.base(강의 + 실습), 한 차수 정원(pricing CAPACITY)
  facts: [
    { label: '기간', value: '반나절 ~ 4회 16시간' },
    { label: '대상', value: 'ChatGPT를 도입한 팀' },
    { label: '인원', value: '한 차수 40명 기준' },
    { label: '방식', value: '강의 + 실습' },
  ],
  // 구성 예시 '반나절(4시간)' = 프롬프트 핵심 기법 2시간 + 업무 전용 AI 만들기(ChatGPT 프로젝트) 2시간
  day: {
    title: '반나절 4시간은 이렇게 흘러갑니다',
    note: '반나절 4시간 구성 예시입니다. 다 만든 프로젝트는 팀과 나눠 씁니다. 귀사가 허용한 ChatGPT 기능에 맞춰 고칩니다.',
    blocks: [
      { module: 'prompt-engineering', hours: 2, kind: 'learn' },
      { module: 'custom-ai-gems', hours: 2, kind: 'learn' },
    ],
  },
  // 구성 예시 '1일(직무별)'의 데이터 분석, 'Codex 4회(16시간)'의 에이전트 · Skills · VBA 도구
  extend: {
    title: '하루, 또는 4회로 늘리면',
    note: '하루로 늘리면 데이터 분석을 더하고, 오후 약 3시간은 조별 직무 과제를 합니다. 4회 16시간이면 Codex로 에이전트와 Skills를 익히고 VBA 같은 업무 도구까지 만듭니다.',
    moduleIds: ['data-analysis', 'agent-workspace', 'agent-instructions', 'agent-skills', 'vba-macro'],
    example: {
      text: '한세실업은 ChatGPT 데스크톱의 Codex로 4회 16시간을 진행했습니다. 테크팩 PDF의 표를 원가 엑셀로 옮기는 도구가 그 결과물 중 하나입니다.',
      href: '/cases/hansae',
    },
  },
  related: ['/courses/ai-agent', '/courses/job-specific', '/cases/hansae'],
} satisfies Course
