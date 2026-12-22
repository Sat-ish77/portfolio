import {systems} from './data.js'
import {stories} from './stories.js'
export const shortTour=[
 'Start with ElevateU. See which jobs deserve your time.',
 'CrestMind shows which document supports each claim.',
 'HoloDesk pauses before my laptop submits anything.',
 'Sangraha protects the original when a connection drops.',
 'ResumeDetect shows why a score needs human review.'
]
export const deepTour=stories.flatMap((s,i)=>[s.what,'In this room, try “'+systems[i].fault+'.” '+s.notice[2]])
export function startOrbit(){
 const $=s=>document.querySelector(s),panel=$('#tour'),button=$('#orbit')
 let trigger,lines,index,muted=true,paused=true,mode='off',timer,speech,token=0
 const api=window.speechSynthesis,available=!!(api&&window.SpeechSynthesisUtterance)
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 const cards=systems.map((p,i)=>$('#p'+i))
 lightSphere(calm,button)
 function clear(){
  token++;clearTimeout(timer)
  if(speech){api.cancel();speech=null}
  button.classList.remove('talking')
 }
 function close(focus=false){
  clear();mode='off';paused=true
  cards.forEach(c=>c.classList.remove('point'))
  panel.hidden=true;button.setAttribute('aria-expanded','false')
  if(focus)trigger?.focus({preventScroll:true})
 }
 function menu(e){
  if(mode!=='off'){close(true);return}
  if(!$('#guide').hidden)$('#guide .guideHead button').click()
  trigger=e.currentTarget;mode='menu'
  button.setAttribute('aria-expanded','true');panel.hidden=false
  panel.innerHTML=`<div class="tourTitle"><b>Explore with Orbit</b><button data-do="close">Exit ×</button></div>
  <p>Follow the light to each project. Voice starts only if you choose a spoken tour.</p>
  <div class="choices"><button data-do="quick">30-second tour<span>Voice + captions</span></button><button data-do="deep">Deep tour<span>Voice + captions</span></button><button data-do="read">Captions only<span>At your pace</span></button></div>
  <button data-do="solo">Explore myself ↓</button>`
  if(!available)panel.querySelector('p').textContent='Voice is unavailable here. All tours will use captions.'
  panel.querySelector('[data-do=quick]').focus({preventScroll:true})
 }
 button.onclick=menu;$('#lead').onclick=menu
 const btn=id=>panel.querySelector('[data-do="'+id+'"]')
 function sync(){
  btn('pause').textContent=paused?'Resume':'Pause'
  btn('mute').textContent=muted?'Unmute':'Mute'
  btn('next').textContent=index===lines.length-1?'Finish':'Next'
  panel.querySelector('.sound').textContent=(!available?'Voice unavailable · ':muted?'Captions · ':'')+(paused?'Paused':mode==='read'?'Manual':'Tour')
 }
 function schedule(){
  clear()
  sync()
  if(paused)return
  const stamp=token
  let elapsed=false,speaking=false
  const advance=()=>{if(token===stamp&&elapsed&&!speaking)next()}
  if(!muted&&available){
   try{
    speech=new SpeechSynthesisUtterance(lines[index]);speech.lang='en-US';speech.rate=.98
    const voice=api.getVoices().find(v=>v.localService&&/^en[-_]/.test(v.lang))
    if(voice)speech.voice=voice
    speech.onend=()=>{if(stamp===token){speaking=false;button.classList.remove('talking');advance()}}
    speech.onerror=()=>{if(stamp===token){muted=true;speaking=false;sync();button.classList.remove('talking');advance()}}
    speaking=true;button.classList.add('talking');api.speak(speech)
   }catch{muted=true;speaking=false;sync()}
  }
  if(mode!=='read')timer=setTimeout(()=>{
   elapsed=true
   if(speaking)timer=setTimeout(()=>{if(stamp===token){muted=true;next()}},9000)
   advance()
  },mode==='quick'?6000:11000)
 }
 function show(){
  const i=mode==='quick'?index:Math.floor(index/2),card=cards[i]
  cards.forEach(c=>c.classList.toggle('point',c===card))
  panel.querySelector('.words').textContent=lines[index]
  panel.querySelector('.position').textContent=systems[i].name+' · '+(index+1)+' / '+lines.length
  schedule()
  const top=card.getBoundingClientRect().top+scrollY-$('.top').offsetHeight-10
  window.scrollTo({top,behavior:calm.matches?'instant':'smooth'})
 }
 function next(){if(++index>=lines.length){close(true);return}show()}
 function pause(){paused=true;clear();sync()}
 panel.onclick=e=>{
  const a=e.target.closest('button')?.dataset.do
  if(!a)return
  switch(a){
   case 'solo':close();$('#work').scrollIntoView();return
   case 'close':close(true);return
   case 'skip':close();$('#stack').scrollIntoView();return
   case 'next':next();return
   case 'pause':paused=!paused;schedule();return
   case 'mute':muted=!muted;schedule();return
  }
  mode=a;index=0;muted=!available||a==='read';paused=false;lines=a==='quick'?shortTour:deepTour
  panel.innerHTML=`<div class="tourTitle"><b class="position"></b><span class="sound"></span></div>
  <p class="words" role="status"></p><div class="tourKeys"><button data-do="pause">Pause</button><button data-do="next">Next</button><button data-do="skip">Skip</button><button data-do="mute">Mute</button><button data-do="close">Exit</button></div>`
  btn('mute').disabled=!available
  show();btn('pause').focus({preventScroll:true})
 }
 document.addEventListener('click',e=>{
  if(mode!=='off'&&!e.target.closest('#tour,#orbit,#lead')&&!panel.contains(e.target)&&e.target.isConnected)close()
 },true)
 document.addEventListener('keydown',e=>{if(mode!=='off'&&e.key==='Escape')close(true)})
 for(const event of ['wheel','touchstart'])document.addEventListener(event,e=>{
  if(!paused&&!panel.contains(e.target)&&mode!=='off')pause()
 },{passive:true})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)pause()})
 window.addEventListener('pagehide',()=>close())
}

