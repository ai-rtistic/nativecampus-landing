"use strict";(()=>{var po=location.origin,S=(o,e=document)=>e.querySelector(o);function a(o,e={},...i){let l=document.createElement(o);for(let[u,h]of Object.entries(e))h==null||h===!1||(u.startsWith("on")?l.addEventListener(u.slice(2),h):u==="style"?Object.assign(l.style,h):l.setAttribute(u,h===!0?"":String(h)));return l.append(...i.filter(u=>!!u)),l}function mt(o){let e=document.createElement("template");return e.innerHTML=o.trim(),e.content.firstElementChild}var fe=0,me="";function U(o,e){let i=S("#toast");i.replaceChildren(o,...e?[a("button",{type:"button",onclick:()=>($t(""),e())},"\uB418\uB3CC\uB9AC\uAE30")]:[]),i.classList.add("on"),clearTimeout(fe),fe=window.setTimeout(()=>$t(me),e?6e3:2600)}function $t(o){me=o;let e=S("#toast");o&&(e.textContent=o),e.classList.toggle("on",!!o)}async function ge(o,e="\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC2B5\uB2C8\uB2E4"){try{return await navigator.clipboard.writeText(o),U(e),!0}catch{return U(`\uBCF5\uC0AC\uAC00 \uB9C9\uD614\uC2B5\uB2C8\uB2E4. \uC9C1\uC811 \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694: ${o}`),!1}}var be=o=>Math.min(1,Math.max(0,o));function we(o){let e=matchMedia("(prefers-reduced-motion: reduce)");if(e.addEventListener("change",()=>location.reload()),e.matches)return;let i=!1,l=!1,u=0,h=0,k=0,v=[],y=(E,N)=>{let w=a("div",{class:"lesson-pointer","aria-hidden":"true",hidden:!0},mt(`<svg viewBox="0 0 26 28"><path d="M2 2 24 12 14 15 10 26Z" fill="${N}" stroke="#14202b" stroke-width="1.6" stroke-linejoin="round"/></svg>`),a("span",{style:{background:N}},E));return o.append(w),w};function T(E,N,w,b,g){let H=y(E,N),C=g?.querySelector(".tx,.in"),$=C?.textContent||"",j=a("i",{class:"lesson-caret",style:{background:N}}),d=g?[g.offsetLeft,g.offsetTop]:b[1],L=-1;return M=>{H.hidden&&(H.hidden=!1);let x=(M+14-w)%14,J=be((x-1.3)/3.1);if(C&&g){let G=x>12.8?0:Math.round(J*$.length);L!==G&&(L=G,C.textContent=$.slice(0,G),C.append(j),d=[g.offsetLeft+j.offsetLeft+5,g.offsetTop+j.offsetTop+j.offsetHeight-4]),j.style.visibility=x>=1.1&&x<4.85?"visible":"hidden"}let lt=d[0],ct=d[1];if(x<1.3||x>4.7||!C){let G=C?[[0,b[0]],[1.3,d],[4.7,d],[6.3,b[1]],[8.8,b[2]],[11.3,b[3]],[14,b[0]]]:[[0,b[0]],[3,b[1]],[6.5,b[2]],[10,b[3]],[14,b[0]]],tt=Math.max(1,G.findIndex(([kt])=>kt>=x)),[et,_]=G[tt-1],[Zt,nt]=G[tt],ut=be((x-et)/(Zt-et)*1.16),Mt=ut*ut*(3-2*ut);lt=_[0]+(nt[0]-_[0])*Mt,ct=_[1]+(nt[1]-_[1])*Mt-35*Math.sin(Mt*Math.PI)}H.style.transform="translate3d("+Math.min(1445,lt)+"px,"+Math.min(813,ct)+"px,0)"}}function f(E){h+=k?Math.min(100,E-k)/1e3:0,k=E;for(let N of v)N(h);u=requestAnimationFrame(f)}function P(){cancelAnimationFrame(u),k=0,l&&!i&&!e.matches&&(u=requestAnimationFrame(f))}function B(){o.querySelectorAll(".lesson-pointer").forEach(b=>b.remove());let E=b=>[...o.querySelectorAll(".it")].find(g=>g.innerText.startsWith(b)),N=location.hash==="#questions",w=location.hash==="#gallery";v=[T("\uBBFC\uC9C0","#ff9076",0,[[120,405],[616,477],[444,587],[239,345]],w?void 0:E(N?"\uD68C\uC0AC \uBCF4\uC548":"\uBA54\uC77C \uC4F8 \uB54C")),T("\uC9C0\uD6C8","#78baff",6.8,[[1042,198],[1263,432],[966,579],[821,237]],w?void 0:E(N?"\uC81C\uAC00 \uB9CC\uB4E0":"\uC5D1\uC140 \uB370\uC774\uD130 \uC815\uB9AC"))],h=0,P()}new IntersectionObserver(([E])=>{l=E.isIntersecting,P()}).observe(o),window.addEventListener("message",E=>{E.source!==parent||E.origin!==location.origin||E.data?.type!=="class-preview"||(i=!!E.data.paused,P())}),window.addEventListener("hashchange",B),B()}function ve(){let o="",e=[],i=(w,b)=>e.push({type:w,id:"sample"+e.length,version:1,versionNonce:1,byHost:!0,z:e.length,...b}),l=(w,b,g)=>{o=w,i("page",{id:w,label:b,order:g})},u="#121316",h="#2774ee",k="#049e94",v="#ec6924",y="#8853dc",T="#27a04e",f=(w,b,g,H=32,C=u)=>i("text",{page:o,x:w,y:b,size:H,color:C,text:g,w:1570-w}),P=(w,b,g,H=60)=>i("sticker",{page:o,x:w,y:b,kind:g,size:H}),B=(w,b,g,H,C="#fff3bf")=>i("note",{page:o,x:w,y:b,text:g,w:H,h:95,bg:C}),E=(w,b,g=78)=>{i("shape",{page:o,shape:"rect",x:35,y:30,w:b,h:g,color:"#4e9af6",stroke:3}),f(54,43,w,39,"#ec4136")};return i("meta",{id:"meta",name:"AI \uC5C5\uBB34 \uD65C\uC6A9 \uC218\uC5C5",co:"\uC0D8\uD50C \uD654\uC774\uD2B8\uBCF4\uB4DC",no:"\uC2E4\uC81C \uC218\uC5C5 \uC7AC\uAD6C\uC131",bg:{seed:207,cols:[[.84,.074,223],[.9,.068,179],[.96,.055,100],[.93,.04,300]]}}),l("work","AI \uD65C\uC6A9 \uACBD\uD5D8",1),E("\uC5B4\uB5A4 \uC5C5\uBB34\uC5D0 AI\uB97C \uC4F0\uC2DC\uB098\uC694?",478),P(540,40,"heart",54),f(658,54,"\uBE44\uC815\uD615 \uB370\uC774\uD130 \uC218\uC9D1",34),f(1090,33,"PPT \uB9CC\uB4E4\uAE30, \uCF54\uD30C\uC77C\uB7FF \uC0AC\uC6A9",36,k),f(1212,105,"\uC790\uB8CC \uC694\uC57D, \uD68C\uC758\uB85D \uC791\uC131",23),f(208,170,"\uC601\uC5B4 \uBA54\uC77C \uC4F8 \uB54C / \uCF54\uD30C\uC77C\uB7FF",34),f(745,153,"\uCF54\uD30C\uC77C\uB7FF, GPT, \uCEE4\uC11C, \uD074\uB85C\uB4DC",31),f(1125,202,"\uB370\uC774\uD130 \uBD84\uC11D, \uACFC\uAC70 \uC774\uB825 \uC815\uB9AC",32),f(48,262,"\uBA54\uC77C \uC4F8 \uB54C \uCD08\uC548 \uC791\uC131",32),f(420,234,"\uB370\uC774\uD130 \uBD84\uC11D",29),f(777,243,"\uB370\uC774\uD130 \uBD84\uC11D\uD560 \uB54C",29),f(1172,292,`\uC5D1\uC140 \uB370\uC774\uD130 \uC815\uB9AC
\uCF54\uD30C\uC77C\uB7FF, \uCC57\uC9C0\uD53C\uD2F0`,32,y),f(105,336,`\uBCF4\uACE0\uC11C \uC791\uC131 \uBC0F \uBA54\uC77C \uC694\uC57D
\uB370\uC774\uD130 \uC218\uCE58 \uAC80\uC99D, \uC5D1\uC140 \uD65C\uC6A9`,30,h),f(526,307,"\uC81C\uD488 \uCF58\uC149\uD2B8 \uC774\uBBF8\uC9C0 \uC791\uC131, \uD68C\uC758 \uB0B4\uC6A9 \uC694\uC57D, \uC790\uB8CC \uC870\uC0AC",29),f(581,387,"\uBCF4\uACE0\uC11C \uBD84\uC11D \uD750\uB984 \uC124\uACC4",28),B(1395,397,"\uAE30\uD68D\uC548 \uCD08\uC548",182),f(892,439,`\uB370\uC774\uD130 \uBD84\uC11D / \uBE0C\uB79C\uB4DC \uC138\uC77C\uC988 \uC778\uC0AC\uC774\uD2B8
\uBCF4\uACE0\uC11C \uC81C\uC791 \uBC0F \uC815\uB9AC`,31,v),f(75,463,"\uC601\uC5B4 \uBA54\uC77C / \uACFC\uAC70 \uC774\uB825 \uB370\uC774\uD130",34),f(306,533,"\uAE30\uD68D\uC804 \uC138\uD305\uD560 \uB54C \uCF54\uD30C\uC77C\uB7FF",29,v),P(750,463,"star",64),f(910,552,"\uB9E4\uCD9C \uB370\uC774\uD130 \uBD84\uC11D (\uC5F0, \uC6D4, \uC77C, \uC0C1\uD488\uBCC4, \uCC44\uB110\uBCC4)",30),f(73,570,"\uCF54\uD30C\uC77C\uB7FF, \uC81C\uBBF8\uB098\uC774",28,h),f(432,609,"\uBC1C\uC8FC",30),f(563,590,"AI \uC5F0\uCD9C \uCEF7, \uC601\uC0C1 \uC81C\uC791",32),f(57,654,"\uBC88\uC5ED \uBA54\uC77C",32),f(131,708,`\uBB38\uC11C \uBC88\uC5ED, \uC694\uC57D \uC815\uB9AC / \uC5D1\uC140
\uB370\uC774\uD130 \uD3B8\uC9D1 \uAC00\uACF5`,30,T),f(508,686,"\uD074\uB85C\uB4DC, \uCC57\uC9C0\uD53C\uD2F0, \uCEE4\uC11C",30),f(912,650,"\uB370\uC774\uD130 \uBD84\uC11D",28),f(1179,635,"\uC2A4\uB9C8\uD2B8\uC2A4\uD1A0\uC5B4\uC13C\uD130",32,T),f(439,758,"\uBCF4\uACE0\uC790\uB8CC \uC791\uC131\uD560 \uB54C, \uCC57\uC9C0\uD53C\uD2F0, \uCF54\uD30C\uC77C\uB7FF",31,y),f(1086,726,"\uB370\uC774\uD130 \uBD84\uC11D, \uBCF4\uACE0 \uC790\uB8CC \uC900\uBE44",29),f(48,822,"\uBCF4\uACE0\uC790\uB8CC \uC791\uC131, \uD074\uB85C\uB4DC, \uCF54\uD30C\uC77C\uB7FF",29),f(741,828,"\uC5D1\uC140 \uBD84\uC11D, \uC6CC\uB4DC \uBCD1\uD569, HTML \uCD9C\uB825",24),f(1225,798,`\uC635\uC158 \uC815\uB9AC, \uD568\uC218 \uB300\uCCB4
\uD2B8\uB80C\uB4DC \uB9AC\uC11C\uCE58`,27,T),l("gallery","\uC2E4\uC2B5 \uACB0\uACFC\uBB3C \uACF5\uC720",2),E(`\uC2E4\uC2B5 \uACB0\uACFC\uBB3C\uC744 \uACF5\uC720\uD574 \uC8FC\uC138\uC694
(\uB9E4\uCD9C \uB300\uC2DC\uBCF4\uB4DC \uCEA1\uCC98)`,532,126),[[10,198,306,416],[457,138,404,216],[1094,10,474,255],[1234,265,352,369],[887,350,394,322],[351,326,342,264],[663,320,288,249],[767,21,284,335],[26,601,379,279],[394,583,340,280],[963,596,370,274],[1293,650,291,230],[176,166,366,198],[736,494,354,276],[557,682,305,202]].forEach(([w,b,g,H],C)=>i("image",{page:o,x:w,y:b,w:g,h:H,src:"/lesson/work-"+(C+1)+".svg"})),f(584,54,`\uACE0\uB974\uAE30\uB85C \uB20C\uB7EC
\uD06C\uAC8C \uBCF4\uC138\uC694`,23,"#4a5165"),l("questions","\uC2E4\uC2B5 \uC911 \uC9C8\uBB38",3),E("\uC2E4\uC2B5\uD558\uB2E4 \uAD81\uAE08\uD55C \uC810\uC744 \uB0A8\uACA8 \uC8FC\uC138\uC694",620),P(1298,42,"ask",114),f(104,193,`\uD68C\uC0AC \uBCF4\uC548 \uB54C\uBB38\uC5D0 \uC5D1\uC140 \uD30C\uC77C\uC744 \uC62C\uB9B4 \uC218
\uC5C6\uC744 \uB54C\uB294 \uC5B4\uB5BB\uAC8C \uD558\uC8E0?`,36),B(869,165,"\uAC19\uC740 \uD504\uB86C\uD504\uD2B8\uB97C \uC37C\uB294\uB370 \uC65C \uACB0\uACFC\uAC00 \uB2E4\uB97C\uAE4C\uC694?",528,"#fff3bf"),f(861,346,`\uC81C\uAC00 \uB9CC\uB4E0 \uB3C4\uAD6C\uB97C \uD300\uC6D0\uC5D0\uAC8C\uB9CC
\uACF5\uC720\uD560 \uC218 \uC788\uB098\uC694?`,35,h),P(1373,382,"heart",52),B(181,408,"\uB9E4\uC8FC \uB9CC\uB4DC\uB294 \uBCF4\uACE0\uC11C, \uB514\uC790\uC778\uAE4C\uC9C0 \uC790\uB3D9\uD654\uD560 \uC218 \uC788\uC744\uAE4C\uC694?",477,"#dcf5e8"),P(120,499,"help",92),f(485,657,"\uC218\uC5C5 \uC911\uC5D0 \uC62C\uB77C\uC628 \uC9C8\uBB38 32\uAC74 \uAC00\uC6B4\uB370 \uB124 \uAC00\uC9C0\uB97C \uACE8\uB790\uC2B5\uB2C8\uB2E4.",25,"#545964"),f(626,721,"12\uC6D4 17\uC77C 13\uAC74  \xB7  12\uC6D4 18\uC77C 19\uAC74",23,"#545964"),e}var Gt="meta";var vn=Math.PI/180;var Ut=o=>255*(o<=.0031308?12.92*Math.max(0,o):1.055*o**(1/2.4)-.055),ye=o=>()=>{o=o+1831565813|0;let e=Math.imul(o^o>>>15,1|o);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function yn(o,e,i){let l=(o+.3963377774*e+.2158037573*i)**3,u=(o-.1055613458*e-.0638541728*i)**3,h=(o-.0894841775*e-1.291485548*i)**3;return[Ut(4.0767416621*l-3.3077115913*u+.2309699292*h),Ut(-1.2684380046*l+2.6097574011*u-.3413193965*h),Ut(-.0041960863*l-.7034186147*u+1.707614701*h)]}var pt=288,gt=172;function Yt(o,e,i,l){o.width=i,o.height=l;let u=ye(e.seed),h=new Float32Array(pt*gt*3),k=u()*2*Math.PI,v=e.cols.map(([b,g,H],C)=>{let $=k+C*2*Math.PI/e.cols.length+(u()-.5)*.9,j=.5+u()*.28,O=(H+(u()-.5)*12)*vn;return{x:.5+Math.cos($)*j*1.05,y:.5+Math.sin($)*j,k:C<2?1.25:.8,l:b+(u()-.5)*.02,a:g*Math.cos(O),b:g*Math.sin(O)}}),y=u()*6.28,T=u()*6.28,f=3+u()*3,P=3+u()*3;for(let b=0,g=0;b<gt;b++)for(let H=0;H<pt;H++){let C=H/pt+.07*Math.sin(b/gt*f+y),$=b/gt+.09*Math.sin(H/pt*P+T),j=0,O=0,d=0,L=0;for(let M of v){let x=M.k/(((C-M.x)**2*1.5+($-M.y)**2)**1.5+.012);j+=M.l*x,O+=M.a*x,d+=M.b*x,L+=x}for(let M of yn(j/L,O/L,d/L))h[g++]=M}let B=o.getContext("2d"),E=B.createImageData(i,l),N=ye(e.seed^1540483477),w=(b,g)=>b<0?0:b>=g?g-1:b|0;for(let b=0,g=0;b<l;b++)for(let H=0;H<i;H++,g+=4){let C=N()*2-1,$=N()*2-1,j=(N()-.5)*21,O=(w(b*gt/l+$*$*$*50,gt)*pt+w(H*pt/i+C*C*C*62,pt))*3;E.data[g]=h[O]+j,E.data[g+1]=h[O+1]+j,E.data[g+2]=h[O+2]+j,E.data[g+3]=255}B.putImageData(E,0,0)}function Me(o,e){let i=Math.min(devicePixelRatio||1,2,Math.sqrt(4e6/(innerWidth*innerHeight)));Yt(o,e,Math.round(innerWidth*i),Math.round(innerHeight*i))}function _t(o){let e=o;return e&&Number.isFinite(e.seed)&&Array.isArray(e.cols)&&e.cols.length>0&&e.cols.length<=6&&e.cols.every(i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite))?e:null}var ke=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-library"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7 5.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" />
  <path d="M4.012 7.26a2.005 2.005 0 0 0 -1.012 1.737v10c0 1.1 .9 2 2 2h10c.75 0 1.158 -.385 1.5 -1" />
  <path d="M11 7h5" />
  <path d="M11 10h6" />
  <path d="M11 13h3" />
</svg>`;var xe=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-arrow-up-right"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M17 7l-10 10" />
  <path d="M8 7l9 0l0 9" />
</svg>`;var Ee=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-arrow-back-up"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 14l-4 -4l4 -4" />
  <path d="M5 10h11a4 4 0 1 1 0 8h-1" />
</svg>`;var Le=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-bulb"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
  <path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" />
  <path d="M9.7 17l4.6 0" />
</svg>`;var Se=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-check"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 12l5 5l10 -10" />
</svg>`;var He=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-copy"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" />
  <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" />
</svg>`;var $e=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-eraser"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l10 -10a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41l-9.2 9.3" />
  <path d="M18 13.3l-6.3 -6.3" />
</svg>`;var Te=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-hand-stop"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M8 13v-7.5a1.5 1.5 0 0 1 3 0v6.5" />
  <path d="M11 5.5v-2a1.5 1.5 0 1 1 3 0v8.5" />
  <path d="M14 5.5a1.5 1.5 0 0 1 3 0v6.5" />
  <path d="M17 7.5a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47" />
</svg>`;var Ce=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-help-circle"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
  <path d="M12 16v.01" />
  <path d="M12 13a2 2 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
</svg>`;var Pe=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-layout-grid"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />
  <path d="M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />
  <path d="M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />
  <path d="M14 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />
</svg>`;var ze=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-line"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M16 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
  <path d="M7.5 16.5l9 -9" />
</svg>`;var Ne=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-link"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M9 15l6 -6" />
  <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" />
  <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" />
</svg>`;var Ae=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-logout"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2" />
  <path d="M9 12h12l-3 -3" />
  <path d="M18 15l3 -3" />
</svg>`;var Be=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-mood-smile"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
  <path d="M9 10l.01 0" />
  <path d="M15 10l.01 0" />
  <path d="M9.5 15a3.5 3.5 0 0 0 5 0" />
</svg>`;var Ie=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-note"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M13 20l7 -7" />
  <path d="M13 20v-6a1 1 0 0 1 1 -1h6v-7a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7" />
</svg>`;var je=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-circle"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
</svg>`;var De=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-player-pause"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />
  <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />
</svg>`;var We=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-pencil"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
  <path d="M13.5 6.5l4 4" />
</svg>`;var Re=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-photo"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M15 8h.01" />
  <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" />
  <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" />
  <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />
</svg>`;var qe=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-player-play"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7 4v16l13 -8l-13 -8" />
</svg>`;var Oe=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-plus"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M12 5l0 14" />
  <path d="M5 12l14 0" />
</svg>`;var Ge=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-pointer"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563" />
</svg>`;var Ue=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-refresh"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" />
  <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
</svg>`;var Ye=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-square"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14" />
</svg>`;var _e=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-text-size"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M3 7v-2h13v2" />
  <path d="M10 5v14" />
  <path d="M12 19h-4" />
  <path d="M15 13v-1h6v1" />
  <path d="M18 12v7" />
  <path d="M17 19h2" />
</svg>`;var Ke=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-trash"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4 7l16 0" />
  <path d="M10 11l0 6" />
  <path d="M14 11l0 6" />
  <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
  <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
</svg>`;var Ve=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-triangle"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0" />
</svg>`;var Fe=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-users"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
  <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
</svg>`;var Xe=`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="icon icon-tabler icons-tabler-outline icon-tabler-x"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M18 6l-12 12" />
  <path d="M6 6l12 12" />
</svg>`;var Xn={library:ke,arrow:xe,back:Ee,bulb:Le,check:Se,copy:He,erase:$e,hand:Te,help:Ce,tidy:Pe,line:ze,link:Ne,logout:Ae,smile:Be,note:Ie,oval:je,pause:De,pen:We,photo:Re,play:qe,plus:Oe,pointer:Ge,refresh:Ue,square:Ye,text:_e,trash:Ke,tri:Ve,users:Fe,x:Xe};function Y(o){let e=mt(Xn[o].replace(/<!--[\s\S]*?-->/g,""));return e.setAttribute("class","i"),e.setAttribute("aria-hidden","true"),e}function Ze(o){let e=o.map(f=>f[0]),i=o.map(f=>f[1]),l=Math.min(...e),u=Math.max(...e),h=Math.min(...i),k=Math.max(...i),v=o[0],y=o[o.length-1];if(Math.hypot(v[0]-y[0],v[1]-y[1])>Math.hypot(u-l,k-h)*.3)return{shape:"line",x:v[0],y:v[1],w:y[0]-v[0],h:y[1]-v[1]};let T=0;return o.forEach((f,P)=>{let B=o[(P+1)%o.length];T+=f[0]*B[1]-B[0]*f[1]}),{shape:Math.abs(T/2)/((u-l)*(k-h)||1)>.88?"rect":"oval",x:l,y:h,w:u-l,h:k-h}}var Kt='<circle cx="23" cy="27" r="3.6" fill="#0b0b0c"/><circle cx="41" cy="27" r="3.6" fill="#0b0b0c"/>',Vt='fill="none" stroke="#0b0b0c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"',Je="M32 54S8 40 8 23.5A12.8 12.8 0 0 1 32 17a12.8 12.8 0 0 1 24 6.5C56 40 32 54 32 54z",Tt=o=>`<circle cx="32" cy="32" r="27" fill="#ffd84d"/>${o}`,Qe=o=>`<g transform="translate(${o} 17) scale(.3)"><path d="${Je}" fill="#ff5a5f"/></g>`,Ct={heart:["\uD558\uD2B8",`<path d="${Je}" fill="#ff5a5f"/>`],star:["\uBCC4",'<path d="M32 6l8 17.5 19 2.2-14 13 3.8 18.8L32 48.2 15.2 57.5 19 38.7 5 25.7l19-2.2z" fill="#ffc933"/>'],smile:["\uC6C3\uC74C",Tt(`${Kt}<path d="M20 37c4 9 20 9 24 0" ${Vt}/>`)],love:["\uBC18\uD568",Tt(`${Qe(13)}${Qe(32)}<path d="M20 39c4 8 20 8 24 0" ${Vt}/>`)],wow:["\uB180\uB78C",Tt(`${Kt}<ellipse cx="32" cy="43" rx="5.5" ry="7" fill="#0b0b0c"/>`)],think:["\uACE0\uBBFC",Tt(`${Kt}<path d="M23 43c5-4 11-4 17-1M18 19l8-2" ${Vt}/>`)],ok:["\uD655\uC778",'<circle cx="32" cy="32" r="27" fill="#22b573"/><path d="M19 33l9 9 17-19" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'],bang:["\uC911\uC694",'<circle cx="32" cy="32" r="27" fill="#e8590c"/><path d="M32 17v18M32 46v.1" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>']},Z={done:["\uB2E4 \uD588\uC5B4\uC694","#dcf5e8","#0a6b46","check"],help:["\uB3C4\uC640\uC8FC\uC138\uC694","#ffe3d6","#a53c05","hand"],ask:["\uC9C8\uBB38 \uC788\uC5B4\uC694","#e9eeff","#1f43c7","help"],got:["\uC774\uD574\uD588\uC5B4\uC694","#fff3bf","#6b5200","bulb"]};function Pt(o,e){let i=Ct[o];if(i)return mt(`<svg class="st" width="${Number(e)}" height="${Number(e)}" viewBox="0 0 64 64" role="img" aria-label="${i[0]}">${i[1]}</svg>`);let l=Z[o];return l?a("span",{class:"say",style:{background:l[1],color:l[2],fontSize:`${e*.235}px`}},Y(l[3]),l[0]):null}var tn=(o,e)=>o.version>e.version||o.version===e.version&&o.versionNonce<e.versionNonce;var Zn=()=>Math.random()*2**31|0,zt=class{all=new Map;onChange=()=>{};undos=[];redos=[];tx;depth=0;get(e){let i=this.all.get(e);return i&&!i.isDeleted?i:void 0}on(e){return[...this.all.values()].filter(i=>i.page===e&&!i.isDeleted)}pages(){return[...this.all.values()].filter(e=>e.type==="page"&&!e.isDeleted).sort((e,i)=>e.order-i.order||(e.id<i.id?-1:1))}write(e,i){let l=this.all.get(e),u={...l,...i,id:e,version:(l?.version??0)+1,versionNonce:Zn()};return this.all.set(e,u),u}put(e,i){if(this.all.get(e)?.byHost||!this.all.has(e)&&!["pen","shape"].includes(String(i.type)))return;let l=this.get(e),u=this.write(e,i),h=this.tx??new Map;h.set(e,{before:h.has(e)?h.get(e).before:l,after:u}),this.tx||this.keep(h),this.onChange([e],!0)}remove(e){this.get(e)&&this.put(e,{isDeleted:!0})}quiet(e,i){this.write(e,i),this.onChange([e],!0)}begin(){this.depth++||(this.tx=new Map)}commit(){if(!this.depth||--this.depth)return;let e=this.tx;this.tx=void 0;for(let[i,l]of e)!l.before&&l.after.isDeleted&&e.delete(i);this.keep(e)}keep(e){e.size&&(this.undos.push(e),this.undos.length>100&&this.undos.shift(),this.redos=[])}get undoCount(){return this.undos.length}undo(){let e=this.undos.pop();return e?(this.swap(e,i=>[i.after,i.before]),this.redos.push(e),[...e.keys()]):null}redo(){let e=this.redos.pop();return e?(this.swap(e,i=>[i.before,i.after]),this.undos.push(e),[...e.keys()]):null}swap(e,i){for(let[l,u]of e){let[h,k]=i(u),v={};if(!k)v.isDeleted=!0;else if(!h)Object.assign(v,k,{isDeleted:!1});else for(let y of new Set([...Object.keys(h),...Object.keys(k)]))h[y]!==k[y]&&(v[y]=k[y]??null);this.write(l,v)}this.onChange([...e.keys()],!0)}remote(e){let i=[];for(let l of e){let u=this.all.get(l.id);u&&!tn(l,u)||(this.all.set(l.id,l),i.push(l.id))}i.length&&this.onChange(i,!1)}force(e,i){for(let l of e)this.all.set(l.id,l);for(let l of i)this.all.delete(l);this.onChange([...e.map(l=>l.id),...i],!1)}};var en="http://www.w3.org/2000/svg",A=(o,e=0)=>Number.isFinite(o)?o:e,Nt=o=>Math.round(o*10)/10;function At(o){let e=A(o.x),i=A(o.y);if(o.type==="pen"){let h=o.points??[];if(!h.length)return{x:e,y:i,w:1,h:1};let k=1/0,v=1/0,y=-1/0,T=-1/0;for(let[f,P]of h)f<k&&(k=f),f>y&&(y=f),P<v&&(v=P),P>T&&(T=P);return{x:e+k,y:i+v,w:Math.max(1,y-k),h:Math.max(1,T-v)}}let l=A(o.w),u=A(o.h);return{x:Math.min(e,e+l),y:Math.min(i,i+u),w:Math.abs(l),h:Math.abs(u)}}function Qn(o,e,i){let l=h=>`${Nt(h[0]-e)} ${Nt(h[1]-i)}`;if(o.length<3)return`M${l(o[0])}L${l(o[o.length-1])}`;let u=`M${l(o[0])}`;for(let h=1;h<o.length-1;h++)u+=`Q${l(o[h])} ${l([(o[h][0]+o[h+1][0])/2,(o[h][1]+o[h+1][1])/2])}`;return u+`L${l(o[o.length-1])}`}function Jn(o){let e=A(o.w),i=A(o.h),l=Math.abs(e),u=Math.abs(i);if(o.shape==="oval")return`M0 ${u/2}A${l/2} ${u/2} 0 1 1 ${l} ${u/2}A${l/2} ${u/2} 0 1 1 0 ${u/2}`;if(o.shape==="tri")return`M${l/2} 0L${l} ${u}H0z`;if(o.shape==="line"||o.shape==="arrow"){let h=e<0?l:0,k=i<0?u:0,v=h+e,y=k+i;if(o.shape==="line")return`M${h} ${k}L${v} ${y}`;let T=Math.atan2(i,e),f=Math.min(24,Math.hypot(e,i)/2),P=B=>`${Nt(v-f*Math.cos(T+B))} ${Nt(y-f*Math.sin(T+B))}`;return`M${h} ${k}L${v} ${y}M${P(.5)}L${v} ${y}L${P(-.5)}`}return`M0 0H${l}V${u}H0z`}function nn(o,e,i,l,u){let h=document.createElementNS(en,"svg");h.setAttribute("class","dr"),h.setAttribute("width",String(l)),h.setAttribute("height",String(u));for(let[k,v]of[["transparent","24"],[String(e),String(A(i,4))]]){let y=document.createElementNS(en,"path");y.setAttribute("d",o),y.setAttribute("stroke",k),y.setAttribute("stroke-width",v),h.append(y)}return h}function Ft(o){try{let e=new URL(String(o));return e.protocol==="https:"||e.protocol==="http:"?e:null}catch{return null}}function to(o){let e=i=>String(i??"");switch(o.type){case"text":return a("div",{class:"tx",style:{fontSize:`${A(o.size,28)}px`,color:e(o.color),maxWidth:`${A(o.w,900)}px`,fontWeight:A(o.size)>38?"650":"500"}},e(o.text));case"note":return a("div",{class:"nt",style:{backgroundColor:e(o.bg),width:`${A(o.w,236)}px`,minHeight:`${A(o.h,170)}px`}},a("div",{class:"in"},e(o.text)));case"sticker":return Pt(e(o.kind),A(o.size,104));case"image":{let i=e(o.src),l=/^\/lesson\/work-\d+\.svg$/.test(i);return a("div",{class:"im",style:{width:`${A(o.w,480)}px`,height:`${A(o.h,300)}px`}},l?a("img",{src:i,alt:"\uBD99\uC5EC \uB123\uC740 \uC774\uBBF8\uC9C0",draggable:"false"}):a("span",{},"\uC774\uBBF8\uC9C0 \uC62C\uB9AC\uB294 \uC911"))}case"link":{let i=Ft(o.url);if(!i)return null;let l=e(o.title).trim(),u=i.hostname.replace(/^www\./,""),h=(i.pathname+i.search).replace(/\/$/,"");try{h=decodeURI(h)}catch{}return a("div",{class:"lk"},Y("link"),a("span",{},a("b",{},l||u),l||h?a("small",{},l?i.host:h):null),a("a",{href:i.href,target:"_blank",rel:"noopener noreferrer",draggable:"false"},"\uC5F4\uAE30"))}case"pen":{if(!o.points?.length)return null;let i=At(o);return nn(Qn(o.points,i.x-A(o.x),i.y-A(o.y)),o.color,o.stroke,i.w,i.h)}case"shape":return nn(Jn(o),o.color,o.stroke,Math.abs(A(o.w)),Math.abs(A(o.h)))}return null}var eo=new Set(["x","y","z","version","versionNonce","isDeleted","page"]),no=(o,e)=>[...new Set([...Object.keys(o),...Object.keys(e)])].every(i=>o[i]===e[i]||eo.has(i)),vt=class{constructor(e){this.root=e}nodes=new Map;drawn=new Map;editing="";reset(e){for(let i of this.nodes.values())i.remove();this.nodes.clear(),this.drawn.clear();for(let i of e)this.draw(i)}drop(e){this.nodes.get(e)?.remove(),this.nodes.delete(e),this.drawn.delete(e)}draw(e){let i=this.drawn.get(e.id),l=this.nodes.get(e.id);if(l||(l=a("div",{class:`it ${e.type==="pen"||e.type==="shape"?"ln":""}`,"data-id":e.id}),this.nodes.set(e.id,l),this.root.append(l)),this.editing!==e.id&&(!i||!no(i,e)))try{l.replaceChildren(...[to(e)].filter(h=>h!==null))}catch(h){console.error("\uADF8\uB9AC\uC9C0 \uBABB\uD55C \uAC83",e.id,h)}let u=At(e);l.style.left=`${u.x}px`,l.style.top=`${u.y}px`,l.style.zIndex=String(Math.max(0,Math.round(A(e.z)))),this.drawn.set(e.id,e)}};var Xt="#0b0b0c",oo=[Xt,"#2b5bff","#e8590c","#0f8f5f","#d93036"],on=["#fff3bf","#e9eeff","#ffe3d6","#dcf5e8","#f4f5f7"],ro=[22,30,48],so=[["move","\uACE0\uB974\uAE30","pointer"],["pen","\uD39C","pen"],["text","\uAE00\uC0C1\uC790","text"],["note","\uD3EC\uC2A4\uD2B8\uC787","note"],["shape","\uB3C4\uD615","square"],["sticker","\uC2A4\uD2F0\uCEE4","smile"],["photo","\uC774\uBBF8\uC9C0","photo"],["link","\uB9C1\uD06C","link"],null,["erase","\uC9C0\uC6B0\uAC1C","erase"],["undo","\uB418\uB3CC\uB9AC\uAE30","back"]],io=[["rect","\uB124\uBAA8","square"],["oval","\uB3D9\uADF8\uB77C\uBBF8","oval"],["tri","\uC138\uBAA8","tri"],["line","\uC9C1\uC120","line"],["arrow","\uD654\uC0B4\uD45C","arrow"]],ao="\uAC15\uC0AC\uAC00 \uC7A0\uAE50 \uBA48\uCDC4\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08\uC740 \uBCFC \uC218\uB9CC \uC788\uC2B5\uB2C8\uB2E4.";var yt=()=>crypto.randomUUID().slice(0,13);function lo(o){let e=(t,n,s)=>a("button",{id:t,type:"button"},Y(s),a("span",{},n)),i=a("img",{src:"/lesson/whiteboard.svg",width:40,height:40,alt:"\uB124\uC774\uD2F0\uBE0C\uCEA0\uD37C\uC2A4 \uD654\uC774\uD2B8\uBCF4\uB4DC"}),l=a("div",{id:"world"}),u=a("div",{id:"paper"},l,a("p",{id:"hint",class:"off"},"\uB3C4\uAD6C\uB97C \uACE0\uB974\uAC70\uB098, \uB450 \uBC88 \uB20C\uB7EC \uBC14\uB85C \uC4F0\uC138\uC694",a("br"),"\uCEA1\uCC98\uB294 \uBD99\uC5EC \uB123\uC73C\uBA74 \uB429\uB2C8\uB2E4"),a("div",{id:"marquee",hidden:!0}),a("button",{id:"grip",type:"button",hidden:!0,"aria-label":"\uD06C\uAE30 \uBC14\uAFB8\uAE30"})),h=(t,n,s="text")=>a("label",{},n,a("input",{name:t,type:s,maxlength:80})),k=a("button",{id:"more",type:"button",popovertarget:"loginPanel","aria-label":"\uB354\uBCF4\uAE30",title:"\uB354\uBCF4\uAE30"}),v=new URLSearchParams(location.search).get("dock")||"right";["auto","right","bottom"].includes(v)||(v="auto");let y=a("div",{class:"location",role:"group","aria-label":"\uB3C4\uAD6C \uC704\uCE58"});for(let[t,n]of[["auto","\uC790\uB3D9"],["right","\uC624\uB978\uCABD"],["bottom","\uC544\uB798\uCABD"]]){let s=a("button",{type:"button","aria-pressed":String(v===t),onclick:()=>{v=t;for(let r of y.children)r.setAttribute("aria-pressed",String(r===s));T.hidePopover(),Et()}},n);y.append(s)}let T=a("div",{id:"loginPanel",popover:"auto"},a("strong",{},"\uC0D8\uD50C \uD654\uC774\uD2B8\uBCF4\uB4DC"),a("p",{},"\uC2E4\uC81C \uD328\uB4E4\uB81B \uC218\uC5C5\uC758 \uB2F5\uBCC0\uACFC \uC9C8\uBB38\uC744 \uC775\uBA85\uC73C\uB85C \uC815\uB9AC\uD588\uC2B5\uB2C8\uB2E4. \uC2E4\uC2B5 \uD654\uBA74\uC740 \uC218\uAC15\uC0DD\uC774 \uB9CC\uB4E0 \uACB0\uACFC\uBB3C\uC744 \uBC14\uD0D5\uC73C\uB85C \uC7AC\uAD6C\uC131\uD588\uACE0, \uAE30\uC5C5\uBA85\uACFC \uC218\uCE58\uB294 \uC608\uC2DC\uC785\uB2C8\uB2E4."),a("p",{},"\uACE0\uB974\uAE30\uB85C \uAE00\uC774\uB098 \uACB0\uACFC\uBB3C\uC744 \uB204\uB974\uBA74 \uD06C\uAC8C \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uD39C\uC73C\uB85C \uADF8\uB9B0 \uB0B4\uC6A9\uC740 \uB0B4 \uD654\uBA74\uC5D0\uB9CC \uBCF4\uC774\uACE0 \uC0C8\uB85C\uACE0\uCE68\uD558\uBA74 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4."),a("div",{class:"layoutChoice"},"\uB3C4\uAD6C \uC704\uCE58",y),a("button",{type:"button",onclick:()=>{T.hidePopover(),Qt()}},"\uC774 \uD398\uC774\uC9C0\uC758 \uB0B4 \uADF8\uB9BC \uC9C0\uC6B0\uAE30")),f=a("button",{id:"hostMode",type:"button",popovertarget:"hostPanel"},"\uAC15\uC0AC \uBAA8\uB4DC"),P=a("button",{id:"out",type:"button","aria-describedby":"hostScope"},"\uAC15\uC0AC \uBAA8\uB4DC \uB05D\uB0B4\uAE30"),B=a("dialog"),E=a("div",{id:"hostPanel",popover:"auto"},a("strong",{},"\uAC15\uC0AC \uBAA8\uB4DC"),a("small",{},"\uC0C8\uBCBD 4\uC2DC \uC790\uB3D9 \uC885\uB8CC"),a("p",{id:"hostScope"},"\uC774 \uD654\uC774\uD2B8\uBCF4\uB4DC\uC5D0\uC11C\uB9CC \uAC15\uC0AC \uAD8C\uD55C\uC774 \uB05D\uB0A9\uB2C8\uB2E4.",a("br"),"\uB124\uC774\uD2F0\uBE0C\uC624\uD53C\uC2A4 \uB85C\uADF8\uC778\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4."),P,a("button",{id:"logoutAll",type:"button",onclick:()=>{E.hidePopover(),B.showModal()}},"\uBAA8\uB4E0 \uC218\uC5C5\uC5D0\uC11C \uAC15\uC0AC \uB85C\uADF8\uC544\uC6C3"));document.body.replaceChildren(B,a("canvas",{id:"sky","aria-hidden":"true"}),a("div",{id:"stage"},u),a("header",{id:"classroom",class:"fade"},i,a("button",{id:"info",type:"button","aria-expanded":"false","aria-controls":"sheet"},a("strong"),a("small")),a("span",{class:"sp"}),a("button",{id:"zoom",type:"button",hidden:!0},"\uC6D0\uB798 \uD06C\uAE30"),a("span",{id:"people"},"\uB0B4 \uADF8\uB9BC\uC740 \uC0C8\uB85C\uACE0\uCE68\uD558\uBA74 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4"),a("button",{id:"clearInk",type:"button",onclick:()=>Qt()},"\uB0B4 \uADF8\uB9BC \uC9C0\uC6B0\uAE30"),f,E,a("button",{id:"copy",type:"button"},"\uB9C1\uD06C \uBCF5\uC0AC"),k,T),a("form",{id:"sheet",class:"isle",hidden:!0},h("name","\uACFC\uC815 \uC774\uB984"),h("co","\uACE0\uAC1D\uC0AC"),a("div",{},h("day","\uB0A0\uC9DC","date"),h("no","\uD68C\uCC28")),h("who","\uAC15\uC0AC"),a("div",{class:"rb"},a("canvas",{width:216,height:132}),a("button",{id:"rebg",type:"button"},"\uBC30\uACBD \uB2E4\uC2DC \uBF51\uAE30"))),a("nav",{id:"pages",class:"fade","aria-label":"\uD398\uC774\uC9C0"}),a("div",{id:"opt",class:"isle fade",hidden:!0}),a("div",{id:"pop",class:"isle",hidden:!0}),a("div",{id:"dock",class:"isle fade",role:"toolbar","aria-label":"\uB3C4\uAD6C"},...so.map(t=>t?a("button",{type:"button","data-t":t[0],title:t[1],...t[0]==="undo"||t[0]==="photo"?{}:{"aria-pressed":"false"}},Y(t[2]),a("span",{},t[1])):a("hr"))),a("div",{id:"host",class:"fade"},e("assets","\uC5D0\uC14B","library"),e("tidy","\uC815\uB9AC","tidy"),e("pause","\uBA48\uCDA4","pause")),a("input",{id:"file",type:"file",accept:"image/*",multiple:!0,hidden:!0}),a("div",{id:"toast",role:"status"}),a("p",{id:"status",role:"alert",hidden:!0}),a("div",{id:"big"}));let N=S("#stage"),w=S("#opt"),b=S("#pop"),g=S("#dock"),H=S("#grip"),C=S("#host"),$=S("#pages"),j=S("#sheet"),O=S("#file"),d=new zt,L=new vt(l),M="",x="move",J=Xt,lt=3,ct=30,G=on[0],tt="rect",et="heart",_=!1,Zt=!1,nt=!1,ut=0,Mt=-1,kt=NaN,I=new Set,Bt=()=>d.get(Gt),dt=()=>!nt||!_&&!!Bt()?.paused;function Qt(){let t=d.on(M).filter(n=>!n.byHost);if(!t.length)return U("\uC774 \uD398\uC774\uC9C0\uC5D0 \uADF8\uB9B0 \uADF8\uB9BC\uC774 \uC5C6\uC2B5\uB2C8\uB2E4");d.begin();for(let n of t)d.remove(n.id);d.commit(),U("\uC774 \uD398\uC774\uC9C0\uC758 \uB0B4 \uADF8\uB9BC\uC744 \uC9C0\uC6E0\uC2B5\uB2C8\uB2E4",qt)}d.onChange=(t,n)=>{let s=!1,r=0,c=[];for(let p of t){let m=d.all.get(p);if(p===Gt)sn();else if(m)if(m.type==="page")s=!0;else{if(an(m),m.page!==M)continue;if(m.isDeleted)L.editing===p&&ft(),L.drop(p),I.delete(p);else{let z=L.nodes.get(p);z&&z.style.left!==`${At(m).x}px`&&r++,c.push(m)}}else{L.drop(p);for(let z of V.values())z.view.drop(p)}}r>3&&rn();for(let p of c)L.draw(p),L.nodes.get(p.id)?.classList.toggle("far",!n);s&&ln(),S("#hint").classList.toggle("off",!M||L.nodes.size>0),X()};let Jt=0;function rn(){l.classList.add("glide"),clearTimeout(Jt),Jt=window.setTimeout(()=>l.classList.remove("glide"),600)}function sn(){let t=Bt();if(!t)return;let n=p=>String(t[p]??"").trim();S("#info strong").textContent=n("name")||"\uD654\uC774\uD2B8\uBCF4\uB4DC",S("#info small").textContent=[n("co"),n("day").replace(/-/g,"."),n("no"),n("who")&&`${n("who")} \uAC15\uC0AC`].filter(Boolean).join(" \xB7 "),document.title=`${[n("name"),n("co")].filter(Boolean).join(" \xB7 ")||"\uB124\uC774\uD2F0\uBE0C\uCEA0\uD37C\uC2A4"} | \uD654\uC774\uD2B8\uBCF4\uB4DC`;for(let p of["name","co","day","no","who"]){let m=j.elements.namedItem(p);document.activeElement!==m&&(m.value=n(p))}let s=_t(t.bg);s&&s.seed!==kt&&(kt=s.seed,ee());let r=S("#pause");r.setAttribute("aria-pressed",String(!!t.paused)),r.replaceChildren(Y(t.paused?"play":"pause"),a("span",{},t.paused?"\uB2E4\uC2DC \uC2DC\uC791":"\uBA48\uCDA4")),te();let c=Number(t.atN??0);nt&&c>ut&&(ut=c,String(t.at)!==M&&d.get(String(t.at))&&(st(String(t.at)),U("\uAC15\uC0AC\uAC00 \uC774 \uD398\uC774\uC9C0\uB85C \uBAA8\uC558\uC2B5\uB2C8\uB2E4")))}function te(){let t=document.body.classList.contains("locked"),n=dt();document.body.classList.toggle("locked",n),n&&nt&&(ft(),K=null,document.body.classList.remove("quiet"),it("move")),(t!==n||n)&&$t(n&&nt?ao:"")}function ee(){let t=_t(Bt()?.bg);t&&(Me(S("#sky"),t),Yt(S("#sheet canvas"),t,216,132))}let xt=matchMedia("(max-width: 740px) and (min-height: 560px)"),q=1,W=1,ot=0,rt=0;function Et(){let t=$.offsetLeft+$.offsetWidth+12,n=(at,wn)=>Math.min((innerWidth-t-at)/1600,(innerHeight-78-wn)/900),s=innerWidth>740&&innerHeight>=560&&(v==="right"||v==="auto"&&n(98,18)>n(24,88));g.classList.toggle("side",s),g.setAttribute("aria-orientation",s?"vertical":"horizontal");let[r,c,p,m]=xt.matches?[12,12,158,136]:[t,s?98:24,78,s?18:88],z=innerWidth-r-c,D=innerHeight-p-m;q=Math.max(.1,Math.min(z/1600,D/900));let R=r+(z-1600*q)/2;Object.assign(u.style,{left:`${R}px`,top:`${p+(D-900*q)/2}px`,width:`${1600*q}px`,height:`${900*q}px`});let wt=innerWidth-(_?C.offsetWidth+40:20)-g.offsetWidth;g.style.left=xt.matches||s?"":`${Math.max(20,Math.min(R+1600*q/2-g.offsetWidth/2,wt))}px`,Rt(),Lt()}function Lt(){let t=1600*q,n=900*q;ot=Math.min(0,Math.max(t-t*W,ot)),rt=Math.min(0,Math.max(n-n*W,rt)),l.style.transform=`translate(${ot}px,${rt}px) scale(${q*W})`,l.style.setProperty("--inv",String(1/(q*W))),S("#zoom").hidden=W===1,X()}let It=t=>{let n=u.getBoundingClientRect();return[(t.clientX-n.left-ot)/(q*W),(t.clientY-n.top-rt)/(q*W)]};S("#zoom").onclick=()=>{W=1,Lt()},N.addEventListener("wheel",t=>{if(t.preventDefault(),t.ctrlKey||t.metaKey){let n=u.getBoundingClientRect(),s=t.clientX-n.left,r=t.clientY-n.top,c=Math.min(5,Math.max(1,W*Math.exp(-t.deltaY*.01)));ot=s-(s-ot)*c/W,rt=r-(r-rt)*c/W,W=c<1.02?1:c}else ot-=t.deltaX,rt-=t.deltaY;Lt()},{passive:!1});let V=new Map,jt=new Set,ne=0;function an(t){jt.add(t.id),ne||=window.setTimeout(()=>{ne=0;let n=new Set;for(let s of jt){let r=d.all.get(s),c=V.get(String(r?.page));!r||!c||(r.isDeleted?c.view.drop(s):c.view.draw(r),r.type==="text"&&n.add(String(r.page)))}jt.clear();for(let s of n)V.get(s).name.textContent=Dt(s)},700)}let co=t=>d.on(t).filter(n=>n.type==="text"&&String(n.text).trim()).sort((n,s)=>Number(n.y)-Number(s.y))[0],Dt=t=>String(d.get(t)?.label??"\uC0C8 \uD398\uC774\uC9C0"),Wt=a("button",{id:"add",type:"button"},Y("plus"),"\uC0C8 \uD398\uC774\uC9C0");function ln(){let t=d.pages();for(let[n,s]of V)t.some(r=>r.id===n)||(s.el.remove(),V.delete(n));t.forEach((n,s)=>{let r=V.get(n.id);if(!r){let c=a("div"),p=a("em",{},Dt(n.id)),m=a("button",{class:"pg",type:"button","aria-label":Dt(n.id),"data-p":n.id,draggable:"true"},a("span",{class:"th",inert:!0},c),p,a("span",{class:"del",role:"button",title:"\uD398\uC774\uC9C0 \uC9C0\uC6B0\uAE30"},Y("x")));r={view:new vt(c),el:m,name:p},r.view.reset(d.on(n.id)),V.set(n.id,r)}r.el.dataset.n=String(s+1),$.children[s]!==r.el&&$.insertBefore(r.el,$.children[s]??null)}),$.append(Wt),M&&!d.get(M)&&t.length&&st(t[Math.min(t.length-1,0)].id),oe()}function oe(){for(let[t,n]of V)n.el.setAttribute("aria-current",String(t===M))}function st(t){if(!t||t===M)return;F.classList.remove("on"),ft();let n=d.pages().map(c=>c.id),s=!M,r=n.indexOf(t)>=n.indexOf(M);M=t,window.self===window.top&&!s&&history.replaceState(null,"","#"+t),W=1,I.clear(),L.reset(d.on(t)),S("#hint").classList.toggle("off",L.nodes.size>0),oe(),window.self===window.top&&V.get(t)?.el.scrollIntoView({block:"nearest"}),Lt(),!s&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&u.animate([{transform:`translateY(${r?40:-40}px)`,opacity:.3},{transform:"none",opacity:1}],{duration:220,easing:"cubic-bezier(.2,.8,.2,1)"})}let cn=t=>{let n=d.pages().map(s=>s.id);st(n[n.indexOf(M)+t]??"")};$.onclick=t=>{let n=t.target,s=n.closest(".pg")?.dataset.p;if(s&&n.closest(".del")){if(!_)return;if(d.pages().length<2)return U("\uB9C8\uC9C0\uB9C9 \uD55C \uC7A5\uC740 \uC9C0\uC6B8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4");if(s===M){let r=d.pages().map(p=>p.id),c=r.indexOf(s);st(r[c+1]??r[c-1])}return d.remove(s),U("\uD398\uC774\uC9C0\uB97C \uC9C0\uC6E0\uC2B5\uB2C8\uB2E4. \uB418\uB3CC\uB9AC\uAE30\uB97C \uB204\uB974\uBA74 \uC0B4\uC544\uB0A9\uB2C8\uB2E4")}s&&st(s)},Wt.onclick=t=>{t.stopPropagation();let n=yt();d.put(n,{type:"page",order:Math.max(0,...d.pages().map(s=>Number(s.order)))+1}),st(n),Wt.scrollIntoView({block:"nearest"})};let ht="",re=()=>$.querySelectorAll(".up,.dn").forEach(t=>t.classList.remove("up","dn"));$.ondragstart=t=>{let n=t.target.closest(".pg");if(!n||!_)return t.preventDefault();ht=n.dataset.p,t.dataTransfer.effectAllowed="move"},$.ondragover=t=>{let n=t.target.closest(".pg");if(!ht||!n)return;t.preventDefault(),re();let s=n.getBoundingClientRect();n.classList.add(t.clientY<s.top+s.height/2?"up":"dn")},$.ondrop=t=>{let n=t.target.closest(".pg");if(!ht||!n)return;t.preventDefault(),t.stopPropagation();let s=d.pages().filter(c=>c.id!==ht),r=s.findIndex(c=>c.id===n.dataset.p)+(n.classList.contains("dn")?1:0);if(n.dataset.p!==ht){let c=Number(s[r-1]?.order??Number(s[0].order)-2),p=Number(s[r]?.order??c+2);d.put(ht,{order:(c+p)/2})}},$.ondragend=()=>{ht="",re()};function it(t){x=t,l.dataset.tool=t,t!=="move"&&I.clear();for(let n of g.querySelectorAll("[aria-pressed]"))n.setAttribute("aria-pressed",String(n.dataset.t===t));ie(),X()}let se=(t,n,s,r=!1)=>t.map((c,p)=>a("button",{type:"button","aria-label":`\uC0C9 ${p+1}`,"aria-pressed":String(c===n),onclick:()=>s(c)},a("i",{class:r?"sq":"",style:{backgroundColor:c}})));function ie(){let t=r=>()=>{r(),ie()},n=()=>se(oo,J,r=>t(()=>J=r)());w.className=`isle fade${x==="sticker"?" stk":""}`;let s=[];if(x==="pen"&&(s=[...n(),a("hr"),...[[3,"\uC587\uAC8C"],[8,"\uAD75\uAC8C"]].map(([r,c])=>a("button",{type:"button",title:c,"aria-label":c,"aria-pressed":String(r===lt),onclick:t(()=>lt=r)},a("span",{class:"penWidth",style:{height:`${r/1.3}px`}})))]),x==="text"&&(s=[...n(),a("hr"),...ro.map((r,c)=>a("button",{type:"button","aria-label":["\uC791\uC740 \uAE00\uC790","\uBCF4\uD1B5 \uAE00\uC790","\uD070 \uAE00\uC790"][c],"aria-pressed":String(r===ct),onclick:t(()=>ct=r),style:{fontSize:`${13+c*4}px`,fontWeight:"600"}},"\uAC00"))]),x==="note"&&(s=se(on,G,r=>t(()=>G=r)(),!0)),x==="shape"&&(s=[...io.map(([r,c,p])=>a("button",{type:"button",title:c,"aria-label":c,"aria-pressed":String(r===tt),onclick:t(()=>tt=r)},Y(p))),a("hr"),...n()]),x==="sticker"&&(s=[...Object.keys(Ct),...Object.keys(Z)].map(r=>a("button",{type:"button",class:Z[r]?"w":"","aria-label":(Ct[r]??Z[r])[0],"aria-pressed":String(r===et),onclick:t(()=>et=r)},Pt(r,Z[r]?64:38)))),x==="link"){let r=a("input",{name:"url",placeholder:"\uC8FC\uC18C\uB97C \uBD99\uC5EC \uB123\uC73C\uC138\uC694",autocomplete:"off","aria-label":"\uBD99\uC77C \uC8FC\uC18C"}),c=a("input",{name:"title",placeholder:"\uB9C1\uD06C \uC81C\uBAA9 (\uC120\uD0DD)",maxlength:100,autocomplete:"off","aria-label":"\uB9C1\uD06C \uC81C\uBAA9 (\uC120\uD0DD)"});s=[a("form",{onsubmit:p=>{p.preventDefault();let m=r.value.trim();pn(/^https?:\/\//i.test(m)?m:`https://${m}`,c.value.trim())?it("move"):U("\uC8FC\uC18C\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694")}},r,c,a("button",{class:"go",type:"submit"},"\uBD99\uC774\uAE30"))],setTimeout(()=>r.focus())}w.replaceChildren(...s),w.hidden=!s.length,Rt()}function Rt(){let t=g.querySelector(`[data-t="${x}"]`);if(w.hidden||!t)return;let n=g.classList.contains("side");if(w.classList.toggle("side",n),n){let m=t.getBoundingClientRect();w.style.left=g.getBoundingClientRect().left-10+"px",w.style.bottom=Math.max(12,Math.min(innerHeight-w.offsetHeight-76,innerHeight-m.top-m.height/2-w.offsetHeight/2))+"px";return}let s=t.getBoundingClientRect(),r=w.offsetWidth/2+12,c=xt.matches?0:$.offsetLeft+$.offsetWidth;w.style.left=`${Math.min(Math.max(s.left+s.width/2,c+r),innerWidth-r)}px`;let p=xt.matches&&_?C:g;w.style.bottom=`${innerHeight-p.getBoundingClientRect().top+10}px`}g.onclick=t=>{let n=t.target.closest("button")?.dataset.t;if(n&&!["move","pen","erase","undo"].includes(n))return U("\uC0D8\uD50C\uC5D0\uC11C\uB294 \uC6D0\uBCF8\uC744 \uBCF4\uD638\uD569\uB2C8\uB2E4. \uD39C\uC73C\uB85C \uD45C\uC2DC\uD574 \uBCF4\uC138\uC694.");if(n==="pen"&&x==="pen"){w.hidden=!w.hidden,Rt();return}n==="undo"?qt():n&&it(n)};function qt(){ft();let t=d.undo();t?ae(t):U("\uB418\uB3CC\uB9B4 \uAC83\uC774 \uC5C6\uC2B5\uB2C8\uB2E4")}function ae(t){let n=t.map(s=>d.all.get(s)).map(s=>s?.type==="page"?s.isDeleted?M:s.id:String(s?.page));!n.includes(M)&&d.get(n[0])&&st(n[0])}let le=()=>ae(d.redo()??[M]),St=()=>Math.max(0,...d.on(M).map(t=>Number(t.z)||0))+1;function Ht(t){let n=yt();return d.put(n,{page:M,z:St(),...t}),L.nodes.get(n)?.classList.add("pop"),n}let dn=()=>{let t=u.getBoundingClientRect();return It({clientX:t.left+t.width/2,clientY:t.top+t.height/2})};function hn(t,n){let[s,r]=dn(),c=[...L.nodes.values()];for(let p of[0,1,-1])for(let m of[0,1,-1,2,-2,3,-3]){let z=s+p*(t+24),D=r+m*(n+16);if(!(Math.abs(z-s)+t/2>1600/W/2||Math.abs(D-r)+n/2>900/W/2)&&c.every(R=>R.offsetLeft>=z+t/2||R.offsetLeft+R.offsetWidth<=z-t/2||R.offsetTop>=D+n/2||R.offsetTop+R.offsetHeight<=D-n/2))return[z,D]}return[s,r]}function pn(t,n=""){let s=Ft(t);if(!s||!s.hostname.includes(".")||dt())return!1;let[r,c]=hn(520,110);return Ht({type:"link",url:s.href,title:n,x:r-200,y:c-40}),!0}N.ondragover=N.ondrop=t=>t.preventDefault();function Ot(t){let n=L.nodes.get(t)?.querySelector(".in,.tx");if(!n)return d.commit();I.clear(),L.editing=t,n.contentEditable="plaintext-only",n.classList.add("ed"),n.oninput=()=>d.put(t,{text:n.innerText.replace(/\n$/,"").slice(0,4e3)}),n.onblur=ft,n.onkeydown=s=>{s.stopPropagation(),s.key==="Escape"&&n.blur()},n.focus(),getSelection()?.selectAllChildren(n),getSelection()?.collapseToEnd(),X()}function ft(){let t=L.editing;if(!t)return;L.editing="";let n=d.get(t);n?.type==="text"&&!String(n.text??"").trim()&&d.remove(t),d.commit(),L.drop(t);let s=d.get(t);s&&s.page===M&&L.draw(s),S("#hint").classList.toggle("off",L.nodes.size>0),X()}function un(t,n){d.begin();let s=Math.min(t,1270);Ot(Ht({type:"text",text:"",size:ct,color:J,x:s,y:n-ct*.7,w:Math.round(1600-s-24)})),it("move")}let K=null,ce=t=>t?.closest?.("#world .it")?.dataset.id,de=t=>{let n=ce(document.elementFromPoint(t.clientX,t.clientY));n&&d.remove(n)};N.onpointerdown=t=>{let n=t.target;if(t.button||n.closest(".ed,a")||n===H)return;if(L.editing)return ft();let[s,r]=It(t),c=u.getBoundingClientRect();if(t.clientX<c.left||t.clientY<c.top||t.clientX>c.right||t.clientY>c.bottom)return I.clear(),X();if(dt())return;t.preventDefault(),document.activeElement?.blur?.();let p=ce(n);if(x==="move"){let m=p&&d.get(p);m&&m.type==="image"?gn(m):m&&m.text&&(F.replaceChildren(a("div",{class:"reading",style:{background:m.bg||"white",color:m.color||Xt}},String(m.text))),F.classList.add("on"));return}else if(x==="erase")d.begin(),K={t:"erase"},de(t);else if(x==="text"){let m=p&&d.get(p)?.type;m==="text"||m==="note"?(d.begin(),Ot(p),it("move")):un(s,r)}else x==="note"?(d.begin(),Ot(Ht({type:"note",text:"",bg:G,x:s-118,y:r-60,w:236,h:170})),it("move")):x==="sticker"?Ht({type:"sticker",kind:et,size:104,x:s-(Z[et]?85:52),y:r-(Z[et]?31:52)}):x==="pen"?(d.begin(),g.classList.contains("side")&&(w.hidden=!0),K={t:"pen",id:yt(),hold:0,done:!1},d.put(K.id,{type:"pen",page:M,z:St(),x:0,y:0,color:J,stroke:lt,points:[[s,r]]}),document.body.classList.add("quiet")):x==="shape"&&(d.begin(),K={t:"shape",id:yt(),from:[s,r]},document.body.classList.add("quiet"))},addEventListener("pointermove",t=>{let[n,s]=It(t),r=K;if(r){if(r.t==="erase")de(t);else if(r.t==="move"){if(!r.on){if(Math.hypot(t.clientX-r.sx,t.clientY-r.sy)<5)return;r.on=!0,d.begin(),I.clear();for(let c of r.start.keys())I.add(c)}for(let[c,p]of r.start)d.get(c)&&d.put(c,{x:Math.round(p[0]+n-r.from[0]),y:Math.round(p[1]+s-r.from[1])})}else if(r.t==="box"){let c=Math.min(n,r.from[0]),p=Math.min(s,r.from[1]),m=Math.abs(n-r.from[0]),z=Math.abs(s-r.from[1]),D=q*W,R=S("#marquee");R.hidden=m+z<8,Object.assign(R.style,{left:`${c*D+ot}px`,top:`${p*D+rt}px`,width:`${m*D}px`,height:`${z*D}px`}),I.clear();for(let wt of r.base)I.add(wt);if(m+z>=8)for(let[wt,at]of L.nodes)at.offsetLeft<c+m&&at.offsetLeft+at.offsetWidth>c&&at.offsetTop<p+z&&at.offsetTop+at.offsetHeight>p&&I.add(wt);X()}else if(r.t==="size")mn(r.e,n,s);else if(r.t==="pen"){if(r.done)return;let p=d.get(r.id)?.points??[],m=p[p.length-1];if(!m||Math.hypot(n-m[0],s-m[1])<2.5)return;d.put(r.id,{points:[...p,[Math.round(n*10)/10,Math.round(s*10)/10]]}),clearTimeout(r.hold),r.hold=window.setTimeout(()=>fn(r),500)}else if(r.t==="shape"){let c=tt==="line"||tt==="arrow",p=n-r.from[0],m=s-r.from[1];if(t.shiftKey&&c)Math.abs(p)>Math.abs(m)?m=0:p=0;else if(t.shiftKey){let R=Math.max(Math.abs(p),Math.abs(m));p=Math.sign(p)*R,m=Math.sign(m)*R}let[z,D]=[Math.round(p),Math.round(m)];d.put(r.id,{type:"shape",page:M,shape:tt,color:J,stroke:4,z:d.get(r.id)?.z??St(),x:Math.round(c||z>0?r.from[0]:r.from[0]+z),y:Math.round(c||D>0?r.from[1]:r.from[1]+D),w:c?z:Math.abs(z),h:c?D:Math.abs(D)})}}});function fn(t){let n=d.get(t.id);if(K!==t||!n?.points||n.points.length<8)return;t.done=!0;let s=Ze(n.points);d.remove(t.id),d.put(yt(),{type:"shape",page:M,z:St(),color:J,stroke:lt,...s,x:Math.round(s.x),y:Math.round(s.y),w:Math.round(s.w),h:Math.round(s.h)})}function he(){let t=K;if(t){if(K=null,document.body.classList.remove("quiet"),S("#marquee").hidden=!0,t.t==="pen"&&clearTimeout(t.hold),t.t==="move"&&!t.on)return t.add||I.clear(),t.add&&I.has(t.id)?I.delete(t.id):I.add(t.id),X();if(t.t==="shape"){let n=d.get(t.id);n&&Math.hypot(Number(n.w),Number(n.h))<8&&d.remove(t.id)}t.t!=="box"&&d.commit(),X()}}addEventListener("pointerup",he),addEventListener("pointercancel",he),H.onpointerdown=t=>{let n=I.size===1?d.get([...I][0]):void 0;!n||dt()||(t.preventDefault(),t.stopPropagation(),d.begin(),K={t:"size",id:n.id,e:n})};function mn(t,n,s){let r=n-Number(t.x),c=s-Number(t.y),p=Math.round;if(t.type==="shape"){let m=t.shape==="line"||t.shape==="arrow";d.put(t.id,m?{w:p(r),h:p(c)}:{w:p(Math.max(16,r)),h:p(Math.max(16,c))})}else if(t.type==="note")d.put(t.id,{w:p(Math.max(120,r)),h:p(Math.max(70,c))});else if(t.type==="image"){let m=Math.max(60,r,c*Number(t.w)/Number(t.h));d.put(t.id,{w:p(m),h:p(m*Number(t.h)/Number(t.w))})}else t.type==="sticker"?d.put(t.id,{size:p(Math.min(500,Math.max(40,Z[String(t.kind)]?r/1.6:Math.max(r,c))))}):t.type==="text"&&d.put(t.id,{w:p(Math.max(80,r))})}let F=S("#big");function gn(t){let n=L.nodes.get(t.id)?.querySelector("img")?.src;n&&(F.replaceChildren(a("img",{src:n,alt:"\uD06C\uAC8C \uBCF8 \uC774\uBBF8\uC9C0"})),F.classList.add("on"))}F.onclick=()=>F.classList.remove("on");function X(){b.hidden=!0,H.hidden=!0}function ho(){}S("#copy").onclick=()=>ge(location.origin+location.pathname+"#"+M),S("#info").onclick=()=>T.togglePopover();for(let t of g.querySelectorAll("button[data-t]"))["move","pen","undo","erase"].includes(t.dataset.t||"")||(t.setAttribute("aria-disabled","true"),t.title="\uC2E4\uC81C \uC218\uC5C5\uC5D0\uC11C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4");let bn=t=>{};addEventListener("keydown",t=>{let n=t.target;if(B.open||E.matches(":popover-open")||T.matches(":popover-open"))return;if(t.key==="Escape"){F.classList.remove("on"),bn(!1),I.clear(),dt()||it("move");return}if(n.closest("input,.ed"))return;let s=t.metaKey||t.ctrlKey;if(s&&t.code==="KeyZ"&&!dt())return t.preventDefault(),t.shiftKey?le():qt();if(s&&t.code==="KeyY"&&!dt())return t.preventDefault(),le();if(s)return;let r={ArrowDown:[0,1],ArrowRight:[1,0],PageDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],PageUp:[0,-1]}[t.key];if(!(!r||n.closest("#opt,#pop")||F.classList.contains("on"))){if(t.preventDefault(),!I.size)return cn(r[0]+r[1]);d.begin();for(let c of I)d.put(c,{x:Number(d.get(c)?.x)+r[0]*8,y:Number(d.get(c)?.y)+r[1]*8});d.commit()}});let pe=0;addEventListener("resize",()=>{Et(),clearTimeout(pe),pe=window.setTimeout(ee,200)}),d.remote(ve()),nt=!0;let ue=()=>st(d.pages().find(t=>t.id===location.hash.slice(1))?.id||"work");ue(),addEventListener("hashchange",ue),te(),it("move"),Et(),document.fonts.ready.then(()=>{Et(),window.parent!==window&&new URLSearchParams(location.search).has("preview")&&we(l)})}lo("sample");})();
