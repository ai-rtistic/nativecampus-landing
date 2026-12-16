const words=[
 [2.306,48.871,'샹젤리제 거리',-.32],[2.296,48.865,'16구'],[2.314,48.877,'8구'],[2.313,48.854,'7구'],[2.337,48.866,'1구'],[2.336,48.85,'6구'],[2.365,48.86,'마레 지구'],[2.351,48.866,'레 알'],[2.343,48.878,'9구'],[2.318,48.886,'바티뇰'],[2.344,48.889,'몽마르트르'],[2.345,48.847,'라탱 지구'],[2.281,48.86,'파시'],[2.358,48.874,'10구'],[2.29,48.844,'15구'],[2.323,48.859,'생제르맹'],[2.316,48.864,'센강',-.19],[2.355,48.852,'센강',.47],[2.287,48.853,'센강',-.77],[2.37,48.851,'바스티유'],[2.31,48.884,'17구'],[2.302,48.881,'몽소 공원'],[2.336,48.856,'센강',-.55],[2.321,48.847,'몽파르나스'],[2.359,48.845,'5구'],[2.33,48.875,'오페라 지구'],[2.299,48.849,'에콜 밀리테르']
]
const map=$('#map'),canvas=$('canvas'),ctx=canvas.getContext('2d'),base=new Image(),blue='#2b5bff'
const mobile=()=>window.innerWidth<761
let cameraFrame,cx,cy,scale,legs=[],focusPoints=[],hits=[],trace=null,journey=[],cursor=null,animation,then=0
const X=x=>(x-cx)*scale+map.clientWidth/2,Y=y=>(y-cy)*scale+map.clientHeight/2
const xy=k=>[places[k].x,places[k].y]
function present(ids){
 pause()
 viewIds=ids;model=mode?.preview||totals(ids);trace=null;cursor=null;journey=[]
 legs=ids.slice(1).map((b,i)=>({a:ids[i],b,index:i,...(rideOn(ids[i],b)?{path:[xy(ids[i]),xy(b)],transit:true}:segment(ids[i],b))}))
 const single=mode?.kind==='leg',detouring=mode?.kind==='detour'||mode?.kind==='food'
 const visible=single?[mode.i,mode.i+1]:detouring?[mode.pos-1,mode.pos,mode.pos+1].filter(i=>ids[i]):ids.map((_,i)=>i)
 focusPoints=visible.map(i=>xy(ids[i]))
 $('#pins').innerHTML=visible.map(i=>{
  const id=ids[i],name=places[id].name
  return '<button class="pin" data-index="'+i+'" data-id="'+id+'" '+attr('detail',id)+' aria-label="'+(i+1)+'번 '+name+'">'+pic(id)+'<b>'+(i+1)+'</b><span>'+name+'</span></button>'
 }).join('')
 for(let i=0;i<ids.length;i++){
  if(i){
   const l=legs[i-1]
   if(!single&&!detouring||visible.includes(i-1)&&visible.includes(i)){
    focusPoints.push(...l.path)
    if(!single&&!detouring&&!mode)$('#pins').insertAdjacentHTML('beforeend',btn('leg',(l.transit?'교통 ':icon('walk'))+mins(l.a,l.b)+'분'+icon('chevron-right'),i-1,'badge flex'))
   }
   if(!single||i-1===mode.i)journey.push({kind:'walk',leg:l,t:model.at[i-1]+(model.durations?.[l.a]??stay(l.a)),n:single?mode.duration:mins(l.a,l.b),text:(l.transit?'대중교통 · ':'')+places[l.b].name+' 가는 길'})
  }
  if(!single)journey.push({kind:'visit',id:ids[i],t:model.at[i],n:model.durations?.[ids[i]]??stay(ids[i]),text:places[ids[i]].name})
 }
 $('#player').hidden=!ids.length||detouring
 $('#map').classList.toggle('single',single||detouring)
 syncPlayer()
 fitMap()
 if(journey.length)seekTime(journey[0].t,true)
}
function syncPlayer(){
 if(journey.length){
  const first=journey[0].t,last=journey.at(-1).t+journey.at(-1).n
  const input=$('#seek');input.min=first;input.max=last
  $('#blocks').innerHTML=journey.map(({kind,n,text})=>'<div class="'+kind+'" style="flex:'+n+'" title="'+text+' · '+fmt(n)+'"></div>').join('')
  $('.scale').innerHTML=[0,.25,.5,.75,1].map(f=>'<span>'+clock(Math.round(first+(last-first)*f))+'</span>').join('')
 }
}
function fitMap(){
 cancelAnimationFrame(cameraFrame)
 const w=map.clientWidth,h=map.clientHeight
 if(!w||!h)return
 const tiny=mobile(),small=w<630
 const xs=focusPoints.map(p=>p[0]),ys=focusPoints.map(p=>p[1])
 const x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys)
 const top=tiny?(h<320?94:118):mode?.kind==='food'?113:155,bottom=(mode?.kind==='food'&&!tiny&&!$('#tasting')?.hidden?$('#tasting').offsetHeight+34:$('#player').hidden?0:tiny?75:134)+(tiny?(h<320?21:55):mode?.kind==='food'?68:89)
 const left=small?64:Math.min(w*.18,155),right=left+(small?33:16)
 const dx=Math.max(x2-x1||0,viewIds.length<2?5300:640),dy=Math.max(y2-y1||0,viewIds.length<2?3100:540)
 scale=Math.max(Math.max(w,h)/16384,Math.min(.69,(w-left-right)/dx,(h-top-bottom)/dy))
 cx=(xs.length?(x1+x2)/2:7300)+(right-left)/2/scale
 cy=(ys.length?(y1+y2)/2:8100)+(bottom-top)/2/scale
 draw()
}
function mapControl(a){
 cancelAnimationFrame(cameraFrame)
 if(a==='fit')return fitMap()
 scale=Math.min(.9,Math.max(Math.max(map.clientWidth,map.clientHeight)/16384,scale*(a==='in'?1.33:1/1.33)))
 draw()
}
function shape(path){
 const p=new Path2D()
 path.forEach(([x,y],j)=>j?p.lineTo(X(x),Y(y)):p.moveTo(X(x),Y(y)))
 return p
}
function stroke(p,color,width,dash=[]){
 ctx.lineJoin=ctx.lineCap='round';ctx.setLineDash(dash)
 ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(p);ctx.setLineDash([])
}
function draw(){
 const w=map.clientWidth,h=map.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1),small=mobile()
 if(!w||!h||!scale)return
 const clamp=(n,d)=>Math.max(d/scale/2,Math.min(16384-d/scale/2,n))
 cx=clamp(cx,w);cy=clamp(cy,h)
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=w*dpr;canvas.height=h*dpr}
 ctx.setTransform(dpr,0,0,dpr,0,0)
 if(base.naturalWidth){
  ctx.imageSmoothingQuality='medium'
  ctx.drawImage(base,(cx-w/scale/2)*.3125,(cy-h/scale/2)*.3125,w/scale*.3125,h/scale*.3125,0,0,w,h)
 }
 const occupied=[[0,0,small?290:415,small?95:110],[w-71,0,71,188],[0,h-(small?77:140),w,140]]
 const clear=([x,y,a,b])=>x>1&&y>1&&x+a<w&&y+b<h&&occupied.every(([l,t,r,d])=>x+a<l||y+b<t||x>l+r||y>t+d)
 const pinSize=small?38:68
 const single=mode?.kind==='leg',detour=mode?.kind==='detour'||mode?.kind==='food'
 hits=[]
 if(mode?.kind==='voice'&&mode.preview){
  day().slice(1).forEach((id,i)=>{
   if(!legs.some(l=>l.a===day()[i]&&l.b===id))stroke(shape(segment(day()[i],id).path),'#535b68',small?2:3,[5,7])
  })
 }
 if(detour&&mode.id&&mode.pos>0&&mode.pos<viewIds.length-1){
  stroke(shape(segment(viewIds[mode.pos-1],viewIds[mode.pos+1]).path),'#45484F',3,[5,7])
 }
 for(const leg of legs){
  const active=single?leg.index===mode.i:detour?[mode.pos-1,mode.pos].includes(leg.index):true
  if(!active)continue
  const p=shape(leg.path)
  stroke(p,'#ffffffee',small?7:10)
  stroke(p,leg.transit?'#087c78':trace?'#8caafa':blue,small?3.8:5.7,leg.transit?[7,6]:[])
  hits.push({p,index:leg.index})
  if(!small&&!leg.transit)for(let r of [.24,.74]){
   const a=atPoint(leg.path,r-.012),b=atPoint(leg.path,r+.012)
   ctx.save();ctx.translate(X(a[0]),Y(a[1]));ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]))
   ctx.beginPath();ctx.moveTo(-3,-3.6);ctx.lineTo(1.7,0);ctx.lineTo(-3,3.6);ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke();ctx.restore()
  }
 }
 if(trace){
  stroke(shape(trace),blue,7)
  for(const [x,y] of [trace[0],trace.at(-1)]){
   ctx.beginPath();ctx.arc(X(x),Y(y),6,0,Math.PI*2);ctx.fillStyle='white';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=blue;ctx.stroke()
  }
 }
 const placed=[]
 for(const el of all('.pin')){
  const k=el.dataset.id,[a,b]=xy(k),x=X(a),y=Y(b)
  let u=x,v=y
  for(let j=0;j<7;j++){
   if(!placed.some(([l,t])=>Math.hypot(u-l,v-t)<pinSize+6))break
   u=x+Math.cos(j*2.4)*(pinSize+9);v=y+Math.sin(j*2.4)*(pinSize+9)
  }
  if(u!==x||v!==y){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineWidth=2;ctx.strokeStyle=blue;ctx.stroke()
  }
  placed.push([u,v]);el.style.left=u+'px';el.style.top=v+'px'
  el.querySelector('span:not(.custompic)').hidden=small&&viewIds.length>5&&!single&&!detour
  el.classList.toggle('selected',mode?.id===k)
  occupied.push([u-pinSize/2-10,v-pinSize/2-10,pinSize+20,pinSize+20])
 }
 for(const [j,el] of all('.pin').entries()){
  const [u,v]=placed[j],label=el.querySelector('span:not(.custompic)'),width=label.offsetWidth
  const opts=[[u-width/2,v+pinSize/2+12],[u-width/2,v-pinSize/2-36],[u-width-pinSize/2-14,v-12],[u+pinSize/2+14,v-12]].map(([x,y])=>[x,y,width,24])
  const r=opts.find(clear)
  label.style.visibility=r?'visible':'hidden'
  if(r){label.style.left=r[0]-u+pinSize/2-3+'px';label.style.top=r[1]-v+pinSize/2-3+'px';occupied.push(r)}
 }
 for(const badge of all('.badge')){
  const path=legs[+badge.dataset.key].path
  let slot
  for(const ratio of [.5,.37,.63,.28,.72]){
   const [a,b]=atPoint(path,ratio)
   const rect=[X(a)-(small?28:44),Y(b)-(small?12:18),small?56:88,small?24:36]
   if(clear(rect)){slot=rect;break}
  }
  badge.hidden=!slot
  if(slot){occupied.push(slot);badge.style.left=slot[0]+'px';badge.style.top=slot[1]+'px'}
 }
 ctx.textAlign='center';ctx.textBaseline='middle'
 for(const [lon,lat,name,angle] of words){
  const x=X(((lon+180)*8192/360-4147)*4096),y=Y(((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*4096-2816)*4096)
  const rect=[x-39,y-18,78,36]
  if(!clear(rect))continue
  ctx.lineWidth=28
  if(hits.some(({p})=>ctx.isPointInStroke(p,x*dpr,y*dpr)))continue
  occupied.push(rect);ctx.save();ctx.translate(x,y);ctx.rotate(angle||0)
  ctx.font='500 '+(small?11:14)+'px Pretendard,sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#ffffffce';ctx.strokeText(name,0,0)
  ctx.fillStyle=name==='센강'?'#4789bd':'#85898e';ctx.fillText(name,0,0);ctx.restore()
 }
 locate()
}
function showStep(a,b){
 const path=legs[mode.i].path,distances=measures(path),d=distances.at(-1)
 trace=[atPoint(path,a),...path.filter((_,i)=>distances[i]>d*a&&distances[i]<d*b),atPoint(path,b)]
 const x=trace.map(p=>p[0]),y=trace.map(p=>p[1]),w=map.clientWidth,h=map.clientHeight
 const target=Math.max(scale*.55,Math.min(.58,(w-130)/(Math.max(...x)-Math.min(...x)||1),(h-216)/(Math.max(...y)-Math.min(...y)||1)))
 const tx=(Math.max(...x)+Math.min(...x))/2,ty=(Math.max(...y)+Math.min(...y))/2
 const ax=cx,ay=cy,az=scale,begin=performance.now()
 cancelAnimationFrame(cameraFrame)
 function zoom(t){
  const f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(t-begin)/370)
  const k=1-(1-f)**3
  cx=ax+(tx-ax)*k;cy=ay+(ty-ay)*k;scale=az+(target-az)*k
  draw()
  if(f<1)cameraFrame=requestAnimationFrame(zoom)
 }
 cameraFrame=requestAnimationFrame(zoom)
}
function locate(){
 const dot=$('#traveler')
 dot.hidden=!cursor||mode?.kind==='detour'
 if(cursor)dot.style.transform='translate('+X(cursor[0])+'px,'+Y(cursor[1])+'px)'
}
function seekTime(t,initial=false){
 if(!journey.length)return
 const input=$('#seek'),min=+input.min,max=+input.max
 t=Math.max(min,Math.min(t,max));elapsed=t;input.value=t
 const stage=journey.find(j=>t<j.t+j.n)||journey.at(-1),k=stage.id,ratio=(t-min)/(max-min)
 let description=stage.text
 if(k){
  let offset=t-stage.t
  const sub=(mode?.kind==="visit"&&mode.id===k&&mode.draft?mode.draft:model.plans?.[k]||tasks(k)).find(([,n])=>(offset-=n)<0)
  if(sub&&!initial)description=escapeText(sub[0])
 }
 const ended=t>=max
 const status=initial?'하루 미리보기':ended?'도착':k?places[k].name:'이동 중'
 $('#caption').innerHTML=mode?.kind==='leg'&&initial?'구간 미리보기':status
 $('#moment').title=clock(Math.floor(t))+' '+description
 $('#moment').innerHTML=clock(Math.floor(t))+' <span>'+(ended?(k?places[k].name:places[stage.leg.b].name):description)+'</span>'
 input.setAttribute('aria-valuetext',clock(Math.floor(t)))
 $('#pointer').style.left=ratio*100+'%'
 all('.pin').forEach(el=>el.classList.toggle('current',!initial&&el.dataset.id===k))
 cursor=k||initial?null:atPoint(stage.leg.path,(t-stage.t)/stage.n)
 locate()
}
function pause(){
 playing=false;cancelAnimationFrame(animation)
 const b=$('[data-action=play]');b.innerHTML=icon('player-play');b.setAttribute('aria-label','재생')
}
function togglePlay(){
 if(playing)return pause()
 if(elapsed>=+$('#seek').max)seekTime(+$('#seek').min)
 trace=null;fitMap()
 playing=true;then=performance.now()
 const b=$('[data-action=play]');b.innerHTML=icon('player-pause');b.setAttribute('aria-label','일시 정지')
 const tick=now=>{
  if(!playing)return
  const stage=journey.find(j=>elapsed<j.t+j.n)
  if(!stage)return pause()
  const seconds=mode?.kind==='leg'?7:stage.id?2.4:3.5
  seekTime(Math.min(stage.t+stage.n,elapsed+stage.n*Math.min(100,now-then)/1000/seconds))
  then=now;animation=requestAnimationFrame(tick)
 }
 animation=requestAnimationFrame(tick)
}
$('#seek').oninput=e=>{pause();if(trace){trace=null;fitMap()}seekTime(+e.target.value)}
canvas.onpointerdown=e=>{
 if(e.button!==0)return
 cancelAnimationFrame(cameraFrame)
 const x=cx,y=cy
 let moved=false
 canvas.setPointerCapture(e.pointerId)
 canvas.onpointermove=ev=>{
  if(!moved&&Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<5)return
  moved=true;cx=x-(ev.clientX-e.clientX)/scale;cy=y-(ev.clientY-e.clientY)/scale;draw()
 }
 canvas.onpointercancel=canvas.onpointerup=ev=>{
  canvas.onpointermove=canvas.onpointerup=canvas.onpointercancel=null
  if(moved||ev.type==='pointercancel')return
  const r=canvas.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,dpr=canvas.width/r.width
  ctx.lineWidth=22
  const hit=hits.find(({p})=>ctx.isPointInStroke(p,x*dpr,y*dpr))
  if(hit&&!mode)openLeg(hit.index)
  else customAt(cx+(x-r.width/2)/scale,cy+(y-r.height/2)/scale)
 }
}
base.onload=draw
base.src='assets/paris.webp'
render()
document.fonts.ready.then(draw)
new ResizeObserver(fitMap).observe(map)
