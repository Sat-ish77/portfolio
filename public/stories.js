// Each caption explains one visible change. The demonstrations have no device adapters.
export const stories=[
{
 what:'ElevateU checks a job’s source, dates, degree requirements and sponsorship history before I spend time applying.',
 why:'International students can lose hours applying to roles they were never eligible for.',
 notice:['The company name links a job to past filings.','Each rejected match has a reason.','The applicant controls submission.'],
 names:['Collect jobs','Check sponsorship','Filter matches','Prepare the kit','Wait for approval'],
 lines:['Jobs come from employer websites and the hiring systems they use.','I match the company to its past sponsorship filings. A past filing is a clue, never a promise.','I set aside jobs that are closed, copied from elsewhere or require a degree I don’t have.','For the remaining job, I prepare a résumé, a letter and answers with source links.','The kit stops here. I review it and decide whether to submit.'],
 tiles:[
 [['building','Employer site'],['case','Hiring board'],['inbox','Job listings']],
 [['case','Job posting'],['building','Company'],['file','Past filings']],
 [['no','Closed'],['no','Master’s required'],['yes','Eligible role']],
 [['case','Eligible role'],['file','Résumé + letter'],['kit','Answers + links']],
 [['kit','Complete kit'],['lock','Waiting for me']]
 ],focus:[2,2,2,2,1],broken:[['building','Company'],['no','No filing found'],['lock','Kit blocked']],retry:1
},
{
 what:'CrestMind AI answers questions about property documents and shows where each answer came from.',
 why:'Our capstone team wanted property staff to be able to check an answer without rereading every file.',
 notice:['The search looks for both words and meanings.','Each claim has its own source.','Without a work order, the date stays blank.'],
 names:['Ask a question','Find documents','Combine results','Draft the answer','Check the sources'],
 lines:['Someone asks, “What needs fixing, and when is the repair due?”','The search finds a lease, an inspection report and a maintenance note for the property.','One search looks for exact words. Another looks for similar meanings. We combine the best matches.','Only the supported details go into the answer. The vent needs a repair by Friday.','The inspection confirms the repair. The maintenance note confirms Friday. You can check each claim separately.'],
 tiles:[
 [['question','What needs repair?'],['calendar','When is it due?']],
 [['file','Lease'],['search','Inspection'],['file','Maintenance']],
 [['search','Keywords'],['layers','Meaning'],['inbox','Best passages']],
 [['file','Evidence'],['pen','Fix the vent by Friday']],
 [['file','Vent repair · Inspection'],['calendar','Friday · Maintenance']]
 ],focus:[0,1,2,1,1],broken:[['yes','Vent confirmed'],['no','Work order missing'],['lock','Date withheld']],retry:3
},
{
 what:'HoloDesk lets me give my laptop a task from my phone while keeping risky decisions in my hands.',
 why:'I wanted to check progress away from my desk without giving an agent permission to submit things for me.',
 notice:['Only one command runs at a time.','A screen check confirms the result.','I can edit a risky instruction before anything happens.'],
 names:['Send a command','Make a plan','Inspect the screen','Check the action','Report back'],
 lines:['From my phone, I ask HoloDesk to prepare tomorrow’s job list.','It plans one task at a time. First find the jobs, then prepare the list and check it.','It looks at the laptop screen to find the right field before touching it.','It clicks the field, types the draft and reads the result back to check that it worked.','My phone gets a report. The agent waits for my decision before sending or submitting anything.'],
 tiles:[
 [['phone','Prepare my job list'],['screen','Laptop']],
 [['search','Find jobs'],['file','Make list'],['yes','Check list']],
 [['screen','Demo desktop'],['search','Draft field found']],
 [['cursor','Click'],['pen','Type'],['yes','Verify draft']],
 [['phone','12 roles checked'],['lock','3 need my decision']]
 ],focus:[0,1,1,2,1],broken:[['screen','Submit now?'],['lock','Action paused']],retry:3
},
{
 what:'Sangraha keeps the original on the phone until the vault verifies the entire file.',
 why:'I wanted an interrupted connection to cost a little time without risking the only copy of a photo.',
 notice:['Each chunk can travel separately.','A retry skips pieces already saved.','A preview alone never unlocks removal.'],
 names:['Split the file','Send pieces','Save progress','Check the file','Allow removal'],
 lines:['The phone splits one demo image into small pieces. The original stays on the phone.','Small pieces travel over the slow connection one at a time.','The vault locks each verified piece in place so it won’t need to travel again.','The vault compares the complete file’s checksum with the original. A match confirms the file arrived intact.','Only now is it safe to remove the phone copy. The choice is still yours.'],
 tiles:[
 [['phone','Original'],['tiles','Small pieces']],
 [['tiles','Chunks'],['cloud','Slow connection']],
 [['tiles','Received'],['lock','Pieces saved']],
 [['phone','Original'],['yes','Checksums match'],['cloud','Vault copy']],
 [['yes','File verified'],['phone','Safe to remove']]
 ],focus:[1,1,1,1,1],broken:[['lock','Saved pieces'],['no','Offline'],['phone','Keep original']],retry:2
},
{
 what:'ResumeDetect tests how well three models distinguish original, AI-edited and fully generated résumés.',
 why:'Our five-person research team wanted to know whether a detector still worked when the wording or the generator changed.',
 notice:['Three models read the same text.','Changing the wording changes some results.','An authentic résumé can be flagged by mistake.'],
 names:['Read a sample','Compare models','Read the scores','See a mistake','Review carefully'],
 lines:['Start with a made-up résumé line. “I built a script to check the data.”','One detector checks word patterns. Two others read words in context. All three see the same line.','The scores show how likely each category looks to a model. These bars illustrate the idea.','Each row shows the true category. Each column shows a prediction. Here a fully generated résumé was mistaken for an edited one.','A detector score is evidence for review, not proof about a person. A false positive can hurt a real applicant.'],
 tiles:[
 [['file','Sample résumé'],['search','One paragraph']],
 [['search','TF-IDF + XGBoost'],['layers','DistilBERT'],['layers','RoBERTa']],
 [],[],[['file','Model score'],['question','Human review']]
 ],focus:[0,0,0,0,1],broken:[],retry:2
}
]
