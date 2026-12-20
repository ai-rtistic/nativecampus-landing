import {writeFileSync} from 'node:fs'

// 첨부 화면의 서로 다른 보고서 구성을 다시 그린다. 숫자와 브랜드는 모두 예시다.
const styles=[
  [1360,'#2361de','매출 실적 대시보드','input','columns','donut'],
  [535,'#175441','11월 매출 분석 보고서','plain','bars','bars'],
  [538,'#222b48','온라인 매출 실적 (11월 마감)','plain','bars','bars'],
  [1048,'#195d7c','채널별 매출 현황','plain','bars','bars'],
  [817,'#315a84','국내 온라인 매출 분석','filters','pie','bars'],
  [772,'#123566','이커머스 매출 실적 대시보드','plain','pie','bars'],
  [865,'#0964bc','11월 매출 마감 보고서','navy','donut','donut'],
  [1180,'#17344f','국내 이커머스 매출 대시보드','upload','bars','donut'],
  [736,'#1c517a','매출 대시보드 — 11월','navy','donut','columns'],
  [824,'#594936','온라인 매출 대시보드','filters','columns','bars'],
  [741,'#1b7b7c','매출 및 목표 달성 현황','plain','bars','donut'],
  [790,'#184474','매출 실적 대시보드','navy','columns','donut'],
  [541,'#153465','국내 판매 실적 대시보드 보고서','navy','bars','bars'],
  [780,'#198d84','국내 이커머스 매출 분석 대시보드','tiles','bars','pie'],
  [662,'#02746e','매출 요약 보고서','plain','columns','donut']
]
const colors=['#2469cc','#079caa','#834cd9','#d83887','#f48123','#75a136']
const sales=[4200,3300,2400,1500,600], channels=[4800,3600,1800,1200,600]
const metrics=[['당월 매출','1억 2,000만'],['전월 매출','1억'],['증가액','2,000만'],['증가율','20%']]
for (const [idx,[H,c,title,mode,v1,v2]] of styles.entries()){
  const dark=idx===11, navy=mode==='navy', tiles=mode==='tiles'
  const base=dark?'#101624':idx===9?'#f0ebe1':idx===1?'#f3f1eb':'#f1f4f7'
  const white=dark?'#1a2334':'#fff', ink=dark?'white':'#132339', muted=dark?'#aebcda':'#566477', line=dark?'#38445b':'#dde3ea'
  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 '+H+'" width="1400" height="'+H*1.4+'" font-family="Pretendard,Apple SD Gothic Neo,Malgun Gothic,sans-serif">'
  const rect=(x,y,w,h,f,r=6,l='none')=>svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" rx="'+r+'" stroke="'+l+'" stroke-width="2"/>'
  const txt=(x,y,v,s=16,f=ink,b=500,anchor='start')=>svg+='<text x="'+x+'" y="'+y+'" font-size="'+s+'" font-weight="'+b+'" fill="'+f+'" text-anchor="'+anchor+'">'+v+'</text>'
  const bar=(x,y,w,h,f)=>rect(x,y,w,h,f,2)
  rect(0,0,1000,H,base,12,line)
  let y=16
  if (mode==='input'||mode==='upload'||mode==='filters'){
    const ht=mode==='upload'?352:mode==='input'?252:150
    rect(20,y,960,ht,white,13)
    txt(43,y+40,mode==='filters'?'조회 조건':title,26,ink,700)
    if(mode==='upload'){
      ;['이번 달 매출','지난달 매출','월별 목표'].forEach((n,j)=>{
        txt(46,94+60*j,n,21)
        rect(238,64+60*j,144,44,base,5,line)
        txt(261,94+60*j,'파일 선택',20)
        txt(404,94+60*j,n+'.xlsx',19,muted)
      })
      rect(44,250,190,51,c)
      txt(74,283,'보고서 만들기',22,'white',700)
      rect(250,250,170,51,'#f6cf82')
      txt(271,283,'인쇄 / PDF',22)
      txt(48,340,'브랜드　 ☑ 전체　 ☑ 브랜드 A　 ☑ 브랜드 B　 ☑ 브랜드 C',19)
    } else {
      for(let i=0;i<(mode==='input'?6:3);i++){
        const x=46+i%3*304,yy=82+Math.floor(i/3)*55
        rect(x,yy,284,38,'#fcfdff',3,line)
        txt(x+12,yy+26,['11월','전체 브랜드','전체 채널','순매출','판매 수량','전월 대비'][i],18)
        txt(x+260,yy+24,'⌄',17)
      }
      if(mode==='input'){rect(46,199,140,45,c);txt(74,229,'분석 실행',20,'white');txt(218,229,'다시 업로드　　 인쇄하기 (PDF 저장)',19)}
    }
    y+=ht+14
  }
  const head=navy||mode==='upload'
  rect(20,y,960,86,head?c:white,10)
  txt(tiles?500:43,y+39,title,tiles?34:27,head?'#fff':ink,700,tiles?'middle':'start')
  txt(tiles?500:43,y+68,'11월 1일 ~ 11월 30일     /     전체 브랜드     /     전월 비교',16,head?'#e1efff':muted,500,tiles?'middle':'start')
  if(!head&&!tiles)bar(35,y+82,930,3,c)
  y+=99
  const mh=tiles?122:idx===7?158:103
  metrics.forEach(([key,val],i)=>{
    const x=20+i*242,emphasis=!i&&!head&&!tiles
    rect(x,y,233,mh,emphasis?c:white,9,tiles?colors[i]:line)
    if(navy)bar(x+5,y+2,223,5,[c,'#09a2a3','#faad28','#c46c62'][i])
    txt(x+(tiles?116:16),y+mh*.34,key,18,emphasis?'#eef6fe':muted,500,tiles?'middle':'start')
    txt(x+(tiles?116:16),y+mh*.76,val,tiles?30:27,emphasis?'white':tiles?colors[i]:ink,700,tiles?'middle':'start')
  })
  y+=mh+14
  function graph(x,y,w,h,kind,channel) {
    const nums=channel?channels:sales
    const labels=channel?['자사몰','오픈마켓','종합몰','라이브','기타']:['브랜드 A','브랜드 B','브랜드 C','브랜드 D','기타']
    rect(x,y,w,h,white,9,line)
    txt(x+20,y+34,(channel?'채널':'브랜드')+'별 '+(['pie','donut'].includes(kind)?'매출 비중':'매출 순위 (만 원)'),19,ink,700)
    if(kind==='bars'){
      const dy=(h-60)/5
      nums.forEach((n,i)=>{
        const yy=y+50+i*dy
        txt(x+20,yy+dy*.66,labels[i],16)
        bar(x+104,yy+dy*.28,w-192,dy*.43,line)
        bar(x+104,yy+dy*.28,(w-192)*n/5000,dy*.43,[3,12].includes(idx)?['#063d53','#086d8c','#118faf','#64b8cb','#aadce4'][i]:tiles?colors[i]:c)
        txt(x+w-16,yy+dy*.66,n.toLocaleString('ko-KR'),15,ink,600,'end')
      })
    }else if(kind==='columns'){
      for(let r=0;r<5;r++)bar(x+25,y+49+(h-95)*r/4,w-50,1,line)
      const bw=(w-50)/5
      nums.forEach((n,i)=>{
        const left=x+25+i*bw, height=(h-98)*n/5000
        bar(left+bw*.13,y+h-46-height,bw*.74,height,[0,14].includes(idx)?colors[i]:c)
        txt(left+bw*.5,y+h-18,labels[i],15,ink,500,'middle')
      })
    }else{
      const cx=x+w*.33,cy=y+(h+40)/2,r=Math.min(w*.26,(h-75)/2)
      let a=-Math.PI/2
      nums.forEach((n,i)=>{
        let b=a+n/12000*Math.PI*2
        const pos=t=>(cx+Math.cos(t)*r)+' '+(cy+Math.sin(t)*r)
        svg+='<path d="M'+cx+' '+cy+' L'+pos(a)+' A'+r+' '+r+' 0 0 1 '+pos(b)+' Z" stroke="'+white+'" stroke-width="1" fill="'+colors[i]+'"/>'
        a=b
        const yy=cy+(i-2)*Math.min(35,(h-72)/5)
        bar(x+w*.63,yy-12,12,12,colors[i]);txt(x+w*.63+18,yy,labels[i],15);txt(x+w-15,yy,n/120+'%',15,ink,650,'end')
      })
      if(kind==='donut')svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r*.55+'" fill="'+white+'"/>'
    }
  }
  if(idx===0||idx===3){
    const hh=(H-y-66)/2
    graph(20,y,960,hh,v1,false);graph(20,y+hh+14,960,hh,v2,true);y+=hh*2+25
  }else{
    const hh=Math.min(H-y-57,idx===7?357:318)
    graph(20,y,473,hh,v1,false);graph(505,y,475,hh,v2,true);y+=hh+14
  }
  if(H-y>150 && [6,7,9,10,13].includes(idx)){
    graph(20,y,960,H-y-44,'bars',true);y=H-36
  }else if(H-y>94){
    rect(20,y,960,H-y-40,white)
    txt(38,y+31,'전월 대비 매출은 20% 늘었고 자사몰과 오픈마켓이 전체 매출의 70%를 차지했습니다.',18,ink,600)
    if(H-y>138){
      for(let i=0;i<5;i++){
        const x=40+i*184
        rect(x,y+48,169,H-y-103,base)
        txt(x+12,y+75,['자사몰','오픈마켓','종합몰','라이브','기타'][i]+'   '+channels[i]/120+'%',16)
      }
    }
  }
  txt(974,H-15,'수강생 실습 화면 재구성   ·   예시 데이터',15,muted,500,'end')
  writeFileSync('public/lesson/work-'+(idx+1)+'.svg',svg+'</svg>')
}
