/**
 * 랜딩 문구 — 브랜드 가이드 1판 '말투와 카피'(키노트식: 짧게, 단정하게, 숫자 하나).
 * 사실·숫자 출처: 유쳐 src/data/content.ts(courseLineup·faq), src/data/instructor.ts(historyNote·history). 문장은 새로 썼다.
 */

export const hero = {
  label: '네이티브캠퍼스',
  /** 줄마다 한 줄 — 애플식: 제품 이름(범주) + 짧은 주장, 증명은 바로 아래 사양 줄 */
  title: ['검증된 AI 기업교육.'],
  sub: '6,000명 수료. 만족도 4.8. 기업·기관 50곳.',
  primary: { label: '커리큘럼 상담하기', href: '#contact' },
  secondary: { label: '견적 바로 보기', href: '#quote' },
  /** 제품 사진 — 수강생이 교육에서 만든 도구의 예시 화면(가짜 데이터). 가운데가 앞 */
  shots: [
    { src: '/images/made/naverpay.webp', alt: '문서를 근거로 답하는 사내 규정 도우미 예시 화면' },
    { src: '/images/made/hanwha-solutions.webp', alt: '월간 판매 실적과 운송 단가를 보여 주는 대시보드 예시 화면' },
    { src: '/images/made/sk-es.webp', alt: '설비 도면을 근거로 답하는 AI 설비 엔지니어 예시 화면' },
  ],
  shotNote: '수강생이 교육에서 만든 도구의 예시 화면입니다. 이름과 숫자는 가상입니다.',
}

/** 근거 줄 — 숫자는 유쳐 content.ts stats(오너 확인), 로고는 유쳐 고객사 로고(대기업·기관) */
export const proof = {
  stats: [
    { n: '6,000명+', label: '교육생 수료' },
    { n: '4.8 / 5', label: '평균 만족도' },
    { n: '50곳+', label: '함께한 기업·기관' },
  ],
  logos: [
    { file: 'logo-01.png', name: 'SK' },
    { file: 'logo-04.png', name: '삼성' },
    { file: 'logo-02.png', name: '현대' },
    { file: 'logo-11.png', name: '한화' },
    { file: 'logo-13.png', name: '카카오' },
    { file: 'logo-14.png', name: 'NC' },
    { file: 'logo-08.png', name: '미래에셋' },
    { file: 'logo-10.png', name: '아모레퍼시픽' },
    { file: 'logo-03.png', name: 'KBS' },
    { file: 'logo-12.png', name: '동국제약' },
    { file: 'logo-06.png', name: '한국농어촌공사' },
    { file: 'logo-09.png', name: '연세대학교' },
  ],
}

export const made = {
  eyebrow: '수강생이 만든 것',
  title: '말 대신, 화면으로.',
  sub: '교육에서 수강생이 각자 만든 도구입니다. 누르면 그 회사의 사례로 이어집니다.',
  slugs: ['hanwha-solutions', 'samsung-ds', 'sk-es', 'nexon-korea', 'naverpay', 'hansae'],
  note: '화면은 도구 종류만 같은 예시이며, 이름과 숫자는 가상입니다.',
  more: '사례 9편 모두 보기',
}

/**
 * 왜 검증됐는가 — 첫 화면의 '검증된' 바로 다음에 그 이유를 보여 준다 (2026-12-03 오너).
 * 사실 출처: 유쳐 content.ts stats, cases.ts(반복 운영·기간), instructor.ts history(회사·과정 성격, 과정명은 쓰지 않는다).
 */
