'use strict'
const defaults={
 eiffel:[['탑 아래에서 사진 찍기',15],['전망대 둘러보기',55],['기념품 구경',20]],
 louvre:[['피라미드 입구에서 만나기',15],['드농관 · 모나리자',45],['쉴리관 · 밀로의 비너스',40],['카페에서 쉬기',20]],
 opera:[['정면 사진 찍기',10],['대계단 둘러보기',20],['그랑 푸아예 감상',30]],
 arc:[['개선문 부조 둘러보기',15],['전망대에서 파리 감상',30]],
 sacre:[['성당 둘러보기',35],['언덕에서 전망 감상',25]],
 orsay:[['전시실 관람',75],['시계 앞에서 사진 찍기',15]],
 notre:[['성당 앞 광장 구경',15],['성당 관람',45]]
}
const tasks=id=>trip.plans[keyOf(id)]||defaults[id]||[[places[id].type==='산책'?'산책하기':id==='cafe'?'커피 마시기':'둘러보기',stay(id)]]
const primary=(action,text,k='')=>btn(action,text,k,'nc-btn nc-btn--primary')
const resetHint=html=>$('#insight').innerHTML='<div class="mapHint flex">'+html+'</div>'
const label=(t)=>'<div class="eyebrow">'+t+'</div>'
function sheet(state,title,body,actions){
 endVoice();leaveFood();pause();mode=state
 $('#sheet').hidden=false;$('#overview').hidden=true
 document.body.classList.add('editing')
 $('#sheet').innerHTML='<div class="sheethead flex">'+btn('back',icon('chevron-left')+'일정','','flex')+'<h2>'+title+'</h2></div><div id="inner">'+body+'</div><div id="commit" class="flex">'+actions+'</div>'
 $('#inner').scrollTop=0
}
function timing(){
 modal('하루 시간 설정','<form><div class="flex"><label>일정 시작<input type="time" required id="from" value="'+clock(start())+'"></label><label>마감 시간<input type="time" required id="until" value="'+clock(limit())+'"></label></div><p>마지막 장소에서 일정을 마치는 시각을 기준으로 여유를 계산해요.</p><div class="summary"></div><button class="nc-btn nc-btn--primary">이날에 적용</button></form>')
 const form=$('dialog form')
 let a,b
 function preview(){
  a=$('#from').valueAsNumber/60000;b=$('#until').valueAsNumber/60000
  const end=totals(day()).end-start()+a
  $('dialog .summary').textContent=b>a?clock(end)+' 종료 · '+fmt(Math.abs(b-end))+(b>=end?' 여유':' 초과'):'마감 시간을 시작 시간보다 늦게 설정해 주세요.'
  $('dialog form button').disabled=!(b>a)
 }
 form.oninput=preview;preview()
 form.onsubmit=e=>{e.preventDefault();close();change(()=>trip.hours[trip.index]=[a,b])}
}
function compare(){
 const original=totals(day()),ids=optimize(day()),s=totals(ids)
 sheet({kind:'compare'},'동선 비교',
 '<h3>이동 시간 '+fmt(original.walk-s.walk)+'을 아껴요</h3><p>첫 장소는 그대로 두고 나머지 순서를 바꿨어요.</p>'+
 '<div id="switch" class="flex">'+btn('original','현재 · '+original.walk+'분','','')+btn('proposal','추천 · '+s.walk+'분','','active')+'</div><div id="alternative"></div>',primary('opt','추천 순서 적용'))
 function show(selected){
  const list=selected?ids:day(),t=totals(list)
  $('#alternative').innerHTML=list.map((k,i)=>'<div class="alt flex"><span class="num">'+(i+1)+'</span>'+pic(k)+'<strong>'+places[k].name+'</strong><time>'+clock(t.at[i])+'</time></div>').join('')+
   '<div class="summary">'+clock(t.end)+' 종료 · '+margin(t.end)+'</div>'
  all('#switch button').forEach((b,i)=>b.classList.toggle('active',i===Number(selected)))
  resetHint((selected?'추천':'현재')+' 동선 · '+fmt(t.walk)+' 이동')
  present(list)
 }
 $('#switch').onclick=e=>{if(e.target.closest('button'))show(e.target.dataset.action==='proposal')}
 show(true)
}
function details(id){
 close()
 const ids=day(),i=ids.indexOf(id),p=places[id],before=totals(ids),isNew=i<0
 const order=isNew?[...ids,id]:ids
 const without=totals(ids.filter(k=>k!==id)),withPlace=totals(order)
 const arrival=withPlace.at[order.indexOf(id)],added=withPlace.walk-without.walk
 const list=structuredClone(tasks(id))
 const alt=optimize(order),gain=withPlace.walk-totals(alt).walk
 let extra=0,adjust=false
 const also=trip.days.flatMap((d,j)=>j!==trip.index&&d.includes(id)?[j+1+'일차']:[])
 sheet({kind:'visit',id},'장소 안 일정',(isFood(id)?'<div class="mealIntro flex">'+pic(id)+btn('reviews',(stars(food(id))||icon('external-link'))+' 리뷰 보기',id,'flex reviewButton')+'</div>':pic(id,'hero'))+
  (trip.custom[id]?'<input id="customTitle" maxlength="25" aria-label="장소 이름" value="'+p.name+'">':'<h3>'+p.name+'</h3>')+
  '<p>'+p.desc+(also.length?' '+also.join(', ')+'에도 담긴 장소예요.':'')+'</p><div class="flex between"><strong>세부 일정</strong><b id="duration"></b></div>'+
  '<div class="addTime flex">'+[15,30,60].map(n=>btn('extra','+ '+fmt(n),n,'')).join('')+'</div><div id="whatif"></div><div id="tasks"></div>'+btn('newTask',icon('plus')+'할 일 추가','','link flex')+
  '<div id="cost" class="summary"></div>',
  (isNew?'':btn('remove','장소 빼기',id))+primary('saveTasks',isNew?'마지막에 추가':'변경 적용'))
 function calc(){
  const t=list.reduce((sum,[,m])=>sum+m,extra)
  const plannedEnd=withPlace.end+t-stay(id)
  const canAdjust=gain>0&&plannedEnd>limit()
  if(!canAdjust)adjust=false
  const newArrival=adjust?totals(alt).at[alt.indexOf(id)]:arrival
  let at=newArrival
  all('#tasks time').forEach((el,j)=>{el.textContent=clock(at);at+=list[j][1]})
  const end=plannedEnd-(adjust?gain:0)
  at+=extra
  $('#whatif').innerHTML=(extra?'<p>마지막에 자유 시간 '+fmt(extra)+'을 더해요.</p>':'')+(canAdjust?
   '<div class="proposal"><b>지금 순서로는 '+margin(plannedEnd)+'</b><p>'+alt.map(k=>places[k].name).join(' → ')+'</p><label><input type="checkbox" '+(adjust?'checked':'')+'>순서도 바꾸기 · '+margin(plannedEnd-gain)+'</label></div>':'')
  if(canAdjust)$('#whatif input').onchange=e=>{
   adjust=e.target.checked;calc()
  }
  $('[data-action=saveTasks]').textContent=adjust?'시간과 순서 적용':isNew?'마지막에 추가':'변경 적용'
  $('#duration').textContent=fmt(t)
  const difference=end-without.end
  $('#cost').innerHTML='<b>'+clock(newArrival)+' – '+clock(at)+' · '+fmt(t)+'</b>하루 일정 '+clock(end)+' 종료 · '+margin(end)+'<br>'+(isNew?'추가하면 ':'빼면 ')+fmt(Math.abs(difference))+((isNew?1:-1)*difference>0?' 더 걸려요':'이 남아요')+' · 이동 차이 '+fmt(Math.abs(added-(adjust?gain:0)))
  $('[data-action=saveTasks]').disabled=list.some(([name,m])=>!name.trim()||m<1||m>360||!Number.isInteger(m))||!isNew&&trip.custom[id]&&!$('#customTitle').value.trim()
  const preview=adjust?alt:order
  if(viewIds!==preview)present(preview)
  if(t>=1&&Number.isInteger(t)&&t<1440*20){
   pause()
   mode.draft=extra?[...list,['자유 시간',extra]]:list
   let time=start()
   for(const item of journey){
    if(item.id===id)item.n=t
    item.t=time;time+=item.n
   }
   syncPlayer();seekTime(newArrival)
  }
  resetHint(icon('clock')+clock(newArrival)+' – '+clock(at)+' · '+margin(end))
 }
 function fields(){
  $('#tasks').innerHTML=list.map(([name,m],j)=>'<div class="task"><div class="flex"><time></time><input type="text" aria-label="할 일 '+(j+1)+'" value="'+escapeText(name)+'" maxlength="42" placeholder="할 일"></div><div class="flex durations">'+
   '<input type="number" aria-label="소요 시간 '+(j+1)+'" value="'+m+'" min="1" max="360">분'+
   (j?btn('earlier',icon('arrow-up'),j,'circle'):'')+(j<list.length-1?btn('later',icon('arrow-down'),j,'circle'):'')+(list.length>1?btn('delete',icon('x'),j,'circle'):'')+'</div></div>').join('')
  all('.task').forEach((el,j)=>{
   const [name,m]=el.querySelectorAll('input')
   name.oninput=()=>{list[j][0]=name.value;calc()}
   m.oninput=()=>{list[j][1]=Number(m.value);calc()}
   el.querySelectorAll('button').forEach(b=>{b.title={earlier:'위로',later:'아래로',delete:'삭제'}[b.dataset.action];b.onclick=()=>{
    const item=list.splice(j,1)[0]
    if(b.dataset.action!=='delete')list.splice(j+(b.dataset.action==='earlier'?-1:1),0,item)
    fields()
   }})
  })
  calc()
 }
 all('.addTime button').forEach(b=>b.onclick=()=>{
  extra=+b.dataset.key===extra?0:+b.dataset.key
  all('.addTime button').forEach(el=>el.classList.toggle('active',+el.dataset.key===extra));calc()
 })
 if($('#customTitle'))$('#customTitle').oninput=calc
 $('[data-action=newTask]').onclick=()=>{list.push(['',15]);fields();all('#tasks input[type=text]').at(-1).focus()}
 $('[data-action=saveTasks]').onclick=()=>change(()=>{
  if(adjust)trip.days[trip.index]=alt
  else if(isNew)ids.push(id)
  if(extra)list.push(['자유 시간',extra])
  if(trip.custom[id])trip.custom[id].name=$('#customTitle').value.trim()
  trip.plans[keyOf(id)]=list;trip.durations[keyOf(id)]=list.reduce((sum,[,m])=>sum+m,0)
 },'세부 일정을 반영했어요.')
 fields()
}
function steps(a,b,t,duration){
 const r=segment(a,b),groups=stretches(r.path,r.meters,duration)
 let minute=t
 return groups.map(({start,end,road},j)=>{
  const [x,y]=atPoint(r.path,start),[u,v]=atPoint(r.path,end)
  const heading=['동','남동','남','남서','서','북서','북','북동'][(Math.round(Math.atan2(v-y,u-x)*4/Math.PI)+8)%8]
  const m=Math.round(r.meters*end)-Math.round(r.meters*start)
  const from=minute,to=Math.min(t+duration-(groups.length-j-1),Math.max(from+1,t+Math.round(duration*end)))
  minute=to
  return {m,from,to,road,text:heading+'쪽으로 '+dist(m),start,end,ratio:(start+end)/2}
 })
}
function openLeg(i,paceOverride){
 if(rideOn(day()[i],day()[i+1]))return transitDialog(i)
 const ids=day(),a=ids[i],b=ids[i+1],s=totals(ids),leave=s.at[i]+stay(a),old=mins(a,b)
 let pace=paceOverride||speed(a,b),duration=old
 const state={kind:'leg',i,a,b}
 sheet(state,'상세 동선','<h3 class="legTitle">'+places[a].name+' → '+places[b].name+'</h3><p id="legSummary"></p>'+
  '<div class="flex speeds">'+[58,76,94].map((v,j)=>btn('speed',['천천히','보통','빠르게'][j],v,'')).join('')+'</div>'+
  btn('foodLeg',icon('tools-kitchen-2')+'가는 길 맛집과 리뷰'+icon('chevron-right'),'','foodLeg flex')+
  '<div id="quickStop"></div><div id="stepList"></div><p class="muted">지도에 표시한 모의 보행 경로예요. 도로명은 주변 길을 기준으로 추정했어요.</p>'+
  '<h4>가는 길에 들를 곳</h4><p>지도를 직접 눌러 경유지를 찍거나 아래 장소를 골라 보세요.</p><div id="near"></div>',
  btn('back','취소')+primary('savePace','속도 적용'))
 function update(){
  duration=Math.max(1,Math.round(segment(a,b).meters/pace))
  state.duration=duration;state.pace=pace;candidates()
  const arr=leave+duration
  $('#legSummary').textContent=clock(leave)+' 출발 · '+clock(arr)+' 도착 · '+dist(segment(a,b).meters)
  all('.speeds button').forEach(el=>el.classList.toggle('active',+el.dataset.key===pace))
  const list=steps(a,b,leave,duration);$('#quickStop').innerHTML='<p>구간을 누르면 지도에서 위치를 보고 쉬는 시간을 넣을 수 있어요.</p>'
  $('#stepList').innerHTML=list.map((o,j)=>btn('stage','<time>'+clock(o.from)+'</time><span>'+(o.road?escapeText(o.road)+'<small>'+o.text+'</small>':o.text)+'</span><small>'+fmt(o.to-o.from)+'</small>',j,'flex step')).join('')+
  '<div class="step flex"><time>'+clock(arr)+'</time>'+places[b].name+' 도착</div>'
  all('button.step').forEach((el,j)=>el.onclick=()=>{
   all('button.step').forEach(b=>b.classList.toggle('picked',b===el))
   pause();seekTime(list[j].from);showStep(list[j].start,list[j].end)
   $('#quickStop').innerHTML=btn('quick',icon('map-pin-plus')+clock(Math.floor((list[j].from+list[j].to)/2))+'쯤 이 구간에서 쉬기','','flex link')
   $('#quickStop button').onclick=()=>{
    const path=segment(a,b).path,acc=measures(path),d=list[j].ratio*acc.at(-1)
    let index=1
    for(let k=2;k<path.length-1;k++)if(Math.abs(acc[k]-d)<Math.abs(acc[index]-d))index=k
    customAt(...path[index],list[j].road||'잠깐 쉬기')
   }
   resetHint(icon('map-pin')+(list[j].road?escapeText(list[j].road):list[j].text)+' · '+fmt(list[j].to-list[j].from))
   $('#quickStop').scrollIntoView({block:'nearest'})
   
  })
  resetHint(icon('walk')+'도보 '+fmt(duration)+' · '+margin(s.end-old+duration))
  present(ids)
 }
 all('.speeds button').forEach(el=>el.onclick=()=>{pace=+el.dataset.key;update()})
 $('[data-action=savePace]').onclick=()=>change(()=>trip.pace[keyOf(a+'-'+b)]=pace,'걷는 속도를 적용했어요.')
 function candidates(){
 const picks=available().map(k=>({k,delta:[segment(a,k),segment(k,b)].reduce((m,r)=>m+Math.max(1,Math.round(r.meters/pace)),-old)})).sort((a,b)=>a.delta-b.delta)
 $('#near').innerHTML=picks.map(({k,delta})=>btn('detour',pic(k)+'<span>'+places[k].name+'<small>이동 '+(delta>=0?'+':'−')+Math.abs(delta)+'분 · 체류 '+fmt(stay(k))+'</small></span>'+icon('plus'),k,'flex option')).join('')
 all('.option').forEach(b=>b.onclick=()=>detour(i+1,b.dataset.key))
 }
 update()
}
let pinCounter=0
function customAt(x,y,suggested){
 if(mode&&mode.kind!=='leg'&&mode.kind!=='detour')return
 const anchor=nearest(x,y),[u,v]=coord(anchor)
 if(Math.hypot(x-u,y-v)>155){toast('가까운 길 위에 다시 찍어 보세요.');return}
 const id='p'+Date.now()+'x'+(++pinCounter)
 anchors[id]=anchor
 places[id]={x:u,y:v,anchor,name:suggested||'나만의 장소',type:'경유지',time:20,desc:'지도에서 직접 고른 장소예요.'}
 const pos=mode?.kind==='leg'?mode.i+1:mode?.kind==='detour'?mode.pos:bestSlot(id).pos
 detour(pos,id)
}
function detour(pos,id){
 const ids=day(),draft=ids.slice(),p=places[id],custom=!catalog.includes(id)
 draft.splice(pos,0,id)
 const pace=mode?.pace
 const state={kind:'detour',id,pos,pace}
 const orig=totals(ids),next=totals(draft)
 if(pace&&pos&&ids[pos]){
  const a=ids[pos-1],b=ids[pos]
  next.walk+=Math.max(1,Math.round(segment(a,id).meters/pace))+Math.max(1,Math.round(segment(id,b).meters/pace))-mins(a,id)-mins(id,b)
  next.end=start()+next.walk+next.visit
 }
 const diff=next.walk-orig.walk
 const savedName=$('#pinName')?.value, savedTime=$('#pinStay')?.value
 sheet(state,'경유지 미리보기',(!custom?pic(id,'hero')+'<h3>'+p.name+'</h3>':'<label>장소 이름<input id="pinName" placeholder="예) 강변 벤치에서 커피" value="'+escapeText(savedName??(p.name==='나만의 장소'?'':p.name))+'" maxlength="25"></label>')+
 '<p>'+(pos?places[ids[pos-1]].name+' 다음':'첫 번째 장소')+(pos<ids.length?' · '+places[ids[pos]].name+' 전':'')+'</p>'+
 '<label>머무는 시간(분)<input id="pinStay" type="number" min="1" max="360" value="'+(savedTime||stay(id))+'"></label>'+
 '<div class="summary" id="delta"></div><p>다른 지점을 찍어 비교할 수 있어요. 점선은 기존 경로예요.</p>',
 btn('cancelPin','취소')+primary('acceptPin','일정에 넣기'))
 const check=()=>{
  const n=Number($('#pinStay').value),end=next.end+n-stay(id)
  $('[data-action=acceptPin]').disabled=!Number.isInteger(n)||n<1||n>360
  $('#delta').innerHTML='<b>총 '+fmt(Math.abs(n+diff))+(n+diff>=0?' 추가':' 단축')+'</b>이동 '+(diff>=0?'+':'−')+fmt(Math.abs(diff))+' · 체류 '+fmt(n)+'<br>일정 종료 '+clock(orig.end)+' → '+clock(end)+'<br>'+clock(limit())+'까지 '+margin(end)
  resetHint(icon('map-pin')+'이동 '+(diff>=0?'+':'−')+fmt(Math.abs(diff))+' · '+margin(end))
 }
 $('#pinStay').oninput=check
 $('[data-action=cancelPin]').onclick=()=>pos&&pos<ids.length?openLeg(pos-1,pace):render()
 $('[data-action=acceptPin]').onclick=()=>{
  const n=Number($('#pinStay').value)
  change(()=>{
   if(custom)trip.custom[id]={...p,name:$('#pinName').value.trim()||'나만의 장소',time:n}
   if(n!==stay(id)||custom)trip.plans[keyOf(id)]=[['머무르기',n]]
   trip.durations[keyOf(id)]=n
   if(pace&&pos&&ids[pos]){
    trip.pace[keyOf(ids[pos-1]+'-'+id)]=pace
    trip.pace[keyOf(id+'-'+ids[pos])]=pace
   }
   ids.splice(pos,0,id)
  },'경유지를 넣었어요.')
 }
 check();present(draft)
}
function download(){
 const lines=[trip.title,trip.date+' ~ '+dateAt(trip.days.length-1),'실습용 모의 일정 · 실제 보행 안내와 다를 수 있어요.']
 const original=trip.index
 trip.days.forEach((ids,i)=>{
  trip.index=i
  const s=totals(ids)
  lines.push('',(i+1)+'일차 · '+dateText(dateAt(i))+' · 마감 '+clock(limit())+' · '+margin(s.end))
  for(const [j,k] of ids.entries()){
   let t=s.at[j]
   if(j){
    const a=ids[j-1],m=mins(a,k)
    if(rideOn(a,k))lines.push('  대중교통 '+fmt(m)+' · 양쪽 도보 '+rideOn(a,k).walk+'분 포함 · '+transitUrl(a,k))
    else{
    lines.push('  도보 '+fmt(m)+' · '+dist(segment(a,k).meters))
    for(const o of steps(a,k,t-m,m))lines.push('    '+clock(o.from)+' '+o.road+' '+o.text+' · '+fmt(o.to-o.from))
    }
   }
   const p=places[k]
   lines.push(clock(t)+' – '+clock(t+stay(k))+' '+(trip.custom[k]?.name||p.name))
   if(isFood(k))lines.push('  '+food(k).name+' · '+mapLink(food(k)))
   if(trip.custom[k]){
    const lon=(p.x/4096+4147)/8192*360-180,lat=Math.atan(Math.sinh(Math.PI*(1-2*(p.y/4096+2816)/8192)))*180/Math.PI
    lines.push('  '+lat.toFixed(5)+', '+lon.toFixed(5))
   }
   for(const [name,n] of tasks(k)){lines.push('  '+clock(t)+' '+name+' · '+fmt(n));t+=n}
  }
 })
 trip.index=original
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'}))
 a.download=trip.title+'-상세일정.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
