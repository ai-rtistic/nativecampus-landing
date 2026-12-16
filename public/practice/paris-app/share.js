'use strict'
// Links contain a read-only copy of the selected day. Never load shared data into trip.
function shareDayLink(){
 if(!day().length)return toast('먼저 장소를 골라 주세요.')
 const {at}=totals(day())
 const snapshot={date:dateAt(trip.index),rows:day().map((id,i)=>[stopName(id),at[i]])}
 const url=new URL(location.pathname,location.origin)
 url.hash='day='+encodeURIComponent(JSON.stringify(snapshot))
 if(url.href.length>7500||!validDay(snapshot))return toast('공유할 장소 수를 줄이거나 더 보기에서 파일로 내보내세요.')
 modal('하루 일정 공유','<p>'+dateText(snapshot.date)+'에 방문할 장소와 도착 시각을 링크에 담아요. 링크를 받은 사람은 누구나 볼 수 있어요. 나중에 일정을 바꾸면 새 링크를 보내 주세요.</p><input id="dayLink" aria-label="공유 주소" readonly><button id="copyDay" class="nc-btn nc-btn--primary">링크 복사</button>')
 const input=$('#dayLink')
 input.value=url.href
 $('#copyDay').onclick=async()=>{
  try{await navigator.clipboard.writeText(url.href);close();toast('하루 일정 링크를 복사했어요.')}
  catch{input.select();$('#copyDay').textContent='선택한 주소를 직접 복사하세요'}
 }
}
function validDay(s){
 return /^\d{4}-\d\d-\d\d$/.test(s?.date)&&typeof s.date==='string'&&Number.isFinite(Date.parse(s.date))&&dateAt(0,s.date)===s.date&&
 Array.isArray(s.rows)&&s.rows.length>0&&s.rows.length<=100&&s.rows.every(r=>Array.isArray(r)&&r.length===2&&typeof r[0]==='string'&&r[0].length<=160&&Number.isSafeInteger(r[1])&&r[1]>=0&&r[1]<144000)
}
function showDayLink(){
 if(!location.hash.startsWith('#day='))return
 try{
  if(location.hash.length>7500)throw Error()
  const s=JSON.parse(decodeURIComponent(location.hash.slice(5)))
  if(!validDay(s))throw Error()
  modal('함께 보는 파리 일정','<p>'+s.date.slice(0,4)+'년 '+dateText(s.date)+' · 공유한 시점의 예상 도착 시간이에요.</p><div id="sharedRows"></div><button class="nc-btn nc-btn--primary" data-action="close">내 일정으로 돌아가기</button>')
  for(const [name,time] of s.rows){
   const row=document.createElement('div'),t=document.createElement('b'),label=document.createElement('span')
   t.textContent=clock(time);label.textContent=name;row.append(t,label);$('#sharedRows').append(row)
  }
 }catch{toast('공유 주소를 다시 확인해 주세요.')}
 history.replaceState(null,'',location.pathname)
}
addEventListener('hashchange',showDayLink)
showDayLink()
