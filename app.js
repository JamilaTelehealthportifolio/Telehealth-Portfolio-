const projects=[
{id:'voice',cat:['ai','operations'],kind:'Conversational AI',status:'Capstone · tested scenarios',title:"Tasty’s AI Voice Receptionist",desc:'A voice-powered restaurant receptionist designed to answer questions, record orders, check availability and confirm table reservations.',tools:['Retell AI','n8n','Google Sheets','Gmail'],problem:'Busy restaurants can miss calls, lose order details or promise the same reservation slot twice.',solution:'Built a voice receptionist with three custom functions connected to n8n webhooks. It collects and reads back order details, checks availability before promising a table, and records confirmed orders and bookings.',features:['Customer FAQs and order support','Availability checking before confirmation','Order and reservation tracking','Email confirmations and double-booking prevention'],outcome:'I tested a pickup order and a reservation. When I requested the same slot again, the receptionist declined the second booking.',note:'The browser demonstration below recreates the reservation logic with fictional data; it is not the Retell voice service.',links:[]},
{id:'telegram',cat:['ai','operations'],kind:'AI productivity',status:'Built · documented tests',title:'AI Personal Assistant on Telegram',desc:'A personal assistant that brings email and calendar management into one conversational interface, with confirmations for sensitive actions.',tools:['n8n','Gemini','Telegram','Gmail','Calendar'],problem:'Checking emails, planning events and rescheduling appointments across different apps takes time away from clinical and business work.',solution:'Designed a Telegram assistant using Gemini, n8n tools and chat-specific memory. Calendar and email actions are conversational, with explicit confirmation before sensitive changes.',features:['Email summaries and draft replies','Calendar lookup and event creation','Rescheduling and deletion confirmations','Date handling in Africa/Lagos timezone'],outcome:'I tested email and calendar actions. One reply test did not return a confirmation, so that path still needs verification.',note:'The interactive preview uses mock email and calendar records. It never accesses or modifies a real account.',links:[]},
{id:'realty',cat:['ai','operations'],kind:'Customer-facing AI',status:'Fictional assessment demo',title:'Evolve Realty Telegram Chatbot',desc:'A property-assistance chatbot designed around structured property records, FAQ lookup and truthful availability responses.',tools:['Telegram','n8n','Gemini','Google Sheets'],problem:'Property enquiries require relevant listings and accurate availability, without inventing prices or presenting sold properties as available.',solution:'Built an assessment workflow linking Telegram and Gemini with a fictional Google Sheets property catalogue and FAQ data. The agent is designed to use only recorded details and exclude unavailable listings.',features:['Property search by location, type and budget','FAQ and viewing-enquiry guidance','Source-grounded responses','Separation of active and unavailable listings'],outcome:'I documented the workflow and FAQ test runs. The export remains a draft. The preview uses a small fictional catalogue.',note:'All properties and prices shown in the interactive preview are fictional; no payments, leads or real bookings are collected.',links:[]},
{id:'tracker',cat:['health','operations','ai'],kind:'Healthcare operations',status:'Workflow design',title:'Provider Tracking & Reporting System',desc:'A structured tracking workflow for healthcare providers, location mapping, reporting, overdue tasks and programme visibility.',tools:['Airtable','Make.com','Forms','Dashboards'],problem:'Fragmented provider records make it difficult for programme teams to track reporting status and follow up reliably.',solution:'Designed and configured an Airtable-based workflow connecting provider records with location, LGA, cluster and status. Built reminder and follow-up logic with an operational dashboard for overdue activities.',features:['Structured provider records','Status, location and cluster views','Overdue reporting and follow-up logic','Management visibility and notifications'],outcome:'I organised the tracker around reporting status so coordinators could identify outstanding reports and assign follow-up.',note:'Interactive demonstration is an illustrative browser-only dashboard with fictional provider IDs. It does not use real healthcare records.',links:[]},
{id:'telehealth',cat:['health','operations'],kind:'Digital health service design',status:'Documented workflow',title:'Virtual Consultation & Telehealth Workflow',desc:'An implementation blueprint that connects intake, scheduling, preparation, virtual consultations and follow-up.',tools:['Telehealth','Process mapping','SOPs','Patient journey'],problem:'Successful virtual care requires more than a video call. Staff need defined responsibilities, scheduling, privacy and follow-up processes.',solution:'Created a telehealth consultation workflow covering appointment scheduling, pre-consultation preparation, clinician review, consultation, documentation, patient education and follow-up.',features:['Patient journey and staff roles','Appointment readiness and reminders','Privacy and identity checks','Follow-up, documentation and feedback'],outcome:'A documented workflow and telehealth support portfolio provide planning and staff enablement materials. Implementation outcomes are not independently measured.',note:'The preview is a simulated administrative workflow, not a clinical tool or medical advice service.',links:[]},
{id:'programme',cat:['health','operations'],kind:'Public health practice',status:'Professional experience',title:'PHC & Immunisation Programme Reporting',desc:'Frontline programme monitoring, recurring root-cause analysis, reporting and healthcare worker capacity building.',tools:['DHIS2','ODK','REDCap','Root-cause analysis'],problem:'Programme implementation requires reliable reporting, identification of operational gaps and practical follow-up with frontline teams.',solution:'Prepared recurring PHC and immunisation root-cause analysis and monthly immunisation reports. Supported reviews, corrective action discussions, and training of nurses and CHEWs.',features:['Routine reporting and documentation','Identification of implementation challenges','Training and knowledge-sharing','Operational follow-up and accountability'],outcome:'I used the reports to identify gaps, discuss corrective actions and agree follow-up with frontline teams.',note:'The demonstration shows an example reporting review with hypothetical operational issues, not actual clinic data.',links:[]}
];
projects[0].links=[['View receptionist workflow','voice.png']];
projects[1].links=[['View assistant workflow','assistant.png']];
projects[2].links=[['View property workflow','realty.jpg']];
projects.find(p=>p.id==='tracker').links=[['Provider reporting dashboard (redacted)','evidence/provider-dashboard.webp']];
projects.find(p=>p.id==='telehealth').links=[['Related patient appointment reminder setup','evidence/patient-reminder.webp']];
projects.find(p=>p.id==='voice').links.push(['Retell manual reservation test (cropped)','evidence/retell-reservation-test.webp']);

