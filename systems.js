// Quest Ledger, Workshop, Honours, Journal. Shares N, D, S, st(), save(), toast(), DISC with the Atlas.
const K="polymath2",ST=["Conception","Investigation","Design","Construction","Testing","Refinement","Presentation"];
const CX={Learning:30,Practice:40,Discovery:30,Technical:60,Interdisciplinary:50,Boss:250};
const LBL={locked:"Locked",available:"Available",acc:"Accepted",prog:"In progress",done:"Completed"},WM={Normal:150,Exam:30,Recovery:0};
const JT=["Daily Reflection","Question","Scientific Observation","Philosophical Reflection","Project Log","Intellectual Connection","Personal Insight"];
const PR=["What did I learn that I did not know before?","What surprised me?","What remains unclear?","Which assumptions did I make?","What evidence supports my conclusion?","How does this connect to another discipline?","Can I explain this in my own words?","What would I investigate next?","Has my understanding changed?"];
const CU=["Why does a ball thrown straight up spend as long rising as falling?","How did people measure the Earth before satellites?","What would change if gravity were slightly weaker?","Which of my beliefs about science came from one memorable example?","Why is a map always wrong in some way, yet useful?","Could I tell if a coin is fair from 20 flips?","What is the smallest thing I could measure at home, and how?"];
const VK=["Research idea","Potential project","Open question","Discovery","Hypothesis","Invention"],IC={"Scholarship":"❦","Scientific Inquiry":"⚛","Technical Mastery":"λ","Interdisciplinary Thought":"∞","Creation":"⚙","Intellectual Character":"✎"};
// id,title,category,discipline,difficulty,minutes,node,description,completion criteria,project
const QS=[
["q-measure","Measure and Report","Learning","P","Easy",50,"P1","Measure one real object three ways. Report each value with its uncertainty and say which you trust most.","Three measurements with units and uncertainties, and a reason for your choice."],
["q-unknown","Solve for the Unknown","Learning","M","Easy",50,"M1","Rearrange v = u + at for each variable and explain what each step preserves.","Worked rearrangements with a plain reason for every step."],
["q-motion","Motion Problem Set","Practice","P","Medium",50,"P3","Solve four constant-acceleration problems and sketch the matching graphs.","Four solutions with units, and one graph checked against its equation."],
["q-ramp","Galileo’s Ramp","Discovery","H","Medium",50,"H3","Find how Galileo used inclined planes to study falling, and what he could not measure directly.","Your explanation of the method, its main difficulty, and one source you used."],
["q-euler","Euler’s Little Steps","Technical","C","Medium",60,"C6","Simulate constant acceleration in Python with small time steps and compare with the exact formula.","Code or a link, the observed error, and how it changes with step size."],
["q-assume","Assumptions of My Simulation","Interdisciplinary","F","Medium",50,"F4","List every assumption in your simulation and say which could break it.","At least four assumptions, each tied to a physical or mathematical idea."],
["q-box","The Bouncing Box","Boss","C","Hard",150,"B1","Build the 2D physics simulation in your Workshop project, then document the physics and its limits.","Project at Testing stage or later, with results and limitations written here.","bouncing-box"],
["q-circuit","Circuit Match","Practice","P","Medium",40,"P10","Build a simple virtual circuit, calculate the current, then compare with the simulator.","Your calculation, the simulated value and the percent difference."],
["q-orbit","Plot an Orbit","Technical","C","Hard",60,"C9","Integrate a two-body orbit and plot energy over time.","Code or a link, a description of the orbit, and what the energy drift shows."],
["q-solar","The Solar System Simulator","Boss","C","Hard",150,"B2","Model the Sun and planets, then compare with real data.","Project at Testing stage or later, with assumptions and a comparison written here.","solar-system"],
["q-life","Life in Numbers","Boss","C","Hard",150,"B3","Model one biological mechanism and explain what it shows.","Project at Testing stage or later, with limits and biological meaning written here.","life-in-numbers"],
["q-poly","The Polymath Project","Boss","E","Hard",300,"B4","Complete your self-chosen interdisciplinary creation.","Project at Testing stage or later, covering the nine required elements.","polymath-project"]
].map(a=>({id:a[0],t:a[1],c:a[2],d:a[3],df:a[4],m:a[5],n:a[6],desc:a[7],crit:a[8],proj:a[9],xp:CX[a[2]]}));
const mk=(id,t,d,disc,q)=>({id,title:t,desc:d,disc,q,stage:0,status:"planned",tasks:[],log:[],notes:"",links:"",results:"",refl:"",done:null,feat:1});
let X={q:{},p:null,j:[],v:[],a:{},mode:"Normal"},V="atlas",qs=null,ps=null,qc="All",ed=null,dc=null,jf={c:"",d:"",s:""},jpre=null,pi=0;
try{Object.assign(X,JSON.parse(localStorage.getItem(K)||"{}"))}catch(e){}
if(!X.p)X.p=[mk("bouncing-box","The Bouncing Box","A Python 2D physics simulation of motion, gravity, collisions and energy.",["P","M","C","F"],"How do my assumptions limit what the simulation can predict?"),mk("solar-system","The Solar System Simulator","A simplified orbital simulation of gravity and celestial motion.",["A","P","M","C"],"How well does a simple gravity model reproduce real orbits?"),mk("life-in-numbers","Life in Numbers","A computational model of one biological mechanism.",["B","M","C"],"Which mechanism will I model, and what does it explain?"),mk("polymath-project","The Polymath Project","A substantial interdisciplinary creation.",["E","M","C","B"],"What problem will I choose, and why does it matter?")];
const sys=document.getElementById("sys"),sv=()=>{try{localStorage.setItem(K,JSON.stringify(X))}catch(e){}};
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const P=id=>X.p.find(p=>p.id===id),today=()=>new Date().toISOString().slice(0,10),val=i=>(document.getElementById(i)||{}).value||"";
const qst=q=>(X.q[q.id]||{}).s||(st(N[q.n])==="l"?"locked":"available");
function questXP(){return QS.reduce((s,q)=>s+(qst(q)==="done"?q.xp:0),0)}
const dn=c=>QS.filter(q=>q.c===c&&qst(q)==="done").length,ms=a=>a.filter(i=>S[i]==="m").length,pd=()=>X.p.filter(p=>p.status==="completed");
const AC=[
["first-inquiry","The First Inquiry","Initiate","Scholarship","Complete your first learning quest.",()=>[Math.min(1,dn("Learning")),1]],
["quest-keeper","Keeper of the Ledger","Apprentice","Scholarship","Complete five quests, each with evidence.",()=>[Math.min(5,QS.filter(q=>qst(q)==="done").length),5]],
["mathematician","The Mathematician","Scholar","Scholarship","Master every Quarter I mathematics node.",()=>[ms(["M1","M2","M3","M4","M5","M6"]),6]],
["scholars-seal","The Scholar’s Seal","Master","Scholarship","Master every node of Quarter I.",()=>[D.filter(n=>n.q===1&&S[n.id]==="m").length,D.filter(n=>n.q===1).length]],
["natural-philosopher","The Natural Philosopher","Apprentice","Scientific Inquiry","Master Newton’s Laws and Scientific Reasoning.",()=>[ms(["P4","F3"]),2]],
["investigator","The Investigator","Initiate","Scientific Inquiry","Complete a discovery quest.",()=>[Math.min(1,dn("Discovery")),1]],
["artificer","The Artificer","Apprentice","Technical Mastery","Complete a technical quest with evidence.",()=>[Math.min(1,dn("Technical")),1]],
["interdisciplinary-quest","Bridge Builder","Apprentice","Interdisciplinary Thought","Complete an interdisciplinary quest.",()=>[Math.min(1,dn("Interdisciplinary")),1]],
["interdisciplinary-mind","The Interdisciplinary Mind","Scholar","Interdisciplinary Thought","Complete a Workshop project that uses three or more disciplines.",()=>[Math.min(1,pd().filter(p=>p.disc.length>=3).length),1]],
["first-creation","First Creation","Apprentice","Creation","Complete a Workshop project.",()=>[Math.min(1,pd().length),1]],
["idea-to-invention","From Idea to Invention","Initiate","Creation","Promote an Idea Vault entry to a project.",()=>[Math.min(1,X.v.filter(v=>v.proj).length),1]],
["polymath","The Polymath","Master","Creation","Master the final node and complete The Polymath Project.",()=>[(S.B4==="m"?1:0)+(pd().some(p=>p.id==="polymath-project")?1:0),2]],
["curious-mind","Curious Mind","Apprentice","Intellectual Character","Write five journal entries of at least 60 characters.",()=>[Math.min(5,X.j.filter(j=>j.body.length>=60).length),5]],
["changed-mind","Changed My Mind","Scholar","Intellectual Character","Write a Personal Insight entry of at least 100 characters.",()=>[Math.min(1,X.j.filter(j=>j.c==="Personal Insight"&&j.body.length>=100).length),1]]];
function ach(){AC.forEach(a=>{const r=a[5]();if(r[0]>=r[1]&&!X.a[a[0]]){X.a[a[0]]=today();toast("Honour earned: "+a[1])}});sv()}
const op=(arr,cur)=>arr.map(a=>`<option value="${E(a[0])}"${a[0]===cur?" selected":""}>${E(a[1])}</option>`).join("");
function showView(v){V=v;const a=v==="atlas";document.getElementById("q1").style.display=a?"":"none";document.getElementById("qs").style.display=a?"":"none";sys.style.display=a?"none":"";document.querySelectorAll("nav [data-v]").forEach(b=>b.setAttribute("aria-current",b.dataset.v===v?"page":"false"));rs()}
function rs(){if(V!=="atlas")sys.innerHTML=({ledger:vLedger,workshop:vWork,honours:vHon,journal:vJournal})[V]()}
function vLedger(){const L=QS.filter(q=>qc==="All"||q.c===qc),T=WM[X.mode];let m=0;QS.forEach(q=>{const s=qst(q);if(s==="acc"||s==="prog")m+=q.m});
let o=`<h2>The Quest Ledger</h2><div class="qs">${Object.keys(WM).map(k=>`<button data-x="mode" data-i="${k}" aria-pressed="${X.mode===k}">${k}${WM[k]?" · about "+WM[k]+" min a week":" · no targets"}</button>`).join("")}</div><p class="note">${T?m+" minutes of accepted quests against about "+T+" a week. Nothing expires, and missed weeks cost nothing.":"Recovery mode: no deadlines and no targets. Explore only if you wish."}</p>`;
o+=`<div class="card"><b>Curiosity of the day.</b> ${CU[new Date().getDate()%CU.length]} <button data-x="cj">Write about it</button> <span class="note">Optional. No streaks.</span></div><div class="qs">${["All","Learning","Practice","Discovery","Technical","Interdisciplinary","Boss"].map(c=>`<button data-x="qf" data-i="${c}" aria-pressed="${qc===c}">${c}</button>`).join("")}</div><div class="cols"><div>`;
[["Active",s=>s==="acc"||s==="prog"],["Available",s=>s==="available"],["Completed",s=>s==="done"],["Locked",s=>s==="locked"]].forEach(g=>{const r=L.filter(q=>g[1](qst(q)));if(r.length)o+=`<h3>${g[0]}</h3>`+r.map(q=>`<button class="row" data-x="qo" data-i="${q.id}" aria-pressed="${qs===q.id}"><b>${E(q.t)}</b><br><small>${q.c} · ${DISC[q.d][0]} · ${q.df} · ${q.m} min · ${q.xp} XP</small></button>`).join("")});
return o+`</div><div>${qs?qDet(QS.find(q=>q.id===qs)):'<div class="card">Choose a quest to read its objectives and submit evidence.</div>'}</div></div>`}
function qDet(q){const s=qst(q),r=X.q[q.id]||{},p=q.proj&&P(q.proj);
return `<div class="card"><div class="tag">${q.c} · ${DISC[q.d][0]} · ${q.df} · ${q.m} min · ${q.xp} XP · ${LBL[s]}</div><h3>${E(q.t)}</h3><p>${E(q.desc)}</p><p><b>Completion criteria.</b> ${E(q.crit)}</p><p><b>Skill node.</b> <button data-x="node" data-i="${q.n}">${E(N[q.n].name)}</button> <span class="note">Completing this quest masters the node.</span></p>`+(p?`<p><b>Workshop project.</b> <button data-x="wp" data-i="${p.id}">${E(p.title)} · ${ST[p.stage]}</button> <span class="note">Must reach Testing or later.</span></p>`:"")+
(s==="locked"?`<p class="note">Locked until the node’s prerequisites are mastered.</p>`:s==="available"?`<button class="pri" data-x="qa" data-i="${q.id}">Accept quest</button>`:s==="done"?`<p><b>Evidence submitted ${r.at}.</b></p><p class="log">${E(r.ev)}</p>${r.rf?`<p><b>Reflection.</b> ${E(r.rf)}</p>`:""}<p class="note">XP was granted once. Revisiting grants nothing more.</p>`:`<label>Evidence (explanation, answer, code or link)<textarea id="ev" rows="6">${E(r.ev)}</textarea></label><label>Reflection, optional: what would you do differently?<textarea id="rf" rows="2">${E(r.rf)}</textarea></label><div class="acts"><button data-x="qsv" data-i="${q.id}">Save progress</button><button class="pri" data-x="qc" data-i="${q.id}">Submit and complete</button></div><p class="note" id="qm"></p>`)+`</div>`}
function vWork(){const p=ps&&P(ps);let o=`<h2>The Workshop</h2><div class="acts"><button class="pri" data-x="pn">New project</button></div><div class="cols"><div>`;
["active","planned","completed","archived"].forEach(s=>{const r=X.p.filter(p=>p.status===s);if(r.length)o+=`<h3>${s[0].toUpperCase()+s.slice(1)}</h3>`+r.map(p=>`<button class="row" data-x="wo" data-i="${p.id}" aria-pressed="${ps===p.id}"><b>${E(p.title)}</b><br><small>${ST[p.stage]} · ${p.disc.map(k=>DISC[k][0]).join(", ")||"no disciplines yet"}</small></button>`).join("")});
o+=`</div><div>${p?pDet(p):'<div class="card">Open a project to edit its workspace.</div>'}</div></div><h3>Portfolio</h3>`;
const c=pd();return o+(c.length?c.map(p=>`<div class="card"><b>${E(p.title)}</b> <span class="note">completed ${p.done}</span><br>${p.disc.map(k=>`<span class="pill">${DISC[k][0]}</span>`).join("")}<p>${E(p.desc)}</p><p><b>Results.</b> ${E(p.results)}</p><p><b>Reflection.</b> ${E(p.refl)}</p></div>`).join(""):'<p class="note">Completed projects collect here automatically.</p>')}
function pDet(p){const f=(k,l,r)=>`<label>${l}${r?`<textarea rows="${r}" data-fld="${k}">${E(p[k])}</textarea>`:`<input type="text" data-fld="${k}" value="${E(p[k])}">`}</label>`,rq=QS.filter(q=>q.proj===p.id);
return `<div class="card"><div class="tag">${p.status}${p.done?" · completed "+p.done:""}${p.feat?" · featured":""}</div>${f("title","Title")}${f("desc","Description",3)}${f("q","Research question or problem",2)}<div>${Object.keys(DISC).map(k=>`<button data-x="pd" data-k="${k}" aria-pressed="${p.disc.includes(k)}">${DISC[k][1]} ${DISC[k][0]}</button>`).join(" ")}</div>
<p><b>Stage</b> <span class="note">Move freely in either direction.</span><br>${ST.map((s,i)=>`<button data-x="pg" data-i="${i}" aria-pressed="${p.stage===i}">${s}</button>`).join(" ")}</p>
${p.status==="completed"?`<button data-x="po">Reopen project</button>`:`<label>Status<select data-fld="status">${op([["planned","Planned"],["active","Active"],["archived","Archived"]],p.status)}</select></label>`}
<h4>Tasks</h4>${p.tasks.map((t,i)=>`<button class="row" data-x="tt" data-i="${i}">${t.d?"☑":"☐"} ${E(t.t)}</button>`).join("")}<input type="text" id="nt" placeholder="New task"><button data-x="ta">Add task</button>
<h4>Experiment log</h4>${p.log.map(l=>`<p class="log"><small>${l.at}</small> ${E(l.t)}</p>`).join("")}<input type="text" id="nl" placeholder="What did you try, and what happened?"><button data-x="la">Add entry</button>
${f("notes","Notes",3)}${f("links","Resources, code and file links",2)}${f("results","Results and observations",3)}${f("refl","Final reflection",3)}
${rq.length?`<p><b>Related quests.</b> ${rq.map(q=>`<button data-x="qjump" data-i="${q.id}">${E(q.t)}</button>`).join(" ")}</p>`:""}
${p.status==="completed"?"":`<button class="pri" data-x="pf">Mark completed</button> <span class="note">Needs the Presentation stage, results and a reflection.</span>`}<p class="note" id="pm"></p></div>`}
function vHon(){const R=AC.map(a=>({a,r:a[5](),on:X.a[a[0]]})),ev=[];R.forEach(x=>x.on&&ev.push([x.on,"Honour: "+x.a[1]]));QS.forEach(q=>qst(q)==="done"&&ev.push([X.q[q.id].at,"Quest completed: "+q.t]));pd().forEach(p=>ev.push([p.done,"Project completed: "+p.title]));
return `<h2>Honours</h2><p class="note">${R.filter(x=>x.on).length} of ${R.length} honours earned. Each one comes from evidence in your quests, nodes, projects or journal.</p><div class="ach">`+R.map(({a,r,on})=>`<div class="card"><span class="seal${on?"":" off"}">${IC[a[3]]}</span><div><b>${E(a[1])}</b><br><span class="tag">${a[2]} · ${a[3]}</span><br>${E(a[4])}<br>${on?`<small>Earned ${on}</small>`:`<div class="bar"><i style="width:${r[0]/r[1]*100}%"></i></div><small>${r[0]} of ${r[1]}</small>`}</div></div>`).join("")+`</div><h3>Hall of Records</h3>`+(ev.length?ev.sort((a,b)=>b[0].localeCompare(a[0])).map(e=>`<p>${e[0]} — ${E(e[1])}</p>`).join(""):'<p class="note">Your milestones will be recorded here.</p>')}
function jtl(){const s=jf.s.toLowerCase(),L=X.j.filter(j=>(!jf.c||j.c===jf.c)&&(!jf.d||j.d===jf.d)&&(!s||(j.t+" "+j.body).toLowerCase().includes(s))).sort((a,b)=>b.at.localeCompare(a.at)||b.id.localeCompare(a.id));
return L.length?L.map(j=>`<div class="card"><div class="tag">${j.at} · ${j.c}${j.d?" · "+DISC[j.d][0]:""}</div><h3>${E(j.t||"Untitled")}</h3><div class="log">${E(j.body)}</div><p class="note">${[j.q&&"Quest: "+(QS.find(q=>q.id===j.q)||{}).t,j.p&&P(j.p)&&"Project: "+P(j.p).title,j.n&&N[j.n]&&"Node: "+N[j.n].name].filter(Boolean).map(E).join(" · ")}</p><div class="acts"><button data-x="je" data-i="${j.id}">Edit</button>${dc===j.id?`<button data-x="jy" data-i="${j.id}">Confirm delete</button>`:`<button data-x="jdl" data-i="${j.id}">Delete</button>`}</div></div>`).join(""):'<p class="note">No entries match.</p>'}
function vJournal(){const j=ed?X.j.find(x=>x.id===ed):jpre||{};const sl=(i,l,a,c)=>`<label>${l}<select id="${i}"><option value="">None</option>${op(a,c)}</select></label>`;
return `<h2>The Journal</h2><p class="note">Private to this browser. Write freely; nothing here is scored.</p><div class="card"><label>Title<input type="text" id="jt1" value="${E(j.t)}"></label><label>Kind<select id="jc">${op(JT.map(t=>[t,t]),j.c)}</select></label><label>Writing<textarea id="jb" rows="7" placeholder="Write freely.">${E(j.body)}</textarea></label><p><button data-x="jpr">Offer a prompt</button> <span class="note" id="pr"></span></p>${sl("jd","Discipline",Object.keys(DISC).map(k=>[k,DISC[k][0]]),j.d)}${sl("jq","Quest",QS.map(q=>[q.id,q.t]),j.q)}${sl("jp","Project",X.p.map(p=>[p.id,p.title]),j.p)}${sl("jn","Skill node",D.map(n=>[n.id,n.name]),j.n)}<div class="acts"><button class="pri" data-x="js">${ed?"Save changes":"Save entry"}</button>${ed?'<button data-x="jc0">Cancel</button>':""}<button data-x="jx">Export all as JSON</button></div><p class="note" id="jm"></p></div>
<h3>Timeline</h3><div class="card"><label>Kind<select data-j="c"><option value="">All</option>${op(JT.map(t=>[t,t]),jf.c)}</select></label><label>Discipline<select data-j="d"><option value="">All</option>${op(Object.keys(DISC).map(k=>[k,DISC[k][0]]),jf.d)}</select></label><label>Search<input type="text" data-j="s" value="${E(jf.s)}"></label></div><div id="jt">${jtl()}</div>
<h3>The Idea Vault</h3><div class="card"><label>Idea<input type="text" id="iv"></label><label>Kind<select id="ik">${op(VK.map(t=>[t,t]),"")}</select></label><button data-x="ia">Save idea</button></div>`+X.v.map(v=>`<div class="card"><span class="tag">${v.k}</span><p>${E(v.t)}</p>${v.proj?`<small>Promoted to a Workshop project.</small>`:`<button data-x="ip" data-i="${v.id}">Promote to project</button>`} <button data-x="iy" data-i="${v.id}">Remove</button></div>`).join("")}
sys.addEventListener("click",e=>{const b=e.target.closest("[data-x]");if(!b)return;const x=b.dataset.x,i=b.dataset.i,p=ps&&P(ps),msg=(id,t)=>{const m=document.getElementById(id);if(m)m.textContent=t};
switch(x){
case"mode":X.mode=i;break;case"qf":qc=i;break;case"qo":qs=i;break;case"qa":X.q[i]={s:"acc"};break;
case"qsv":X.q[i]={s:"prog",ev:val("ev"),rf:val("rf")};break;
case"qc":{const q=QS.find(z=>z.id===i),ev=val("ev").trim(),need=q.c==="Boss"?120:80;
if(ev.length<need)return msg("qm","Evidence needs at least "+need+" characters; you have "+ev.length+".");
if(q.proj&&(!P(q.proj)||P(q.proj).stage<4))return msg("qm","Move the linked project to Testing or later first.");
const l0=lvl();X.q[i]={s:"done",ev,rf:val("rf"),at:today()};if(S[q.n]!=="m"){S[q.n]="m";save()}
sv();ach();render();toast("Quest complete: "+q.t+", +"+q.xp+" XP."+(lvl()>l0?" New rank: "+TITLES[lvl()]+".":""));rs();return}
case"node":showView("atlas");pick(i);return;
case"wp":ps=i;showView("workshop");return;
case"qjump":qs=i;showView("ledger");return;
case"cj":jpre={t:"Curiosity: "+CU[new Date().getDate()%CU.length],c:"Question"};showView("journal");return;
case"wo":ps=i;break;
case"pn":{const n=mk("p"+Date.now(),"Untitled project","",[],"");n.feat=0;X.p.push(n);ps=n.id;break}
case"pd":if(p){const k=b.dataset.k;p.disc=p.disc.includes(k)?p.disc.filter(z=>z!==k):p.disc.concat(k)}break;
case"pg":if(p){p.stage=+i;if(p.status==="planned")p.status="active";ach()}break;
case"ta":if(p&&val("nt").trim())p.tasks.push({t:val("nt").trim(),d:0});break;
case"tt":if(p)p.tasks[+i].d=p.tasks[+i].d?0:1;break;
case"la":if(p&&val("nl").trim())p.log.push({t:val("nl").trim(),at:today()});break;
case"po":if(p){p.status="active";p.done=null}break;
case"pf":if(p){if(p.stage<6)return msg("pm","Move the project to the Presentation stage first.");if(p.results.trim().length<20)return msg("pm","Write your results first (at least 20 characters).");if(p.refl.trim().length<40)return msg("pm","Write a final reflection first (at least 40 characters).");p.status="completed";p.done=today();ach();toast("Project completed: "+p.title+". It is now in your portfolio.")}break;
case"jpr":{msg("pr",PR[pi++%PR.length]);return}
case"js":{const body=val("jb").trim();if(!body)return msg("jm","Write something first.");const o={t:val("jt1"),c:val("jc"),body,d:val("jd"),q:val("jq"),p:val("jp"),n:val("jn")};
if(ed){Object.assign(X.j.find(z=>z.id===ed),o);ed=null}else X.j.push(Object.assign({id:"j"+Date.now(),at:today()},o));jpre=null;ach();break}
case"je":ed=i;break;case"jc0":ed=null;jpre=null;break;case"jdl":dc=i;break;
case"jy":X.j=X.j.filter(z=>z.id!==i);dc=null;break;
case"jx":{const t=JSON.stringify({journal:X.j,ideas:X.v},null,2);try{navigator.clipboard.writeText(t)}catch(z){}try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download="polymath-journal.json";a.click()}catch(z){}toast("Journal export prepared (also copied if your browser allows).");return}
case"ia":if(val("iv").trim())X.v.push({id:"v"+Date.now(),t:val("iv").trim(),k:val("ik")});break;
case"ip":{const v=X.v.find(z=>z.id===i),n=mk("p"+Date.now(),v.t.slice(0,60),v.t,[],"");n.feat=0;X.p.push(n);v.proj=n.id;ach();toast("Promoted to a Workshop project.");break}
case"iy":X.v=X.v.filter(z=>z.id!==i);break;
}sv();rs()});
sys.addEventListener("change",e=>{const t=e.target;if(t.dataset.fld&&ps){P(ps)[t.dataset.fld]=t.value;sv();ach()}else if(t.dataset.j){jf[t.dataset.j]=t.value;document.getElementById("jt").innerHTML=jtl()}});
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)showView(b.dataset.v)});
window.__sys=1;ach();render();
