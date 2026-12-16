'use strict'
const rideKey=(a,b)=>keyOf(a+'-'+b)
const rideOn=(a,b)=>trip.rides?.[rideKey(a,b)]
const usesRide=ids=>ids.some((b,i)=>i>0&&rideOn(ids[i-1],b))
const walkingLimit=()=>trip.walkLimit??30
function transitUrl(a,b){
 function ll(k){
  const {x,y}=places[k]
  const lat=Math.atan(Math.sinh(Math.PI*(1-2*(y/4096+2816)/8192)))*180/Math.PI
  return lat.toFixed(5)+','+((x/4096+4147)/8192*360-180).toFixed(5)
 }
 return 'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',origin:ll(a),destination:ll(b),travelmode:'transit'})
}
function linkBetween(a,b,i){
 const t=rideOn(a,b),n=walkingMinutes(a,b)
 const long=suggestTransit(n,walkingLimit())
 const main=t?'대중교통 '+t.total+'분 · 도보 '+t.walk+'분 포함':icon('walk')+'도보 '+n+'분 · '+dist(segment(a,b).meters)
 return '<div class="legRow">'+btn(t?'transit':'leg',main+icon('chevron-right'),i,'leg flex'+(t?' byTrain':''))+
  (!t&&long?btn('transit','대중교통 비교',i,'compareTrain'):'')+'</div>'
}
function setLimit(){
 modal('한 번에 얼마나 걸을까요?','<form id="setLimit"><label>도보 기준 (분)<input required type="number" min="1" max="180" value="'+walkingLimit()+'"></label><p>이 시간보다 길게 걷는 구간에 대중교통 비교가 나타나요. 이미 선택한 교통편은 그대로 유지해요.</p><button class="nc-btn nc-btn--primary">기준 저장</button></form>')
 $('#setLimit').onsubmit=e=>{e.preventDefault();const m=$('#setLimit input').valueAsNumber;close();change(()=>trip.walkLimit=m)}
}
function transitDialog(i){
 const ids=day(),a=ids[i],b=ids[i+1],s=totals(ids),dep=s.at[i]+stay(a),walk=walkingMinutes(a,b)
 const chosen=rideOn(a,b),values=chosen||{walk:8,wait:5,ride:12}
 const input=(k,label)=>'<label>'+label+'<input type="number" required id="train-'+k+'" min="'+(k==='ride'?1:0)+'" max="360" value="'+values[k]+'"></label>'
 modal('대중교통 비교','<div class="rideTitle">'+places[a].name+' → '+places[b].name+'</div><p>'+clock(dep)+' 출발 · 걸어서 '+walk+'분 · '+clock(dep+walk)+' 도착</p>'+
  '<a href="'+escapeText(transitUrl(a,b))+'" target="_blank" rel="noopener noreferrer">구글 지도에서 대중교통 확인 ↗</a>'+
  '<p class="rideFine">아래는 실습용 예시예요. 실제 경로를 확인하고 분 단위로 조정하세요. 양쪽 도보는 역까지와 내려서 걷는 시간을 합쳐요.</p>'+
  '<form id="rideForm"><div class="flex">'+input('walk','양쪽 도보')+input('wait','대기')+input('ride','탑승')+'</div>'+
  '<div class="summary" aria-live="polite" id="rideResult"></div><button class="nc-btn nc-btn--primary">대중교통 적용</button></form>'+
  (chosen?btn('clearRide','도보로 되돌리기',i):'')+'<p class="rideFine">선택한 날짜의 두 장소가 이 순서로 이어질 때만 적용해요. 지도 점선은 실제 노선을 표시하지 않아요.</p>')
 const form=$('#rideForm'),res=$('#rideResult')
 function recalc(){
  const [w,q,r]=all('#rideForm input').map(el=>el.valueAsNumber)
  const n=transitMinutes(w,q,r)
  const valid=form.checkValidity()&&Number.isInteger(n)&&n>0
  $('#rideForm button').disabled=!valid
  if(!valid){res.textContent=n==null?'실습 08에서 시간 계산을 먼저 완성해 주세요.':'분 단위의 올바른 시간을 넣어 주세요.';return}
  const diff=walk-n,end=s.end-mins(a,b)+n
  res.innerHTML='<b>대중교통 '+n+'분 · '+clock(dep+n)+' 도착</b>도보보다 '+(diff>0?diff+'분 빨라요':diff<0?-diff+'분 늦어요':'걸리는 시간이 같아요')+'<br>하루 일정 '+clock(end)+' 종료 · '+margin(end)
  return {walk:w,wait:q,ride:r,total:n}
 }
 form.oninput=recalc;recalc()
 form.onsubmit=e=>{e.preventDefault();const r=recalc();if(!r)return;close();change(()=>{trip.rides??={};trip.rides[rideKey(a,b)]=r},'대중교통을 반영했어요 · '+clock(dep+r.total)+' 도착')}
 if(chosen)$('[data-action=clearRide]').onclick=()=>{close();change(()=>delete trip.rides[rideKey(a,b)],'다시 걸어서 이동해요.')}
}
