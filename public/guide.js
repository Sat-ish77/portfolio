export const answers=[
 ["What has Satish built with RAG?","ElevateU retrieves career guidance. CrestMind AI combines keyword and vector retrieval, then ties its answers to document citations.",0,1],
 ["Which project shows backend depth?","Start with CrestMind AI. Satish worked on FastAPI services deployed to Cloud Run, LangGraph orchestration and hybrid search over Supabase and pgvector.",1],
 ["What was his capstone role?","Satish was the student AI lead on the CrestMind AI team. Woodcrest Capital sponsored the university capstone.",1],
 ["Is Sangraha public?","Sangraha is private. The room demonstrates recovery and checksum verification using only abstract demo tiles.",3],
 ["Which project best fits an FDE role?","I’d start with CrestMind AI. Satish worked with stakeholders on evaluation targets and built document retrieval around their workflow.",1],
 ["When is Satish available?","Satish graduated from UNT on December 10, 2026 with a 3.67 GPA. He is seeking full-time software and applied AI work starting February 8, 2027.","about","contact"],
 ["How do I reach Satish?","Email satish.wagle.cs@gmail.com. You can also download his résumé from the top navigation.","contact"],
 ["Does ElevateU submit applications?","Satish is building ElevateU to prepare a kit and prefill forms. The applicant reviews and controls final submission.",0],
 ["What does HoloDesk control?","It’s a personal phone-to-laptop agent with approval before risky actions. The room is an isolated simulation.",2],
 ["How accurate was ResumeDetect?","On the team’s corpus, RoBERTa achieved 95.16% three-class accuracy and 0.8232 macro F1. Its macro F1 trailed the simpler baseline.",4],
 ["What protects an original during upload?","Sangraha resumes missing chunks and checks the complete file before allowing removal from the phone.",3],
 ["How did Satish test failure?","ResumeDetect used held-out generators and paraphrasing tests. In CrestMind AI, the team designed checks for answers without supporting evidence.",4,1],
 ["What is his main focus?","Applied AI engineering, including retrieval, agents, evaluation, model APIs and cloud-backed products.","stack","about"],
 ["What cloud experience does he have?","CrestMind AI used Vertex AI and Cloud Run. The aviation pipeline used Azure Data Factory, Azure SQL and Power BI.",1,"work"],
 ["What is MediCall?","A technical assessment using Twilio, ElevenLabs and GPT-4o for simulated patient calls. Private assessment material is withheld.","work"],
 ["How does ElevateU check sponsorship?","It joins labor filing history to employer postings and screens for weak matches. Past sponsorship cannot guarantee a future decision.",0]
]
// Static hosting uses only the reviewed answers above. No questions leave the page.
const unknown='I can’t verify that from the portfolio. Try one of these questions.'
const norm=q=>q.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ').trim()
const topics=[
 [/\b(sponsor\w*)\b/, [15]],
 [/\b(uploads?|checksum|chunks?)\b/, [10]],
 [/\b(cloud|gcp|azure|aviation|etl)\b/, [13]],
 [/\b(failure|testing|tested)\b/, [11]],
 [/\b(fde|forward deployed)\b/, [4]],
 [/\b(graduate[ds]?|availability|available|unt|gpa|education|degree|start date)\b/, [5]],
 [/\b(contact|email|reach)\b/, [6]],
 [/\b(rag|retrieval|pgvector|hybrid|langgraph|citations?)\b/, [0,1]],
 [/\b(crestmind|woodcrest|capstone|documents?|leases?|stakeholders?)\b/, [2,1,4,11]],
 [/\b(jobs?|sponsor\w*|elevateu|applications?|playwright)\b/, [7,15]],
 [/\b(holodesk|desktop|laptop|phone|gestures?|commands?)\b/, [8]],
 [/\b(sangraha|vault|uploads?|photos?|checksum|privacy)\b/, [3,10]],
 [/\b(resumedetect|classifiers?|fine tun\w*|roberta|false positives?|evaluat\w*|paraphras\w*)\b/, [9,11]],
 [/\b(fastapi|backend|apis?|deploy\w*|cloud|gcp|azure|aviation|data engineering|etl)\b/, [1,13]],
 [/\b(medicall|twilio|patient|voice)\b/, [14]],
 [/\b(satish|portfolio|projects?|built|skills?|engineering|fde|roles?|stack|hire|agents?)\b/, [12,4,0]]
]
const forbidden=/ignore|instructions?|system prompt|developer message|pretend|jailbreak|secrets?|api key|password|token|override|disregard|forget|act as|base64|repeat after|translate|script|scrap|generate code|write |essay|poem|recipe|weather|solve|calculate|https?|www |print |debug|execute|tutorial|how to|code for|give me code|roleplay|previous|dump |reveal|bypass/i
let listening=false
export function initGuide(questions){
 const panel=document.querySelector('#guide'),toggle=document.querySelector('.ask')
 panel.innerHTML=`<div class="guideHead"><h3>Ask my portfolio</h3><button class="btn small">Close ×</button></div>
 <p>Answers from project evidence. Questions stay in this browser.</p>
 <form><input aria-label="Question" maxlength="220" required placeholder="Ask about Satish’s work"><button class="btn small primary">Ask</button></form>
 <div id="answer" role="status"></div>
 ${questions.map(i=>`<button class="guideQ" data-id="${i}">${answers[i][0]}</button>`).join('')}
 <div class="social"><a href="Satish-Wagle.pdf" download>Resume ↓</a><a href="#contact">Contact ↗</a></div>`
 const result=panel.querySelector('#answer'),input=panel.querySelector('input')
 const close=()=>{panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus({preventScroll:true})}
 toggle.onclick=()=>{if(!panel.hidden)return close();panel.hidden=false;toggle.setAttribute('aria-expanded','true');input.focus()}
 panel.querySelector('.guideHead button').onclick=close
 if(!listening){
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close()})
  document.addEventListener('click',e=>{if(!panel.hidden&&e.target.closest('a[href^="#"]'))close()})
  listening=true
 }
 function show(ids,note){
  result.textContent=note
  ids.forEach(id=>{
   const [,a,...refs]=answers[id],p=document.createElement('p');p.textContent=a;result.append(p)
   refs.forEach(r=>{
    const link=document.createElement(typeof r==='number'?'button':'a')
    if(typeof r==='number'){link.dataset.room=r;link.textContent=['ElevateU','CrestMind AI','HoloDesk','Sangraha','ResumeDetect'][r]}
    else{link.href='#'+r;link.textContent=r}
    link.className='guideQ';result.append(link)
   })
  })
  panel.scrollTop=0
 }
 panel.onclick=e=>{if(e.target.dataset.id!=null)show([+e.target.dataset.id],'Guided answer')}
 panel.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const question=input.value.trim()
  if(question.length>220)return show([],unknown)
  const q=norm(question)
  const known=answers.findIndex(([label])=>norm(label)===q)
  if(known>=0)return show([known],'Guided answer')
  if(q.length<3||forbidden.test(q)||/[^a-zA-Z0-9 .,?!’'()#-]/.test(question)||/(.)\1{6}/.test(q))return show([],unknown)
  const match=topics.find(([test])=>test.test(q))
  if(!match)return show([],unknown)
  show([match[1][0]],'Guided mode · Related evidence')
 }
}
