'use strict'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const icon=n=>icons[n], attr=(action,key='')=>'data-action="'+action+'" data-key="'+key+'"'
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const sample={title:'파리 여행',date:'2027-05-14',index:0,days:[['eiffel','louvre','opera','arc'],['chapelle','pantheon','palais'],['vendome','invalides','tuileries']],durations:{},plans:{},custom:{},hours:{},pace:{}}
let trip=structuredClone(sample),past=[],future=[],toastTimer
const storageKey='nc.paris.practice.v1'
try{const old=JSON.parse(localStorage.getItem(storageKey));if(old?.days?.length)trip=old}catch{}
const day=()=>trip.days[trip.index],stay=id=>trip.durations[trip.index+'-'+id]??places[id].time
const dateAt=(offset,start=trip.date)=>new Date(Date.parse(start)+offset*86400000).toISOString().slice(0,10)
const dateText=iso=>iso.slice(5).replace('-','.')+' ('+'일월화수목금토'[new Date(iso).getUTCDay()]+')'
const fmt=n=>n<60?n+'분':Math.floor(n/60)+'시간'+(n%60?' '+n%60+'분':'')
const clock=n=>(n>=2880?Math.floor(n/1440)+'일 뒤 ':n>=1440?'다음 날 ':'')+[Math.floor(n/60)%24,n%60].map(v=>String(v).padStart(2,'0')).join(':')

