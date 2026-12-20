import type { El } from '../shared/sync'

// 실제 수업에서 나온 답을 익명으로 줄이고, 한 화면에서 읽히도록 다시 놓는다.
export function lesson(): El[] {
  let page = ''
  const els: El[] = []
  const add = (type:string, props:Record<string,unknown>) =>
    els.push({type, id:'sample'+els.length, version:1, versionNonce:1, byHost:true, z:els.length, ...props})
  const sheet = (id:string,label:string,order:number) => {
    page=id
    add('page',{id,label,order})
  }
  const ink='#121316', blue='#2774ee', teal='#049e94', orange='#ec6924', purple='#8853dc', green='#27a04e'
  const text=(x:number,y:number,str:string,size=32,color=ink)=>add('text',{page,x,y,size,color,text:str,w:1570-x})
  const sticker=(x:number,y:number,kind:string,size=60)=>add('sticker',{page,x,y,kind,size})
  const note=(x:number,y:number,str:string,w:number,bg='#fff3bf')=>add('note',{page,x,y,text:str,w,h:95,bg})
  const heading=(title:string,w:number,h=78)=>{
    add('shape',{page,shape:'rect',x:35,y:30,w,h,color:'#4e9af6',stroke:3})
    text(54,43,title,39,'#ec4136')
  }
  add('meta',{id:'meta',name:'AI 업무 활용 수업',co:'샘플 화이트보드',no:'실제 수업 재구성',bg:{seed:207,cols:[[.84,.074,223],[.90,.068,179],[.96,.055,100],[.93,.04,300]]}})
  sheet('work','AI 활용 경험',1)
  heading('어떤 업무에 AI를 쓰시나요?',478)
  sticker(540,40,'heart',54)
  text(658,54,'비정형 데이터 수집',34)
  text(1090,33,'PPT 만들기, 코파일럿 사용',36,teal)
  text(1212,105,'자료 요약, 회의록 작성',23)
  text(208,170,'영어 메일 쓸 때 / 코파일럿',34)
  text(745,153,'코파일럿, GPT, 커서, 클로드',31)
  text(1125,202,'데이터 분석, 과거 이력 정리',32)
  text(48,262,'메일 쓸 때 초안 작성',32)
  text(420,234,'데이터 분석',29)
  text(777,243,'데이터 분석할 때',29)
  text(1172,292,'엑셀 데이터 정리\n코파일럿, 챗지피티',32,purple)
  text(105,336,'보고서 작성 및 메일 요약\n데이터 수치 검증, 엑셀 활용',30,blue)
  text(526,307,'제품 콘셉트 이미지 작성, 회의 내용 요약, 자료 조사',29)
  text(581,387,'보고서 분석 흐름 설계',28)
  note(1395,397,'기획안 초안',182)
  text(892,439,'데이터 분석 / 브랜드 세일즈 인사이트\n보고서 제작 및 정리',31,orange)
  text(75,463,'영어 메일 / 과거 이력 데이터',34)
  text(306,533,'기획전 세팅할 때 코파일럿',29,orange)
  sticker(750,463,'star',64)
  text(910,552,'매출 데이터 분석 (연, 월, 일, 상품별, 채널별)',30)
  text(73,570,'코파일럿, 제미나이',28,blue)
  text(432,609,'발주',30)
  text(563,590,'AI 연출 컷, 영상 제작',32)
  text(57,654,'번역 메일',32)
  text(131,708,'문서 번역, 요약 정리 / 엑셀\n데이터 편집 가공',30,green)
  text(508,686,'클로드, 챗지피티, 커서',30)
  text(912,650,'데이터 분석',28)
  text(1179,635,'스마트스토어센터',32,green)
  text(439,758,'보고자료 작성할 때, 챗지피티, 코파일럿',31,purple)
  text(1086,726,'데이터 분석, 보고 자료 준비',29)
  text(48,822,'보고자료 작성, 클로드, 코파일럿',29)
  text(741,828,'엑셀 분석, 워드 병합, HTML 출력',24)
  text(1225,798,'옵션 정리, 함수 대체\n트렌드 리서치',27,green)

  sheet('gallery','실습 결과물 공유',2)
  heading('실습 결과물을 공유해 주세요\n(매출 대시보드 캡처)',532,126)
  // 긴 보고서와 짧은 캡처를 섞고, 겹친 화면도 모두 꺼내 볼 수 있도록 모서리를 비워 둔다.
  const shots=[
    [10,198,306,416],[457,138,404,216],[1094,10,474,255],[1234,265,352,369],
    [887,350,394,322],[351,326,342,264],[663,320,288,249],[767,21,284,335],
    [26,601,379,279],[394,583,340,280],[963,596,370,274],[1293,650,291,230],
    [176,166,366,198],[736,494,354,276],[557,682,305,202]
  ]
  shots.forEach(([x,y,w,h],i)=>add('image',{page,x,y,w,h,src:'/lesson/work-'+(i+1)+'.svg'}))
  text(584,54,'고르기로 눌러\n크게 보세요',23,'#4a5165')

  sheet('questions','실습 중 질문',3)
  heading('실습하다 궁금한 점을 남겨 주세요',620)
  sticker(1298,42,'ask',114)
  text(104,193,'회사 보안 때문에 엑셀 파일을 올릴 수\n없을 때는 어떻게 하죠?',36)
  note(869,165,'같은 프롬프트를 썼는데 왜 결과가 다를까요?',528,'#fff3bf')
  text(861,346,'제가 만든 도구를 팀원에게만\n공유할 수 있나요?',35,blue)
  sticker(1373,382,'heart',52)
  note(181,408,'매주 만드는 보고서, 디자인까지 자동화할 수 있을까요?',477,'#dcf5e8')
  sticker(120,499,'help',92)
  text(485,657,'수업 중에 올라온 질문 32건 가운데 네 가지를 골랐습니다.',25,'#545964')
  text(626,721,'12월 17일 13건  ·  12월 18일 19건',23,'#545964')
  return els
}