// Document-space waypoints are measured only when the page layout changes.
// The viewport follows their interpolated position without intercepting scroll.
function followPage(globe,atlas,button,calm,wake,sky){
 const map=document.querySelector('main'),doors=document.querySelector('#doors')
 const top=document.querySelector('.top')
 const rgb=hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16))
 const mix=(a,b,k)=>a+(b-a)*k
 const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 const mint=rgb('#61f3d2')
 let points=[],dirty=true,pose,time=0,travel=0,lastStyle='',lastTone=''
 let centerX,centerY,lastDrift='',settle
 function measure(){
  const w=document.documentElement.clientWidth,h=innerHeight,narrow=w<=900
  centerX=w/2;centerY=h/2
  const r=atlas.getBoundingClientRect(),y=scrollY,rail=top.offsetHeight
  const size=Math.min(w*(narrow?.91:.48),h*.87,790)
  const focus=rail+(h-rail)*.48
  points=[]
  if(r.width)points.push({at:0,x:r.left+r.width/2,y:r.top+y+r.height/2,d:r.width*(w<=760?1.1:1.14),rgb:mint})
  function mark(el,at,x,v,scale,tone){
   const b=el.getBoundingClientRect()
   if(!b.height)return
   const pos=b.top+y+b.height*at-focus
   points.push({at:Math.max((points.at(-1)?.at??-10000)+1,pos),x:x*w,y:rail+(h-rail)*v,d:size*scale,rgb:rgb(tone)})
  }
  mark(document.querySelector('#work .heading'),.45,.84,.37,.91,'#46c4ff')
  const projectPath=[[.81,.51],[.65,.63],[.35,.52],[.21,.39],[.41,.44]]
  ;[...doors.children].forEach((el,i)=>{
   const [x,v]=projectPath[i]
   mark(el,.5,x,v,i%2===0?1:.91,systems[Number(el.id.slice(1))].color)
  })
  mark(document.querySelector('#lab'),.35,.68,.58,.87,'#d096ff')
  mark(document.querySelector('#stack'),.42,narrow?.75:.52,.46,1.02,'#6ac8ff')
  mark(document.querySelector('#about'),.37,.19,.57,.94,'#ffaf69')
  mark(document.querySelector('#contact'),.4,.79,.46,1.12,'#5fffd0')
  // A short last section cannot always reach the middle of the window.
  const end=Math.max(1,document.documentElement.scrollHeight-h)
  for(let i=points.length-1;i>0;i--)points[i].at=Math.min(points[i].at,i===points.length-1?end:points[i+1].at-1)
  travel=r.width?Math.max(98,Math.min(r.height*(narrow?.38:.56),points[1].at*.75)):0
  dirty=false
 }
 function invalidate(){dirty=true;wake()}
 const sizes=new ResizeObserver(invalidate)
 for(const el of [map,top,atlas,doors,...doors.children,document.querySelector('#stack'),document.querySelector('#about')])sizes.observe(el)
 new MutationObserver(invalidate).observe(doors,{childList:true})
 addEventListener('resize',invalidate)
 // During active scrolling the sky stays fixed relative to the viewport.
 // Let it ease toward the sphere once the gesture settles.
 function rest(){sky.classList.remove('scrolling');wake()}
 addEventListener('scroll',()=>{
  sky.classList.add('scrolling')
  clearTimeout(settle);settle=setTimeout(rest,140)
  wake()
 },{passive:true})
 function update(now){
  if(dirty)measure()
  const y=Math.max(0,scrollY)
  let j=1
  while(j<points.length-1&&points[j].at<y)j++
  const a=points[j-1],b=points[j],k=smooth((y-a.at)/Math.max(1,b.at-a.at))
  const dt=Math.max(1,now-time);time=now
  const ease=calm.matches||!pose?1:1-Math.exp(-dt/158)
  const dest={x:mix(a.x,b.x,k),y:mix(a.y,b.y,k),d:mix(a.d,b.d,k)}
  if(!pose)pose={...dest,rgb:[...a.rgb]}
  for(const key of ['x','y','d'])pose[key]=mix(pose[key],dest[key],ease)
  const tint=a.rgb.map((v,n)=>mix(v,b.rgb[n],k))
  pose.rgb=pose.rgb.map((v,n)=>mix(v,tint[n],ease))
  const tone=pose.rgb.map(Math.round).join(' ')
  if(tone!==lastTone){button.style.setProperty('--tone','rgb('+tone+')');lastTone=tone}
  const departure=travel?smooth(y/travel):1
  // Bright only while seated behind the portrait. Direct anchor jumps dim
  // immediately, and returning from a distant section stays dim until settled.
  const dock=points[0]
  const away=Math.hypot(pose.x-dock.x,pose.y-dock.y)
  const light=(1-departure)*(1-smooth(away/Math.max(1,dock.d*.16)))
  const opacity=calm.matches?light:.16+.84*light
  const transform=`translate3d(${pose.x.toFixed(2)}px,${pose.y.toFixed(2)}px,0) translate(-50%,-50%) scale(${(pose.d/800).toFixed(5)})`
  if(transform!==lastStyle){
   globe.style.transform=transform;lastStyle=transform
   // Move the distant sky a fraction of the sphere's distance.
   const drift=calm.matches?'none':`${((pose.x-centerX)*.024).toFixed(1)}px ${((pose.y-centerY)*.036).toFixed(1)}px`
   if(drift!==lastDrift&&!sky.classList.contains('scrolling')){sky.style.translate=drift;lastDrift=drift}
  }
  globe.style.opacity=opacity.toFixed(3)
  return {rgb:pose.rgb,ambient:1-light}
 }
 return update
}