export const why = {
  eyebrow: '왜 검증됐다고 말하는가',
  /** 스크롤에 맞춰 단어가 하나씩 진해진다 */
  lines: ['검증은 저희가 하는 말이 아닙니다.', '맡긴 회사들이 남긴 기록입니다.'],
  trusted: {
    tag: '맡긴 곳',
    big: '50곳 이상',
    note: '2025~2026년 함께한 기업·기관',
    industries: ['반도체', '금융', '핀테크', '에너지', '게임', '방산', '제약·바이오', '공공'],
  },
  again: {
    tag: '다시 부른 곳',
    big: '한 번으로 끝나지 않았습니다.',
    rows: [
      { company: '삼성전자 DS부문', fact: '14개월', note: '인사에서 Staff 직무로 넓혀 이어진 과정', href: '/cases/samsung-ds' },
      { company: 'SK E&S', fact: '2년', note: '직원이 만드는 AI 에이전트 프로젝트 멘토링', href: '/cases/sk-es' },
      { company: '한세실업', fact: '세 번째', note: '같은 실무자들과 이어 온 과정', href: '/cases/hansae' },
      { company: '네이버페이', fact: '2기', note: '1기에 이어 확대 운영', href: '/cases/naverpay' },
    ],
  },
  numbers: [
    { n: '6,000명+', label: '교육생 수료' },
    { n: '4.8 / 5', label: '평균 만족도' },
  ],
  casesTile: { tag: '기록', big: '사례 9편', note: '회사마다 누가, 얼마 동안, 무엇을 만들었는지 적었습니다.', href: '/cases' },
  /** 지금까지 한 교육 — 회사와 교육 종류가 한 줄씩 흐른다 */
  ledgerTitle: '전 직원부터 임원까지. 신입부터 프로젝트까지.',
  ledger: [
    ['삼성전자 DS', 'Staff 직무 생성형 AI 실무'],
    ['한국은행', '신입 행원 데이터 분석'],
    ['네이버페이', '업무 효율화 프로젝트'],
    ['카카오페이', '현업 과제 프로젝트'],
    ['현대캐피탈', '노무·법률·감사 직무 AI'],
    ['미래에셋증권', '신입 생성형 AI'],
    ['롯데케미칼', '신입사원 생성형 AI'],
    ['셀트리온', '임직원 생성형 AI 실무'],
    ['LIG넥스원', '전사 생성형 AI'],
    ['SK E&S', 'AI 에이전트 프로젝트 멘토링'],
    ['카카오엔터테인먼트', '생성형 AI 기초·실무'],
    ['아모레퍼시픽', '비개발자 데이터 분석 프로젝트'],
    ['코스맥스', '연구소 데이터 분석 프로젝트'],
    ['한화솔루션', '비개발 직무 프로젝트'],
    ['넥슨코리아', '반복 업무 자동화'],
    ['NC', '생성형 AI 실무'],
    ['DB Inc.', '프롬프트 엔지니어링'],
    ['한세실업', '현업 프로젝트'],
  ],
}

export const how = {
  eyebrow: '설계 방식',
  title: '가르칠 강사가 직접 설계합니다.',
  /** 스크롤하면 가운데 둘이 지워지며 접힌다 */
  from: '교육 담당자',
  gone: ['교육 업체', '영업 담당'],
  to: '가르칠 강사',
  capBefore: '보통은 이렇게 건너서 전달됩니다.',
  capAfter: '여기서는 바로 만납니다.',
  steps: [
    { line: '듣습니다.', note: '대상과 직무, 쓰는 도구, 보안 환경을 담당자에게 직접 듣습니다.' },
    { line: '설계합니다.', note: '귀사 업무를 예제로 시간표를 만들고, 담당자 의견대로 고칩니다.' },
    { line: '가르칩니다.', note: '매 시간 강의 20분, 실습 40분. 기술 튜터가 실습을 함께 봅니다.' },
  ],
}

/** 진행 순서 — 사실은 유쳐 FAQ(문의 후 보통 2~3주, 품의·정산 서류 제공)와 과정표의 '직접 듣기 → 같이 짜기 → 직접 강의' */
export const process = {
  eyebrow: '진행 순서',
  title: '문의부터 교육까지, 보통 2~3주.',
  sub: '급하면 문의에 적어 주세요.',
  steps: [
    { t: '문의', d: '대상, 인원, 희망 시기를 적어 주세요.' },
    { t: '강사 상담', d: '가르칠 강사가 업무와 보안 환경을 직접 듣습니다.' },
    { t: '커리큘럼 · 견적', d: '시간표 초안과 견적서를 드리고, 의견대로 고칩니다.' },
    { t: '품의 서류', d: '제안서, 사업자등록증, 강사 이력을 드립니다.' },
    { t: '교육', d: '설계한 강사가 강의하고, 기술 튜터가 함께 봅니다.' },
  ],
}

