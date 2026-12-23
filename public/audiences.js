import {systems,archive} from './data.js'
import {stories} from './stories.js'

// Only the explanations vary. Keep the same steps, proof assets and demo actions.
const original=systems.map(p=>({...p}))
const baseStories=stories.map(s=>({...s}))
const originalLab=archive.map(p=>({...p}))
export const profiles={
 plain:{
  label:'Everyday language',
  intro:'My projects help people find jobs, check answers against documents and keep their files safe. You can even try breaking them to see what happens.',
  about:'I want people to understand why a tool made a suggestion and know when they need to make the final decision.',
  facts:['Finding answers','Checking sources','Protecting files','Human decisions'],
  questions:[7,8,10,2,6],
  lab:['I tried out a voice assistant for booking appointments using simulated calls. I checked for answers it couldn’t support and risks to private information.','I turned more than 38,000 accident records into three dashboards so people can explore patterns in aviation safety.'],
  tours:[
   'ElevateU helps students decide which jobs are worth applying for.',
   'CrestMind shows you the document behind an answer about a property.',
   'In this HoloDesk simulation, you decide what the laptop can send.',
   'Sangraha keeps your phone copy safe if an upload stops halfway.',
   'ResumeDetect shows how a detector can misread someone’s résumé.'
  ]
 },
 hiring:{
  label:'Hiring overview',
  intro:'I’m a UNT computer science graduate looking for full-time applied AI and software roles. I led AI work on a sponsored capstone and built personal projects from idea to prototype.',
  about:'I worked with stakeholders on a sponsored capstone, led a five-person research project and built tools independently. I’m looking for a team where I can stay close to the people using the product.',
  facts:['Student AI lead','Solo projects','Team research','Software delivery'],
  questions:[5,2,4,13,6],
  lab:['For a technical assessment, I simulated scheduling calls and checked the voice agent for privacy risks and unsupported answers.','I built a data pipeline and three Power BI dashboards to explore more than 38,000 aviation accident records.'],
  tours:[
   'Satish is building ElevateU solo, with applicants in control of submission.',
   'Satish led the student AI work on a capstone sponsored by Woodcrest Capital.',
   'HoloDesk shows how Satish designed approval checks for a personal assistant.',
   'In Sangraha, Satish designed recovery for interrupted uploads.',
   'Satish led a five-person research team testing résumé detectors.'
  ]
 },
 technical:{
  label:'Technical walkthrough',
  intro:'I build RAG pipelines, agents and evaluation tools, from FastAPI services to full-stack AI products people can trust.',
  about:'I like turning a messy workflow into a service, then testing where it needs a human decision. My projects explore retrieval quality, resilient uploads and agent permissions.',
  facts:['RAG and agents','FastAPI and pgvector','GCP and Azure','Evaluation and guardrails'],
  questions:[0,1,11,9,13],
  lab:originalLab.map(p=>p.problem),
  tours:[
   'ElevateU joins employer postings to labor filings before form prefill.',
   'CrestMind combines keyword and vector retrieval with claim-level citations.',
   'HoloDesk simulates a single-command agent with an explicit approval step.',
   'Sangraha combines resumable chunks with whole-file checksum verification.',
   'ResumeDetect compares model accuracy, macro F one and paraphrase robustness.'
  ]
 }
}
const plain=[
 {signal:'A past sponsorship filing is a clue. The student decides whether to apply.',
  proof:['I’m building ElevateU to compare job listings with more than 500,000 government records. A previous filing can’t promise a future sponsorship.','The tool can prepare a résumé and fill in parts of a form. The applicant reviews it and chooses whether to send it.'],
  trade:'Looking for a reliable source can leave out some good jobs. It also makes it easier to explain why a job made the list.'},
 {signal:'Our student team worked on a project covering 363 properties. You can check where each answer came from.',
  proof:['Woodcrest Capital sponsored our university project. I led the AI work on the student team.','We built a way to look up property records by words and meaning. Staff can follow an answer back to the document that supports it.'],
  trade:'More documents can mean more conflicting details. Checking each source helps us spot a missing date.'},
 {signal:'The assistant checks its work and waits for permission before it sends anything.',
  proof:['I designed this personal assistant to handle one task at a time, with a spending limit. The steps here are a simulation. No device or account is connected.'],
  trade:'One task at a time can be slower. It also makes it easier to see exactly what you’re approving.'},
 {signal:'If a connection drops, only the missing pieces need to travel again.',
  proof:['The demo uses abstract tiles. It shows how the phone keeps the original until the saved copy passes a check.','Small previews help you browse. You can ask for the full-quality original separately.'],
  trade:'A preview can look fine while part of the file is missing. Checking the whole file takes longer but helps protect the only copy.',
  blocked:'The connection dropped. The saved pieces are safe, and the phone keeps the original.',
  repaired:'The connection is back. Only the missing pieces need to go again.'},
 {problem:'Can a tool tell whether a résumé was written by a person, edited with AI or created entirely by AI?',
  signal:'Our five-person team studied 454 résumés. Changing the wording fooled some detectors.',
  proof:['I led a team of five. We compared three ways of spotting AI writing using 454 résumés.','After rewording, one detector missed 31 of 216 AI examples, up from 3. Another missed none in that test.'],
  trade:'A mistake could cost a real person an interview. Someone should review the evidence before acting.',
  blocked:'One detector missed more AI examples after the wording changed. Another stayed steady in this test.'}
]
const hiring=[
 {problem:'I’m building a job search platform for international students, from collecting listings to preparing application materials.',
  signal:'I matched job postings against 500K+ labor records and kept submission with the applicant.',
  what:'Satish is building ElevateU independently to help students assess job fit before preparing an application.',
  why:'A student can spend hours tailoring an application before discovering a requirement that rules them out.',
  notice:['I linked public filings to employers.','I made the reason for each rejection visible.','I left the final submission with the applicant.'],
  lines:['I brought together listings from employer sites and hiring platforms so students can start in one place.','I matched employers to past filings and made the uncertainty clear. Past sponsorship is no guarantee.','I designed filters that explain why a role is unsuitable, such as a closed listing or a degree requirement.','I connected the shortlist to application preparation so a student can review a draft and its sources together.','I kept the final decision with the applicant, even when a form is ready to send.'],
  blocked:'Without a filing, I can’t justify this match. The applicant sees why the kit is on hold.',
  repaired:'With the record restored, the student can review the recommendation and decide.',
  proof:['I’m building the product solo. I connected Greenhouse, Lever and Ashby listings with more than 500,000 Department of Labor records.','I built résumé feedback and form preparation into the workflow. The applicant reviews and submits.']},
 {problem:'I led AI work on a UNT capstone team building document search for property staff. Woodcrest Capital sponsored the project.',
  signal:'The project covered 363 properties. I worked with stakeholders on evaluation targets and traceable answers.',
  what:'As student AI lead, Satish worked with the capstone team to turn property questions into answers that staff can verify.',
  why:'Property staff need to know which details they can act on and which still need a source.',
  notice:['The team worked from a property question.','I focused on retrieval and source checks.','The team can show a verified repair even when the deadline is missing.'],
  lines:['Our team started with a practical staff question. What needs fixing, and when is it due?','I worked on the search that brings leases, inspections and maintenance notes together for that property.','I combined two search approaches so staff could find records even when the wording differed.','Our team tied the proposed repair and deadline to documents the property team could review.','I focused on checking the evidence for each detail separately. Staff can trace Friday back to the work order.'],
  blocked:'The team can still report the repair. I would withhold the deadline until staff supply a work order.',
  repaired:'The work order supports Friday. Staff can now verify both the repair and the date.',
  proof:['I led the AI work on the student team. Woodcrest Capital was our capstone sponsor. We delivered a search workflow with citations.','The team set evaluation targets of 90% for document classification and 95% for property association. We did not report these as achieved results.'],
  trade:'Staff need a way to act on confirmed details while they follow up on missing evidence.'},
 {problem:'I designed a personal assistant that takes a task from a phone, checks its work and asks before risky actions.',
  signal:'I limited it to one command at a time. This walkthrough uses a simulation with no connected devices.',
  what:'HoloDesk shows how Satish designed a personal assistant around clear permissions. All actions here are simulated.',
  why:'I wanted to delegate routine work while keeping control of anything that could be sent.',
  notice:['I limited how much work can run at once.','The assistant checks its own draft.','The user can change or stop a risky request.'],
  lines:['I designed a phone request that makes the expected outcome clear. In this simulation, it’s a job list.','I limited the assistant to one active task so the owner can follow the plan.','I added a screen check to confirm where the draft belongs before an action.','I included a second check after typing to verify the result.','I designed the report to separate finished work from decisions that still need approval.'],
  blocked:'I designed a hard stop here. The owner can approve, edit or cancel this simulated request.',
  proof:['I designed the plan, action, verification and reporting loop for a personal project. It has a cost cap and one active command.','This storyboard demonstrates the approval path in isolation. Voice and gesture are design directions.']},
 {problem:'I designed a private storage system to recover interrupted phone uploads without risking the original.',
  signal:'I separated browsing previews from the safety check that allows removal.',
  what:'Satish designed Sangraha to protect a phone original during a slow or interrupted upload.',
  why:'Losing the only copy of a file is a much bigger risk than waiting a little longer for verification.',
  notice:['I made progress recoverable.','Interrupted transfers reuse saved work.','I required full verification before cleanup.'],
  lines:['I split the transfer into smaller pieces while retaining the phone original.','I designed the transfer to work in small steps on a slow connection.','I saved progress for each confirmed piece so an interruption doesn’t waste completed work.','I added a final check of the whole file before enabling cleanup.','I left the removal decision with the owner and kept a way to retrieve the full-quality file.'],
  blocked:'I designed recovery so the user keeps the phone copy and the progress already made.',
  repaired:'The transfer recovers without resending completed pieces. Removal still requires a full check.',
  proof:['I built upload recovery, file verification and original-quality retrieval into a private system.','Only the abstract storyboard and demo diagram are shown here.']},
 {problem:'I led a five-person research team investigating how reliably models identify AI-written résumés.',
  signal:'I fine-tuned two models and tested unfamiliar generators on a project with 454 résumés.',
  what:'Satish led a five-person course project comparing three detectors and investigating when their predictions fail.',
  why:'A high overall score can hide errors that affect applicants. We wanted to understand those mistakes.',
  notice:['We compared three approaches.','I tested unfamiliar generators.','Our results show why a hiring decision needs human review.'],
  lines:['Our team defined three categories of résumé authorship. The sample here is fictional.','I fine-tuned two language models and compared them with a simpler baseline using our shared tests.','We looked beyond the top score. These illustrative bars show how a model can favor one category.','I tested unfamiliar generators. A recurring error was calling fully generated text AI-edited.','We documented where the models failed and why a person should review any flag.'],
  blocked:'Our tests exposed a reliability gap. Rewording increased misses for one model from 3 to 31 in 216 AI examples.',
  repaired:'Restoring the wording lets a reviewer compare the predictions and investigate the errors.',
  proof:['I led the five-person team, fine-tuned two transformers and ran the cross-generator experiment. We shared the evaluation code.','Across our 454-résumé corpus, RoBERTa led on three-class accuracy at 95.16%. The simpler baseline scored better when all three groups had equal weight.'],
  trade:'Model choice depends on which mistakes matter. A hiring team needs to understand those errors before using a score.'}
]
const technical=[
 {problem:'How can employer filings inform job ranking while keeping application submission under human control?',
  signal:'500K+ LCA records, employer matching, hybrid pgvector retrieval and Playwright form prefill.',
  what:'ElevateU joins Department of Labor filings to employer postings and uses retrieval to support application preparation.',
  why:'A filing is historical evidence. It cannot establish sponsorship for a specific open role.',
  notice:['Employer identity connects the datasets.','Source and degree checks filter candidates.','Playwright prefill stops before submission.'],
  lines:['Collect employer listings from Greenhouse, Lever and Ashby and retain the posting source.','Match the employer to historical Labor Condition Applications. Treat past filings as a signal with uncertain predictive value.','Filter closed listings, indirect sources and incompatible degree requirements before preparing a kit.','Use hybrid pgvector retrieval for résumé feedback. Assemble the résumé, letter and sourced answers.','Playwright can prefill Greenhouse and Lever forms. Submission requires applicant review and action.'],
  blocked:'The employer join has no supporting filing. Block this recommendation until the source is restored.',
  repaired:'The employer match can be evaluated again. The submission boundary remains unchanged.'},
 {problem:'How do you ground answers in leases, inspections and work orders across 363 properties?',
  signal:'FastAPI on Cloud Run, LangGraph, hybrid retrieval with pgvector and generation on Vertex AI.',
  what:'CrestMind AI combines keyword and vector retrieval in a LangGraph workflow and checks citations for individual claims.',
  why:'A relevant passage can support the repair without supporting a due date. We needed to check both.',
  notice:['FastAPI exposes the workflow.','Supabase and pgvector support retrieval.','Removing a source invalidates only the unsupported claim.'],
  lines:['A property question requests two claims. Identify the maintenance issue and its deadline.','Retrieve candidate passages from the lease, inspection and maintenance records for the property.','LangGraph coordinates lexical and vector search. Merge passages that match exact terms or semantic meaning.','Generate a grounded answer with Vertex AI using the retrieved passages as context.','Validate the repair against the inspection and the deadline against the work order. Each claim needs its own citation.'],
  blocked:'The deadline has lost its supporting passage. Retain the cited repair and withhold the date.',
  repaired:'The restored work order supports Friday. Both claims now have a citation.'},
 {problem:'How can a remote agent verify desktop actions and enforce approval boundaries?',
  signal:'Serialized commands, a cost cap and screen verification. This is an isolated storyboard.',
  what:'HoloDesk models a plan, act, verify and report loop with one active command and a cost cap.',
  why:'A successful click alone cannot establish that the intended change occurred or that a submission was authorized.',
  notice:['One command limits concurrency.','Screen inspection verifies the target and result.','Submission requires explicit approval.'],
  lines:['A simulated phone command specifies the task and target output. No device is connected.','Plan the search, draft and verification sequence under a single active command.','Inspect the simulated screen to locate the target field before acting.','Enter the draft, then read the screen again to verify the resulting state.','Report completed checks and pending decisions separately. A submission request requires explicit authorization.'],
  blocked:'The simulated plan reached a privileged action. Suspend execution pending explicit authorization.'},
 {problem:'How do you resume interrupted transfers and verify the original before permitting local removal?',
  signal:'Chunk-level recovery, complete-file checksums and separate preview and original retrieval.',
  what:'Sangraha tracks verified chunks for recovery and checks the complete file before allowing removal.',
  why:'Confirming a preview or partial transfer cannot establish the integrity of a full-quality original.',
  notice:['Transfer progress is tracked per chunk.','Retries skip verified chunks.','Whole-file verification gates removal.'],
  lines:['Partition the demo file into chunks and retain the source until verification completes.','Transfer each chunk independently so a slow link can make incremental progress.','Persist verified progress. On reconnect, resume only chunks that remain unconfirmed.','Compare the assembled file’s checksum with the original. A mismatch keeps removal disabled.','Once verification passes, enable optional local removal. Original retrieval remains distinct from preview loading.'],
  blocked:'The transfer is incomplete. Preserve confirmed chunks and keep removal disabled until the file passes verification.',
  repaired:'Resume only the missing chunks. A complete-file checksum is still required.'},
 {problem:'How do classifier errors shift under unseen generators, paraphrasing and class imbalance?',
  signal:'454 résumés. RoBERTa achieved 95.16% three-class accuracy but trailed TF-IDF + XGBoost on macro F1.',
  what:'ResumeDetect compares a TF-IDF and XGBoost baseline with two fine-tuned transformers under distribution shifts.',
  why:'Binary separation can look strong while a three-class model confuses AI-edited and fully generated examples.',
  notice:['Three models share a test case.','Macro F1 gives each class equal weight.','Paraphrasing increased misses for DistilBERT.'],
  lines:['The synthetic sample represents one input in a three-class task. Labels are authentic, AI-enhanced and fully generated.','Compare TF-IDF plus XGBoost against fine-tuned DistilBERT and RoBERTa on the same text.','These illustrative class scores favor AI-enhanced. Compare aggregate performance using accuracy and macro F1.','Read the confusion matrix by actual row and predicted column. The fully generated example was classified as enhanced.','A false positive flags a human writer. This is distinct from missing an AI sample, and both need error analysis.'],
  blocked:'After paraphrasing, DistilBERT misses rose from 3 to 31 of 216. RoBERTa stayed at zero on this test.',
  repaired:'Restore the original input to compare class predictions before and after the perturbation.'}
]
const variants={plain,hiring,technical}
export function explain(audience){
 const profile=profiles[audience]
 variants[audience].forEach(({what,why,notice,lines,...project},i)=>{
  const base=baseStories[i]
  Object.assign(stories[i],base,{what:what||base.what,why:why||base.why,notice:notice||base.notice,lines:lines||base.lines})
  Object.assign(systems[i],original[i],{repaired:null},project)
 })
 archive.forEach((p,i)=>p.problem=profile.lab[i])
 return profile
}
