/**
 * 글 → 기업 교육 안내 (2026-12-17). 바이브코딩 글을 본 113명 가운데 교육 과정 페이지를 본 사람은 1명이었다.
 * 과정 링크가 글 맨 끝 출처 뒤에만 있어서다. 두 곳에 짧게 놓는다: 첫 내려받기 바로 아래 한 줄, '자주 묻는 질문' 앞 상자.
 * 글 파일이 아니라 여기에 두는 까닭: 글은 바깥 원고에서 다시 만들어 덮어쓰므로 머리말에 적으면 사라진다.
 * 새 글은 여기에 한 줄을 더한다. 없으면 DEFAULT가 나온다.
 */
export type Team = {
  /** 과정 페이지 */
  href: string
  /** 과정 이름 — 링크 글자는 '<이름> 보기' */
  course: string
  title: string
  text: string
  /** 내려받기 아래 한 줄의 앞부분 — 없으면 '회사 팀이 함께 배우려면' */
  line?: string
  /** 긴 글 중간 안내 — before로 시작하는 소제목 바로 앞에 한 번 (2026-12-22: 끝까지 읽지 않는 사람이 많다). 글에서 그 소제목이 바뀌면 테스트가 알려 준다 */
  mid?: { before: string; text: string }
  /** 회사에 교육을 건의할 때 보낼 글 — 버튼을 누르면 이 글과 과정 주소가 복사된다 (2026-12-31: 실습하러 온 사람과 교육을 정하는 사람이 다르다) */
  share?: string
}

const AGENT = { href: '/courses/ai-agent', course: 'AI 에이전트 교육' }
const CHATGPT = { href: '/courses/chatgpt', course: '챗GPT 교육' }

const VIBE_SHARE =
  '우리 팀도 바이브코딩 교육을 받아 보면 좋겠습니다. 코딩을 모르는 직원이 엑셀 취합 도구나 대시보드처럼 매달 쓰는 업무 도구를 직접 만들어 보는 교육입니다. 직무별 실습과 시간표는 아래에 있습니다.'

export const DEFAULT_TEAM: Team = {
  href: '/courses',
  course: '기업 교육 과정',
  title: '팀과 함께 배우고 싶다면',
  text: '네이티브캠퍼스는 기업을 대상으로 AI 실무 교육을 합니다. 배울 사람과 업무에 맞는 과정을 골라 보세요.',
}