// Draw one seeded sky, then let the compositor move the whole field.
function starField(canvas){
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio,1.6,2000/Math.max(w,h))
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 ctx.scale(dpr,dpr)
 let seed=1557
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const spread=()=>rand()+rand()+rand()-1.5
 const area=Math.min(1.8,Math.max(.42,w*h/1000000))
 const path=x=>h*(.78-.65*x/w+.042*Math.sin(x/w*8))
 function cloud(x,y,r,c){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,c);g.addColorStop(1,'transparent')
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
 }
 ctx.globalCompositeOperation='lighter'
 for(let i=0;i<190;i++){
  const x=rand()*w,y=path(x)+spread()*h*.14
  const c=x<w*.44?'rgba(20,138,178,.045)':x>w*.7?'rgba(130,87,225,.055)':'rgba(44,113,220,.038)'
  cloud(x,y,(.02+rand()*.16)*Math.min(w,h),c)
 }
 const colors=['#96b7ff','#f9fdff','#aceaff','#d6c8ff','#ffe0b7']
 for(let i=0;i<4300*area;i++){
  const x=rand()*w,y=i<2100*area?rand()*h:path(x)+spread()*h*.22
  const size=.35+rand()**5*1.45
  ctx.globalAlpha=.15+rand()*.72
  ctx.fillStyle=colors[Math.floor(rand()*5)]
  ctx.fillRect(x,y,size,size)
 }
 ctx.globalAlpha=1
 for(let i=0;i<95*area;i++){
  const x=rand()*w,y=rand()*h,r=.6+rand()**4*1.5
  const shade=i%6===0?'#ffb779':i%3===0?'#a89cff':'#70d8ff'
  cloud(x,y,r*9,shade+'62')
  cloud(x,y,r*3,shade+'db')
  ctx.fillStyle='#fff'
  ctx.beginPath();ctx.arc(x,y,r*.78,0,Math.PI*2);ctx.fill()
  if(r>1.4){
   ctx.save();ctx.translate(x,y);ctx.rotate(.24)
   ctx.fillStyle='#e7faffbb'
   for(let j=0;j<4;j++){
    ctx.rotate(Math.PI*.5);ctx.beginPath();ctx.moveTo(-.6,0);ctx.lineTo(0,r*(j%2?7:4));ctx.lineTo(.6,0);ctx.fill()
   }
   ctx.restore()
  }
 }
}

