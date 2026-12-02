/**
 * 사례 카드 — 랜딩 벤토와 사례 목록이 쓴다. 숫자는 유쳐 src/cases/cases.ts에 적힌 것만.
 * (Task 5에서 사례 본문 CASES가 생기면 거기서 만든다)
 */
export type CaseCard = { slug: string; company: string; industry: string; line: string; stat: { n: string; label: string } }

export const CASE_CARDS: CaseCard[] = [
  { slug: 'hanwha-solutions', company: '한화솔루션', industry: '케미칼', line: '비개발 직무 20여 명이 각자 업무 도구를 만들었습니다.', stat: { n: '22건', label: '최종 산출물' } },
  { slug: 'samsung-ds', company: '삼성전자 DS부문', industry: '반도체', line: '인사에서 시작해 Staff 직무로 넓혔습니다.', stat: { n: '14개월', label: '이어진 하루 과정' } },
  { slug: 'nexon-korea', company: '넥슨코리아', industry: '게임', line: '직원마다 들고 온 반복 업무를 하루 만에 첫 버전으로.', stat: { n: '29건', label: '사전과제' } },
  { slug: 'naverpay', company: '네이버페이', industry: '핀테크', line: '두 기수가 각자의 현업 과제를 끝까지 풀었습니다.', stat: { n: '46명', label: '두 기수' } },
  { slug: 'sk-es', company: 'SK E&S', industry: '에너지', line: '직원이 자기 업무용 AI 에이전트를 직접 만듭니다.', stat: { n: '2년', label: '프로젝트 멘토링' } },
  { slug: 'hansae', company: '한세실업', industry: '의류 제조', line: '같은 실무자들과 세 번째 과정을 이어 갔습니다.', stat: { n: '16시간', label: '코딩 에이전트 과정' } },
  { slug: 'lig-nex1', company: 'LIG넥스원', industry: '방산', line: '사내 자료 없이, 공개 자료와 가상 데이터로.', stat: { n: '4개 차수', label: '전사 교육' } },
  { slug: 'cosmax', company: '코스맥스', industry: '화장품 연구·제조', line: '연구원과 지원 부서가 각자 분석 도구를 만들었습니다.', stat: { n: '16명', label: '개인 과제' } },
  { slug: 'bank-of-korea', company: '한국은행', industry: '중앙은행', line: '신입 행원이 공개 통계로 보고서를 쓰기까지.', stat: { n: '28시간', label: '4일 과정' } },
]