export const TEAMS: Record<string, Team> = {
  'claude-job-skills': {
    href: '/courses/job-specific',
    course: '직무별 AI 교육',
    line: '우리 팀 업무로 함께 실습하려면',
    title: '우리 팀이 자주 하는 일로 실습하려면',
    text: '네이티브캠퍼스의 기업 교육에서는 팀이 매주 되풀이하는 일을 예로 들어 스킬을 고르고, 회사 기준을 넣고, 결과를 확인하는 과정까지 함께 해 봅니다.',
  },
  'chatgpt-company-ppt': {
    ...CHATGPT,
    line: '우리 회사 양식으로 함께 만들어 보려면',
    title: '우리 회사 PPT 양식으로 실습하려면',
    text: '네이티브캠퍼스의 기업 교육에서는 팀에서 자주 만드는 보고서를 예로 들어 스킬을 만들고, 구성안을 읽고 고치는 과정까지 함께 해 봅니다.',
  },
  'vibe-coding-market': {
    href: '/courses/vibe-coding',
    course: '바이브코딩 기업 교육',
    line: '우리 팀 엑셀로 함께 만들어 보려면',
    title: '우리 팀이 쓰는 엑셀로 실습하려면',
    text: '네이티브캠퍼스의 기업 교육에서는 팀에서 자주 쓰는 장부를 예로 들어 누가 어떤 칸을 바꾸는지 살펴봅니다. 그 순서에 맞춰 화면을 만들고 동료와 역할을 바꿔 가며 시험합니다.',
    share: VIBE_SHARE,
  },
  'vibe-coding-practice': {
    href: '/courses/vibe-coding',
    course: '바이브코딩 기업 교육',
    line: '우리 팀 엑셀로 함께 실습하려면',
    mid: {
      before: '실습 3.',
      text: '매달 엑셀을 합쳐 보고서를 만드는 팀이라면 방금 한 실습을 우리 회사 양식으로 해 볼 수 있습니다. 한화솔루션에서는 한 영업 담당자의 월 집계가 2시간 30분에서 20분으로 줄었습니다(참가자 보고서 기준).',
    },
    title: '이 실습을 팀과 함께 해 보고 싶다면',
    text: '네이티브캠퍼스의 기업 교육에서는 엑셀 취합 도구나 대시보드처럼 팀이 매달 쓰는 도구를 직접 만듭니다. 코딩을 해 본 적 없는 분도 참여합니다.',
    share: VIBE_SHARE,
  },
  'llm-wiki-practice': {
    href: '/courses/llm-wiki',
    course: 'LLM 위키 교육',
    title: '팀과 함께 LLM 위키를 만들어 보고 싶다면',
    text: '네이티브캠퍼스의 기업 교육에서는 같은 문서로 위키와 사내 문서 챗봇을 모두 만들어 봅니다. 답과 근거를 비교해 팀에 맞는 쪽을 고릅니다.',
  },
  'ai-agent-documentation': {
    ...AGENT,
    title: '팀의 반복 업무를 에이전트에게 맡겨 보고 싶다면',
    text: '네이티브캠퍼스의 기업 교육에서는 업무지시서를 직접 쓰고 반복 업무 하나를 에이전트에게 맡겨 봅니다.',
  },
  'ai-agent-work-check': {
    ...AGENT,
    title: '팀이 함께 확인하는 방법을 익히고 싶다면',
    text: '네이티브캠퍼스의 기업 교육에서는 반복 업무 하나를 에이전트에게 맡기고, 나온 결과를 검증하는 법까지 실습합니다.',
  },
  'ai-blog-workflow': {
    ...AGENT,
    line: '우리 팀 업무로 함께 실습하려면',
    title: '팀의 반복 업무로 해 보고 싶다면',
    text: '네이티브캠퍼스의 기업 교육에서는 업무지시서를 직접 쓰고 반복 업무 하나를 에이전트에게 맡겨 봅니다.',
  },
  'chatgpt-skydive': {
    ...CHATGPT,
    title: '팀이 함께 챗GPT를 업무에 쓰고 싶다면',
    text: '네이티브캠퍼스의 기업 교육에서는 질문하는 법부터 ChatGPT 프로젝트로 업무 전용 AI를 만드는 것까지 실습합니다.',
  },
  'kartrider-ai-reinforcement-learning': {
    ...CHATGPT,
    title: '팀이 함께 AI를 업무에 쓰고 싶다면',
    text: '네이티브캠퍼스의 기업 교육에서는 팀의 검토 기준을 ChatGPT 프로젝트에 담아 업무 전용 AI를 만들어 봅니다.',
  },
  'ai-training-plan-2027': {
    href: '/courses/all-employees',
    course: '전 직원 AI 교육',
    title: '우리 회사 인원으로 시간표를 짜려면',
    text: '대상 인원과 교육장 좌석 수, 팀별로 자주 쓰는 파일을 알려 주세요. 차수를 나누고 실습에 필요한 시간을 정리해 드립니다.',
  },
  'ai-training-vendor-questions': {
    href: '/courses',
    course: '기업 교육 과정',
    title: '저희에게도 같은 질문을 보내 주세요',
    text: '배울 사람과 업무, 쓸 수 있는 AI 도구를 알려 주시면 네이티브캠퍼스의 답을 보내 드립니다.',
  },
}

export const teamOf = (slug: string): Team => TEAMS[slug] ?? DEFAULT_TEAM