// A latitude mesh in 3D, with the near and far halves of each orbit drawn
// separately so that the trails thread around the illuminated shell.
function lightSphere(calm,button){
 const globe=document.querySelector('#knot'),atlas=globe.parentNode
 const curtain=document.querySelector('.arrival'),dial=curtain.querySelector('.bootDial')
 const sky=document.querySelector('#stars')
 const ctx=globe.getContext('2d',{alpha:true})
 if(!ctx){curtain.hidden=true;return}
 const skip=document.querySelector('#skipArrival'),pct=document.querySelector('#percent')
 const phase=document.querySelector('#phase'),bar=document.querySelector('.track i')
 const {PI,sin,cos,sqrt,max,min}=Math,tau=PI*2
 const small=matchMedia('(max-width:760px)').matches
 const res=small?540:848
 globe.width=globe.height=res
 ctx.scale(res/800,res/800);ctx.translate(400,400)
 const rows=[],levels=small?48:76
 for(let j=1;j<levels;j++){
  const lat=PI*(j/levels-.5),r=cos(lat),pts=[]
  const n=Math.round((small?84:134)*r)
  for(let i=0;i<n;i++){
   const angle=tau*(i+.5*(j%2))/n
   pts.push([cos(angle)*r,sin(lat),sin(angle)*r,angle])
  }
  rows.push(pts)
 }
 let colors,halo,accent,ambient=0,lastPalette=''
 function recolor(values,amount){
  const key=values.map(Math.round).join(',')+'/'+Math.round(amount*80)
  if(key===lastPalette)return
  lastPalette=key;ambient=amount
  const ink=(gain,alpha=1,white=0)=>'rgba('+values.map(c=>Math.round(min(255,c*gain+white))).join(',')+','+alpha+')'
  accent=ink(1)
  colors=[.27,.48,.69,.91,1.13,1.25].map((v,n)=>ink(v+amount*.27,1,n===5?65:0))
  halo=ctx.createRadialGradient(0,0,30,0,0,365)
  halo.addColorStop(0,ink(.11+.13*amount,.83))
  halo.addColorStop(.44,ink(.34+.26*amount,.49))
  halo.addColorStop(.66,ink(.9,.24+.24*amount))
  halo.addColorStop(.74,ink(1,.12+.12*amount))
  halo.addColorStop(1,ink(.6,0))
 }
 recolor([97,243,210],0)
 let boot=!calm.matches&&!location.hash&&getComputedStyle(curtain).visibility!=='hidden',frame,fly,fade,deadline,follow
 const room=document.querySelector('#room')
 let start=performance.now(),last=-100,tx=0,ty=0,dx=0,dy=0,heat=0
 function trail(t,front){
  for(let i=0;i<3;i++){
   const ang=[-.43,.78,-1.15][i]+.13*sin(t*.37+i),a=cos(ang),b=sin(ang)
   const r=[344,309,294][i],h=[81,132,202][i]
   ctx.save();ctx.transform(a,b,-b,a,0,0)
   ctx.beginPath();ctx.ellipse(0,0,r,h,0,front?0:PI,front?PI:tau)
   ctx.lineWidth=front?1.5:1;ctx.strokeStyle=accent;ctx.globalAlpha=front?.64:.36;ctx.stroke();ctx.globalAlpha=1
   const head=(t*(1.12+i*.27)+i*2.27)%tau
   if(front===(head<PI)){
    ctx.strokeStyle=i===1&&boot?'#ffbf79':accent
    for(let k=0;k<8;k++){
     ctx.globalAlpha=(8-k)/9;ctx.beginPath();ctx.ellipse(0,0,r,h,0,head-.05*(k+1),head-.05*k)
     ctx.lineWidth=3.4-k*.35;ctx.stroke()
    }
    ctx.globalAlpha=1;ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=15
    ctx.beginPath();ctx.arc(r*cos(head),h*sin(head),4.4,0,tau);ctx.fillStyle='#fff';ctx.fill()
   }
   ctx.restore()
  }
 }
 function draw(t,build){
  ctx.clearRect(-400,-400,800,800)
  tx+=(dx-tx)*.1;ty+=(dy-ty)*.1
  heat+=((button.classList.contains('talking')?1:0)-heat)*.12
  ctx.save()
  ctx.rotate(-.33+.09*sin(t*.56))
  const radius=258*(1+.014*sin(t*2)+.035*heat)
  ctx.fillStyle=halo;ctx.fillRect(-370,-370,740,740)
  trail(t,false)
  const u=.42*t+tx,v=.35*sin(t*.42)+ty,cu=cos(u),su=sin(u),cv=cos(v),sv=sin(v)
  const sweep=boot?build*2.6-1.3:1.3*sin(t*.84)
  ctx.globalCompositeOperation='lighter'
  const batches=Array.from({length:14},()=>new Path2D())
  const stride=ambient>.9&&!small?2:1
  for(let rowIndex=0;rowIndex<rows.length;rowIndex+=stride){
   const row=rows[rowIndex]
   const y=row[0][1],band=max(0,1-Math.abs(y-sweep)*10)
   const shift=sin(y*7-t*1.6),pulse=cos(y*4.5+t*.8)
   for(const [x,,z,angle] of row){
    const xx=x*cu-z*su,zz=x*su+z*cu
    const yy=y*cv-zz*sv,depth=y*sv+zz*cv
    const wave=sin(angle*3+y*5+t*1.5)*shift*.067+cos(angle*5+y*4-t)*pulse*.036
    const distance=radius*(1+wave+.046*band+(1-build)*(.46+.27*cos(angle*7+y*21)))/(1-depth*.125)
    const edge=1-Math.abs(depth-.13)
    const lum=min(1,max(.04,edge*.64+wave*2.9+band*.74+.16))
    const ink=heat>.45&&wave>.03?6:Math.floor(lum*5)
    const size=(small?2.9:2.08)*(1+.63*lum+.64*band+.38*ambient)*(stride===2?1.27:1)
    batches[(depth<0?7:0)+ink].rect(xx*distance-size/2,yy*distance-size/2,size,size)
   }
  }
  batches.forEach((path,i)=>{
   ctx.globalAlpha=(i>=7?.28:.86)*(.44+min(5,i%7)*.112)
   ctx.fillStyle=colors[i%7]||'#ffc788'
   ctx.fill(path)
  })
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
  trail(t,true);ctx.restore()
 }
 function tick(now){
  frame=0
  if(document.hidden||room.open)return
  const style=follow?.(now)
  const elapsed=max(0,now-start)
  const t=min(1,elapsed/1700),s=t*t*(3-2*t)
  if(now-last>(style?.ambient>.9?56:small?40:32)||calm.matches){
   if(style)recolor(style.rgb,style.ambient)
   last=now;draw(calm.matches?1.1:elapsed/1000,boot?s:1)
  }
   if(boot){
    const num=Math.round(s*100)
    pct.textContent=num;bar.style.transform='scaleX('+s+')'
    phase.textContent=num<35?'Initializing visual system':num<78?'Indexing selected work':'Interface ready'
    if(elapsed>=1810)finish(true)
   }
  if(!calm.matches&&!frame)frame=requestAnimationFrame(tick)
 }
 function wake(){if(!frame)frame=requestAnimationFrame(tick)}
 function finish(animate=false){
  if(!boot)return
  boot=false;clearTimeout(deadline)
  const from=dial.getBoundingClientRect()
  curtain.classList.add('opening')
  atlas.prepend(globe)
  const to=globe.getBoundingClientRect()
  if(animate&&!calm.matches&&to.width&&scrollY<4){
   const timing={duration:680,easing:'cubic-bezier(.2,.75,.2,1)'}
   const dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2
   globe.style.zIndex='56'
   fly=globe.animate([{transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width})`},{transform:'none'}],timing)
   fade=curtain.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'})
   fly.onfinish=cleanup
   deadline=setTimeout(cleanup,850)
  }else cleanup()
  wake()
 }
 function cleanup(){
  clearTimeout(deadline);fly?.cancel();fade?.cancel()
  curtain.hidden=true;globe.style.zIndex=''
  mount()
  for(const event of ['keydown','hashchange','pagehide'])window.removeEventListener(event,dismiss)
 }
 function mount(){
  if(follow)return
  // Keep the same bitmap alive while the home section scrolls off screen.
  sky.setAttribute('aria-hidden','true')
  sky.classList.add('nightSky')
  document.body.prepend(sky,globe)
  follow=followPage(globe,atlas,button,calm,wake,sky)
  follow(performance.now())
  wake()
 }
 function dismiss(e){
  if(e.type==='keydown'&&e.key!=='Escape')return
  if(boot)finish();else cleanup()
 }
 if(boot){
  curtain.append(globe)
  skip.onclick=()=>finish()
  for(const event of ['keydown','hashchange','pagehide'])window.addEventListener(event,dismiss,{passive:true})
  deadline=setTimeout(()=>finish(),2750)
  curtain.classList.add('running')
 }else curtain.hidden=true
 starField(sky)
 start=performance.now()
 // Ignore mobile toolbar changes and wait for a resize to settle.
 let lastWidth=innerWidth,lastHeight=innerHeight,resizeTimer
 addEventListener('resize',()=>{
  clearTimeout(resizeTimer)
  if(innerWidth===lastWidth&&Math.abs(innerHeight-lastHeight)<lastHeight*.25)return
  resizeTimer=setTimeout(()=>{
   lastWidth=innerWidth;lastHeight=innerHeight
   starField(sky)
  },240)
 })
 atlas.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return
  const r=atlas.getBoundingClientRect()
  dx=((e.clientX-r.x)/r.width-.5)*.65;dy=((e.clientY-r.y)/r.height-.5)*.55
 })
 atlas.addEventListener('pointerleave',()=>{dx=dy=0})
 if(!boot)mount()
 room.addEventListener('close',wake)
 document.addEventListener('visibilitychange',()=>{
  sky.classList.toggle('still',document.hidden)
  if(!document.hidden)wake()
 })
 calm.addEventListener('change',()=>{if(calm.matches){if(boot)finish();else if(!curtain.hidden)cleanup()}wake()})
 wake()
}
