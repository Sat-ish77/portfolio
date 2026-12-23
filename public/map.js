import {systems,archive,stack} from './data.js'
import {openRoom} from './room.js'
import {startOrbit} from './orbit.js'
import {initGuide} from './guide.js'
import {welcome,view} from './preferences.js'
import {explain} from './audiences.js'
await welcome()
const $=s=>document.querySelector(s), num=i=>'0'+(i+1)
const all=[...systems,...archive]
const pinPositions=[[65,13],[81,48],[58,82],[9,70],[4,29]]
const mark=(i)=>`<svg viewBox="0 0 80 80" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="2.5">${[
'<path d="M11 54 40 37 69 54 40 71ZM11 40 40 23 69 40 40 57ZM11 26 40 9 69 26 40 43Z"/>',
'<path d="M9 60V25l16-12 15 12 15-12 16 12v35L55 48 40 60 25 48ZM25 13v35m15-23v35m15-47v35"/>',
'<rect x="10" y="10" width="40" height="40" rx="10"/><rect x="30" y="30" width="40" height="40" rx="10"/>',
'<path d="M40 9 68 21v21Q66 58 40 71 14 58 12 42V21Z M25 38l11 11 20-21"/>',
'<circle cx="34" cy="34" r="23"/><path d="m51 51 19 19 M22 40V30m12 16V21m12 19V30"/>'][i]}</svg>`
$('.pins').innerHTML=systems.map((p,i)=>`<button class="pin" data-room="${i}" style="left:${pinPositions[i][0]}%;top:${pinPositions[i][1]}%;--c:${p.color}"><i></i>${p.name}</button>`).join('')
const pinHints=['Job search and applications','Answers with sources','Task approval simulation','Safe file transfers','Résumé research']
const compactHints=matchMedia('(max-width:1200px)')
function showHint(i){
 $('#tip').textContent=compactHints.matches?pinHints[i]:systems[i].signal
}
compactHints.addEventListener('change',()=>{
 const active=$('.pin:focus')||$('.pin:hover')
 if(active&&$('#tip').textContent)showHint(+active.dataset.room)
})
$('.pins').querySelectorAll('button').forEach((b,i)=>{
 for(const type of ['mouseenter','focus'])b.addEventListener(type,()=>showHint(i))
 for(const type of ['mouseleave','blur'])b.addEventListener(type,()=>{$('#tip').textContent=''})
})
$('#doors').innerHTML=systems.map((p,i)=>`<article id="p${i}" style="--c:${p.color}">
<div class="preview"><canvas width="600" height="370" aria-hidden="true"></canvas>${mark(i)}<span>SYS / ${num(i)}</span></div>
<div class="doorText"><small>${p.role}</small><h3>${p.name}</h3><p>${p.problem}</p><strong>${p.signal}</strong></div>
<div class="doorAction"><small>${p.status}</small><button class="btn" data-room="${i}" aria-label="Open X-Ray for ${p.name}">Open X-Ray ↗</button></div></article>`).join('')
$('#lab').innerHTML=archive.map((p,i)=>`<article id="p${i+5}"><small>${p.role}</small><h3>${p.name}</h3><p>${p.problem}</p>${i?'<a href="https://github.com/Sat-ish77/aviation_analytics">View aviation code ↗</a>':p.signal}</article>`).join('')
$('#skills').innerHTML=Object.entries(stack).map(([group,k])=>`<div><h4>${group}</h4>${Object.entries(k).map(([name,ids])=>`<button data-ids="${ids}">${name}</button>`).join('')}</div>`).join('')
function highlight(ids){
 all.forEach((_,i)=>$('#p'+i).classList.toggle('matched',ids.includes(i)))
}
function select(b){
 const ids=b.dataset.ids.split(',').map(Number)
 $('#skills').querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',t===b))
 highlight(ids)
 $('#evidence').innerHTML=`<small>${b.textContent} / Evidence</small>`+ids.map(i=>`<a href="#p${i}">${all[i].name} ↗<span>${all[i].signal}</span></a>`).join('')
}
$('#skills').onclick=e=>{if(e.target.dataset.ids){$('#find').value='';find();select(e.target)}}
select([...$('#skills').querySelectorAll('button')].find(b=>b.textContent==='pgvector'))
highlight([])
$('#copy').onclick=async e=>{
 const btn=e.target
 try{await navigator.clipboard.writeText('satish.wagle.cs@gmail.com');btn.textContent='Email copied'}
 catch{btn.textContent='Select the email above to copy'}
 setTimeout(()=>btn.textContent='Copy email',2600)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-room]')
 if(b){$('#guide').hidden=true;$('.ask').setAttribute('aria-expanded','false');openRoom(+b.dataset.room,b.closest('article')||b,b.closest('#guide')?$('.ask'):b)}
})
// A projected torus knot. Each illuminated strand follows the same closed path.
function draw(canvas,variant=-1){
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const {sin,cos,PI}=Math,T=2*PI,w=canvas.width,h=canvas.height
 const color=systems[Math.max(0,variant)].color
 ctx.translate(w/2,h/2)
 const unit=variant<0?w*.132:w*.096
 const point=(t,a)=>{
  const n=[3,4,5,2,6][variant]||3,u=variant<0?2:1
  const r=1.93+.78*cos(n*t)+.58*cos(a)
  const x=r*cos(u*t),y=r*sin(u*t),z=.94*sin(n*t)+.58*sin(a)
  return [(x*.92-y*.31)*unit,(x*.29+y*.78-z*.59)*unit,(y*.48+z*.81)]
 }
 const line=(pts,alpha,weight,c=color)=>{
  ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.strokeStyle=c;ctx.globalAlpha=alpha;ctx.lineWidth=weight;ctx.stroke()
 }
 ctx.globalCompositeOperation='lighter'
 for(let k=0;k<5;k++){
  const pts=Array.from({length:241},(_,i)=>{
   const t=i*T/240,x=cos(t)*w*(.37+k*.024),y=sin(t)*w*(.18+k*.038),a=k*.61-.95
   return [x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]
  })
  line(pts,.26,1)
  for(let i=0;i<240;i+=4){const [x,y]=pts[i];ctx.fillStyle=color;ctx.globalAlpha=i%20?.35:.95;ctx.fillRect(x,y,i%20?2:4,2)}
 }
 for(let i=0;i<190;i++){
  const a=i*T/190,pts=Array.from({length:341},(_,j)=>point(j*T/340,a+.7*j*T/340))
  line(pts,.014,10);line(pts,.105,1.2)
 }
 for(let k=0;k<390;k++){
  const t=T*k/390,p=point(t,0)
  line(Array.from({length:45},(_,i)=>point(t,T*i/44)),.12+.042*p[2],1.25)
 }
 for(let i=0;i<12;i++)line(Array.from({length:341},(_,j)=>point(j*T/340,i*T/12+.7*j*T/340)),.55,1.3)
}
function personalize(){
 const profile=explain(view.audience)
 $('#personalize').title=profile.label+' · '+view.theme
 $('.intro p').textContent=profile.intro
 $('.bio p:nth-of-type(2)').textContent=profile.about
 $('.intro h1').innerHTML=view.audience==='plain'?'I build AI tools<br>for everyday<br><em>decisions.</em>':view.audience==='hiring'?'I build, test and<br>explain applied<br><em>AI systems.</em>':'I build AI systems<br>that survive contact<br>with the <em>real world.</em>'
 $('#work h2').textContent=view.audience==='plain'?'Featured projects':view.audience==='hiring'?'Selected work':'Featured systems'
 $('.facts').querySelectorAll('span').forEach((el,i)=>{if(i>1)el.textContent=profile.facts[i-2]})
 systems.forEach((p,i)=>{
  $('.pins').children[i].setAttribute('aria-description',p.signal)
  $('#p'+i+' p').textContent=p.problem
  $('#p'+i+' strong').textContent=p.signal
 })
 archive.forEach((p,i)=>$('#p'+(5+i)+' p').textContent=p.problem)
 select($('#skills [aria-pressed=true]'))
 find()
 initGuide(profile.questions)
}
personalize()
document.addEventListener('personalized',personalize)
startOrbit()
const visible=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  target.style.animationPlayState=isIntersecting?'running':'paused'
  if(isIntersecting&&!target.dataset.drawn&&!document.documentElement.classList.contains('minimal')){
   target.dataset.drawn='1'
   draw(target,Number(target.dataset.variant))
  }
 }
},{rootMargin:'60px'})
document.querySelectorAll('.preview canvas').forEach((c,i)=>{c.dataset.variant=i;visible.observe(c)})
function find(){
 const words=$('#find').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9+#]+/g)?.filter(t=>t.length>1&&!['the','with','and','for','which','what','show','me','about','project'].includes(t))||[]
 const ids=all.map((p,i)=>{
  const skills=Object.values(stack).flatMap(k=>Object.entries(k).filter(([,a])=>a.includes(i)).map(([n])=>n))
  const hay=[p.name,p.terms,p.problem,...skills].join(' ').toLowerCase()
  const phrase=words.length>1&&hay.includes(words.join(' '))
  return {i,score:words.reduce((s,t)=>s+(hay.includes(t)?1:0)+(p.name.toLowerCase()===t?3:0),phrase?4:0)}
 }).filter(v=>v.score).sort((a,b)=>b.score-a.score).map(x=>x.i)
 highlight(ids)
 const best=ids[0]
 $('#matches').innerHTML=best!=null?`<a href="#p${best}">Matched ${all[best].name} ↘</a> ${all[best].signal} ${best===3?'The phone keeps the original until verification.':''}`:words.length?'No evidence found. Try a suggestion or browse all five systems.':''
 if(best!=null&&best<5)$('#doors').prepend($('#p'+best))
 else if(best!=null)$('#matches').innerHTML+=`<p>${all[best].problem}</p>`
 systems.forEach((_,i)=>{if(i!==best)$('#doors').append($('#p'+i))})
}
$('#find').oninput=find
for(const term of ['voice agent','photo upload','citations']){
 const b=document.createElement('button');b.textContent=term;b.onclick=()=>{$('#find').value=term;find()};$('#samples').append(b)
}
document.querySelectorAll('.modes button').forEach((b,i)=>b.onclick=()=>{
 $('#find').value='';find()
 document.body.classList.toggle('quick',!!i)
 document.querySelectorAll('.modes button').forEach(t=>t.setAttribute('aria-pressed',t===b))
 $(i?'#home':'#work').scrollIntoView()
})
// The requested section was hidden when the browser first processed the URL.
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
