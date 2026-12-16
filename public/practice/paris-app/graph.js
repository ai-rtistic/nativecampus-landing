// The 16 named stops have cached routes. Custom stops use the embedded map graph.
const offset=[]
for(let j=0;j<network.length;j+=network[j+2]+3)offset.push(j)
const coord=i=>[network[offset[i]],network[offset[i]+1]]
function nearest(x,y){
 let best=Infinity,index=0
 for(let i=0;i<offset.length;i++){
  const j=offset[i],sq=(network[j]-x)**2+(network[j+1]-y)**2
  if(sq<best){best=sq;index=i}
 }
 return index
}
function search(start,goal){
 const cost=new Float64Array(offset.length).fill(Infinity),prev=new Int32Array(offset.length).fill(-1),heap=[]
 const [gx,gy]=coord(goal)
 function push(n,d){
  const score=d+Math.hypot(network[offset[n]]-gx,network[offset[n]+1]-gy)
  let i=heap.length
  while(i&&heap[(i-1)>>1][0]>score){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}
  heap[i]=[score,n,d]
 }
 cost[start]=0;push(start,0)
 while(heap.length){
  const [,u,d]=heap[0],last=heap.pop()
  if(u===goal)break
  if(heap.length){
   let i=0
   while(2*i+1<heap.length){
    let j=i*2+1
    if(j+1<heap.length&&heap[j+1][0]<heap[j][0])j++
    if(last[0]<=heap[j][0])break
    heap[i]=heap[j];i=j
   }
   heap[i]=last
  }
  if(d>cost[u])continue
  const p=offset[u]
  for(let j=p+3;j<p+3+network[p+2];j++){
   const v=network[j],q=offset[v],next=d+Math.hypot(network[p]-network[q],network[p+1]-network[q+1])
   if(next<cost[v]){cost[v]=next;prev[v]=u;push(v,next)}
  }
 }
 const path=[]
 for(let i=goal;i!==-1;i=prev[i])path.push(coord(i))
 return path.reverse()
}
const distances=new WeakMap()
function measures(path){
 if(!distances.has(path)){
  const arr=[0]
  for(let i=1;i<path.length;i++)arr.push(arr[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]))
  distances.set(path,arr)
 }
 return distances.get(path)
}
function atPoint(path,ratio){
 const acc=measures(path),d=ratio*acc.at(-1)
 let j=acc.findIndex(x=>x>=d)
 if(j<1)return j===0?path[0]:path.at(-1)
 const u=(d-acc[j-1])/(acc[j]-acc[j-1]||1)
 return path[j].map((v,i)=>v*u+path[j-1][i]*(1-u))
}
function segment(a,b){
 if(!routes[a+'-'+b]){
  const rev=routes[b+'-'+a]
  if(rev)routes[a+'-'+b]={path:[...rev.path].reverse(),meters:rev.meters}
  else {
   const path=[[places[a].x,places[a].y],...search(anchors[a],anchors[b]),[places[b].x,places[b].y]]
   routes[a+'-'+b]={path,meters:Math.round(measures(path).at(-1)*.786)}
  }
 }
 return routes[a+'-'+b]
}
// Match short stretches to nearby parallel street names for orientation, not turn-by-turn directions.
const grid=new Map()
for(const [name,...points] of roads){
 for(let i=2;i<points.length;i+=2){
  const x=points[i-2],y=points[i-1],u=points[i],v=points[i+1],dx=u-x,dy=v-y,len=Math.hypot(dx,dy)
  if(len<1)continue
  const road={name,x,y,dx:dx/len,dy:dy/len,len}
  for(let a=(Math.min(x,u)-20)>>7;a<=(Math.max(x,u)+20)>>7;a++)
   for(let b=(Math.min(y,v)-20)>>7;b<=(Math.max(y,v)+20)>>7;b++){
    const k=a*256+b
    if(!grid.has(k))grid.set(k,[])
    grid.get(k).push(road)
   }
 }
}
function roadAt([x,y],[u,v]){
 const dx=u-x,dy=v-y,d=Math.hypot(dx,dy)||1
 let score=19,label=''
 for(const r of grid.get((x>>7)*256+(y>>7))||[]){
  const c=Math.abs((dx*r.dx+dy*r.dy)/d)
  if(c<.86)continue
  const s=Math.min(r.len,Math.max(0,(x-r.x)*r.dx+(y-r.y)*r.dy))
  const cost=Math.hypot(r.x+r.dx*s-x,r.y+r.dy*s-y)+42*(1-c)
  if(cost<score){score=cost;label=r.name}
 }
 return label
}
function stretches(path,meters,duration){
 const n=Math.max(1,Math.ceil(meters/16)),points=Array.from({length:n+1},(_,i)=>atPoint(path,i/n))
 let groups=[]
 for(let i=0;i<n;i++){
  const road=roadAt(points[i],points[i+1])
  if(!groups.length||groups.at(-1).road!==road)groups.push({a:i,b:i+1,road})
  else groups.at(-1).b++
 }
 function merge(i){
  const g=groups[i],l=groups[i-1],r=groups[i+1]
  if(l&&(!r||l.b-l.a>=r.b-r.a))l.b=g.b
  else r.a=g.a
  groups.splice(i,1)
  for(let j=groups.length-1;j>0;j--)if(groups[j].road===groups[j-1].road){groups[j-1].b=groups[j].b;groups.splice(j,1)}
 }
 while(groups.length>1){
  const sizes=groups.map(g=>(g.b-g.a)*(g.road?1:.6)),min=Math.min(...sizes)
  if(min*meters/n>Math.min(175,meters/4)&&groups.length<=Math.min(10,duration))break
  merge(sizes.indexOf(min))
 }
 return groups.map(g=>({start:g.a/n,end:g.b/n,road:g.road}))
}