projects.unshift(projects.splice(3,1)[0]);
projects.splice(2,0,{id:'fitness',cat:['fitness','ai'],kind:'Conversational design',status:'Reconstructed preview',title:'Fitness Trainer Agent',desc:'I developed a fitness trainer agent in Voiceflow. Try a sample conversation that turns a training preference into a structured session outline.',tools:['Voiceflow','Conversation design'],problem:'A broad request like “Help me plan a session” leaves the trainer guessing about the person’s priorities and available time.',solution:'I built the original agent in Voiceflow. For this portfolio, I recreated a short interaction with two decisions. The visitor chooses a focus and a time limit, then reviews a proposed outline.',features:['Choose mobility or strength as a focus','Compare short and longer sessions','Change one preference and regenerate the outline'],outcome:'The preview illustrates how the conversation can narrow a broad request into a manageable plan. It runs locally and does not collect personal health information.',note:'This is a new illustrative reconstruction. The original Voiceflow deployment is not connected.',links:[]});
const tags=a=>'<div class="tags">'+a.map(v=>'<span>'+v+'</span>').join('')+'</div>';
const briefs={
tracker:['Airtable workflow design','Give programme leads a single view of overdue reports so they can prioritise follow-up by location.'],
telehealth:['Telehealth service design','Clarify who prepares the patient, who reviews the consultation and who follows up after the visit.'],
programme:['Programme monitoring and reporting','Turn gaps in monthly immunisation reports into specific issues that supervisors can investigate with frontline teams.'],
voice:['Voice agent development','Let callers place an order or reserve a table while preventing two bookings for the same slot.'],
telegram:['AI assistant development','Bring email and calendar tasks into one chat while keeping the user in control of sensitive actions.'],
realty:['Chatbot design and integration','Match each enquiry to available properties and flag when the catalogue has no suitable listing.'],
fitness:['Voiceflow conversation design','Help someone choose a session that fits their goal and available time through two short questions.']
};
const leads={
tracker:'Which providers still need a follow-up? Filter a sample reporting queue by submission status.',
voice:'See how a restaurant receptionist checks availability before confirming a table and handles a second request for the same slot.',
fitness:'Choose a training goal and session length to explore a reconstruction of my Voiceflow trainer.',
telegram:'Review an email draft or a proposed calendar change before the assistant takes action.',
realty:'Search a fictional property catalogue by location, budget and transaction type. Only available listings appear.',
telehealth:'Follow a virtual visit from intake to handover and see where the care team takes responsibility.',
programme:'Explore how I investigate reporting delays, identify gaps and assign follow-up in immunisation programmes.'
};
const ordered=['tracker','telehealth','programme','voice','telegram','realty','fitness'].map(id=>projects.find(p=>p.id===id));
const render=(filter='all')=>{document.getElementById('projects').innerHTML=ordered.filter(p=>filter==='all'||p.cat.includes(filter)).map(p=>
'<article class="project"><div class="discipline">'+(p.links.length?'<a class="previewLink" href="'+p.links[0][1]+'" target="_blank" rel="noopener"><img src="'+p.links[0][1]+'" alt="'+p.title+'"><span>Project preview</span></a>':'')+''+p.kind+'<small>'+p.status+'</small></div><div><h3>'+p.title+'</h3><p>'+leads[p.id]+'</p><p style="font-size:.88rem;margin-top:.7rem"><strong>My role</strong> · '+briefs[p.id][0]+'</p></div><button class="button secondary" data-project="'+p.id+'" aria-label="Explore '+p.title+'">Explore case</button></article>').join('')};
const dialog=document.getElementById('case-dialog'), content=document.getElementById('case-content');
let active=null,bookings=new Set(),pending=null,step=0;
const demoMarkup=id=>{
const common='<div class="demo-result" id="result" role="status">Choose an option to explore the workflow.</div>';
const options=(id,label,vals)=>'<label for="'+id+'">'+label+'</label><select id="'+id+'">'+vals.map(v=>'<option>'+v+'</option>').join('')+'</select>';
if(id==='fitness')return options('focus','Choose your session focus',['Mobility','Strength'])+options('minutes','Available time',['15 minutes','30 minutes'])+'<button class="button primary" id="run">Build sample outline</button>'+common;
if(id==='voice')return '<div class="demo-grid">'+options('when','Reservation time',['Today, 18:00','Today, 19:00','Tomorrow, 18:00','Tomorrow, 19:00'])+options('guests','Party size',['2','4','6'])+'</div><button class="button primary" id="run">Check availability</button> <button class="button secondary" id="confirm" disabled>Confirm booking</button>'+common+'<small>Try booking the same time twice to see double-booking prevention.</small>';
if(id==='telegram')return options('request','Ask the assistant',['Summarise sample emails','Show today’s calendar','Draft a follow-up email','Reschedule project review'])+'<button id="run" class="button primary">Send request</button> <button id="confirm" class="button secondary" disabled>Confirm simulated action</button>'+common;
if(id==='realty')return '<div class="demo-grid">'+options('area','Location',['Lekki','Ikeja','Ikoyi','Abuja'])+options('type','Transaction',['Sale','Rent'])+'</div>'+options('budget','Maximum budget',['Any budget','₦90,000,000','₦5,500,000','₦2,500,000'])+'<button id="run" class="button primary">Search listings</button>'+common;
if(id==='tracker')return options('request','Provider reporting status',['All records','Overdue only','Submitted only'])+'<button class="button primary" id="run">Apply filter</button>'+common;
if(id==='telehealth')return '<p>Follow a sample appointment from scheduling through administrative follow-up.</p><button id="run" class="button primary">Start workflow</button> <button id="reset" class="button secondary">Reset</button>'+common;
return options('request','Review a sample operational issue',['Late routine reports','Staff training gap','Incomplete programme records'])+'<button class="button primary" id="run">Review issue</button>'+common;
};
function show(id){active=projects.find(p=>p.id===id);if(!active)return;const p=active;bookings=new Set();pending=null;step=0;content.innerHTML='<div class="case-intro"><div class="project-meta"><span>'+p.kind+'</span><span class="status">'+p.status+'</span></div><h2 id="case-title">'+p.title+'</h2><p>'+p.desc+'</p>'+tags(p.tools)+'</div><div class="case-cols"><section><h3>The challenge</h3><p>'+p.problem+'</p></section><section><h3>Objective</h3><p>'+briefs[id][1]+'</p></section><section><h3>My role</h3><p><strong>'+briefs[id][0]+'</strong></p></section><section><h3>Implementation</h3><p>'+p.solution+'</p></section><section><h3>Key tasks</h3><ul>'+p.features.map(x=>'<li>'+x+'</li>').join('')+'</ul></section><section><h3>Outcome</h3><p>'+p.outcome+'</p></section></div><section class="demo"><h3>Try an interactive demonstration</h3><p>'+p.note+'</p>'+demoMarkup(id)+'</section>'+(p.links.length?'<section class="evidence"><h3>Project preview</h3><p class="evidence-note">Selected workflow designs and test records. Some details are hidden for privacy.</p><div class="case-evidence-grid">'+p.links.map(l=>'<a class="case-evidence-card" href="'+l[1]+'" target="_blank" rel="noopener"><img loading="lazy" src="'+l[1]+'" alt="'+l[0]+'"><span>'+l[0]+'</span><small>Open full image</small></a>').join('')+'</div></section>':'');content.onchange=()=>{pending=null;const c=document.getElementById("confirm");if(c)c.disabled=true;output("Selection changed. Run the check again.");};dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';document.getElementById('run').onclick=run;const confirm=document.getElementById('confirm');if(confirm)confirm.onclick=confirmAction;const reset=document.getElementById('reset');if(reset)reset.onclick=()=>{step=0;document.getElementById('run').textContent='Start workflow';document.getElementById('run').disabled=false;output('Workflow reset.');};};
const val=id=>document.getElementById(id).value;
const output=s=>document.getElementById('result').textContent=s;
function run(){let id=active.id;const btn=document.getElementById('confirm');if(btn)btn.disabled=true;pending=null;
if(id==='fitness'){const t=parseInt(val('minutes')),m=t===15?3:5;output(val('focus')+' session · '+t+' minutes\nWarm-up · '+m+' min\n'+(val('focus')==='Mobility'?'Gentle range-of-motion practice':'Bodyweight movement practice')+' · '+(t-2*m)+' min\nCool-down · '+m+' min');return}
if(id==='voice'){let when=val('when'),guests=val('guests');if(bookings.has(when)){output('That time is already reserved in this demo. Please select another available time.');return}pending={when,guests};output('Available: '+when+' for '+guests+' guests. Confirm to reserve this slot.');btn.disabled=false;}
else if(id==='telegram'){let r=val('request');if(r==='Summarise sample emails')output('Sample inbox: 2 messages.\n• Project team: Please review the updated workflow.\n• Operations: Reminder to submit weekly report.');else if(r==='Show today’s calendar')output('Sample calendar:\n10:00 · Project review\n14:00 · Planning session\nTimezone: Africa/Lagos');else{pending={request:r};output(r==='Draft a follow-up email'?'Draft to sample recipient:\nThank you for the update. I will review the workflow and follow up shortly.\nConfirm before sending.':'Proposed change: move the 10:00 project review to 11:00. Confirm before updating.');btn.disabled=false;}}
else if(id==='realty'){let listings=[{area:'Lekki',type:'Sale',price:85000000,name:'3-bedroom apartment'},{area:'Lekki',type:'Rent',price:5500000,name:'2-bedroom apartment'},{area:'Abuja',type:'Rent',price:2200000,name:'2-bedroom rental'}];let budget=val('budget')==='Any budget'?Infinity:Number(val('budget').replace(/[^0-9]/g,''));let matches=listings.filter(x=>x.area===val('area')&&x.type===val('type')&&x.price<=budget);output(matches.length?matches.map(x=>x.area+' · '+x.name+'\n₦'+x.price.toLocaleString('en-NG')+(x.type==='Rent'?' annual rent':' asking price')+'\nStatus: available (fictional)').join('\n\n'):'No matching available listings in this sample catalogue. Try a different location, transaction or budget.');}
else if(id==='tracker'){const data=[['P-001','Submitted'],['P-002','Overdue'],['P-003','Submitted'],['P-004','Overdue'],['P-005','Submitted']];const f=val('request'),rows=data.filter(x=>f==='All records'||x[1]===f.replace(' only',''));output(rows.map(x=>x[0]+' · '+x[1]).join('\n')+'\n\n'+rows.length+' fictional provider records shown.');}
else if(id==='telehealth'){const s=['Intake: collect essential administrative details and confirm consent.','Scheduling: assign appointment slot and send preparation instructions.','Readiness: verify appointment details and confirm connection requirements.','Consultation: hand off to the qualified clinician for care.','Follow-up: record visit outcome and schedule any agreed next steps.'];output(s[step]);step++;const b=document.getElementById('run');b.textContent=step===s.length?'Workflow complete':'Continue to next stage';b.disabled=step===s.length;}
else{let r=val('request');let out={'Late routine reports':'Check reporting deadlines, connectivity and staff workload. Assign follow-up to the reporting focal person.','Staff training gap':'Review the relevant workflow, identify competency needs and arrange a supervised refresher.','Incomplete programme records':'Check missing fields, reconcile source records and agree a verification step with the responsible team.'};output('Sample review: '+r+'\n'+out[r]+'\nDocument action, owner and review date.');}}
function confirmAction(){if(!pending)return;if(active.id==='voice'){bookings.add(pending.when);output('Simulated booking confirmed: '+pending.when+' · '+pending.guests+' guests. No real reservation was made.');}else output('Simulated action confirmed. No email was sent and no calendar was changed.');pending=null;document.getElementById('confirm').disabled=true;}
document.getElementById('projects').addEventListener('click',e=>{let b=e.target.closest('[data-project]');if(b)show(b.dataset.project)});
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});render(b.dataset.filter)});
document.getElementById('close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{document.body.style.overflow=''});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
if(document.getElementById('menu'))document.getElementById('menu').onclick=e=>{const n=document.getElementById('navlinks');const on=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',on);};document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>{document.getElementById('navlinks').classList.remove('open');document.getElementById('menu').setAttribute('aria-expanded','false')}));
if(document.getElementById('print'))document.getElementById('print').onclick=()=>window.print();if(document.getElementById('copy'))document.getElementById('copy').onclick=async()=>{try{await navigator.clipboard.writeText('jamilahva19@gmail.com');document.getElementById('copy-status').textContent=' Email copied.'}catch{document.getElementById('copy-status').textContent=' Copy manually: jamilahva19@gmail.com'}};
render();

// Intentional, finite motion; no effect conceals essential content.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const motionDurations={fast:180,base:320,slow:560,stage:740};
const entranceSelector='.section-head,.project,.brief,.timeline article,.credential-grid article,.expert-grid article,.steps div,.contact-inner';
let entranceObserver=null;
function observeEntrances(){
 if(reduceMotion.matches||!('IntersectionObserver' in window))return;
 if(!entranceObserver)entranceObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
     if(!entry.isIntersecting)return;
     const el=entry.target; entranceObserver.unobserve(el);
     const group=el.parentElement; const position=Array.from(group.children).indexOf(el);
     el.animate([{opacity:.28,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:motionDurations.slow,delay:Math.min(position,3)*55,easing:'cubic-bezier(.2,.8,.2,1)'});
   });
 },{threshold:.10});
 document.querySelectorAll(entranceSelector).forEach(el=>entranceObserver.observe(el));
}
observeEntrances();
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',observeEntrances));
if(!reduceMotion.matches){
 new MutationObserver(records=>{
   const seen=new Set();
   records.forEach(record=>{
     const target=record.target;
     if(target.matches?.('output,#result')&&!seen.has(target)){
       seen.add(target);
       target.animate([{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:motionDurations.base,easing:'cubic-bezier(.2,.8,.2,1)'});
     }
   });
 }).observe(document.body,{childList:true,subtree:true});
}
const flow=document.querySelector('.flow-showcase');
if(flow){
 const nodes=[...flow.querySelectorAll('.flow-node')],rail=flow.querySelector('.flow-rail i'),button=document.getElementById('flow-replay');
 let timerIds=[];
 const playFlow=()=>{
   timerIds.forEach(clearTimeout);timerIds=[];
   nodes.forEach(n=>n.classList.remove('flow-active','flow-done'));
   rail.style.setProperty('--flow-progress','0');
   if(reduceMotion.matches){
     nodes.forEach(n=>n.classList.add('flow-done'));rail.style.setProperty('--flow-progress','1');return;
   }
   nodes.forEach((node,i)=>{timerIds.push(setTimeout(()=>{
     nodes.forEach((n,j)=>{n.classList.toggle('flow-active',j===i);n.classList.toggle('flow-done',j<i)});
     rail.style.setProperty('--flow-progress',String(i/(nodes.length-1)));
   },i*870));});
   timerIds.push(setTimeout(()=>{nodes.forEach(n=>{n.classList.remove('flow-active');n.classList.add('flow-done')});rail.style.setProperty('--flow-progress','1')},2610));
 };
 button.addEventListener('click',playFlow);
 if('IntersectionObserver' in window){const flowObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){playFlow();flowObserver.disconnect()}},{threshold:.40});flowObserver.observe(flow)}else playFlow();
}
const readProgress=document.querySelector('.reading-progress i');
if(readProgress&&!reduceMotion.matches){
 let ticking=false;
 const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;readProgress.style.transform='scaleX('+Math.max(0,Math.min(1,max>0?scrollY/max:0))+')';ticking=false;};
 updateProgress();window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateProgress)}},{passive:true});
}
