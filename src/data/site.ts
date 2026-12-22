/** 사이트 전역 값 — 주소·법정 고지·문의 폼. 바꿀 일이 생기면 여기 한 곳만 고친다. */
export const SITE = 'https://nativecampus.com'
/** 화면에 쓰는 이름은 한글 (2026-12-03 오너). 영문은 검색용 다른 이름으로만 */
export const BRAND = '네이티브캠퍼스'
export const BRAND_EN = 'native campus'

/**
 * 브랜드 정의 문장 — 검색·AI 답변이 "네이티브캠퍼스가 뭐냐"에 그대로 옮겨 쓰는 한 줄 (2026-12-04 SEO·GEO).
 * 푸터(모든 페이지)·Organization 구조화 데이터·llms.txt가 같은 문장을 쓴다. 바꾸면 세 곳이 같이 바뀐다.
 * 차별점은 귀사 업무로 하는 실습 — 누가 짜는지 약속은 쓰지 않는다. 금액·단가는 쓰지 않는다(2026-12-05 오너: 견적 비공개).
 * 화면 글자라 영문 이름은 넣지 않는다(2026-12-03 오너) — 영문은 구조화 데이터 alternateName과 llms.txt 제목에만.
 */
export const BRAND_DEF = '네이티브캠퍼스는 네이티브컴퍼니의 기업 AI 교육 브랜드입니다.'

/** 법정 고지 (2026-12-02 오너). 메일은 개인정보처리방침·푸터 사업자 줄에만 쓴다 — 문의는 폼 하나로 받는다 */
export const COMPANY = {
  /** 사업자등록 상호 (2026-12-07 아이솔→네이티브컴퍼니 정정 완료). 개인정보처리방침·llms.txt 등 법적 상호 자리에 쓴다 */
  name: '네이티브컴퍼니',
  /** 회사 사이트 — 푸터 소개 문장의 링크와 구조화 데이터 parentOrganization이 쓴다 (2026-12-22 오너) */
  url: 'https://nativecompany.kr',
  /** 푸터 사업자 줄 — 예전 거래처가 알아보도록 '(구 아이솔)'을 당분간 남긴다 (2026-12-07 오너) */
  nameWithFormer: '네이티브컴퍼니(구 아이솔)',
  ceo: '이재준',
  bizId: '766-17-02203',
  address: '서울특별시 용산구 원효로 115',
  tel: '070-4571-4871',
  email: 'contact@nativecampus.com',
} as const

/**
 * 문의 폼 — native campus 전용 구글폼(오너가 만들어 넘겨줌)의 formResponse 주소와 entry id.
 * action이 비어 있으면 제출해도 아무 데도 보내지 않고 '연결 전' 안내만 띄운다 (배포 전 점검 목록 1번).
 */
/** 문의 첫 수신처 — 사내 시스템 native office의 입구(Supabase Edge Function, 서울). JSON POST, 인증 없음 (2026-12-03 오너: 세 사이트 폼 연결) */
export const INTAKE = 'https://kbctvvuxypbfghvsqwej.supabase.co/functions/v1/intake'

export const FORM = {
  action: '',
  fields: { company: '', name: '', email: '', size: '', when: '', note: '', source: '' },
} as const satisfies { action: string; fields: Record<'company' | 'name' | 'email' | 'size' | 'when' | 'note' | 'source', string> }
