import { Page } from '../components/Page'
import { COMPANY } from '../data/site'

/** 개인정보처리방침 — 유쳐 privacy.html 항목 구조를 따르고, 처리자·연락처는 COMPANY, 수집 항목은 문의 폼에 맞춘다 */
export function Privacy() {
  return (
    <Page tone="paper">
      <article className="wrap legal">
        <header className="spec-hero">
          <h1 className="title">개인정보처리방침</h1>
          <p className="muted">시행일: 2026년 12월 8일</p>
        </header>
        <div className="prose">
          <p>
            {COMPANY.name}(이하 "회사")는 네이티브캠퍼스(nativecampus.com)를 운영하며 「개인정보 보호법」 등 관련 법령을 지킵니다. 정보주체의 개인정보를 보호하고 관련 고충을 빠르게 처리하기 위해 다음과 같이 개인정보처리방침을 공개합니다.
          </p>
          <h2>1. 처리하는 개인정보의 항목과 수집 방법</h2>
          <ul className="list-dot">
            <li>교육 문의: 회사명, 담당자 이름, 업무 이메일, 문의 내용(대상 인원, 희망 시기, 견적 조건, 희망 날짜 포함)</li>
            <li>수집 방법: 사이트 문의 양식</li>
            <li>문의 양식을 보내면 문의를 보낸 페이지 주소와 누른 버튼 이름이 함께 담깁니다.</li>
            <li>문의 양식을 보내면 이 사이트에 처음 들어온 경로(직전 사이트의 도메인, 처음 본 페이지, 광고·캠페인 표시, 방문 날짜)가 문의 내용에 함께 담깁니다. 검색어와 주소 뒤에 붙은 값은 남기지 않습니다.</li>
            <li>방문 통계는 쿠키를 쓰지 않고 개인을 식별할 수 없는 방식(Vercel Web Analytics)으로 집계합니다.</li>
            <li>교육·컨설팅 계약 과정에서 추가 정보가 필요하면 따로 동의를 받습니다.</li>
          </ul>
          <h2>2. 처리 목적</h2>
          <ul className="list-dot">
            <li>문의 접수 확인과 상담 회신</li>
            <li>교육 제안, 견적과 일정 안내 등 문의 처리에 필요한 연락</li>
          </ul>
          <h2>3. 보유와 이용 기간</h2>
          <ul className="list-dot">
            <li>문의 처리가 끝난 뒤 1년간 보관하고 지체 없이 파기합니다.</li>
            <li>관련 법령에 따라 보존해야 하는 경우 그 법령이 정한 기간 동안 보관합니다.</li>
          </ul>
          <h2>4. 개인정보의 제3자 제공 및 처리 위탁</h2>
          <p>회사는 정보주체의 개인정보를 제3자에게 제공하지 않습니다. 문의 처리를 위해 다음과 같이 처리를 위탁합니다.</p>
          <ul className="list-dot">
            <li>Supabase, Inc.: 문의 내용 보관(데이터베이스, 서버 위치: 대한민국 서울)</li>
          </ul>
          <p>위탁 업무나 수탁자가 바뀌면 이 방침으로 알립니다.</p>
          <h2>5. 정보주체의 권리와 행사 방법</h2>
          <p>정보주체는 언제든지 자신의 개인정보에 대한 열람, 정정, 삭제, 처리정지를 요구할 수 있습니다. 아래 개인정보 보호책임자에게 서면이나 이메일로 요청하시면 지체 없이 조치합니다.</p>
          <h2>6. 파기 절차와 방법</h2>
          <ul className="list-dot">
            <li>전자 파일: 복구·재생이 불가능한 방법으로 영구 삭제</li>
            <li>종이 문서: 분쇄 또는 소각</li>
          </ul>
          <h2>7. 안전성 확보 조치</h2>
          <ul className="list-dot">
            <li>개인정보 취급 인원의 최소화와 교육</li>
            <li>접근 권한 관리와 보안 프로그램을 통한 기술적 보호</li>
          </ul>
          <h2>8. 개인정보 보호책임자</h2>
          <ul className="nc-facts">
            <li><span>성명</span><span>{COMPANY.ceo} (대표)</span></li>
            <li><span>연락처</span><span>{COMPANY.tel} · {COMPANY.email}</span></li>
          </ul>
          <p className="body-sm muted">기타 개인정보 침해에 대한 신고·상담은 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118)에 문의하실 수 있습니다.</p>
          <h2>9. 방침의 변경</h2>
          <p>이 방침의 내용이 추가, 삭제, 수정되면 시행일 7일 전부터 사이트에 공지합니다.</p>
        </div>
      </article>
    </Page>
  )
}
