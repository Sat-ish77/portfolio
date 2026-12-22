const icons={
 building:'M6 42h36M10 42V12l22-6v36M32 18h7v24M17 16h2m5 0h2m-9 8h2m5 0h2M18 42V32h7v10',
 case:'M6 14h36v25H6zM17 14V8h14v6M6 22l18 5 18-5M24 24v6',
 inbox:'M5 27l7-17h24l7 17v13H5zM5 27h12l3 5h8l3-5h12M24 4v18m-6-6 6 6 6-6',
 file:'M10 4h18l10 10v30H10zM27 5v11h10M17 24h14M17 31h10',
 no:'M43 24a19 19 0 1 1-38 0 19 19 0 1 1 38 0M17 17l14 14M31 17 17 31',
 yes:'M43 24a19 19 0 1 1-38 0 19 19 0 1 1 38 0M14 24l7 7 14-15',
 kit:'M16 13V5h16v8M9 13h30v30H9zM17 24l6 6 10-11',
 lock:'M9 20h30v23H9zM15 20v-6a9 9 0 1 1 18 0v6M24 29v5',
 question:'M7 7h34v29H19L8 43zM18 17a6 6 0 1 1 9 5l-3 2v2M24 30v.5',
 calendar:'M6 10h36v32H6zM6 20h36M15 5v10M33 5v10M17 30l5 5 9-10',
 search:'M33 19a14 14 0 1 1-28 0 14 14 0 1 1 28 0M29 29l13 13',
 layers:'M4 16 24 6l20 10-20 10zM4 24l20 10 20-10M4 32l20 10 20-10',
 pen:'M6 42l3-11L34 6l8 8-25 25zM28 12l8 8M9 31l8 8',
 phone:'M12 5h24v38H12zM20 9h8M22 38h4M17 23l5 5 9-10',
 screen:'M5 7h38v28H5zM24 35v7M14 42h20M10 14h28M11 21h14',
 cursor:'M7 5l33 19-14 3 8 13-7 4-8-14-9 10z',
 tiles:'M5 5h15v15H5zM28 5h15v15H28zM5 28h15v15H5zM28 28h15v15H28z',
 cloud:'M15 36a10 10 0 0 1-1-20 12 12 0 0 1 23 4 8 8 0 0 1-1 16zM24 31V18m-6 6 6-6 6 6'
}
function lab(k,broken){
 if(broken)return `<div class="labPanel"><p>“I automated routine checks on data.”</p><b>AI examples missed after rewording</b><div class="comparison">DistilBERT <strong>3 → 31 of 216</strong></div><div class="comparison">RoBERTa <strong>0 → 0 of 216</strong></div></div>`
 if(k===2)return `<div class="labPanel">${['Authentic','AI-enhanced','Fully AI-generated'].map((label,n)=>`<div class="scores"><span>${label}</span><meter min="0" max="100" value="${[24,61,15][n]}"></meter>${[24,61,15][n]}%</div>`).join('')}<p>Illustrative scores only</p></div>`
 if(k===3)return `<table class="confusion"><caption>Example error · Predicted class →</caption><thead><tr><th>Actual ↓</th><th>Real</th><th>Edited</th><th>AI</th></tr></thead><tbody>${['Real','Edited','AI'].map((row,n)=>`<tr><th>${row}</th><td></td><td class="${n===2?'mistake':''}">${n===2?'Miss':''}</td><td></td></tr>`).join('')}</tbody></table>`
}
export function diagram(story,id,k,state,branch){
 const broken=state==='broken',fixed=state==='fixed'
 if(id===4&&!fixed&&(broken||k===2||k===3))return lab(k,broken)
 let tiles=broken?story.broken:story.tiles[k],active=broken?tiles.length-1:story.focus[k]
 if(fixed){
  tiles=story.tiles[story.retry];active=story.focus[story.retry]
  if(id===2){tiles=[['screen','Prior checks'],['phone',branch]];active=1}
  if(id===3){tiles=branch==='fetch'?[['cloud','Vault'],['phone','Original']]:[['lock','Kept'],['tiles','Missing pieces'],['cloud','Resumed']];active=1}
  if(id===4)return lab(2,false)
 }
 return `<div class="flow" style="--nodes:${tiles.length}">${tiles.map(([icon,label],n)=>`<div class="node ${n===active?'active':''} ${icon==='no'?'lost':''}">
 <div class="plane"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${icons[icon]}"/></svg></div><span>${label}</span></div>`).join('')}</div>`
}
