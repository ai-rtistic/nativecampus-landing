'use strict'
// Static review samples, each linked to its own Wanderlog page. No live API calls.
const picks=[
 {name:"L'Ami Jean",ko:'라미 장',aliases:'라미장 아미장',kind:'비스트로',menu:'라이스 푸딩 · 농어',address:'27 Rue Malar',minutes:75,rating:4.5,count:1304,source:'387294',noon:true,
  reviews:[['T…','2025.07.18',5,'점심에 먹은 농어 요리와 식사 끝에 나온 라이스 푸딩이 기억에 남았어요.'],['P…','2025.10.06',5,'고기 소스와 감자 퓌레가 잘 어울렸어요. 메인 요리는 양이 많아 끝에는 조금 무거웠어요.']]},
 {name:'La Fontaine de Mars',ko:'라 퐁텐 드 마르스',aliases:'라퐁텐드마르스 퐁뗀',kind:'비스트로',menu:'오리 콩피 · 밀푀유',address:'129 Rue Saint-Dominique',minutes:60,rating:4.4,count:2404,source:'fr/place/details/131740/la-fontaine-de-mars',noon:true,
  reviews:[['M…','2026.01.26',4,'음식과 응대에는 만족했어요. 주방 앞 테이블은 작고 직원들이 자주 오가서 조금 산만했어요.'],['L…','2026.02.03',4,'화이트 아스파라거스와 양고기, 밀푀유가 맛있었고 작은 테라스가 좋았어요.']]},
 {name:'Le Petit Cler',ko:'르 프티 클레르',aliases:'르쁘띠끌레르 쁘띠클레',kind:'비스트로',menu:'크로크무슈 · 양파 수프',address:'29 Rue Cler',minutes:50,rating:4.3,count:2214,source:'116167/le-petit-cler',
  reviews:[['J…','2026.03.28',5,'일행 여섯 명이 함께 앉도록 자리를 금방 마련해 줬어요. 대구 요리와 크로크무슈가 좋았어요.'],['W…','2026.04.27',4,'카르파초가 신선했고 푸아그라가 특히 맛있었어요. 양파 수프는 예상보다 간이 순했어요.']]},
 {name:'Le Café Marly',ko:'카페 마를리',aliases:'카페말리 르카페마를리 카페마리',kind:'카페',menu:'치즈케이크 · 연어',address:'93 Rue de Rivoli',minutes:40,rating:3.9,count:12597,source:'371049',
  reviews:[['A…','2026.06.08',4,'루브르 옆에서 식사하는 분위기가 좋았어요. 야외 테이블은 조금 작았어요.'],['К…','2026.09.08',5,'처음엔 피라미드가 잘 안 보였지만 요청하니 자리를 옮겨 줬어요. 치즈케이크를 추천해요.']]},
 {name:'Café de Flore',ko:'카페 드 플로르',aliases:'카페드플로어 플로르',kind:'카페',menu:'쇼콜라 쇼 · 크루아상',address:'172 Bd Saint-Germain',minutes:40,rating:3.9,count:14580,source:'372899',
  reviews:[['H…','2026.07.12',4,'초콜릿을 녹인 듯 진한 핫초코와 양파 수프, 겉이 바삭한 크루아상이 좋았어요.'],['T…','2026.05.12',4,'파리 카페의 분위기가 잘 느껴져요. 서비스는 격식이 있고 음식은 무난했어요.']]},
 {name:'Les Deux Magots',ko:'레 되 마고',aliases:'레두마고 레되마고 레드마고',kind:'카페',menu:'핫초코 · 팽 오 쇼콜라',address:'6 Pl. Saint-Germain des Prés',minutes:40,rating:4.2,count:12379,source:'384694/les-deux-magots',
  reviews:[['J…','2026.05.30',5,'진한 핫초코와 갓 구운 페이스트리가 좋았어요. 야외에서 거리를 보며 먹은 아침이 기억에 남아요.'],['L…','2026.04.19',3,'옆쪽 좌석에 안내받아서 거리가 잘 보이지 않았어요. 기대했던 카페 분위기를 즐기기 어려웠어요.']]}
]
const aliases={'안젤리나':'Angelina','앙젤리나':'Angelina','코다와리':'Kodawari','고다와리':'Kodawari','라멘':'Ramen','레장티케르':'Les Antiquaires','레옹':'Léon','까레뜨':'Carette','카레트':'Carette','라뒤레':'Ladurée','라듀레':'Ladurée','피에르에르메':'Pierre Hermé','브라세리립':'Brasserie Lipp','줄베른':'Le Jules Verne','쥘베른':'Le Jules Verne','부이용샤르티에':'Bouillon Chartier','부이용':'Bouillon','에릭케제르':'Eric Kayser','스타벅스':'Starbucks','맥도날드':'McDonald','팔라펠':'Fallafel','라자코빈':'La Jacobine','규카츠':'Gyukatsu','아르페주':'Arpège','르수플레':'Le Soufflé','슈크루트':'Choucroute','파이브가이즈':'Five Guys','한식':'Coréen','마카롱':'Macaron'}
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/[^a-z0-9가-힣]/g,'')
const spots=new Map()
const categories=['식당','카페','간편식','베이커리','아이스크림']
const symbols=['tools-kitchen-2','coffee','bowl-chopsticks','bread','ice-cream-2']
const foodNames=dining.map(([name,x,y,type],i)=>{
 const info=picks.find(r=>r.name===name)
 const id=name==='Café de Flore'?'cafe':'eat'+i
 if(info)spots.set(id,{...info,x,y,type,id})
 return clean([name,info?.ko||'',info?.aliases||'',info?.menu||''].join(' '))
})
const featured=[...spots.keys()]
const isFood=k=>k==='cafe'||/^eat[0-9]+$/.test(k)
const savedKey='nc.paris.saved.v1'
let favorites=[]
try{favorites=JSON.parse(localStorage.getItem(savedKey)||'[]').filter(isFood)}catch{}
function food(k){
 if(!spots.has(k)){
  const [name,x,y,type]=dining[+k.slice(3)]
  spots.set(k,{name,id:k,x,y,type,kind:categories[type],minutes:[60,35,25,20,15][type]})
 }
 const r=spots.get(k)
 if(!places[k]){
  anchors[k]=nearest(r.x,r.y)
  places[k]={x:r.x,y:r.y,name:escapeText(r.ko||r.name),desc:escapeText([r.name,r.address].filter(Boolean).join(' · ')),time:r.minutes,type:r.kind}
 }
 return r
}
function mapLink(r){
 const lat=Math.atan(Math.sinh(Math.PI*(1-2*(r.y/4096+2816)/8192)))*180/Math.PI,lon=(r.x/4096+4147)/8192*360-180
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r.name+' '+(r.address||lat.toFixed(5)+','+lon.toFixed(5))+' Paris France')
}
function reviewLink(r){return r.source?'https://wanderlog.com/'+(r.source.startsWith('fr/')?'':'place/details/')+r.source:mapLink(r)}
function linkOut(r){return '<a class="ext" target="_blank" rel="noopener noreferrer" href="'+mapLink(r)+'">구글 지도에서 보기 '+icon('external-link')+'</a>'}
function stars(r){return r.rating?'<span class="stars">'+icon('star')+' '+r.rating.toFixed(1)+' <span>('+r.count.toLocaleString('ko-KR')+')</span></span>':''}
function mark(k){return '<span class="custompic dish">'+icon(symbols[food(k).type])+'</span>'}
function favButton(k){
 const on=favorites.includes(k)
 return '<button class="fav circle '+(on?'liked':'')+'" data-fav="'+k+'" title="'+(on?'저장 해제':'가고 싶은 곳에 저장')+'" aria-label="'+places[k].name+' 저장" aria-pressed="'+on+'">'+icon('heart')+'</button>'
}
function critiques(r){
 if(!r.reviews)return '<div class="noReviews">이 가게는 앱에 저장된 후기가 없어요. 구글 지도에서 지점과 최신 후기를 확인해 주세요. '+linkOut(r)+'</div>'
 return '<div class="revHead flex"><strong>방문자 리뷰 요약</strong><a class="ext" target="_blank" rel="noopener noreferrer" href="'+reviewLink(r)+'">출처 보기 '+icon('external-link')+'</a></div><div class="quotes">'+r.reviews.map(([user,date,score,copy])=>
 '<article><div class="flex"><b>'+user+'</b><span class="stars">'+icon('star')+score+'</span><time>'+date+'</time></div><p>'+copy+'</p></article>').join('')+'</div><div class="fine">Wanderlog에 실린 Google 리뷰를 한국어로 요약했어요. 평점과 후기 수는 실시간 정보가 아니에요.</div>'
}
function reviewModal(k){
 const r=food(k)
 modal(places[k].name,'<div class="reviewModal"><div class="flex ratingline">'+stars(r)+favButton(k)+'</div><p>'+escapeText(r.name)+' · '+r.kind+'</p>'+critiques(r)+(r.source?linkOut(r):'')+'</div>')
}
function leaveFood(){
 document.body.classList.remove('foodMode','foodDetail')
 $('#tasting')?.remove()
}
function eating(i,paceOverride){
 close()
 const ids=day(),baseTime=totals(ids)
 const state={kind:'food',pos:Math.min(i+1,ids.length),id:null}
 let selected=null,rows=[],tab='추천',sort='가까운 순',sourcePos=state.pos
 const choices=Array.from({length:ids.length+1},(_,pos)=>'<option value="'+pos+'">'+
  (!ids.length?'첫 장소':!pos?places[ids[0]].name+' 전에':pos===ids.length?places[ids.at(-1)].name+' 다음':places[ids[pos-1]].name+' → '+places[ids[pos]].name)+'</option>').join('')
 sheet(state,'맛집 찾기','<select aria-label="맛집을 넣을 구간" id="legChoice">'+choices+'</select>'+
  '<div class="query flex">'+icon('search')+'<input type="search" id="query" placeholder="가게 이름이나 메뉴 검색" aria-label="가게 검색"></div>'+
  '<div class="filters flex">'+['추천','저장한 곳','카페'].map(t=>btn('foodTab',t,t,'')).join('')+
  '<select aria-label="정렬" id="foodOrder"><option>가까운 순</option><option>평점순</option><option>시간 여유순</option></select></div>'+
  '<div id="foodList"></div><div id="foodMeta"></div>',btn('returnLeg','돌아가기')+primary('meal','일정에 넣기'))
 document.body.classList.add('foodMode')
 const pane=document.createElement('section');pane.id='tasting'
 $('#map').append(pane)
 function mount(){
  if(mobile())$('#sheet').insertBefore(pane,$('#commit'))
  else $('#map').append(pane)
 }
 mount()
 $('#legChoice').value=state.pos
 const a=()=>ids[state.pos-1],b=()=>ids[state.pos]
 function estimates(k){
  const r=food(k),left=a(),right=b()
  const override=state.pos===sourcePos?paceOverride:null
  const walk=(x,y)=>!x||!y?0:override?Math.max(1,Math.round(segment(x,y).meters/override)):mins(x,y)
  const first=walk(left,k),second=walk(k,right),direct=left&&right?mins(left,right):0
  const extra=first+second-direct
  const arrival=(left?baseTime.at[state.pos-1]+stay(left):start())+first
  const dayOfWeek=new Date(dateAt(trip.index)).getUTCDay()
  const closed=k===featured.find(f=>food(f).name==="L'Ami Jean")&&dayOfWeek<=1
  const opening=r.noon&&arrival<720&&!closed?720-arrival:0
  return {k,r,extra,arrival,first,second,override,opening,closed,total:extra+opening+r.minutes}
 }
 function activate(info,full){
  selected=info
  const {k,r,extra,arrival,first,second,opening,closed}=info
  state.id=k
  const exists=ids.includes(k)
  all('#foodList [data-eat]').forEach(el=>el.classList.toggle('chosen',el.dataset.eat===k))
  all('#foodList .fit').forEach((el,index)=>{el.textContent=rows[index].closed?'휴무 확인':margin(baseTime.end+rows[index].total)})
  if(full)document.body.classList.add('foodDetail')
  pane.hidden=false
  pane.innerHTML='<div class="mealTop flex"><button class="circle foodListBack" aria-label="맛집 목록">'+icon('chevron-left')+'</button><div class="mealTitle"><h3>'+places[k].name+'</h3><div>'+escapeText(r.ko?r.name:r.kind)+(r.address?' · '+r.address:'')+'</div></div>'+stars(r)+favButton(k)+'</div>'+
   '<div class="mealPlan"><div class="mealNumbers flex"><div><small>가게 도착</small><b>'+clock(arrival)+'</b></div>'+
   '<label>대기 <span><input type="number" aria-label="대기 시간" id="waitTime" min="0" max="720" value="'+opening+'">분</span></label>'+
   '<label>식사 <span><input type="number" aria-label="식사 시간" id="eatTime" min="1" max="360" value="'+r.minutes+'">분</span></label>'+
   '<div><small>'+(b()?places[b()].name+' 도착':'식사 종료')+'</small><b id="after"></b></div></div><div id="mealNote"></div></div>'+
   btn('foodAI',icon('sparkles')+'이곳을 넣어 동선 다시 짜기'+icon('chevron-right'),'','foodAI flex')+critiques(r)+'<div class="fine bottomfine">'+(r.source?linkOut(r):'')+'<span>대기·식사 시간은 가정이에요. 영업 여부는 방문 전에 확인하세요.</span></div>'
  $('[data-action=foodAI]').onclick=()=>openVoice(k,+$('#eatTime').value,+$('#waitTime').value)
  $('.foodListBack').onclick=()=>document.body.classList.remove('foodDetail')
  const draft=ids.slice();draft.splice(state.pos,0,k)
  present(draft)
  function cost(){
   const wait=+$('#waitTime').value,eat=+$('#eatTime').value,diff=wait+eat+extra
   const valid=[wait,eat].every(Number.isInteger)&&$('#waitTime').value!==''&&wait>=0&&wait<=720&&eat>=1&&eat<=360
   $('[data-action=foodAI]').disabled=$('[data-action=meal]').disabled=!valid||exists
   $('#after').textContent=valid?clock(arrival+wait+eat+second):'—'
   const row=$('.eatRow.chosen .fit')
   if(row&&!closed)row.textContent=valid?margin(baseTime.end+diff):'시간 확인'
   const warning=closed?'휴무일로 표시된 날이에요. ':opening&&wait<opening?'가정한 정오 개점 전이에요. ':opening?'정오에 연다고 가정했어요. ':''
   $('#mealNote').textContent=valid?warning+'걷기 '+signed(extra)+' · 전체 '+signed(diff)+' · '+clock(baseTime.end+diff)+' 종료': '대기는 0~720분, 식사는 1~360분으로 입력해 주세요.'
   resetHint(icon('tools-kitchen-2')+(valid?clock(limit())+'까지 '+margin(baseTime.end+diff):'식사 시간을 확인하세요'))
  }
  $('#waitTime').oninput=$('#eatTime').oninput=cost
  cost();pane.scrollTop=0
 }
 function signed(n){return (n>=0?'+':'−')+fmt(Math.abs(n))}
 function list(){
  document.body.classList.remove('foodDetail')
  all('[data-action=foodTab]').forEach(el=>el.classList.toggle('active',el.dataset.key===tab))
  const text=clean($('#query').value),query=clean(aliases[text]||text)
  let candidates=tab==='저장한 곳'?[...favorites]:[...featured]
  if(query&&tab!=='저장한 곳'){
   const matched=[]
   for(let j=0;j<foodNames.length;j++){
    if(!foodNames[j].includes(query)||dining[j][0]==='Café de Flore')continue
    if(tab==='카페'&&dining[j][3]!==1)continue
    const [name,x,y]=dining[j],p=places[a()||b()]||{x:7750,y:7900}
    matched.push([clean(name)===query?0:1,Math.hypot(x-p.x,y-p.y),'eat'+j])
   }
   candidates.push(...matched.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,14).map(m=>m[2]))
  }
  const filtered=[...new Set(candidates)].filter(k=>{
   const r=food(k)
   return (!query||clean(r.name+' '+(r.ko||'')+' '+(r.aliases||'')+' '+(r.menu||'')).includes(query))&&(tab!=='카페'||r.type===1)&&!ids.includes(k)
  })
  rows=filtered.map(estimates).sort((a,b)=>sort==='평점순'?((b.r.rating||0)-(a.r.rating||0)||a.extra-b.extra):sort==='시간 여유순'?a.total-b.total:a.extra-b.extra)
  $('#foodList').innerHTML=rows.map(({k,r,extra,arrival,total,closed})=>
   '<div class="eatRow flex" data-eat="'+k+'"><button class="eatInfo" data-pick="'+k+'"><div class="flex eatTitle"><strong>'+places[k].name+'</strong>'+stars(r)+'</div>'+
   '<div class="eatDesc">'+(r.menu?r.menu:r.kind+' · 구글 지도에서 리뷰 확인')+'</div><div class="eatTime flex">'+icon('walk')+signed(extra)+' · '+clock(arrival)+' 도착 · <span class="fit">'+(closed?'휴무 확인':margin(baseTime.end+total))+'</span>'+'</div></button>'+favButton(k)+'</div>'
  ).join('')||'<p class="empty">'+(tab==='저장한 곳'?'아직 추가할 저장 장소가 없어요. 하트를 눌러 저장해 보세요.':'일정에 없는 가게를 찾아보세요. 프랑스어나 영문 이름으로도 검색할 수 있어요.')+'</p>'
  $('#foodMeta').textContent='목록의 여유 시간은 기본 대기·식사 시간을 기준으로 계산해요. 추천 6곳은 앱에서 리뷰를 볼 수 있어요. 다른 가게는 파리 지도에 등록된 이름으로 검색하고 구글 지도에서 리뷰를 확인하세요. 당일 일정에 이미 넣은 곳은 제외해요.'
  all('[data-pick]').forEach(el=>el.onclick=()=>activate(rows.find(item=>item.k===el.dataset.pick),true))
  if(rows.length)activate(rows[0],false)
  else{
   selected=null;state.id=null;pane.hidden=true;$('[data-action=meal]').disabled=true
   present(ids);resetHint('가고 싶은 곳을 검색해 보세요.')
  }
  $('#inner').scrollTop=0
 }
 $('[data-action=returnLeg]').onclick=()=>state.pos>0&&state.pos<ids.length?openLeg(state.pos-1,state.pos===sourcePos?paceOverride:null):render()
 all('[data-action=foodTab]').forEach(el=>el.onclick=()=>{tab=el.dataset.key;$('#query').value='';list()})
 $('#legChoice').onchange=e=>{state.pos=+e.target.value;list()}
 $('#foodOrder').onchange=e=>{sort=e.target.value;list()}
 let timer
 $('#query').oninput=()=>{clearTimeout(timer);$('[data-action=meal]').disabled=true;timer=setTimeout(()=>{if(mode===state)list()},170)}
 state.refresh=list;state.mount=mount
 $('[data-action=meal]').onclick=()=>{
  if(!selected)return
  if(mobile()&&!document.body.classList.contains('foodDetail')){activate(selected,true);return}
  const {k,r,override}=selected,wait=+$('#waitTime').value,eat=+$('#eatTime').value
  change(()=>{
   if(override&&a()&&b()){
    trip.pace[keyOf(a()+'-'+k)]=override;trip.pace[keyOf(k+'-'+b())]=override
   }
   ids.splice(state.pos,0,k)
   trip.durations[keyOf(k)]=wait+eat
   trip.plans[keyOf(k)]=[...(wait?[['입장 대기',wait]]:[]),[r.type===1?'카페에서 쉬기':'식사',eat]]
  },'일정에 넣었어요. '+margin(baseTime.end+wait+eat+selected.extra))
  const row=all('.stop')[state.pos];row?.scrollIntoView({block:'nearest'})
 }
 list()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-fav]')
 if(!el)return
 const k=el.dataset.fav
 favorites=favorites.includes(k)?favorites.filter(id=>id!==k):[...favorites,k]
 try{localStorage.setItem(savedKey,JSON.stringify(favorites))}catch{}
 all('[data-fav="'+k+'"]').forEach(b=>b.outerHTML=favButton(k))
 if(mode?.kind==='food'&&$('.filters .active')?.dataset.key==='저장한 곳')mode.refresh()
})
window.matchMedia('(max-width:760px)').addEventListener('change',()=>{if(mode?.kind==='food'){mode.mount();fitMap()}})