const keyOf=id=>trip.index+'-'+id
const start=()=>trip.hours[trip.index]?.[0]??600,limit=()=>trip.hours[trip.index]?.[1]??1080
const speed=(a,b)=>trip.pace[keyOf(a+'-'+b)]||76
const mins=(a,b)=>rideOn(a,b)?.total??walkingMinutes(a,b)
const walkingMinutes=(a,b)=>Math.max(1,Math.round(segment(a,b).meters/speed(a,b)))
const margin=end=>end>limit()?fmt(end-limit())+' 초과':end===limit()?'여유 없음':fmt(limit()-end)+' 여유'
const dist=m=>m>=1000?(m/1000).toFixed(1)+' km':m+' m'
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const catalog=Object.keys(places)
let mode=null,model,viewIds,elapsed=0,playing=false
const available=()=>catalog.filter(id=>!day().includes(id))
function syncCustom(){
 for(const [k,p] of Object.entries(trip.custom)){
  places[k]={...p,name:escapeText(p.name)}
  anchors[k]=p.anchor
 }
}
function totals(ids){
 let walk=0,meters=0,visit=0
 const at=ids.map((id,i)=>{
  if(i){walk+=mins(ids[i-1],id);meters+=segment(ids[i-1],id).meters}
  const t=start()+walk+visit
  visit+=stay(id)
  return t
 })
 return {at,walk,meters,visit,end:start()+walk+visit}
}
// Exact open path through all stops with the first stop fixed. Equal-time alternatives keep the current order.
function optimize(ids){
 if(ids.length<3)return ids
 if(ids.length>12){
  let best=ids.slice(),score=totals(ids).walk,changed=true
  while(changed){
   changed=false
   for(let i=1;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
    const order=best.slice()
    order.splice(i,j-i+1,...order.slice(i,j+1).reverse())
    const next=totals(order).walk
    if(next<score){best=order;score=next;changed=true}
   }
  }
  return best
 }
 const memo=new Map()
 function solve(i,mask){
  if(!mask)return {cost:0}
  const k=mask*16+i
  if(memo.has(k))return memo.get(k)
  let best={cost:Infinity}
  for(let j=1;j<ids.length;j++)if(mask&(1<<j)){
   const cost=mins(ids[i],ids[j])+solve(j,mask^(1<<j)).cost
   if(cost<best.cost)best={cost,j}
  }
  memo.set(k,best)
  return best
 }
 let mask=(1<<ids.length)-2,i=0,result=[ids[0]]
 while(mask){i=solve(i,mask).j;result.push(ids[i]);mask^=1<<i}
 return result
}
function change(fn,message){
 past.push(structuredClone(trip))
 if(past.length>60)past.shift()
 future=[]
 fn();mode=null;render();if(message)toast(message)
}
function toast(text){
 const t=$('#toast');t.textContent=text;t.classList.add('on')
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('on'),2700)
}
const pic=(id,cl='')=>isFood(id)&&id!=='cafe'?mark(id):!catalog.includes(id)?'<span class="custompic">'+icon('map-pin')+'</span>': '<img data-photo="'+id+'" class="'+cl+'" src="'+(window.photoURLs?.[id]||'assets/'+id+'.jpg')+'" alt="">'
const btn=(action,text,key='',cl='nc-btn')=>'<button class="'+cl+'" '+attr(action,key)+'>'+text+'</button>'
const close=()=>$('dialog').close()
function modal(title,body){
 mode?.cancelSpeech?.();pause();const d=$('dialog')
 d.innerHTML='<button class="circle" data-action="close" aria-label="닫기">'+icon('x')+'</button><h2 id="modalTitle">'+title+'</h2>'+body
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function render(){
 $('#toast').classList.remove('on')
 endVoice();leaveFood();mode=null;syncCustom();trip.days.flat().filter(isFood).forEach(food);pause();elapsed=0
 $('#sheet').hidden=true;$('#overview').hidden=false
 document.body.classList.remove('editing')
 $('#cover').style.backgroundImage='linear-gradient(80deg,rgba(0,0,0,.76),rgba(0,0,0,.04)),url("'+(window.photoURLs?.louvre||'assets/louvre.jpg')+'")' 
 try{localStorage.setItem(storageKey,JSON.stringify(trip))}catch{}
 const ids=day(),s=totals(ids),opt=optimize(ids),save=s.walk-totals(opt).walk
 $('h1').textContent=trip.title
 document.title=trip.title+' · 네이티브캠퍼스 여행 플래너'
 $('#range').textContent=trip.date.slice(0,4)+'. '+dateText(trip.date)+' – '+(trip.days.length>1?dateText(dateAt(trip.days.length-1)):'당일')
 $('#days').innerHTML=trip.days.map((_,i)=>'<button '+attr('day',i)+' title="'+dateText(dateAt(i))+'" class="'+(i===trip.index?'active':'')+'" aria-pressed="'+(i===trip.index)+'">'+(i+1)+'일차</button>').join('')
 const tab=$('#days .active')
 $('#days').scrollLeft=tab.offsetLeft-$('#days').offsetLeft-$('#days').clientWidth/2+tab.offsetWidth/2
 $('[data-action=undo]').disabled=!past.length
 $('[data-action=redo]').disabled=!future.length

 $('#daytime').innerHTML=icon('clock')+'<span>'+clock(start())+' – '+clock(limit())+'</span>'+icon('chevron-down')+'<b>'+margin(s.end)+'</b>'
 $('#stops').innerHTML=ids.map((id,i)=>{
  const p=places[id],prev=ids[i-1]
  const leg=i?linkBetween(prev,id,i-1):''
  return leg+'<div class="stop flex" data-id="'+id+'"><span class="num">'+(i+1)+'</span>'+
  btn('detail',pic(id)+'<div><strong>'+p.name+'</strong><div class="sub">'+clock(s.at[i])+' – '+clock(s.at[i]+stay(id))+' · '+fmt(stay(id))+'</div></div>',id,'info flex')+
  '<button class="drag" aria-label="'+p.name+' 순서 변경" title="드래그하거나 방향키로 이동" '+attr('move',id)+'>'+icon('grip-vertical')+'</button></div>'
 }).join('')||'<p class="empty">지도에서 원하는 곳을 누르거나<br>첫 장소를 추천받아 보세요.</p>'
 $('#insight').innerHTML='<button class="flex idea" '+attr(save?'compare':'timing')+'>'+icon(save?'sparkles':'clock')+
  '<span><strong>'+(save?(s.end>limit()?'<em>'+fmt(s.end-limit())+' 초과</em> · '+fmt(save)+' 단축 가능':(usesRide(ids)?'이동 시간을 <em>':'걷는 시간을 <em>')+fmt(save)+'</em> 줄일 수 있어요'):ids.length?clock(s.end)+' 종료 · '+margin(s.end):'지도를 눌러 일정을 시작하세요')+
  '</strong><small>'+(ids.length?(usesRide(ids)?'이동 '+fmt(s.walk)+' · 대중교통 포함':'도보 '+fmt(s.walk)+' · '+dist(s.meters))+' · '+ids.length+'곳':'하루 시간 설정')+'</small></span>'+
  (save?'<b>동선 비교</b>':icon('chevron-right'))+'</button>'
 present(ids)
}
function selectPlace(){
 modal('장소 추가','<input type="search" placeholder="파리에서 가고 싶은 곳 검색" aria-label="장소 검색"><div id="choices"></div>')
 const field=$('dialog input')
 function list(){
  $('#choices').innerHTML=available().filter(k=>(places[k].name+places[k].type).includes(field.value.trim())).map(k=>
   btn('detail',pic(k)+'<span>'+places[k].name+'<div class="sub">'+places[k].type+' · '+fmt(stay(k))+' · 마지막에 추가 시 '+margin(totals([...day(),k]).end)+'</div></span>'+icon('chevron-right'),k,'item flex')
  ).join('')||'<p>추가할 수 있는 장소가 없어요.</p>'
 }
 field.oninput=list;list();field.focus()
}
function dateDialog(){
 modal('여행 날짜','<form><div class="flex dates"><label>출발일<input required type="date" id="start" value="'+trip.date+'"></label><label>도착일<input required type="date" id="end" value="'+dateAt(trip.days.length-1)+'"></label></div><p id="dateNote"></p><button class="nc-btn nc-btn--primary" type="submit">날짜 적용</button></form>'+btn('blank','이 날짜로 빈 일정 만들기'))
 const a=$('#start'),b=$('#end')
 function update(){
  b.min=a.value
  const count=(b.valueAsNumber-a.valueAsNumber)/86400000+1
  const valid=count>0&&count<=31
  const warn=valid&&trip.days.slice(count).some(d=>d.length)
  $('#dateNote').textContent=valid?(count===1?'당일 여행':(count-1)+'박 '+count+'일')+(warn?' · 기간을 줄이면 뒤쪽 일정이 빠져요. 실행 취소로 복원할 수 있어요.':''):'출발일부터 최대 31일 안에서 골라 주세요.'
  $('dialog [type=submit]').disabled=$('[data-action=blank]').disabled=!valid
  return count
 }
 a.oninput=()=>{if(a.value&&b.value<a.value)b.value=a.value;update()};b.oninput=update;update()
 function apply(blank){
  const n=update()
  change(()=>{
   trip.date=a.value;trip.index=0
   trip.days=Array.from({length:n},(_,i)=>blank?[]:trip.days[i]||[])
   trip.rides??={}
   for(const group of ['hours','pace','plans','rides'])for(const key in trip[group])if(blank||parseInt(key)>=n)delete trip[group][key]
   if(blank){trip.durations={};trip.custom={}}
   else for(const key in trip.durations)if(parseInt(key)>=n)delete trip.durations[key]
  },'여행 날짜를 변경했어요.');close()
 }
 $('dialog form').onsubmit=e=>{e.preventDefault();apply(false)}
 $('[data-action=blank]').onclick=()=>apply(true)
}
function credits(){
 modal('계산 기준 및 출처','<p>네이티브캠퍼스 바이브코딩 실습용 체험판이에요. 예제 규칙은 문장에서 장소와 시간을 찾아 방문 순서를 비교해요. Claude Code나 Codex를 선택하면 사용자가 질문과 답을 직접 복사해요. 이 페이지에서 AI 계정에 로그인하거나 자동으로 요청을 보내지 않아요. 음성 인식은 브라우저가 제공하며 음성이 브라우저 제공사의 서버로 전송될 수 있어요. 앱에서 음성이나 요청 문장을 따로 저장하지 않아요. 예약 시각은 제안할 때만 참고해요. 장소 추천과 안내 문구는 예시 데이터로 만들어요. 일정은 이 브라우저에만 저장돼요.</p><p>파리 명소 16곳과 식당, 지도에서 직접 정한 경유지를 연결해요. 추천 6곳은 Wanderlog에서 확인한 Google 평점과 방문자 후기 요약을 담았어요. 매장별 출처는 리뷰 옆에 있어요. 식당 검색 자료와 위치는 OpenStreetMap을 바탕으로 하며 휴무와 예약 가능 여부는 확인하지 않아요. 지도에 표시된 길을 기반으로 계산한 모의 동선이에요. 선택한 속도에 따라 구간별 거리를 분당 58, 76, 94m로 나눠 반올림해요. 실시간 길 안내나 교통 정보는 제공하지 않아요. 실제 보행 가능 여부, 입구, 교통 상황은 다를 수 있어요.</p><p>동선 최적화는 첫 장소에서 시작해 모든 장소를 한 번씩 방문하는 순서 중 입력한 대중교통 시간을 포함해 이동 시간이 가장 짧은 순서를 찾아요. 13곳부터는 순서를 부분적으로 바꿔 단축안을 찾아요. 구간별 속도는 같은 두 장소를 같은 방향으로 갈 때만 적용해요. 마감은 마지막 활동이 끝날 때까지로 잡아요. 약속 장소까지의 이동은 그 장소를 일정에 넣어야 포함돼요. 개별 활동 시간과 방문 순서는 편집 가능한 예시예요.</p><p>지도 및 경로 데이터 · <a href="https://openfreemap.org">OpenFreeMap</a> / <a href="https://openmaptiles.org">OpenMapTiles</a> / <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors (ODbL)</a></p><p>사진 · Wikimedia Commons, 크기 조정 및 화면에 맞춰 자름. 사진별 이용 조건은 아래 링크를 따릅니다.</p>'+Object.entries(photos).map(([key,[author,l,src]])=>{
  const [name,url]=l.at(-1)
  return '<p class="sub"><a href="'+src+'">'+places[key].name+'</a> · '+author+' · '+(url?'<a href="'+url+'">'+name+'</a>':name)+'</p>'
 }).join('')+'<p><a href="assets/Tabler-LICENSE.txt">Tabler Icons</a> · <a href="assets/OFL-Pretendard.txt">Pretendard</a></p>')
 all('dialog a').forEach(a=>a.target='_blank')
}
function reorder(from,to){
 if(to<0||to>=day().length||from===to)return
 change(()=>day().splice(to,0,day().splice(from,1)[0]))
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return
 const {action:a,key:k}=el.dataset
 const ids=day()
 switch(a){
 case 'undo':case 'redo':{
  const [src,dst]=a==='undo'?[past,future]:[future,past]
  if(src.length){dst.push(trip);trip=src.pop();render();toast(a==='undo'?'이전 일정으로 되돌렸어요.':'다시 적용했어요.')}break
 }
 case 'share':shareDayLink();break
 case 'download':close();download();break
 case 'dates':dateDialog();break
 case 'rename':{
  modal('여행 이름','<form><input aria-label="여행 이름" maxlength="16" required><button type="submit" class="nc-btn nc-btn--primary">이름 변경</button></form>')
  const input=$('dialog input');input.value=trip.title;input.select()
  $('dialog form').onsubmit=ev=>{ev.preventDefault();if(input.value.trim()){change(()=>trip.title=input.value.trim());close()}}
  break
 }
 case 'day':trip.index=Number(k);$('#stops').scrollTop=0;render();break

 case 'compare':compare();break
 case 'back':render();break
 case 'timing':timing();break
 case 'transit':transitDialog(+k);break
 case 'walkLimit':setLimit();break
 case 'leg':openLeg(+k);break
 case 'play':togglePlay();break
 case 'more':modal('여행 설정',btn('download','일정 내보내기')+btn('timing','시작 시간과 마감 시간')+btn('walkLimit','도보 기준 · '+walkingLimit()+'분')+btn('dates','여행 날짜')+btn('rename','여행 이름')+btn('credits','계산 기준 및 출처')+btn('reset','예시로 초기화'));break
 case 'remove':{
  close()
  change(()=>ids.splice(ids.indexOf(k),1))
  toast('장소를 뺐어요 · '+margin(totals(ids).end));break
 }
 case 'choose':selectPlace();break
 case 'food':eating(day().length?0:-1);break
 case 'foodLeg':eating(mode.i,mode.pace);break
 case 'reviews':reviewModal(k);break
 case 'voice':openVoice();break
 case 'suggest':suggest();break
 case 'example':$('#wish').value=k;findPlaces();break
 case 'insert':{
  const slot=bestSlot(k);close()
  change(()=>ids.splice(slot.pos,0,k),places[k].name+' 추가 · '+fmt(slot.total)+' 더 걸려요.')
  const row=all('.stop')[slot.pos]
  $('#stops').scrollTop=row.offsetTop-$('#stops').offsetTop-110
  break
 }
 case 'detail':
  if(mode?.kind==='voice'){mode.focus?.(k);break}
  if(mode?.kind==='food'){if(k===mode.id){document.body.classList.add('foodDetail');$('#tasting').scrollTop=0};break}
  if(mode?.kind==='detour'&&k===mode.id){($('#pinName')||$('#pinStay')).focus();break}
  if(mode?.kind==='visit'&&k===mode.id)break
  details(k);break
 
 case 'credits':credits();break
 case 'opt':{
  const opt=optimize(ids),delta=totals(ids).walk-totals(opt).walk
  change(()=>trip.days[trip.index]=opt,fmt(delta)+' 단축 · '+clock(totals(opt).end)+' 종료')
  $('#stops').scrollTop=0;break
 }
 case 'close':close();break
 case 'reset':modal('예시로 돌아갈까요?','<p>파리 2박 3일 예시를 다시 불러와요. 지금 일정은 실행 취소로 되돌릴 수 있어요.</p>'+btn('restore','초기화','','nc-btn nc-btn--primary'));break
 case 'restore':close();change(()=>trip=structuredClone(sample));$('#stops').scrollTop=0;break
 case 'move':{
  if(suppress)return
  const i=ids.indexOf(k)
  modal('방문 순서 변경','<p>'+places[k].name+' · '+(i+1)+'번째</p><div class="flex">'+(i?btn('up','위로',k):'')+(i<ids.length-1?btn('down','아래로',k):'')+'</div>'+(ids.length===1?'<p>장소를 두 곳 이상 넣으면 순서를 바꿀 수 있어요.</p>':''))
  break
 }
 case 'up':case 'down':close();reorder(ids.indexOf(k),ids.indexOf(k)+(a==='up'?-1:1));break
 case 'in':case 'out':case 'fit':case 'expand':mapControl(a);break
 }
})
$('dialog').addEventListener('click',e=>{
 const r=e.currentTarget.getBoundingClientRect()
 if(e.target===e.currentTarget&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))close()
})
document.addEventListener('keydown',e=>{
 if($('dialog').open||e.target.matches('input,textarea,select'))return
 if(e.key==='Escape'&&mode)render()
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){
  e.preventDefault();$(e.shiftKey?'[data-action=redo]':'[data-action=undo]').click()
 }
 if(e.target.matches('.drag')&&['ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();const key=e.target.dataset.key,i=day().indexOf(key)
  reorder(i,i+(e.key==='ArrowUp'?-1:1));$('.drag[data-key="'+key+'"]').focus()
 }
})
let suppress=false
$('#stops').onpointerdown=e=>{
 const handle=e.target.closest('.drag')
 if(!handle||e.button!==0)return
 const box=handle.closest('.stop'),r=box.getBoundingClientRect(),items=all('.stop'),from=items.indexOf(box)
 let ghost,to=from
 handle.setPointerCapture(e.pointerId)
 handle.onpointermove=ev=>{
  if(!ghost&&Math.abs(ev.clientY-e.clientY)<4)return
  if(!ghost){
   ghost=box.cloneNode(true);ghost.classList.add('ghost');document.body.append(ghost);box.classList.add('held')
   ghost.style.height=r.height+'px';ghost.style.width=r.width+'px';ghost.style.left=r.left+'px'
  }
  ghost.style.top=(r.top+ev.clientY-e.clientY)+'px'
  const list=$('#stops'),bounds=list.getBoundingClientRect()
  if(ev.clientY<bounds.top+24)list.scrollTop-=16
  if(ev.clientY>bounds.bottom-24)list.scrollTop+=16
  const delta=items.map(el=>{const a=el.getBoundingClientRect();return Math.abs(ev.clientY-a.top-a.height/2)})
  to=delta.indexOf(Math.min(...delta))
  items.forEach((item,i)=>item.classList.toggle('target',i===to&&to!==from))
 }
 handle.onpointerup=handle.onpointercancel=ev=>{
  handle.onpointermove=handle.onpointerup=handle.onpointercancel=null
  if(!ghost)return
  ghost.remove();box.classList.remove('held');items[to].classList.remove('target')
  suppress=true;setTimeout(()=>suppress=false,100)
  if(ev.type==='pointerup')reorder(from,to)
 }
}
for(const evt of ['pointerover','pointerout'])document.addEventListener(evt,e=>{
 const el=e.target.closest('.stop,.pin')
 if(el)all('[data-id="'+el.dataset.id+'"]').forEach(it=>it.classList.toggle('lit',evt==='pointerover'))
})

