/** 클로드 교육 — 근거: 한화솔루션(Claude Enterprise·Projects·Skills·CLAUDE.md), 넥슨코리아(CLAUDE.md·커맨드),
 *  코스맥스 후속 팀 실습(Claude Code, 파트너 경유라 과제 유형만), 카탈로그 agent-setup(Claude Code·Codex·Cowork)·agent-sdk.
 *  Cowork는 카탈로그 도구 고르기 모듈에만 나온다 — 운영 사례로 쓰지 않는다 */
import type { Course } from './types'

export default {
  slug: 'claude',
  kind: 'topic',
  title: '클로드 교육 — 귀사의 Claude 환경에 맞춰 짜는 실무 과정 | native campus',
  description:
    '클로드(Claude) 기업 교육. Projects와 Skills, Claude Code 업무지시서(CLAUDE.md), 메일·캘린더 MCP 연결, Agent SDK까지 실습합니다. 한화솔루션 Claude Enterprise 과정을 운영했습니다.',
  h1: '클로드(Claude) 교육',
  kicker: 'Claude · Claude Code · Cowork',
  answer:
    '클로드 교육은 Claude와 Claude Code를 귀사 업무에 붙이는 과정입니다. 팀 규칙은 CLAUDE.md에 적고, 반복 절차는 Skills로 묶습니다. 한화솔루션은 회사 도구가 Claude Enterprise로 정해졌습니다. 과정도 그 환경 하나로 다시 짰습니다.',
  fits: [
    '회사가 Claude를 도입했는데 쓰는 사람만 쓰고 있을 때',
    'Claude Code와 Cowork 중 무엇을 쓸지 정해야 할 때',
    '팀 보고 규칙을 매번 설명하지 않고 CLAUDE.md에 담고 싶을 때',
    '메일·캘린더를 연결하거나 사내 프로그램에 Claude를 넣고 싶을 때',
  ],
  moduleIds: [
    'agent-setup',
    'agent-workspace',
    'agent-instructions',
    'agent-skills',
    'custom-ai-gems',
    'mcp-connectors',
    'agent-skills-advanced',
    'agent-sdk',
  ],
  plans: [
    {
      name: '반나절(4시간)',
      detail: '도구 고르기와 설치, 작업 폴더, CLAUDE.md, 보고서 Skill 순으로 기본기를 잡습니다.',
    },
    {
      name: '1일(8시간)',
      detail: '반나절 구성에 Projects 공유와 메일·캘린더 연결을 더합니다. 검증 스크립트가 붙은 Skill로 마무리합니다.',
    },
    {
      name: '프로젝트형',
      detail: '사전학습 뒤 오프라인 3일 동안 각자 업무 도구를 Claude와 만듭니다. 마지막 날 전원이 시연합니다.',
    },
  ],
  cases: [
    {
      company: '한화솔루션',
      text: 'Claude Enterprise 하나로 다시 짠 과정 — 비개발 직무 20여 명이 업무 도구 22건 완성',
      href: '/cases/hanwha-solutions',
    },
    {
      company: '넥슨코리아',
      text: '업무 규칙 파일(CLAUDE.md)과 커맨드로 반복 업무를 첫 버전 도구로',
      href: '/cases/nexon-korea',
    },
    {
      company: '코스맥스',
      text: '한 팀 대상 후속 실습 — Claude Code에 한국어 지시서를 주는 측정 데이터 통합·대시보드 과제',
      href: '/cases/cosmax',
    },
  ],
  faq: [
    {
      q: 'Claude Code는 개발자만 쓰는 도구 아닌가요?',
      a: '아닙니다. 한화솔루션 과정 참가자는 영업·물류·인사·재무 담당자였습니다. 코드는 Claude가 쓰고, 사람은 만들 것을 정하고 결과를 확인합니다.',
    },
    {
      q: '다른 AI 도구도 함께 다루나요?',
      a: '귀사가 도구를 정했다면 그 도구 하나에 맞춥니다. 한화솔루션도 여러 도구를 고루 보는 구성을 접었습니다. 대신 Claude Enterprise 환경 하나로 다시 짰습니다.',
    },
    {
      q: '사내 자료를 Claude에 올려도 되나요?',
      a: '실습은 가상 데이터로 합니다. 올리면 안 되는 자료의 기준은 첫 시간에 먼저 정합니다. 실제 자료는 귀사가 도입한 환경 안에서만 다룹니다.',
    },
    {
      q: 'Claude 계정은 누가 준비하나요?',
      a: '귀사가 준비하는 것이 기본입니다. 준비가 어려우면 구독비를 인원과 기간에 맞춰 실비로 청구합니다.',
    },
    {
      q: '커리큘럼은 누가 짜나요?',
      a: '강의할 강사가 담당자와 직접 짭니다. 중간 단계 없이 귀사의 Claude 설정과 보안 기준을 먼저 듣습니다. 위 구성은 그 이야기의 출발점입니다.',
    },
  ],
  related: ['/courses/ai-agent', '/courses/vibe-coding', '/cases/hanwha-solutions'],
} satisfies Course
