"use strict";
window.BOOK = {
 title:"When the Tool Starts Deciding", book:"The Last Hire", by:"Javier Campos and Omar Hatamleh",
 deck:"A procurement director, 47 pages, and a decision that takes 18 seconds. How much of the decision is still hers?",
 intro:"Five questions about what you expect from AI. No score, no right reading route. You can change the suggestion, read straight through, or skip every activity.",
 privacy:"Your answers stay in this tab’s memory. Nothing is saved or sent. Closing or reloading the page clears the profile. The authors can’t see your answers unless you choose to share them. Print or copy only if you want to keep a copy.",
 tracks:{
  sceptic:{name:"Sceptic",line:"Start with what the evidence can actually support.",notes:[
   ["Separate capacity from headcount","A count of chats or extracted fields is evidence that work moved. It is not an estimate of who kept a job. For that you’d need to track hiring, attrition, redeployment and the cost of exceptions."],
   ["A timeline is not a forecast","These are examples of discretion moving, not a straight line through every occupation. A spreadsheet can be opaque; an agent can be tightly supervised. Look at the workflow, not the product label."],
   ["What would count as oversight?","Ask for a case the reviewer caught, a case they missed and a case they stopped. The approval count alone can’t distinguish supervision from clicking."],
   ["What would change your mind?","If volume rose and similar teams repeatedly chose capacity from software, after counting rework, that would be evidence for a local threshold. It would not settle what happened in the rest of the economy."],
   ["Keep the claims separate","A fast search on a well-specified target is one claim. Faster AI research across many tasks is another. Neither implies open-ended self-improvement. Ask what result would make each claim false."]
  ],action:"Choose a task with a strong AI claim attached. Record the current end-to-end baseline and decide in advance what result would change your mind."},
  optimist:{name:"Optimist",line:"Start with the relief, then look at what the speed costs.",notes:[
   ["The appeal is real","Picture the queue when every renewal begins at page one. Now picture opening it and seeing the two terms you most want to discuss. The point of making this safer is to keep that relief, not to give the pages back."],
   ["Less blank page, more judgement","A useful first draft makes a task easier to start. It can also set the frame for the rest of the work. Try asking what your first move would have been if the screen hadn’t already offered one."],
   ["Make the fast path earn its speed","Keep routine cases moving, but make it just as easy to stop a strange one. The benefit of delegation is time returned; don’t buy it by making exceptions invisible."],
   ["Where does the capacity go?","Use freed time on work the team has been putting off. Then check that it really came back after escalations and review. A shorter first pass is an opportunity, not a dividend until the full process improves."],
   ["Use the loop where you can check it","Bounded search shines when you can test candidates cheaply and know what a useful answer looks like. Spend the saved time checking the outcome your score leaves out."]
  ],action:"Pick a repetitive first pass you would gladly give up. Pilot it on a small set and measure time returned after review, not just time to first draft."},
  practitioner:{name:"Practitioner",line:"Start at the queue. Find the intervention you can actually make.",notes:[
   ["The one sentence that mattered","Maya’s contribution fit on one line, but it changed two terms. A useful queue makes a meaningful intervention short, visible and easy to trace later."],
   ["Find your handoff","Write down the last step you do yourself and the first one you receive already done. Which source or choice has disappeared between those two steps?"],
   ["Make the exception runnable","Pick one case you’d refuse. Check whether someone on shift can see the source, hold the action and record the reason without asking the person who set the target."],
   ["Follow one case all the way","Compare total time, including rework and appeals. A handoff that moves work from the intake queue to a reviewer’s inbox has not necessarily created capacity."],
   ["Name the person who owns the score","When the proxy rises and complaints rise with it, who can pause a rollout? Make that decision explicit while the system is still small."]
  ],action:"Take an awkward case from your real queue. Walk it with the operator, locate the evidence and stop control, then record who can intervene and when."},
  expert:{name:"Expert",line:"Start with observability, authority and the evaluator’s blind spots.",notes:[
   ["The denominator of 87%","Was the score calibrated for extraction, commercial suitability or something else? Sample by clause type and case difficulty; look for omission errors, not only false alarms. A calibrated score for one target can be misleading for another."],
   ["Control migrates; complexity stays","Treat the timeline as a map of delegated decisions, not of model intelligence. On the right, audit the trace and the unobserved intermediate choices, not only the final recommendation."],
   ["Separate the selector from its judge","A tighter optimisation loop may exploit evaluator blind spots. Ask who owns the objective, what constraints are independently enforced and which cases are held back from tuning. Verify rollback against the changing system, not just against one output."],
   ["Specify the counterfactual","The marginal capacity case depends on the next unit of demand and the real alternatives. Include checking, exception costs and liability. A threshold in one queue is not an equilibrium employment claim."],
   ["Keep a claim ledger","For AlphaEvolve, separate objective, candidate generator, evaluator, deployment result and failure outside coverage. Select against an evaluator, validate against independent tests, and date the evidence. CSET’s workshop signals and visible cases cannot tell you what unpublished attempts failed or how much overall research accelerated."]
  ],action:"Write one falsifiable claim about a delegated task. Specify an independent check, one out-of-distribution case and the condition that triggers rollback."}
 },
 levels:{
  new:{name:"Minimal AI familiarity",tip:"An agent is software that can carry out several steps towards a goal. Think of Maya’s agent as a colleague who brings the file already marked up. The question is what Maya can still check.",title:"Try the button test",example:"Imagine the summary says the price can rise ‘in line with the market’. Which would help you more: a bigger confidence number or the exact clause with the benchmark beside it? Choose the evidence you’d ask to see before you approve."},
  mid:{name:"Medium AI familiarity",tip:"Follow the handoff. Between an instruction and a recommendation the system can search, rank and omit. Identify which of those choices is visible to the reviewer.",title:"Trace a disagreement",example:"Suppose a different briefing marks a price increase routine and Maya wants to challenge it. Trace the discrepancy through three points: the signed price clause, the benchmark the agent used, and the person authorised to hold the renewal. Which of those three can she reach from the briefing?"},
  adv:{name:"Advanced AI familiarity",tip:"Find a counterexample: a recommendation that scores well on all visible tests but fails the intended objective. What independent evidence could expose it before release?",title:"Try to break the evaluator",example:"Suppose the score rewards finding known clause types and penalises false alarms. A system could omit a rare but costly obligation and improve its score. Hold back examples by contract family, test the source spans for material omissions, and make the ability to pause independent of the score. What failure would stop deployment?"}
 },
 sector:{
  procurement:["Procurement","An agent flags renewal terms. Make sure the person negotiating can see the clause in context and hold the renewal."],
  healthcare:["Healthcare","A draft note can speed up admin. The clinician still needs to notice what the record leaves out and own the clinical decision."],
  law:["Law","Extraction can organise clauses. The advocate still has to account for the argument under uncertain facts."],
  software:["Software","Let a testable change travel farther than an ambiguous one. The test checks what it covers; someone must own what it doesn’t."],
  advertising:["Advertising","An auction can run faster than a person can review a bid. Put authority in the campaign limits, monitoring and stop rule."],
  education:["Education","Consider delegating the formatting of feedback, not the judgement about why a learner is stuck or how to respond."]
 },
 probes:[
  {q:"When AI starts handling more work in a department, what seems most likely?",a:[["Whole roles disappear once most of their work can be automated.","sceptic","Role-level stakes"],["Repeated tasks move first; responsibility moves more slowly.","practitioner","Task-level change"],["The capacity mostly frees people to do work that wasn’t getting done.","optimist","Capacity and new work"]],why:"The next task, the next vacancy and total employment are different questions."},
  {q:"A manager approves an agent’s recommendation. What makes that approval meaningful?",a:[["An accountable manager has signed off.","practitioner","Accountable sign-off"],["The manager can inspect evidence, take time and stop the action.","expert","Conditions for control"],["A review step can slow good results without catching many bad ones.","optimist","Cost of review"]],why:"A signature tells you who clicked, not what they could change."},
  {q:"A briefing shows 87% confidence. What do you do with the number?",a:[["Take it as a reason to start from the recommendation.","optimist","Confidence as a signal"],["Set it aside until I know what it measures.","sceptic","Evidence before trust"],["Look for the cases that the score gets wrong.","expert","Calibration and exceptions"]],why:"Confidence about extracting a term may not be confidence about accepting it."},
  {q:"A system tests and improves its own outputs. What do you expect to improve?",a:[["Related performance should improve as the system iterates.","optimist","Transfer from iteration"],["Whatever the evaluation rewards, including possible shortcuts.","expert","Evaluator boundaries"],["I’d want evidence that a higher score helps in real use.","sceptic","Evidence of transfer"]],why:"Running more tests doesn't decide whether they measure the right thing."},
  {q:"Two years from now, what would most change how you do your work?",a:[["I expect continuity unless I see a reliable result in practice.","sceptic","Evidence before change"],["A task I do now could move to software, with me handling exceptions.","practitioner","Task and exception handoff"],["I could use spare capacity to try a service we don’t offer today.","optimist","New capacity"]],why:"A short planning window gives you something to watch, without pretending to know the future."}
 ],
 sections:[
  {title:"Eighteen seconds",tag:"09:47 / Procurement queue",body:[
   "It’s 9:47 on a Tuesday in April 2026. Maya opens a logistics renewal. Three years. $4.8 million a year. Forty-seven pages, none of them open. The agent has already put a half-screen briefing where the contract ought to be.",
   "Two clauses are flagged: a price escalator above her benchmark and an automatic renewal. The agent proposes three negotiation moves. Delivery is down four points from the previous quarter but still inside the contract. The confidence score is 87%. The green approval button is already selected.",
   "After about 200 briefings in four weeks, Maya knows the shape of this one. She approves with two modifications in a single sentence: remove the auto-renewal and challenge the price escalator. Eighteen seconds. The next item is waiting."
  ],after:[
   "Maya and the contract are fictional. The screen mechanics draw on work one of us, Javier, did on risk and fraud products at Experian. There, scores and flags also shaped what people saw before acting. The scene’s clock is a constructed detail, not a stopwatch result.",
   "The relief is real even in the imagined room. Maya did not start from page one. In return she has to judge a recommendation she didn’t assemble, using a summary whose omissions she may never see. Her sentence still matters. The danger begins when the queue, the interface or the rules make that sentence harder to write."
  ]},
  {title:"The line we crossed without noticing",tag:"Where attention went",body:[
   "The route to Maya’s desk was laid by tools people were glad to have. A calculator performed an operation you chose. A spreadsheet kept your formulas and ran them again. Search didn’t merely retrieve pages; it gave some a position from which they were much more likely to be read.",
   "One of us, Javier, programmed automatic paint systems for Land Rover, BMW and Ford. If a panel came out badly, the fault could be in the software, the controller settings or the equipment. From the finished panel alone, you couldn’t tell which. The sequence had already happened somewhere out of sight.",
   "AlphaGo’s unexpected move showed another sort of choice. Copilot and ChatGPT brought a machine’s first move to a workstation: code or prose formed enough to accept or alter. An agent gets a goal and permission to work through several steps. By the time you see the recommendation, the choice of evidence, the order and much of the route may already be settled."
  ],after:["Calculator, spreadsheet, ranking, generated draft, agent. The sequence is cumulative, not inevitable. What moved was the moment a person was asked to pay attention."]},
  {title:"The Three Eras",tag:"TELLING / DOING / BECOMING",body:[
   "In TELLING you choose a step, the machine performs it, and you can check the result beside the source. In DOING you delegate a bounded job. The system chooses the steps, and attention comes back to you at the outcome or exception. Maya is in DOING.",
   "BECOMING is different again. A system searches for better ways to produce its results. People set the objective, constraints and evaluator, the test that decides whether a candidate is better. Review moves up to the rules of the search and how the changing system behaves."
  ],after:[
   "The eras overlap. One person can ask an agent to clear a queue and fix a spreadsheet formula by hand in the same afternoon.",
   "A button is not oversight. Maya needs time to read, evidence she can inspect and authority to hold or reverse the decision. Take those away and the button still works. That is ceremonial review: the organisation can count approvals without knowing whether judgement was ever applied."
  ]},
  {title:"The last hire is a threshold",tag:"The next unit of work",body:[
   "A team needs more work done. It can hire someone, buy software capacity, narrow what it offers or let the queue grow. The last hire is the threshold at which the next increment of useful work in one function goes to a machine rather than another person.",
   "That threshold has a fuzzy date and can move back. A tool may clear routine renewals until the exceptions cost more than expected. One part of a job moves, another grows. Even a growing team may leave a particular vacancy closed. None of that tells us when a profession ends or what happens to total employment.",
   "Software teams with good tests can delegate differently from teams with fragile code. In healthcare, paperwork is a different proposition from responsibility at the bedside. In law, collecting clauses is not making a case. In the advertising auctions Javier worked around at WPP, bids resolve in milliseconds. People decide beforehand what the system may buy, and look afterwards at what actually happened.",
   "Omar’s time at NASA offers a starker version of the same constraint. A signal can take roughly three to twenty-two minutes to travel one way between Earth and Mars. An onboard system may have to act within bounds set on Earth while instructions are still in transit. If intervention arrives too late to matter, put the control where it can work."
  ],after:["Ask where the next bit of capacity comes from. Count the whole cost of checking and fixing it. An error someone has to reconstruct is work, even if it doesn’t appear on the AI invoice."]},
  {title:"Work shows the deeper shift",tag:"What the evaluator rewards",body:[
   "AlphaTensor found improved algorithms for some matrix multiplication problems in 2022, including multiplying 4×4 matrices over a finite field. It could try combinations people would struggle to exhaust. The mathematical task and the means of checking correctness were set in advance.",
   "In 2025 DeepMind described AlphaEvolve: a language model proposes code, evaluators score candidates, and an evolutionary process retains useful variants. DeepMind reported uses in algorithm design and data-centre scheduling. Better search is valuable, but people still decide what counts as better.",
   "A scheduling measure could improve while moving cost or inconvenience to a place it doesn’t look. In that case more attempts can deepen the error. Search speed and judgement quality are separate properties.",
   "A 2026 CSET workshop report offers signals that AI is helping with coding, experiments and analysis within research. Public evidence is patchy, and what gets reported is selective. A result on a bounded problem does not establish general self-improvement."
  ],after:["Maya meets the result of years of search, testing and optimisation as a half-screen recommendation. She still has to decide what that recommendation is worth."]},
  {title:"The 24-month test",tag:"Back to the same question",body:[
   "Twenty-four months is long enough to deploy a system, change a budget and discover which exceptions were missing from the plan. It is short enough to write down one assumption now and see whether it holds.",
   "What would have to become reliable for one task of yours to move? Who would notice a mistake? Could they stop it? Decide what to preserve before the workflow hardens: a right to inspect the evidence, enough time to review, direct human appeal or a record of overrides.",
   "Keep a record you will actually maintain: what the system did, what a person checked, which intervention changed the result and what the whole process cost. Bring it to the next budget decision. You may discover that the task can move safely, or that all the alleged savings are sitting in somebody else’s queue."
  ],after:["The renewal moves on with Maya’s sentence attached. The agent labels the next item “review optional”. Maya pauses over the trackpad, then clicks past it.","Chapter 2 follows the autonomy that just expanded inside her queue, one reasonable delegation at a time."]}
 ],
 predictions:{
  volume:{title:"Predict first: how much of the queue moved?",q:"How many customer conversations did Klarna say its AI assistant handled in its first month?",options:["230,000","2.3 million","23 million"],heading:"2.3 million conversations",caveat:"That is work-equivalent capacity, not a count of people who lost jobs. The figures cannot resolve hiring, departures or redeployment.",source:"klarna"},
  evaluator:{title:"Predict first: what improves?",q:"When a system searches for better versions of its own output, what can you safely expect it to improve?",options:["Everything, eventually","What the evaluator rewards","Nothing, without new data"],heading:"What the evaluator rewards",caveat:"AlphaEvolve's candidates are scored inside a human-defined objective, constraints and evaluation. An evaluator can reward a shortcut. Better scores are evidence about the test, not every property a person values.",source:"evolve"}
 },
 casebook:{
  clock:{duration:18,pages:47,date:"April 2026 · fictional composite",start:"Logistics renewal · 3 years · $4.8m annually",
   stages:[[0,"Briefing","47 pages of source material remain closed."],[3,"2 clauses","Price escalator above benchmark; auto-renewal."],[7,"3 proposed moves","The briefing proposes moves; the manuscript does not specify all three."],[11,"87% confidence","Delivery down 4 points quarter-on-quarter; still inside contract. Score target and calibration are unspecified."],[15,"Recommendation pre-selected","“Approve” is the easiest action."],[18,"Maya’s intervention","Approve with 2 modifications: remove auto-renewal; challenge the escalator."]],
   opened:"There are 47 pages in the fictional contract. No actual source pages exist to show here. The briefing points to sources, but it cannot show you what it didn’t surface.",
   finish:"Maya approved in 18 seconds. What did she not read?"},
  scale:[
   {year:2016,label:"JPMorgan COiN",figure:"150 attributes · 12,000 annual agreements",detail:"The 2016 annual report described extraction in seconds versus up to 360,000 manual hours annually under the prior process.",caveat:"Extraction work only. No conclusion about hiring, departures or redeployment.",source:"coin"},
   {year:2024,label:"Klarna",figure:"2.3 million conversations in month one",detail:"In February 2024 Klarna said that was about two in three service chats and estimated the workload equivalent of about 700 full-time agents.",caveat:"Work-equivalent capacity, not an estimate of jobs lost.",source:"klarna"}
  ],
  timeline:[
   {year:1965,label:"Calculator",did:"Performs arithmetic.",trigger:"A person selects each input and operation.",attention:"Beside each operation.",source:"chapter"},
   {year:1979,label:"VisiCalc",did:"Recalculates a linked grid after an input changes.",trigger:"A person constructs the model or changes a cell.",attention:"At the formula, then at an unexpected result.",source:"visicalc"},
   {year:1998,label:"PageRank",did:"Ranks pages partly through their link structure.",trigger:"A person runs a search.",attention:"After the list has already ordered what you see.",source:"pagerank"},
   {year:2016,label:"AlphaGo · move 37",did:"In March, AlphaGo beat Lee Sedol 4–1. Move 37 surprised experts in game two.",trigger:"The rules define the game; the system searches for a move.",attention:"After a search a person cannot individually retrace.",source:"go"},
   {year:2016,label:"COiN",scale:0,attention:"At the extracted fields and exceptions, after the first pass."},
   {year:2021,label:"Copilot",did:"Offers a code completion.",trigger:"A developer edits a file.",attention:"At a proposed first move, with accept, edit or discard still available.",source:"copilot"},
   {year:2022,label:"ChatGPT",did:"Returns a draft or answer in ordinary language.",trigger:"A person asks a question or requests a draft.",attention:"At a formed response, rather than a blank page.",source:"chatgpt"},
   {year:2024,label:"Klarna",scale:1,attention:"At the volume handled, quality and the exceptions people still see."},
   {year:2026,label:"Agents",did:"Carry a bounded outcome through several steps. 2026 is the chapter's vantage point, not the date agents began.",trigger:"A person or workflow assigns a goal and permissions.",attention:"At the outcome and exceptions, after intermediate choices.",source:"chapter"}
  ],
  eras:[
   {title:"TELLING",role:"Operator",trigger:["Ask about a specific clause.","Request one suggested response.","Run one benchmark or edit."],review:["Compare the answer with the clause.","Check the draft alongside the request.","Inspect the result and the input."],feel:"I’m using a tool."},
   {title:"DOING",role:"Supervisor / signer",trigger:["Delegate the review and proposed changes.","Give the system the routine queue and an escalation rule.","Delegate a bounded tuning task."],review:["Check material omissions and hold or edit the recommendation.","Review exceptions and sample routine outcomes.","Check the result and trace against agreed boundaries."],feel:"I arrive after the work."},
   {title:"BECOMING",role:"Owner of objective and evaluation",trigger:["Set criteria for testing improved contract-review methods.","Set outcomes, limits and tests for proposed process changes.","Set the objective, constraints and evaluator for repeated search."],review:["Test what the evaluator misses, and monitor changes across versions.","Check for shortcut behaviour and test independent exceptions.","Verify the evaluator, independent tests and rollback conditions."],feel:"I’m verifying a system that keeps changing."}
  ],
  threshold:{base:20,options:[
   ["person","Add a person","The next increment still goes to a person. Identify which part of the work needs judgement or presence."],
   ["software","Buy more software capacity","This would put the next increment on the machine side. Count the checking and exception costs before calling it capacity."],
   ["narrow","Narrow the service","The workload shrinks instead of moving. Record what customers would lose."],
   ["queue","Accept a longer queue","The capacity decision is postponed. Check whose waiting time grows and how long that is tolerable."]]},
  safeguards:["Right to inspect evidence","Minimum review time","Direct route to human appeal","Record of every override"],
  fields:[["task","Task to watch"],["reliable","What must become reliable?"],["did","What did the system do?"],["checked","What did a person have to check?"],["changed","Which intervention changed the result?"],["cost","What did the whole process cost?"]]
 },
 sources:{
  chapter:["Campos & Hatamleh, Chapter 1 v5 (18 October 2026)","../../book%20content/chapter_1/The_Last_Hire_Chapter_01_When_the_Tool_Starts_Deciding_v5.pdf"],
  klarna:["Klarna first-month announcement (27 February 2024)","https://www.prnewswire.com/news-releases/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month-302072740.html"],
  coin:["JPMorgan Chase, 2016 annual report, Matt Zames letter","https://reports.jpmorganchase.com/investor-relations/2016/ar-ceo-letter-matt-zames.htm"],
  visicalc:["Dan Bricklin, the original Apple II VisiCalc (1979)","https://bricklin.com/history/saiproduct1.htm"],
  pagerank:["Brin & Page, The Anatomy of a Large-Scale Hypertextual Web Search Engine (1998)","https://research.google/pubs/the-anatomy-of-a-large-scale-hypertextual-web-search-engine/"],
  go:["Google DeepMind, AlphaGo and the Lee Sedol match (2016)","https://deepmind.google/research/alphago/"],
  copilot:["GitHub, introducing Copilot (29 June 2021)","https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/"],
  chatgpt:["OpenAI, Introducing ChatGPT (30 November 2022)","https://openai.com/index/chatgpt/"],
  mars:["NASA, Earth–Mars one-way light time (2026)","https://science.nasa.gov/mission/voyager/voyager-1/voyager-1-what-is-a-light-day/"],
  tensor:["Fawzi et al., Discovering faster matrix multiplication algorithms (2022)","https://www.nature.com/articles/s41586-022-05172-4"],
  evolve:["Google DeepMind, AlphaEvolve (14 May 2025)","https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/"],
  cset:["CSET, When AI Builds AI (January 2026 workshop report)","https://cset.georgetown.edu/publication/when-ai-builds-ai/"]
 }
};

