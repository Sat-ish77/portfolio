const root=document.documentElement, dialog=document.querySelector('#preferences')
const form=dialog.querySelector('form'),fields=form.elements,skip=document.querySelector('#skipSettings')
const button=document.querySelector('#personalize')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const contrast=matchMedia('(forced-colors: active), (prefers-contrast: more)')
const key='sw.view.v1'
const defaults={audience:'plain',theme:'immersive',reduce:false}
const supported=(name,value)=>[...fields[name]].some(input=>input.value===value)
function read(){
 try{
  const data=JSON.parse(localStorage.getItem(key))
  if(data&&supported('audience',data.audience)&&supported('theme',data.theme)&&typeof data.reduce==='boolean')return data
 }catch{}
}
export let view=read()||defaults
export const calm=new EventTarget()
function explainDisplay(){
 const theme=fields.theme.value
 dialog.dataset.preview=theme
 document.querySelector('#displayNote').textContent=fields.reduce.disabled?'Motion is off to match your device settings.':
  theme!=='immersive'?'Still diagrams and a plain background.':
  fields.reduce.checked?'No motion or animated intro.':'Animated intro, moving stars and a glowing orb.'
}
form.onchange=explainDisplay
function syncDisplay(){
 const quiet=reduced.matches||contrast.matches
 fields.reduce.checked=quiet||view.reduce
 fields.reduce.disabled=quiet
 fields.reduce.parentNode.title=quiet?'Enabled by your device settings':''
 root.dataset.theme=view.theme
 root.dataset.audience=view.audience
 root.classList.toggle('minimal',view.theme!=='immersive')
 root.classList.toggle('still',quiet||view.reduce)
 document.querySelector('meta[name=theme-color]').content=view.theme==='light'?'#faf9f5':'#090c0e'
 const next=quiet||view.reduce||view.theme!=='immersive'
 if(calm.matches!==next){calm.matches=next;calm.dispatchEvent(new Event('change'))}
}
for(const query of [reduced,contrast])query.addEventListener('change',()=>{
 const pending=fields.reduce.checked,forced=fields.reduce.disabled
 syncDisplay()
 if(!forced&&!fields.reduce.disabled&&dialog.open)fields.reduce.checked=pending
 if(dialog.open)explainDisplay()
})
function choose(first){
 fields.audience.value=view.audience
 fields.theme.value=view.theme
 syncDisplay()
 explainDisplay()
 skip.textContent=first?'Skip personalization':'Cancel'
 form.querySelector('[type=submit]').firstChild.textContent=first?'Enter portfolio ':'Save changes '
 dialog.showModal()
 dialog.scrollTop=0
 return new Promise(resolve=>{
  function finish(apply){
   if(apply){
    view={theme:fields.theme.value,audience:fields.audience.value,reduce:fields.reduce.disabled?view.reduce:fields.reduce.checked}
    try{localStorage.setItem(key,JSON.stringify(view))}catch{}
    syncDisplay()
   }
   dialog.close()
   resolve(apply)
  }
  form.onsubmit=e=>{e.preventDefault();finish(true)}
  skip.onclick=()=>finish(false)
  dialog.oncancel=e=>{e.preventDefault();finish(false)}
 })
}
export async function welcome(){
 // A saved preference preselects the controls on every new visit.
 // Same-page navigation and returning from another app leave the reader alone.
 await choose(true)
 root.classList.remove('pending')
 if(location.hash||calm.matches)document.querySelector('.arrival').hidden=true
 window.addEventListener('pageshow',async event=>{
  if(!event.persisted||dialog.open)return
  view=read()||view
  await choose(true)
  document.dispatchEvent(new Event('personalized'))
 })
 button.onclick=async()=>{
  document.querySelector('#guide').hidden=true
  document.querySelector('.ask').setAttribute('aria-expanded','false')
  if(await choose(false))document.dispatchEvent(new Event('personalized'))
  button.focus({preventScroll:true})
 }
}
