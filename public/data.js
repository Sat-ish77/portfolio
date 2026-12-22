// @ts-check
/** @typedef {{name:string,color:string,role:string,status:string,problem:string,signal:string,terms:string,fault:string,blocked:string,repair:string,proof:string[],trade:string,source:string}} System */
/** @type {System[]} */
export const systems=[
{
 name:"ElevateU",color:"#61f3d2",role:"Solo builder",status:"Building",
 problem:"International students need to know which jobs are worth an application before spending hours on one.",
 signal:"500K+ labor records joined to job listings. A person controls submission.",
 terms:"jobs sponsorship sponsor h1b applications approval employer ats internship career job search visa opt matching",

 fault:"Remove the evidence",blocked:"Not enough proof. Do not apply yet.",repair:"Restore evidence",
 proof:["I join 500K+ Department of Labor LCA records to Greenhouse, Lever and Ashby listings. Past filings are a signal, never a guarantee.","A hybrid pgvector career assistant supports résumé feedback. Playwright can prefill forms on Greenhouse and Lever. Review and submission stay with the applicant."],
 trade:"Requiring a direct source can exclude good jobs. It also gives the applicant a reason to trust each remaining listing.",
 source:"Résumé · ElevateU / prototype design reference"
},
{
 name:"CrestMind AI",color:"#a9bfff",role:"Student AI lead · Capstone team",status:"Industry-sponsored capstone",
 problem:"A property team needs answers it can trace back to leases, inspections and maintenance records.",
 signal:"The capstone covered 363 properties. Each answer points back to its sources.",
 terms:"documents question answers citations vector search lease retrieval hybrid property grounding client woodcrest capstone hallucinations sources",

 fault:"Weaken the evidence",blocked:"The inspection supports the repair. The date is unsupported. Please supply a current work order.",repair:"Restore work order",
 proof:["Woodcrest Capital sponsored our industry capstone. I led the AI work on the student team. We built FastAPI services on Cloud Run and a Next.js frontend on Vercel.","LangGraph coordinated hybrid search over Supabase and pgvector with generation on Vertex AI. Our evaluation targets were 90% document classification and 95% property association. These are targets, not measured results."],
 trade:"More passages improve recall but can introduce conflicts. A citation check can stop a fluent answer from hiding a missing source.",
 source:"Capstone architecture and poster · Résumé"
},
{
 name:"HoloDesk",color:"#ffb071",role:"Solo builder",status:"Personal system · Simulation",
 problem:"I want to give my laptop a task from my phone and still decide what it can send or change.",
 signal:"One command at a time, with a verification step and a stop before risky actions.",
 terms:"remote laptop phone control voice gesture agent desktop planning personal computer status approval safety permissions",

 fault:"Make it risky",blocked:"Submit requested. Execution frozen. Your decision is required.",repair:"Edit",
 proof:["My personal system plans, acts, checks the result and reports back. A cost cap and one active command limit its autonomy.","This is a storyboard simulation. Remote is the main path. Voice and gesture are design directions. No device or account is connected."],
 trade:"A single active command reduces throughput but makes it clear which action a person is authorizing.",
 source:"HoloDesk simulation spec and storyboard · No live access"
},
{
 name:"Sangraha",color:"#ffd572",role:"Solo builder",status:"Private system · Demo data only",
 problem:"An interrupted upload should never cost someone the only original on their phone.",
 signal:"Resume missing chunks and verify the whole file before removal.",
 terms:"photo photos vault privacy private upload video storage checksum chunks backup slow network interruption delete recovery",

 fault:"Drop connection",blocked:"Do not delete yet. Verified chunks are locked. Only the missing pieces are waiting.",repair:"Reconnect",
 proof:["Chunked uploads resume after interruption. A complete-file checksum gates removal. Browsing uses previews and video poster frames, with original-quality fetch-back.","Category views and a user-controlled post builder keep selection in human hands. This demonstration contains only abstract tiles."],
 trade:"Extra verification costs time and temporary space. A fast preview alone cannot guarantee the original is intact.",
 source:"Private system · Approved demo diagram and storyboard"
},
{
 name:"ResumeDetect",color:"#ffa7c5",role:"Project lead · Five-person CSCE 4201 team",status:"Course research",
 problem:"Can a small classifier distinguish an AI rewrite from an original when the generator or wording changes?",
 signal:"We tested 454 résumés. Rewording the same text fooled some models more than others.",
 terms:"resume classifier detection research evaluation generator classification paraphrase transformers false positive machine learning fine tuning experiment",

 fault:"Paraphrase it",blocked:"DistilBERT missed more AI examples after paraphrasing. RoBERTa held steady here. A false positive can unfairly exclude a real applicant.",repair:"Restore wording",
 proof:["Our corpus contained 238 authentic, 36 fully generated and 180 AI-enhanced résumés. I led the project, fine-tuned both transformers, ran the cross-generator experiment and worked on the shared evaluation harness.","Three-class accuracy and macro F1 were 90.8% and 0.902 for TF-IDF + XGBoost, versus 95.16% and 0.8232 for RoBERTa. On unfamiliar generators, strong binary separation hid a recurring error. Fully generated text was often labeled enhanced.","After paraphrasing, AI examples mistaken for authentic rose from 3 to 31 out of 216 for DistilBERT. RoBERTa stayed at zero on that test. This measures misses, separate from the false-positive risk to human writers."],
 trade:"The smallest class has only 36 examples. High accuracy can conceal poor minority-class recall. A detector score is evidence for review, not proof about a person.",
 source:"CSCE 4201 final presentation · Verified results summary"
}]
export const archive=[
 {name:"MediCall",role:"Technical assessment",problem:"I simulated patient scheduling calls with Twilio, ElevenLabs and GPT-4o. Testing highlighted the need to protect private data and check unsupported replies.",signal:"Assessment material withheld",terms:"voice agent phone speech twilio calls"},
 {name:"Aviation Safety Analytics",role:"Data engineering",problem:"An Azure ETL pipeline turns 38,000+ NTSB accident records into three Power BI dashboards for trend analysis.",signal:"Azure Data Factory · Azure SQL",terms:"aviation accident etl power bi analytics azure dashboards"}
]
export const stack={
 Languages:{Python:[0,4,5,6],SQL:[6]},
 "AI and retrieval":{RAG:[0,1],Agents:[1,2],"Hybrid retrieval":[0,1],LangChain:[0],LangGraph:[0,1],Embeddings:[1],pgvector:[0,1],"LLM evaluation":[1,5]},
 "Backend and data":{FastAPI:[0,1],PostgreSQL:[1],Supabase:[0,1],ETL:[6]},
 "Cloud and deployment":{"GCP Cloud Run":[1],"Vertex AI":[1],Azure:[6],Docker:[1],Vercel:[1],"Next.js":[1]},
 "Product and safety":{Playwright:[0],Verification:[0,1,3],"Human approval":[0,2],"Citation grounding":[1],"Privacy by design":[3],"Failure testing":[2,3,4,5]}
}
