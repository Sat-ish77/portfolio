import {systems} from './data.js'
import {stories} from './stories.js'
import {diagram} from './scenes.js'
const room=document.querySelector('#room'),$=s=>room.querySelector(s)
let id,p,story,step,mode,origin,branch
import {view,calm} from './preferences.js'
import {profiles} from './audiences.js'
function motionControls(){
 if(!room.open)return
 $('#pause').disabled=calm.matches
 $('#pause').textContent=calm.matches?'Still':room.classList.contains('paused')?'Resume':'Pause'
 $('#speed').parentNode.hidden=calm.matches
}
calm.addEventListener('change',motionControls)
room.addEventListener('close',()=>{
 const sky=$('.nightSky')
 if(sky)document.body.prepend(sky)
 room.replaceChildren()
 document.body.classList.remove('inside')
 origin?.focus({preventScroll:true})
})
const artifacts=[
 '<a href="https://elevateuapp.org/" target="_blank" rel="noopener">Public project page ↗</a>',
 '<figure><img src="team-000.jpg" loading="lazy" alt="The CrestMind capstone group at the university presentation"><figcaption>Our UNT capstone team. Woodcrest Capital sponsored the project.</figcaption></figure><a href="capstone.jpg" target="_blank" rel="noopener">View a team architecture draft ↗</a>',
 'Storyboard simulation only. No laptop or account is connected.',
 '<figure><img loading="lazy" src="vault.svg" alt="The phone keeps the original while the vault checks the complete file. Only missing chunks are retried."></figure>',
 '<a href="results-09.png" target="_blank" rel="noopener">Results slide ↗</a> · <a href="results-10.png" target="_blank" rel="noopener">Error analysis ↗</a>'
]
export function openRoom(index,card,trigger){
 const sky=document.querySelector('.nightSky')
 id=index;p=systems[id];story=stories[id];step=0;mode='step';branch=''
 if(!room.open)origin=trigger
 document.body.classList.add('inside')
 room.style.setProperty('--c',p.color)
 room.innerHTML=`<header class="rbar"><button class="btn small" id="exit">← Exit</button>
 <div class="rtitle"><h2 id="roomName">${p.name}</h2><span>${p.status}</span></div>
 <a id="rc" href="#contact">Contact</a><a class="btn small" target="_blank" rel="noopener" href="Satish-Wagle.pdf">Resume ↗</a></header>
 <div class="rbody">
 <section class="console">
 <div class="rail"><strong id="count"></strong><div class="dots" role="group" aria-label="Jump to step">${story.names.map((name,n)=>`<button data-step="${n}" aria-label="Step ${n+1}, ${name}"><i>${n+1}</i><span>${name}</span></button>`).join('')}</div></div>
 <div id="screen"><div class="screenLabel">${profiles[view.audience].label} · Simulation only</div>
 <div id="narration" role="status" aria-atomic="true"></div><div id="scene"></div><div class="responses"></div></div>
 <div class="transport"><button id="back">Back</button><button id="replay">Replay step</button><button id="pause">Pause</button><button id="next">Next</button></div>
 <div class="tools"><button id="break">Break it</button><button id="proof">Proof</button><label>Motion <select id="speed"><option>Normal</option><option>Slow</option></select></label></div>
 </section>
 <section id="proofPanel" hidden><h3 tabindex="-1">Proof · ${p.name}</h3><strong>${p.role} · ${p.status}</strong>
 ${p.proof.map(line=>`<p>${line}</p>`).join('')}<h4>What I learned</h4><p>${p.trade}</p>
 <div id="artifact">${artifacts[id]}</div><button data-return>Back to the step</button></section>
 <section class="context">
 <div><h3>What this does</h3><p>${story.what}</p><h3>Why I built it</h3><p>${story.why}</p></div>
 <div><h3>What to notice</h3><ul>${story.notice.map(s=>`<li>${s}</li>`).join('')}</ul>
 <h3>Try breaking it</h3><button data-fail>${p.fault} ↗</button></div>
 </section>
 <div class="end"><p>${p.role} · ${p.source}</p><button class="btn" id="another">Next project · ${systems[(id+1)%5].name} →</button></div></div>`
 room.classList.remove('paused','slow')
 if(sky)room.prepend(sky)
 if(!room.open)room.showModal()
 $('#exit').onclick=()=>room.close()
 $('#rc').onclick=()=>room.close()
 $('#another').onclick=()=>openRoom((id+1)%5,null,origin)
 $('#pause').onclick=()=>{
  const held=room.classList.toggle('paused')
  $('#pause').textContent=held?'Resume':'Pause';$('#pause').setAttribute('aria-pressed',held)
 }
 $('#speed').onchange=e=>room.classList.toggle('slow',e.target.value==='Slow')
 $('#next').onclick=()=>{if(step===4)proof();else go(step+1)}
 $('#back').onclick=()=>go(mode==='step'?step-1:step)
 $('#break').onclick=()=>{if(mode==='broken')go(step);else {mode='broken';branch='';paint()}}
 $('[data-fail]').onclick=()=>{mode='broken';branch='';paint();$('#break').focus({preventScroll:true})}
 $('#proof').onclick=proof
 $('[data-return]').onclick=()=>{go(step);$('#proof').focus({preventScroll:true})}
 $('#replay').onclick=()=>{room.classList.remove('paused');motionControls();$('#pause').setAttribute('aria-pressed','false');paint()}
 room.querySelectorAll('[data-step]').forEach((b,n)=>b.onclick=()=>go(n))
 $('.responses').onclick=e=>{
  const choice=e.target.closest('[data-choice]')?.dataset.choice
  if(!choice)return
  if(id===2&&mode==='broken'){
   branch=choice
   if(branch!=='Edit')mode='fixed'
  }else if(choice==='Fetch original'){mode='fixed';branch='fetch'}
  else if(choice==='Continue'){go(id===3?3:story.retry);$('#next').focus({preventScroll:true});return}
  else if(choice==='Return to step'){go(step);$('#replay').focus({preventScroll:true});return}
  else{mode='fixed';branch=''}
  paint();$('.responses button')?.focus({preventScroll:true})
 }
 motionControls()
 paint()
 $('#exit').focus({preventScroll:true})
}
function go(n){step=Math.max(0,Math.min(4,n));mode='step';branch='';paint()}
function proof(){
 mode='proof';paint()
 $('#proofPanel h3').focus({preventScroll:true})
 $('.rbody').scrollTop=$('#proofPanel').offsetTop-$('.rbody').offsetTop
}
const repaired=[
 'The filing is back. I can check the match again, but the applicant still decides.',
 'The work order is back. It confirms Friday, so the date can be included again.',
 '',
 'Only the missing pieces resume. Keep the phone copy until the checksum matches.',
 'The original wording is back. Compare the scores, then check the errors.'
]
function paint(){
 const broken=mode==='broken',fixed=mode==='fixed',proof=mode==='proof'
 room.dataset.state=mode
 $('#count').textContent='Step '+(step+1)+' of 5'
 room.querySelectorAll('[data-step]').forEach((b,n)=>b.setAttribute('aria-current',n===step?'step':'false'))
 $('#proofPanel').hidden=!proof
 $('#screen').hidden=proof
 $('.transport').hidden=proof
 $('.tools').hidden=proof
 $('.rail').hidden=proof
 $('#back').disabled=!step&&mode==='step'
 $('#next').textContent=step===4?'Proof':'Next'
 $('#proof').hidden=step===4
 $('.tools').classList.toggle('last',step===4)
 $('#break').textContent=broken?'Undo break':'Break it'
 let title=story.names[step],text=story.lines[step],buttons=[]
 if(broken){
  title=p.fault;text=p.blocked;buttons=[p.repair]
  if(id===2){
   buttons=branch==='Edit'?['Draft only','Report only','Stop']:['Approve','Edit','Stop']
   if(branch==='Edit')text='Keep the work already done. What should replace the submit action?'
  }
 }else if(fixed){
  title='Back on track';text=p.repaired||repaired[id];buttons=['Continue']
  if(id===2){
   title=branch==='Stop'?'Task stopped':branch==='Approve'?'Simulated approval':'Plan updated'
   text=branch==='Stop'?'The task ended. Nothing was submitted.':branch==='Approve'?'Only the simulation recorded approval. Nothing was sent.':branch+'. The earlier checks stay in place. Nothing was submitted.'
   buttons=['Return to step']
  }
  if(branch==='fetch'){title='Original retrieved';text='The demo original returns at full quality. The phone copy stays in place.';buttons=['Return to step']}
 }else if(id===3&&step===4)buttons=['Fetch original']
 $('#narration').innerHTML=`<h3>${title}</h3><p>${text}</p>`
 $('#scene').innerHTML=diagram(story,id,step,mode,branch)
 $('.responses').innerHTML=buttons.map(v=>`<button data-choice="${v}">${v}</button>`).join('')
 $('.rbody').scrollTop=0
}