// The mock interprets a small set of explicit preferences locally.
// An agent can later return structured constraints, leaving time calculations deterministic.
function bestSlot(key){
 const ids=day(),base=totals(ids).walk
 let best={extra:Infinity}
 for(let pos=ids.length?1:0;pos<=ids.length;pos++){
  const order=ids.slice()
  order.splice(pos,0,key)
  const t=totals(order),extra=t.walk-base
  if(extra<best.extra)best={pos,extra,total:extra+stay(key),end:t.end}
 }
 return best
}
function suggest(){
 modal('장소 추천','<form id="ask"><label>오늘 어디에 들르고 싶으세요?<input id="wish" maxlength="80" placeholder="1시간 안에 산책하고 싶어"></label><div class="examples">'+
 ['남는 시간에 산책','맛집 찾기','미술관에 가고 싶어'].map(t=>'<button type="button" '+attr('example',t)+'>'+t+'</button>').join('')+
 '</div><button type="submit" class="nc-btn nc-btn--primary">장소 찾기</button></form><p class="sub">실습용 체험판이에요. 시간과 장소 키워드를 읽고, 추가 이동이 짧은 순으로 골라요.</p><div id="suggestions" aria-live="polite"></div>')
 $('#ask').onsubmit=e=>{e.preventDefault();findPlaces()}
 $('#wish').focus()
}
function findPlaces(){
 const q=$('#wish').value.trim()||'1시간 안에 산책'
 if(/맛집|식당|밥집|점심|저녁|식사|브런치/.test(q)){eating(day().length?0:-1);return}
 const hours=Number(q.match(/(\d+)\s*시간/)?.[1]||(/한\s*시간/.test(q)?1:/두\s*시간/.test(q)?2:0))
 const cap=/남는|여유|남은/.test(q)?Math.max(1,limit()-totals(day()).end):hours*60+Number(q.match(/(\d+)\s*분/)?.[1]||(/반/.test(q)?30:0))
 const type=/커피|카페|디저트/.test(q)?'카페':/미술|전시|작품|그림/.test(q)?'미술관':/산책|정원|공원|걷|강변/.test(q)?'산책':/명소|랜드마크|건축|성당|유명/.test(q)?'랜드마크':''
 const ids=available().filter(id=>!type||places[id].type===type)
 if(!type&&!cap&&!/전체|아무|추천|가까/.test(q)){
  $('#suggestions').innerHTML='<p>예시처럼 시간이나 장소 종류를 넣어 보세요. 산책, 카페, 미술관, 랜드마크를 찾을 수 있어요.</p>'
  return
 }
 const nearby=ids.map(key=>({key,...bestSlot(key)})).filter(o=>!cap||o.total<=cap)
 const picks=nearby.sort((a,b)=>a.extra-b.extra).slice(0,3)
 $('#suggestions').innerHTML='<p>'+(cap?fmt(cap)+' 이내 · ':'')+(type||'전체 장소')+' · '+(day().length?'추가 이동이 짧은 순':'추천 순')+'</p>'+
 (picks.length?picks.map(({key,pos,extra,total,end})=>btn('insert',pic(key)+'<span>'+places[key].name+
 '<div class="sub">'+(pos?places[day()[pos-1]].name+' 다음':'첫 장소')+' · 체류 '+fmt(stay(key))+'</div>'+
 '<div class="blue">이동 '+(extra>=0?'+':'−')+fmt(Math.abs(extra))+' · 총 '+fmt(total)+' 추가 · '+margin(end)+'</div></span>'+icon('plus'),key,'item flex')).join(''):'<p>조건에 맞는 장소가 없어요. 시간을 늘리거나 다른 장소를 골라 보세요.</p>')
}
