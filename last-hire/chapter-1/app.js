"use strict";
(() => {
 const B=BOOK, V=Visuals, e=V.esc, $=s=>document.querySelector(s);
 const tracks=Object.keys(B.tracks), keys=Object.keys(B.levels), none='linear';
 const initial=()=>({answers:[],track:null,level:'new',sector:'procurement',pos:0,stage:'questions',demand:B.casebook.threshold.base,capacity:'',pred:{},form:{}});
 let state=initial(), stopClock=()=>{}, refreshTimeline=()=>{};
 const label=t=>B.tracks[t]?.name??'Straight through';
 const sc=()=>B.casebook;
 const p=(text,cls='')=>'<p'+(cls?' class="'+cls+'"':'')+'>'+e(text)+'</p>';
 const ref=k=>{const [name,url]=B.sources[k];return '<a href="'+e(url)+'">'+e(name)+'</a>';};
 const txt=(s,h)=>{ $(s).innerHTML=h; };
 function focus(id){const n=document.getElementById(id);if(n)n.focus();}
 txt('#hero','<div class="hero"><p class="kicker">Chapter 01 / '+e(B.book)+'</p><h1>'+e(B.title)+'</h1><p class="deck">'+e(B.deck)+'</p><div class="hero-actions row"><a class="button" id="hero-start" href="#diagnostic">Find your reading route</a><button class="secondary" type="button" id="hero-linear">Read straight through</button></div><small>'+e(B.by)+'</small></div>');
 $('#hero-start').onclick=ev=>{ev.preventDefault();focus(state.track===null?'diagnostic-title':'heading-1');};
 $('#hero-linear').onclick=()=>{if(state.track===null)begin(none);else{state.track=none;$('#track').value=none;fillRoutes();focus('heading-1');}};
 txt('#contents','<p class="cap">In this chapter</p><ol>'+B.sections.map((s,i)=>'<li><a href="#beat-'+(i+1)+'" data-jump="'+(i+1)+'">'+e(s.title)+'</a></li>').join('')+'</ol>');
 $('#contents').onclick=ev=>{const a=ev.target.closest('[data-jump]');if(a && state.track===null){ev.preventDefault();focus('diagnostic-title');}};
 function select(id,values,current){return '<select id="'+id+'">'+values.map(([k,n])=>'<option value="'+e(k)+'" '+(k===current?'selected':'')+'>'+e(n)+'</option>').join('')+'</select>';}
 function options(name,v,chosen){return v.map((a,i)=>'<label class="choice"><input type="radio" name="'+name+'" value="'+i+'" '+(i===chosen?'checked':'')+'><span>'+e(Array.isArray(a)?a[0]:a)+'</span></label>').join('');}
 function recommendation(){
  const tally=Object.fromEntries(tracks.map(t=>[t,0]));
  const signals=state.answers.flatMap((a,i)=>a===undefined?[]:[B.probes[i].a[a]]);
  signals.forEach(s=>tally[s[1]]++);
  const rank=[...tracks].sort((a,b)=>tally[b]-tally[a]);
  return {tally,signals,track:tally[rank[0]]>tally[rank[1]]?rank[0]:null};
 }
 function question(move=false){
  const i=state.pos,q=B.probes[i],a=state.answers[i];
  txt('#diagnostic','<p class="kicker">Before page one · '+(i+1)+' of '+B.probes.length+'</p><h2 id="diagnostic-title" tabindex="-1">Where are you starting from?</h2>'+p(B.intro)+
   '<fieldset class="choice-set"><legend id="probe-question" tabindex="-1">'+e(q.q)+'</legend>'+options('probe',q.a,a)+'</fieldset><p class="note" id="probe-why" role="status" '+(a===undefined?'hidden':'')+'>'+e(q.why)+'</p>'+
   '<div class="row">'+(i?'<button type="button" class="secondary" id="probe-back">Back</button>':'')+'<button type="button" id="probe-next" '+(a===undefined?'disabled':'')+'>'+(i===4?'See my starting point':'Next question')+'</button><button type="button" class="quiet" id="read-linear">Read straight through</button></div>'+p(B.privacy,'small'));
  $('#diagnostic').onchange=ev=>{if(ev.target.name==='probe'){state.answers[i]=Number(ev.target.value);$('#probe-why').hidden=false;$('#probe-next').disabled=false;}};
  $('#probe-next').onclick=()=>{if(i===4){state.stage='profile';profile(true);}else{state.pos++;question(true);}};
  if(i)$('#probe-back').onclick=()=>{state.pos--;question(true);};
  $('#read-linear').onclick=()=>begin(none);
  if(move)focus('probe-question');
 }
 function profile(move=false){
  const r=recommendation();
  txt('#diagnostic','<p class="kicker">Your reading route</p><h2 id="diagnostic-title" tabindex="-1">Your starting point</h2><div role="status"><p id="suggestion">'+(r.track?'Suggested route: <strong>'+label(r.track)+'</strong>. '+e(B.tracks[r.track].line):'Your answers don’t point to a single route. Pick whichever question you want to start with.')+'</p><p><strong>What you signalled:</strong> '+e(r.signals.map(a=>a[2]).join(' · ')||'No answers yet')+'.</p></div>'+
   '<details><summary>How this was suggested</summary><p>Each answer points to one reading angle. A route is suggested only when it has more signals than any other. These are not scores for your knowledge.</p><p>'+ tracks.map(t=>label(t)+': '+r.tally[t]).join(' · ')+'</p></details>'+
   '<div class="row"><button type="button" class="quiet" id="change-answers">Change my answers</button></div>'+
   '<label class="field">How much AI background would you like?'+select('profile-level',keys.map(k=>[k,B.levels[k].name]),state.level)+'</label><label class="field">Example sector'+select('profile-sector',Object.entries(B.sector).map(([k,v])=>[k,v[0]]),state.sector)+'</label>'+
   '<div class="route-grid">'+tracks.map(t=>'<div class="panel"><strong>'+label(t)+'</strong><p>'+e(B.tracks[t].line)+'</p><button type="button" data-route="'+t+'" class="'+(r.track===t?'':'secondary')+'">Read as '+label(t)+'</button></div>').join('')+'</div>'+
   '<p><button type="button" class="quiet" data-route="linear">Read straight through</button></p>'+p(B.privacy,'small'));
  $('#diagnostic').onchange=ev=>{if(ev.target.id==='profile-level')state.level=ev.target.value;if(ev.target.id==='profile-sector')state.sector=ev.target.value;};
  $('#change-answers').onclick=()=>{state.pos=0;state.stage='questions';question(true);};
  document.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>begin(b.dataset.route));
  if(move)focus('diagnostic-title');
 }
 function predict(k){
  const x=B.predictions[k];
  return '<section class="lab" id="predict-'+k+'" aria-labelledby="predict-title-'+k+'"><p class="kicker">Pause and predict</p><h3 id="predict-title-'+k+'">'+e(x.title)+'</h3><fieldset class="choice-set"><legend>'+e(x.q)+'</legend>'+options('p-'+k,x.options)+'</fieldset><div class="row"><button class="commit" type="button" disabled>Commit and reveal</button><button class="quiet skip-reveal" type="button">Reveal without a guess</button></div><div class="answer note" tabindex="-1" hidden></div></section>';
 }
 function bindPrediction(k){
  const root=$('#predict-'+k), item=B.predictions[k], answer=root.querySelector('.answer'), commit=root.querySelector('.commit');
  function go(guess){
   if(state.pred[k])return;
   state.pred[k]={guess};root.querySelector('fieldset').disabled=true;
   commit.disabled=true;root.querySelector('.skip-reveal').disabled=true;
   const scale=k==='volume'?sc().scale.map(s=>'<div class="panel"><strong>'+e(s.label)+' · '+s.year+'</strong>'+p(s.figure)+p(s.detail)+p(s.caveat)+p(refText(s.source),'small')+'<a href="'+e(B.sources[s.source][1])+'">Source</a></div>').join(''):'';
   answer.innerHTML='<strong>'+e(item.heading)+'</strong>'+p(guess===null?'No guess recorded.':'Your prediction: '+item.options[guess],'small')+p(item.caveat)+(scale?'<div class="route-grid">'+scale+'</div>':pLink(item.source));
   answer.hidden=false;answer.focus();refreshTimeline();
  }
  root.onchange=()=>{commit.disabled=false;};
  commit.onclick=()=>{const x=root.querySelector('input:checked');if(x)go(Number(x.value));};
  root.querySelector('.skip-reveal').onclick=()=>go(null);
 }
 const refText=k=>B.sources[k][0];
 const pLink=k=>'<p class="small">Source: '+ref(k)+'</p>';
 function routeSide(i){const pair=B.tracks[state.track]?.notes[i];return pair?'<aside class="aside"><p class="kicker">'+label(state.track)+' lens</p><h3>'+e(pair[0])+'</h3>'+p(pair[1])+'</aside>':'';}
 function fillRoutes(){
  B.sections.forEach((s,i)=>{const n=$('#variant-'+i);if(n)n.innerHTML=i<5?routeSide(i):'';});
  txt('#quick',p(label(state.track)+' route','cap')+p(B.levels[state.level].name,'small'));$('#quick').hidden=false;
  txt('#depth-note','<p class="note"><strong>Your reading lens:</strong> '+e(B.levels[state.level].tip)+'</p>');
  txt('#depth-worked','<aside class="aside depth-example"><p class="kicker">At your chosen depth</p><h3>'+e(B.levels[state.level].title)+'</h3>'+p(B.levels[state.level].example)+'</aside>');
  txt('#sector-note','<p class="note"><strong>'+e(B.sector[state.sector][0])+' lens:</strong> '+e(B.sector[state.sector][1])+'</p>');
  ['#depth-note','#depth-worked','#sector-note'].forEach(s=>$(s).hidden=state.track===none);
  $('#next-action').textContent=B.tracks[state.track]?.action??'Pick one task you know. Record the first case where the recommendation and your judgement differ.';
  updateSheet();
 }
 function renderChapter(){
  const extra=(i)=>{
   if(i===0)return '<div class="lab replay" id="viz-clock"></div>'+predict('volume');
   if(i===1)return '<div class="lab" id="viz-timeline"></div>';
   if(i===2)return '<div class="lab" id="viz-eras"></div><div id="depth-worked"></div>';
   if(i===3)return '<div id="sector-note"></div><div class="lab" id="viz-threshold"></div>';
   if(i===4)return '<p class="small">Sources: '+['tensor','evolve','cset'].map(ref).join(' · ')+'</p>';
   return '<div class="lab" id="planner"></div>';
  };
  txt('#reading-settings','<details class="card"><summary>Change your reading lens or examples</summary><label class="field">Reading route'+select('track',[[none,label(none)],...tracks.map(t=>[t,label(t)])],state.track)+'</label><label class="field">AI background'+select('level',keys.map(k=>[k,B.levels[k].name]),state.level)+'</label><label class="field">Example sector'+select('sector',Object.entries(B.sector).map(([k,v])=>[k,v[0]]),state.sector)+'</label><p class="small">Changing these choices doesn’t restart the chapter or clear your predictions.</p></details><div id="depth-note"></div>');
  $('#reading-settings').onchange=ev=>{if(['track','level','sector'].includes(ev.target.id)){state[ev.target.id]=ev.target.value;fillRoutes();}};
  txt('#sections',B.sections.map((s,i)=>'<section class="beat" id="beat-'+(i+1)+'" aria-labelledby="heading-'+(i+1)+'"><p class="kicker">'+String(i+1).padStart(2,'0')+' / '+e(s.tag)+'</p><h2 id="heading-'+(i+1)+'" tabindex="-1">'+e(s.title)+'</h2>'+(i===0?'':'<div id="variant-'+i+'"></div>')+
    (i===2?'<div class="prose">'+p(s.body[0])+'</div>'+predict('evaluator')+'<div class="prose">'+p(s.body[1])+'</div>':'<div class="prose">'+s.body.map((t,j)=>p(t,i===0&&j===0?'drop':'')).join('')+'</div>')+
    (i===0?'<div id="variant-0"></div>':'')+(i===3?pLink('mars'):'')+extra(i)+'<div class="prose">'+s.after.map((t,j)=>p(t,i===5?'closing':'')).join('')+'</div></section>').join(''));
  txt('#sources','<details class="sources"><summary>Sources and notes</summary><p>The scene is fictional. The dated case studies report what those organisations measured. External links are optional and open only if you choose them. The source PDF stays in the manuscript folder.</p><ol>'+Object.keys(B.sources).map(k=>'<li>'+ref(k)+'</li>').join('')+'</ol></details>');
  stopClock=V.clock($('#viz-clock'),ref);
  refreshTimeline=V.timeline($('#viz-timeline'),ref,()=>!!state.pred.volume);
  V.eras($('#viz-eras')); V.threshold($('#viz-threshold'),state,updateSheet,ref);
  bindPrediction('volume');bindPrediction('evaluator');planner();fillRoutes();
 }
 function begin(id){
  state.track=id;state.stage='reading';
  $('#diagnostic').hidden=true;$('#chapter').hidden=false;renderChapter();focus('heading-1');
 }
 function planner(){
  txt('#planner','<p class="kicker">Interactive / 04B</p><h3>Take one decision back to work</h3><p class="note"><strong>Your first move:</strong> <span id="next-action"></span></p>'+
   '<label class="field">What will you protect?'+select('guard',[['','Choose a safeguard'],...sc().safeguards.map(s=>[s,s])],state.form.guard)+'</label>'+
   sc().fields.map(([id,lab],i)=>'<label class="field">'+e(lab)+(i<2?'<input type="text" maxlength="160" id="plan-'+id+'">':'<textarea id="plan-'+id+'" rows="2" maxlength="160"></textarea>')+'</label>').join('')+
   '<p class="small">Use a task name, not someone’s name or sensitive information. Blank lines are left open to fill later. Copying or printing makes a separate copy; Delete my profile cannot erase it.</p><div id="sheet-preview" class="action-preview"></div>'+
   '<div class="row"><button type="button" id="print">Print action sheet</button><button type="button" id="copy" class="secondary">Copy action sheet</button></div><p id="copy-status" role="status"></p><label id="copy-fallback" class="field" hidden>Printable text (press Ctrl+C or Command+C to copy)<textarea id="plain-sheet" readonly rows="8"></textarea></label>');
  const root=$('#planner');
  root.onchange=ev=>{if(ev.target.id==='guard'){state.form.guard=ev.target.value;updateSheet();}};
  root.oninput=ev=>{if(ev.target.id.startsWith('plan-')){state.form[ev.target.id.slice(5)]=ev.target.value;updateSheet();}};
  $('#print').onclick=()=>{updateSheet();window.print();};
  $('#copy').onclick=async()=>{const value=sheetRows().map(a=>a.join(': ')).join('\n');try{await navigator.clipboard.writeText('The Last Hire | My 24-month test\n'+value);$('#copy-status').textContent='Action sheet copied.';}catch{$('#copy-fallback').hidden=false;$('#plain-sheet').value='The Last Hire | My 24-month test\n'+value;$('#plain-sheet').focus();$('#plain-sheet').select();$('#copy-status').textContent='Your browser needs you to copy the selected text.';}};
 }
 function sheetRows(){
  const r=recommendation(), decision=sc().threshold.options.find(x=>x[0]===state.capacity);
  return [['Route',label(state.track)+' · '+B.levels[state.level].name],
   ['Starting point',r.signals.map(x=>x[2]).join(' / ')||'Diagnostic skipped'],
   ['Next increment','+'+state.demand+'% demand · '+(decision?.[1]??'not chosen')],
   ['First move',B.tracks[state.track]?.action??'Record the first case where the recommendation and your judgement differ.'],
   ['Protect',state.form.guard||'____________________'],...sc().fields.map(([k,n])=>[n,state.form[k]||'____________________'])];
 }
 function updateSheet(){
  if(!$('#sheet-preview'))return;
  const h='<dl>'+sheetRows().map(([k,n])=>'<dt>'+e(k)+'</dt><dd>'+e(n)+'</dd>').join('')+'</dl>';
  txt('#sheet-preview','<h3>My 24-month test</h3>'+h);
  txt('#print-sheet','<p class="sheet-meta">'+e(B.book)+' · Chapter 1 · '+e(B.by)+'</p><h1>My 24-month test</h1>'+h);
  $('#print-sheet').hidden=false;
 }
 // The sheet exists for printing but is never shown in the reading layout.
 $('#print-sheet').classList.add('print-only');
 $('#reset').onclick=()=>{
  stopClock();state=initial();refreshTimeline=()=>{};
  $('#chapter').hidden=true;
  ['#sections','#sources','#reading-settings','#print-sheet','#quick'].forEach(s=>txt(s,''));
  $('#print-sheet').hidden=true;$('#quick').hidden=true;$('#diagnostic').hidden=false;
  question();focus('diagnostic-title');
  const n=document.createElement('p');n.setAttribute('role','status');n.textContent='Profile, predictions and action sheet cleared.';$('#diagnostic').prepend(n);
 };
 question();
})();
