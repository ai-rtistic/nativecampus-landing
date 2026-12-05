/** 리더 AI 교육 — 사실 근거: 과정표 leader 줄, 대상 leaders, 프리셋 leader, 사례 hansae · nexon-korea */
import type { Course } from './types'

export default {
  slug: 'leaders',
  kind: 'audience',
  title: '리더 AI 교육 — 임원 AI 특강부터 팀장 실습까지 | 네이티브캠퍼스',
  description:
    '임원 · 팀장 대상 리더 AI 교육입니다. 2~4시간 특강부터 직접 실습하는 1일 과정까지 짭니다. AI에 무엇을 맡기고 결과를 어떻게 검토할지 정합니다. 롯데지주 · SK에코플랜트 · 한세실업 리더 과정을 맡았습니다.',
  h1: '리더 AI 교육, 무엇을 맡기고 어떻게 관리할지',
  kicker: '임원 · 팀장 · 특강~1일',
  answer:
    '네이티브캠퍼스의 리더 AI 교육은 임원과 팀장이 AI에 맡길 일과 관리 기준을 정하는 과정입니다. 2~4시간 특강부터 1일 실습까지, 시연을 보고 직접 만들어 본 뒤 조직의 AI 전환 과제를 정리합니다. 롯데지주, 롯데컬처웍스, SK에코플랜트, 한세실업에서 리더 과정을 진행했습니다.',
  fits: [
    '전사 확산 전에 임원 · 팀장이 먼저 써 봐야 할 때',
    '팀에서 AI에 맡길 일과 검토 기준을 정해야 할 때',
    '조직의 AI 전환 과제와 우선순위를 정리해야 할 때',
    '보고만 받지 않고 직접 써 본 리더가 필요할 때',
  ],
  moduleIds: ['genai-basics', 'leader-ai', 'ax-diagnosis', 'ai-champion', 'ai-policy', 'agent-first-result', 'roi-report'],
  plans: [
    { name: '특강 2~4시간', detail: 'AI 전환 흐름과 시연을 봅니다. 팀에 맡길 일과 결과 검토 기준을 정하고 사내 활용 수칙을 확인합니다.' },
    { name: '1일 실습', detail: '특강에 직접 실습을 더합니다. 리더가 AI 에이전트로 결과물을 만들고 조직 AX 진단 워크숍을 합니다.' },
    { name: '실습 + 코칭', detail: '하루 실습 뒤 온라인 코칭이 이어집니다. 각자 팀 과제를 완성해 발표합니다.' },
  ],
  cases: [
    { company: 'SK에코플랜트', text: '팀장 30여 명 과정입니다. 하루 실습, 온라인 코칭, 결과 발표 순서로 짰습니다.' },
    { company: '롯데지주 · 롯데컬처웍스', text: '리더를 대상으로 AI 전환 과정을 운영했습니다.' },
    { company: '한세실업', text: '리더 과정에 이어 실무자 프로젝트와 심화 과정을 맡았습니다.', href: '/cases/hansae' },
    {
      company: '넥슨코리아',
      text: '반복 업무 자동화 하루 과정에서 시작해 10개 조가 4주 동안 팀 과제를 푸는 과정으로 이어졌습니다.',
      href: '/cases/nexon-korea',
    },
  ],
  faq: [
    {
      q: '임원만 짧게 할 수 있나요?',
      a: '네. 2~4시간 특강으로 동향, 시연, 관리 기준을 다룹니다. 원하면 직접 만드는 실습을 더합니다.',
    },
    {
      q: '리더도 직접 실습하나요?',
      a: '1일 과정부터는 그렇습니다. 노트북을 챙겨 AI 에이전트로 결과물 하나를 직접 만듭니다.',
    },
    {
      q: '리더 교육 뒤에는 무엇을 하나요?',
      a: '리더 과정에서 정한 과제로 다음 단계를 잇습니다. 보통 직무별 교육이나 프로젝트형 코칭이 이어집니다.',
    },
    {
      q: '커리큘럼은 어떻게 짜나요?',
      a: '담당자와 바로 만나 조직 상황을 듣고 시간표를 고칩니다. 위 구성은 출발점입니다.',
    },
  ],
  // 과정표 줄(유쳐 content.ts courseLineup leader: 2~4시간 ~ 1일 · 임원 · 팀장 소규모 · 특강 · 시연 · 실습)
  facts: [
    { label: '기간', value: '특강 2~4시간 ~ 1일' },
    { label: '대상', value: '임원 · 팀장' },
    { label: '인원', value: '소규모' },
    { label: '방식', value: '특강 · 시연 · 실습' },
  ],
  // 특강은 시간 폭(2~4시간)만 있고 모듈 구성이 정해져 있지 않아 시간표를 두지 않는다. 1일 실습 · 실습 + 코칭 구성을 넓히기로 보인다
  // 구조화 데이터 courseWorkload — 특강 2~4시간 중 가장 짧은 구성
  hours: 2,
  extend: {
    title: '특강에 실습과 코칭을 더하면',
    note: '하루 과정에서는 리더가 AI 에이전트로 결과물을 직접 만들고 조직 AX 진단 워크숍을 합니다. 코칭까지 붙이면 각자 팀 과제를 완성해 발표합니다. 확산 계획과 성과 정리도 더할 수 있습니다.',
    moduleIds: ['agent-first-result', 'ax-diagnosis', 'ai-champion', 'roi-report'],
    example: { text: 'SK에코플랜트 팀장 30여 명 과정은 하루 실습, 온라인 코칭, 결과 발표 순서로 짰습니다.' },
  },
  related: ['/courses/job-specific', '/courses/project', '/cases/nexon-korea'],
} satisfies Course
