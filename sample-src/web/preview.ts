import { h, svg } from './ui'

type Point = [number,number]
const clamp = (t:number) => Math.min(1,Math.max(0,t))

// 노트북 미리보기에서만 재생한다. 샘플을 새 탭에서 열면 수업 기록만 남는다.
export function preview(world:HTMLElement) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  reduced.addEventListener('change',()=>location.reload())
  if(reduced.matches) return
  let paused=false, visible=false, frame=0, time=0, last=0
  let tracks:((t:number)=>void)[]=[]
  const pointer=(name:string, color:string)=>{
    const el=h('div',{class:'lesson-pointer','aria-hidden':'true',hidden:true},
      svg(`<svg viewBox="0 0 26 28"><path d="M2 2 24 12 14 15 10 26Z" fill="${color}" stroke="#14202b" stroke-width="1.6" stroke-linejoin="round"/></svg>`),
      h('span',{style:{background:color}},name))
    world.append(el)
    return el
  }
  function student(name:string,color:string,delay:number,via:Point[],block?:HTMLElement) {
    const el=pointer(name,color)
    const txt=block?.querySelector<HTMLElement>('.tx,.in')
    const original=txt?.textContent || ''
    const caret=h('i',{class:'lesson-caret',style:{background:color}})
    const point:Point=block?[block.offsetLeft,block.offsetTop]:via[1]
    let end:Point=point, written=-1
    return (elapsed:number)=>{
      if(el.hidden) el.hidden=false
      const t=(elapsed+14-delay)%14
      const progress=clamp((t-1.3)/3.1)
      if(txt && block){
        const count=t>12.8?0:Math.round(progress*original.length)
        if(written!==count){
          written=count
          txt.textContent=original.slice(0,count)
          txt.append(caret)
          end=[block.offsetLeft+caret.offsetLeft+5,block.offsetTop+caret.offsetTop+caret.offsetHeight-4]
        }
        caret.style.visibility=t>=1.1 && t<4.85?'visible':'hidden'
      }
      let x=end[0],y=end[1]
      if(t<1.3 || t>4.7 || !txt){
        const route:[number,Point][]=txt
          ? [[0,via[0]],[1.3,end],[4.7,end],[6.3,via[1]],[8.8,via[2]],[11.3,via[3]],[14,via[0]]]
          : [[0,via[0]],[3,via[1]],[6.5,via[2]],[10,via[3]],[14,via[0]]]
        const i=Math.max(1,route.findIndex(([at])=>at>=t))
        const [a,from]=route[i-1], [b,to]=route[i]
        const f=clamp((t-a)/(b-a)*1.16),u=f*f*(3-2*f)
        x=from[0]+(to[0]-from[0])*u
        y=from[1]+(to[1]-from[1])*u-35*Math.sin(u*Math.PI)
      }
      el.style.transform='translate3d('+Math.min(1445,x)+'px,'+Math.min(813,y)+'px,0)'
    }
  }
  function tick(now:number){
    time+=last?Math.min(100,now-last)/1000:0
    last=now
    for(const draw of tracks) draw(time)
    frame=requestAnimationFrame(tick)
  }
  function play(){
    cancelAnimationFrame(frame)
    last=0
    if(visible&&!paused&&!reduced.matches) frame=requestAnimationFrame(tick)
  }
  function scene(){
    world.querySelectorAll('.lesson-pointer').forEach(el=>el.remove())
    const target=(start:string)=>[...world.querySelectorAll<HTMLElement>('.it')].find(el=>el.innerText.startsWith(start))
    const question=location.hash==='#questions',gallery=location.hash==='#gallery'
    tracks=[
      student('민지','#ff9076',0,[[120,405],[616,477],[444,587],[239,345]],gallery?undefined:target(question?'회사 보안':'메일 쓸 때')),
      student('지훈','#78baff',6.8,[[1042,198],[1263,432],[966,579],[821,237]],gallery?undefined:target(question?'제가 만든':'엑셀 데이터 정리'))
    ]
    time=0
    play()
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()}).observe(world)
  window.addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==location.origin||e.data?.type!=='class-preview')return
    paused=!!e.data.paused
    play()
  })
  window.addEventListener('hashchange',scene)
  scene()
}