export const audiences = {
  eyebrow: '교육 대상',
  title: '누구를 가르칠지부터.',
  tiles: [
    { id: 'project', tag: '프로젝트형', big: '현업 과제를 끝까지.', note: '2일 + 코칭, 또는 4주 · 15~30명', href: '/courses/project' },
    { id: 'all-employees', tag: '전 직원', big: '모두 같은 출발선에서.', note: '반나절~2일 · 수십~수백 명, 차수로', href: '/courses/all-employees' },
    { id: 'new-hire', tag: '신입', big: '첫 업무부터 AI로.', note: '1일 · 신입 기수 단위', href: '/courses/new-hire' },
    { id: 'job-specific', tag: '직무', big: '부서 일을 예제로.', note: '반나절~1일, 또는 주 1회 4주', href: '/courses/job-specific' },
    { id: 'leaders', tag: '리더', big: '써 본 리더가 정합니다.', note: '2~4시간에서 1일 · 임원·팀장', href: '/courses/leaders' },
  ],
  photo: { src: '/images/field/field-2.webp', alt: '대기업 교육장에서 직원들이 노트북으로 실습하는 모습(얼굴 가림)', tag: '교육 현장' },
}

/** 교육 현장 — 사진은 실제 현장(얼굴 가림), 숫자·후기는 유쳐 content.ts voices(원문 인용) */
export const field = {
  eyebrow: '교육 현장',
  title: '교육이 끝난 다음 날, 자리에서 쓰고 있었습니다.',
  photos: [
    { src: '/images/field/field-1.webp', tag: 'IT · 핀테크', alt: '핀테크 기업 교육 현장(얼굴 가림)' },
    { src: '/images/field/field-2.webp', tag: '제조 · 대기업', alt: '대기업 교육 현장(얼굴 가림)' },
    { src: '/images/field/field-3.webp', tag: '금융 · 공공', alt: '금융·공공 기관 교육 현장(얼굴 가림)' },
  ],
  stats: [
    { n: '100%', label: '교육 만족도', note: '핀테크 기업 개발·코칭 과정 · 2026.06 설문' },
    { n: '100%', label: '동료 추천 의향', note: '핀테크 기업 이론 과정 · 2026.05 설문' },
    { n: '4.6+', label: '7일 과정 종합 만족도(5점)', note: '서비스 기업 AI 전문가 과정 · 2026.09' },
  ],
  quotes: [
    { text: '교육생 한 분 한 분의 프로젝트를 세심하게 챙기고 각자의 업무에 맞춰 코칭해 주신 덕분에, 교육이 실제 업무와 프로젝트로 잘 이어졌습니다.', who: '교육 운영 파트너사 · AX 운영 매니저' },
    { text: '현업에 적용 가능하고, 그동안 힘들었던 업무들을 빠르고 쉽게 처리할 수 있게 되었습니다.', who: '서비스 기업 · AI 전문가 과정 수강생' },
    { text: '1:1 코칭이 한 번으로 끝나는 게 아니라, 매 교시에 나눠서 받을 수 있어 좋았습니다. 막혔던 내용과 새로운 내용을 그 자리에서 배웠어요.', who: '핀테크 기업 · 프로젝트 과정 수강생' },
  ],
}

export const instructor = {
  eyebrow: '만든 사람',
  title: 'AI를 연구하던 사람이 만들었습니다.',
  sub: '제네시스랩 AI 기술 연구원 출신. NLP와 멀티모달 AI를 연구했고, 지금은 기업에서 AI 쓰는 법을 가르칩니다.',
  name: '이재준',
  role: 'native campus 대표 강사',
  photo: '/images/lee-jaejun.jpg',
  more: '강사 소개 보기',
}

export const finale = {
  title: '그리고 하나 더.',
  sub: '견적은, 지금 바로 보입니다.',
}

export const catalog = {
  eyebrow: '과정',
  title: '과정표는 메뉴가 아닙니다.',
  sub: '출발점입니다. 귀사에 맞게 다시 짭니다.',
  searchLabel: '모듈 찾기',
  searchPlaceholder: '예: 엑셀, RAG, 회의록',
  all: '전체',
  more: '모듈 전체 보기',
}

