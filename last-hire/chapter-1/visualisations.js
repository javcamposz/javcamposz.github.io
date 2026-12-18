"use strict";
window.Visuals = (() => {
 const D=BOOK.casebook, esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function ruler(max,value,marks,label){
  const x = v => 16+Number(v)*568/max;
  return '<svg class="svg" viewBox="0 0 600 30" role="img" aria-label="'+esc(label)+'"><line class="svg-track" x1="16" y1="15" x2="584" y2="15"/>'+marks.map(v=>'<line class="svg-tick" x1="'+x(v)+'" y1="7" x2="'+x(v)+'" y2="23"/>').join('')+'<circle class="svg-marker" cx="'+x(value)+'" cy="15" r="7"/></svg>';
 }
 function clock(root,link){
  const c=D.clock;
  root.innerHTML='<p class="kicker">Interactive / 01</p><h3>Open Maya’s queue</h3><p class="small">'+esc(c.start)+' · '+esc(c.date)+'</p><div class="big" id="clock-value" aria-hidden="true"></div><div id="clock-svg"></div>'+
  '<label for="clock-slider">Scrub through the fictional replay</label><input id="clock-slider" type="range" min="0" max="'+c.duration+'" value="0"><div class="row"><button id="clock-play" type="button">Play 18 seconds</button><button id="clock-step" class="secondary" type="button">Next beat</button><button id="clock-open" class="secondary" type="button" aria-expanded="false" aria-controls="clock-pages">Open the 47 pages</button></div>'+
  '<ol class="stages" id="clock-stages">'+c.stages.map(([n,t,b])=>'<li><strong>'+esc(t)+'</strong><span> · '+esc(b)+'</span></li>').join('')+'</ol>'+
  '<p class="small">Scene details: '+link("chapter")+'. Replay beat timings are illustrative.</p><p id="clock-pages" class="note" hidden>'+esc(c.opened)+'</p><div id="clock-end" hidden><p class="lead">'+esc(c.finish)+'</p><p>Compare the 18-second skim with a full review. Adjust your assumed rate; nothing here estimates additional time for legal advice or negotiation.</p><label class="field">Assumed minutes per page (illustrative)<input id="review-rate" type="range" min="1" max="6" value="3"></label><p id="review-estimate" role="status"></p><button id="clock-full" class="secondary" type="button">Replay as a full review</button><p id="full-explain" class="small" hidden>The replay below is compressed into 18 seconds for comparison. Unlike the briefing, this mode steps through the full page count.</p></div><div id="clock-status" class="small" role="status"></div>';
  const $=s=>root.querySelector(s), slider=$('#clock-slider'), play=$('#clock-play'), stageEls=[...root.querySelectorAll('.stages li')];
  let at=0,timer=null,started=0,from=0,mode="brief";
  const rate=()=>Number($('#review-rate').value);
  function estimate(){const minutes=c.pages*rate();$('#review-estimate').textContent=rate()+' min/page × '+c.pages+' pages = '+minutes+' min (illustrative).';}
  function paint(n,announce=false){
   at=n;slider.value=n;slider.setAttribute('aria-valuetext',mode==='brief'?n+' seconds':'Estimated page '+Math.round(n/c.duration*c.pages)+' of '+c.pages);
   $('#clock-value').textContent=mode==='brief'?'00:'+String(n).padStart(2,'0')+' / 00:18':Math.round(n/c.duration*c.pages)+' / '+c.pages+' pages';
   $('#clock-svg').innerHTML=ruler(c.duration,n,c.stages.map(a=>a[0]),slider.getAttribute('aria-valuetext'));
   stageEls.forEach((li,i)=>{const unseen=n<c.stages[i][0];li.classList.toggle('pending',unseen);li.querySelector('span').hidden=unseen;li.querySelector('strong').textContent=unseen?'Not yet visible':c.stages[i][1];});
   $('#clock-stages').hidden=mode==='full';
   if(n===c.duration)$('#clock-end').hidden=false;
   if(announce)$('#clock-status').textContent=mode==='brief'?(n===c.duration?c.finish:'Replay at '+n+' seconds.'):'Full-review comparison at page '+Math.round(n/c.duration*c.pages)+' of '+c.pages+'.';
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}play.textContent=mode==='brief'?(at===0?'Play 18 seconds':at===c.duration?'Replay 18 seconds':'Resume replay'):(at===c.duration?'Replay full review':'Resume full review');}
  function start(){if(at===c.duration)paint(0);from=at;started=performance.now();play.textContent='Pause';timer=setInterval(()=>{const next=Math.min(c.duration,from+Math.floor((performance.now()-started)/1000));if(next!==at)paint(next,next===c.duration);if(next===c.duration)stop();},100);}
  play.onclick=()=>timer?stop():start();
  slider.oninput=()=>{stop();paint(Number(slider.value),true);stop();};
  $('#clock-step').onclick=()=>{stop();if(mode==='full'){mode='brief';$('#full-explain').hidden=true;paint(0,true);}else paint(c.stages.find(s=>s[0]>at)?.[0]??0,true);stop();};
  $('#clock-open').onclick=e=>{stop();const p=$('#clock-pages');p.hidden=!p.hidden;e.currentTarget.setAttribute('aria-expanded',String(!p.hidden));};
  $('#review-rate').oninput=estimate;
  $('#clock-full').onclick=()=>{stop();mode='full';$('#full-explain').hidden=false;paint(0,true);start();};
  estimate();paint(0);
  return stop;
 }
 function timeline(root,link,unlocked){
  const T=D.timeline, yrs=T.map(d=>d.year), lo=yrs[0],hi=yrs.at(-1);
  root.innerHTML='<p class="kicker">Interactive / 02</p><h3>Where does attention sit?</h3><p class="small">Select a milestone or use the slider. Dates are anchors, not a claim of one universal rollout.</p><div class="scroll-lane" tabindex="0" aria-label="Scrollable milestones"><div class="nodes">'+T.map((p,i)=>'<button type="button" class="secondary" data-node="'+i+'">'+p.year+' · '+esc(p.label)+'</button>').join('')+'</div></div><div id="timeline-svg"></div><label for="timeline-slider">Explore the milestones</label><input id="timeline-slider" type="range" min="0" max="'+(T.length-1)+'" value="0"><div class="note" id="timeline-info" aria-live="polite"></div>';
  const $=s=>root.querySelector(s), nodes=[...root.querySelectorAll('[data-node]')], slider=$('#timeline-slider');let selected=0;
  function render(){
   const p=T[selected], s=D.scale[p.scale], ready=unlocked();
   slider.value=selected;slider.setAttribute('aria-valuetext',p.year+' '+p.label);
   nodes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
   $('#timeline-svg').innerHTML=ruler(hi-lo,p.year-lo,yrs.map(v=>v-lo),p.year+' '+p.label+' on a '+lo+' to '+hi+' timeline');
   $('#timeline-info').innerHTML='<strong>'+p.year+' · '+esc(p.label)+'</strong>'+
    (s?(ready?'<p>'+esc(s.figure)+'. '+esc(s.detail)+'</p><p><strong>What this cannot prove:</strong> '+esc(s.caveat)+'</p><p class="small">'+link(s.source)+'</p>':'<p>Make a prediction or choose “Reveal without a guess” in <a href="#predict-volume">Eighteen seconds</a> to see this evidence.</p>'):'<p><strong>What:</strong> '+esc(p.did)+' <strong>Trigger:</strong> '+esc(p.trigger)+'</p><p class="small">'+link(p.source)+'</p>')+'<p><strong>Human attention:</strong> '+esc(p.attention)+'</p>';
  }
  slider.oninput=()=>{selected=Number(slider.value);render();const n=nodes[selected],lane=root.querySelector('.scroll-lane');lane.scrollLeft=n.offsetLeft-nodes[0].offsetLeft;};
  nodes.forEach((n,i)=>n.onclick=()=>{selected=i;render();});render();return render;
 }
 function eras(root){
  root.innerHTML='<p class="kicker">Interactive / 03</p><h3>Keep the button. Remove the power.</h3><label class="field">Choose a task<select id="era-task"><option>Review this contract</option><option>Resolve routine cases</option><option>Improve the review system</option></select></label><div class="era-grid" id="era-grid" aria-live="polite"></div><div class="divider"></div><div class="row"><button type="button" id="ceremony" class="secondary" aria-pressed="false">Simulate ceremonial review</button><button type="button" id="remove-control" class="secondary" hidden>Remove the next safeguard</button></div><ul id="safeguards"></ul><button type="button" id="mock-approve">Approve simulated case</button><p id="approval-status" role="status">This demonstration does not approve a real case.</p>';
  const $=s=>root.querySelector(s), labels=['Time to review','Access to evidence','Authority to stop'];let removed=0,active=false;
  function paint(){const p=$('#era-task').selectedIndex;$('#era-grid').innerHTML=D.eras.map(e=>'<div class="panel"><strong>'+esc(e.title)+'</strong><p>'+esc(e.role)+'</p><p><b>Trigger:</b> '+esc(e.trigger[p])+'</p><p><b>Review:</b> '+esc(e.review[p])+'</p><p><i>'+esc(e.feel)+'</i></p></div>').join('');
   $('#safeguards').innerHTML=labels.map((l,i)=>'<li>'+l+' <strong>· '+(i<removed?'removed':'available')+'</strong></li>').join('');
   $('#ceremony').setAttribute('aria-pressed',String(active));$('#remove-control').hidden=!active;$('#remove-control').disabled=removed===3;
  }
  $('#era-task').onchange=paint;
  $('#ceremony').onclick=()=>{active=!active;removed=active?1:0;paint();$('#approval-status').textContent=active?'Time is gone. The button is still there.':'The time, evidence and stop authority are restored.';};
  $('#remove-control').onclick=()=>{removed=Math.min(3,removed+1);paint();$('#approval-status').textContent=labels[removed-1]+' removed. Approval is still available.';if(removed===3)$('#mock-approve').focus();};
  $('#mock-approve').onclick=()=>{$('#approval-status').textContent=removed?'The record still says “approved”. It does not show what the reviewer was missing.':'You could inspect, take time and stop. The click can represent a decision, but it does not by itself prove one.';};
  paint();
 }
 function threshold(root,state,onUpdate,link){
  const d=D.threshold;
  root.innerHTML='<p class="kicker">Interactive / 04A</p><h3>Where does the next increment go?</h3><label for="demand">Try a hypothetical increase in demand (%): <output id="demand-value" for="demand"></output></label><input id="demand" type="range" min="0" max="50" step="5" value="'+state.demand+'"><div id="demand-svg"></div><fieldset class="choice-set"><legend>What would your unit do next?</legend>'+d.options.map(a=>'<label class="choice"><input type="radio" name="capacity" value="'+a[0]+'"><span>'+esc(a[1])+'</span></label>').join('')+'</fieldset><p class="note" id="threshold-result" aria-live="polite"></p><p class="small">The '+d.base+'% starting point is a thought experiment from '+link('chapter')+', not a forecast. The slider does not model employment.</p>';
  const $=s=>root.querySelector(s);
  function paint(){const o=d.options.find(a=>a[0]===state.capacity);$('#demand-value').textContent='+'+state.demand+'%';$('#demand-svg').innerHTML=ruler(50,state.demand,[0,d.base,50],'Hypothetical demand increase: '+state.demand+' percent; manuscript starting point 20 percent.');
   $('#threshold-result').textContent=o?'At +'+state.demand+'%: '+o[2]:'Choose what happens next; compare your answer with an operator’s or a customer’s.';
   root.querySelectorAll('[name=capacity]').forEach(n=>n.checked=n.value===state.capacity);
  }
  $('#demand').oninput=e=>{state.demand=Number(e.target.value);paint();onUpdate();};
  root.onchange=e=>{if(e.target.name==='capacity'){state.capacity=e.target.value;paint();onUpdate();}};paint();
 }
 return {clock,timeline,eras,threshold,esc};
})();
