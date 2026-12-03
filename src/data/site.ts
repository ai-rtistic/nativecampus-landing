/** 사이트 전역 값 — 주소·법정 고지·문의 폼. 바꿀 일이 생기면 여기 한 곳만 고친다. */
export const SITE = 'https://nativecampus.com'
/** 화면에 쓰는 이름은 한글 (2026-12-03 오너). 영문은 검색용 다른 이름으로만 */
export const BRAND = '네이티브캠퍼스'
export const BRAND_EN = 'native campus'

/** 법정 고지 (2026-12-02 오너). 메일은 개인정보처리방침·푸터 사업자 줄에만 쓴다 — 문의는 폼 하나로 받는다 */
export const COMPANY = {
  name: '네이티브컴퍼니(구 아이솔)',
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