export const quote = {
  eyebrow: '견적 · 일정',
  title: '계산해 보세요.',
  sub: '강사 시간당 30만 원. 튜터 한 명당 10만 원. 그대로 곱합니다.',
  fields: { headcount: '인원', days: '일수', hoursPerDay: '하루 시간', mode: '방식' },
  modes: { onsite: '출강', remote: '비대면' },
  empty: '인원과 시간을 넣어 주세요.',
  range: '인원은 1000명, 하루 8시간, 20일까지 계산합니다. 그보다 크면 문의로 알려 주세요.',
  cohortQuestion: '60명이 넘습니다. 한 번에 할까요, 나눌까요?',
  cohortSplit: '한 차수는 80명까지입니다. 몇 차수로 나눌까요?',
  extras: '지방 출장비, 직무별 트랙 제작비, AI 도구 구독 실비는 해당할 때만 따로 붙습니다.',
  adjust: '일정·장소·보안 요건에 따라 조정될 수 있습니다.',
  calendarTitle: '희망 날짜',
  calendarNote: '날짜를 3개까지 고르세요. 이미 일정이 있는 날은 닫혀 있습니다.',
  manualLabel: '희망 날짜나 시기',
  manualNote: '일정표를 불러오지 못했습니다. 원하는 날짜를 적어 주세요.',
  send: '이 조건으로 문의하기',
}

export const faq = {
  eyebrow: '자주 묻는 질문',
  title: '품의 전에 많이 묻습니다.',
  items: [
    { q: '커리큘럼은 누가 짜나요?', a: '가르칠 강사가 직접 짭니다. 담당자와 바로 이야기하고, 대상과 업무, 보안 환경에 맞춰 시간표를 고칩니다.' },
    { q: '사내 데이터를 외부 AI에 넣어야 하나요?', a: '아니요. 실습은 가상 데이터로 합니다. 사내 자료는 회사가 허용한 도구와 환경에서만 다룹니다. 폐쇄망 같은 보안 환경은 미리 협의합니다.' },
    { q: 'AI 도구 계정은 누가 준비하나요?', a: '필요한 도구는 제안서에 적어 드립니다. 계정은 회사가 준비합니다. 준비가 어려우면 구독비를 인원과 기간 기준 실비로 받습니다.' },
    { q: '인원 제한이 있나요?', a: '최소 인원은 없습니다. 기술 튜터는 15명까지 한 명, 35명까지 두 명이 함께 봅니다. 그 위로는 15명마다 한 명씩 늘어납니다. 한 차수는 80명까지입니다. 60명을 넘으면 한 번에 할지, 나눌지 고르실 수 있습니다.' },
    { q: '온라인이나 지방 출강도 되나요?', a: '대면이 기본이고, 온라인도 됩니다. 전국 사업장과 연구소로 갑니다. 지방 출장비는 견적에 따로 적습니다.' },
    { q: '교육 장소와 결제 조건은 어떻게 정하나요?', a: '회사 교육장도, 외부 연수원도 됩니다. 장소와 결제 조건은 계약할 때 정합니다.' },
    { q: '수강생은 무엇을 준비하면 되나요?', a: '노트북, 사내 계정, 인터넷이면 됩니다. 보안 때문에 어렵다면 미리 맞춥니다.' },
    { q: '품의와 정산 서류를 받을 수 있나요?', a: '견적서, 제안서, 사업자등록증, 강사 이력을 드립니다.' },
    { q: '고용보험 환급이 되나요?', a: '환급 과정은 아닙니다.' },
    { q: '문의 후 교육까지 얼마나 걸리나요?', a: '보통 2~3주입니다. 급하면 문의에 적어 주세요.' },
  ],
}

export const contact = {
  title: '커리큘럼 상담하기.',
  sub: '가르칠 강사가 직접 답합니다.',
  fields: {
    company: '회사',
    name: '이름',
    email: '업무 메일',
    size: '대상 인원',
    when: '희망 시기',
    note: '하고 싶은 교육',
  },
  placeholders: {
    company: '회사 이름',
    name: '담당자 이름',
    email: 'name@company.com',
    size: '예: 30명',
    when: '예: 1월 둘째 주',
    note: '누구에게, 어떤 업무로, 무엇이 남으면 좋을지 적어 주세요.',
  },
  consent: '문의에 답하려고 회사, 이름, 업무 메일, 문의 내용을 받습니다. 문의 처리 후 1년 동안 보관하고 지웁니다. 동의를 거부할 수 있지만, 그러면 문의에 답할 수 없습니다. 이에 동의합니다.',
  privacy: '개인정보처리방침',
  submit: '보내기',
  sending: '보내는 중',
  sent: '받았습니다. 강사가 직접 답장드립니다.',
  notConnected: '문의 폼 연결 전입니다. 적으신 내용은 그대로 남아 있습니다.',
  failed: '보내지 못했습니다. 잠시 뒤 다시 눌러 주세요.',
  carried: '견적 섹션에서 고른 조건이 함께 갑니다.',
}
