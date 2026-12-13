let LANES=QL[1],cq=1;
const QD=()=>D.filter(n=>n.q===cq);
const N=Object.fromEntries(D.map(n=>[n.id,n]));
const kids={};D.forEach(n=>n.pre.forEach(p=>(kids[p]=kids[p]||[]).push(n.id)));
const NODE_STATES=new Set(["p","m"]);
function loadProgress(){try{const raw=JSON.parse(localStorage.getItem("polymath1")||"{}");return raw&&typeof raw==="object"&&!Array.isArray(raw)?Object.fromEntries(Object.entries(raw).filter(([id,state])=>N[id]&&NODE_STATES.has(state))):{}}catch(e){return {}}}
let S=loadProgress();
const save=()=>{try{localStorage.setItem("polymath1",JSON.stringify(S))}catch(e){toast("Progress could not be saved in this browser.")}};
const CHECKLIST_KEY="polymath-checklists-v1";
function loadChecklists(){try{const raw=JSON.parse(localStorage.getItem(CHECKLIST_KEY)||"{}");return raw&&typeof raw==="object"&&!Array.isArray(raw)?Object.fromEntries(Object.entries(raw).filter(([id,tasks])=>N[id]&&tasks&&typeof tasks==="object"&&!Array.isArray(tasks)).map(([id,tasks])=>[id,Object.fromEntries(Object.entries(tasks).filter(([task,done])=>N[id].checklist.some(t=>t.id===task)&&done===true))])):{}}catch(e){return {}}}
let C=loadChecklists();
let migratedChecklist=false;D.forEach(n=>{if(S[n.id]==="m"&&!C[n.id]){C[n.id]=Object.fromEntries(n.checklist.filter(t=>t.mandatory).map(t=>[t.id,true]));migratedChecklist=true}});if(migratedChecklist)try{localStorage.setItem(CHECKLIST_KEY,JSON.stringify(C))}catch(e){}
const saveChecklists=()=>{try{localStorage.setItem(CHECKLIST_KEY,JSON.stringify(C))}catch(e){toast("Checklist progress could not be saved in this browser.")}};
const taskDone=(n,id)=>C[n.id]?.[id]===true;
const checklistProgress=n=>({done:n.checklist.filter(t=>taskDone(n,t.id)).length,total:n.checklist.length,mandatoryDone:n.checklist.filter(t=>t.mandatory&&taskDone(n,t.id)).length,mandatoryTotal:n.checklist.filter(t=>t.mandatory).length});
const checklistComplete=n=>n.checklist.filter(t=>t.mandatory).every(t=>taskDone(n,t.id));
const esc=s=>String(s==null?"":s).replace(/[&<>\"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const st=n=>S[n.id]||(n.pre.every(p=>N[p]&&S[p]==="m")?"a":"l");
const SL={l:"Locked",a:"Available",p:"In progress",m:"Mastered"};
const TITLES=["Novice Inquirer","Student of Nature","Natural Philosopher’s Apprentice","Journeyman Scholar","Adept of the Quadrivium","Natural Philosopher","Inventor-Scholar","Polymath"];
const TH=[0,100,300,600,1000,1500,2200,3000];
let sel=null,fil=null;
const pos=n=>({x:70+(n.w-1)*120,y:60+LANES.indexOf(n.d)*104});
function lines(t){const w=t.replace(" (Boss Quest)","").split(" ");if(t.length<=14)return[t];let b=1,bd=99;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(" ").length,c=w.slice(i).join(" ").length;if(Math.abs(a-c)<bd){bd=Math.abs(a-c);b=i}}return[w.slice(0,b).join(" "),w.slice(b).join(" ")]}
function xpNow(){return D.reduce((s,n)=>s+(S[n.id]==="m"?n.xp:0),0)+(window.__sys?questXP():0)}
function head(){const x=xpNow();let l=0;TH.forEach((t,i)=>{if(x>=t)l=i});const nx=TH[l+1];
document.getElementById("lv").textContent="Level "+(l+1)+" — "+TITLES[l];
document.getElementById("xpb").style.width=(nx?(x-TH[l])/(nx-TH[l])*100:100)+"%";
document.getElementById("xpt").textContent=x+" XP"+(nx?" · "+(nx-x)+" to next level":" · highest rank reached")}
function terr(){const t=document.getElementById("terr");let h="";
LANES.forEach(k=>{const ns=D.filter(n=>n.d===k&&n.q===cq),m=ns.filter(n=>S[n.id]==="m").length;
h+=`<button class="t" aria-pressed="${fil===k}" data-f="${k}"><b>${DISC[k][1]} ${DISC[k][0]}</b><small>${m} of ${ns.length} mastered</small></button>`});
Object.keys(DISC).filter(k=>!LANES.includes(k)).forEach(k=>h+=`<div class="t off"><b>${DISC[k][0]}</b><small>Not a focus this quarter</small></div>`);
t.innerHTML=h;
document.getElementById("legend").innerHTML="<span>◌ locked</span><span>◎ available</span><span>◐ in progress</span><span>● mastered</span><span>— same discipline</span><span>┅ crosses disciplines</span>"}
function map(){const W=70+11*120+90,H=60+(LANES.length-1)*104+90;let e="",nd="";
const rel=new Set();if(sel){const up=i=>(N[i]?.pre||[]).forEach(p=>{if(N[p]&&!rel.has(p)){rel.add(p);up(p)}}),dn=i=>(kids[i]||[]).forEach(k=>{if(!rel.has(k)){rel.add(k);dn(k)}});rel.add(sel);up(sel);dn(sel)}
const dim=n=>(fil&&n.d!==fil)||(sel&&!rel.has(n.id));
LANES.forEach((k,i)=>{const y=60+i*104;e+=`<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="#8a6a3f" stroke-opacity=".18" stroke-dasharray="2 5"/><text class="lane" x="8" y="${y-34}" font-size="15" fill="#8a6a3f" font-style="italic">${DISC[k][0]}</text>`});
for(let w=1;w<=12;w+=1)e+=`<text x="${70+(w-1)*120}" y="14" font-size="12" text-anchor="middle" fill="#8a6a3f">wk ${w}</text>`;
QD().forEach(n=>n.pre.filter(p=>N[p]&&N[p].q===n.q).forEach(p=>{const a=pos(N[p]),b=pos(n),x=S[p]==="m",c=N[p].d!==n.d;
const mx=(a.x+b.x)/2;e+=`<path d="M${a.x+25} ${a.y} C${mx} ${a.y},${mx} ${b.y},${b.x-25} ${b.y}" fill="none" stroke="${c?"#b08a2e":"#3b2716"}" stroke-width="${sel&&rel.has(n.id)&&rel.has(p)?3.2:x?2.4:1.3}" stroke-opacity="${x?.9:.35}" ${c?'stroke-dasharray="5 4"':""} opacity="${dim(n)||dim(N[p])?.2:1}"/>`}));
QD().forEach(n=>{const p=pos(n),s=st(n),boss=/^B\d$/.test(n.id),r=boss?30:24;
const fill=s==="m"?"#b08a2e":s==="p"?"#1f3350":s==="a"?"#f6ecd2":"#e3d6b4";
const gl=s==="m"?"#3b2716":s==="p"?"#f6ecd2":s==="a"?"#3b2716":"#a99a7c";
const stroke=s==="l"?"#a99a7c":s==="a"?"#b08a2e":"#3b2716";
const ln=lines(n.name);
nd+=`<g role="button" tabindex="0" data-id="${n.id}" aria-label="${n.name}, ${DISC[n.d][0]}, week ${n.w}, ${SL[s]}" opacity="${dim(n)?.3:1}">
<circle class="${s==="a"?"pulse":""}" cx="${p.x}" cy="${p.y}" r="${r+(n.id===sel?5:0)}" fill="${fill}" stroke="${n.id===sel?"#1f3350":stroke}" stroke-width="${s==="a"||n.id===sel?3:1.6}" ${s==="l"?'stroke-dasharray="3 3"':""}/>
${boss?`<circle cx="${p.x}" cy="${p.y}" r="${r-5}" fill="none" stroke="${gl}" stroke-width="1"/>`:""}
<text x="${p.x}" y="${p.y+6}" text-anchor="middle" font-size="${s==="m"?20:18}" fill="${gl}">${s==="m"?"✓":DISC[n.d][1]}</text>
${ln.map((t,i)=>`<text x="${p.x}" y="${p.y+r+15+i*14}" text-anchor="middle" font-size="12.5" fill="${s==="l"?"#8a7a5a":"#3b2716"}">${t}</text>`).join("")}</g>`});
const m=document.getElementById("map");m.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="group" aria-label="Quarter I skill graph">${e}${nd}</svg>`}
function panel(){const p=document.getElementById("panel");
if(!sel){p.innerHTML="<h2>Choose a node</h2><p>Gold-ringed nodes are ready to begin. Locked nodes open once every prerequisite, in any discipline, is mastered.</p>";return}
const n=N[sel],s=st(n),pre=n.pre.map(i=>N[i]?`<button data-id="${i}">${S[i]==="m"?"✓ ":""}${N[i].name}</button>`:`<span class="note">Missing node: ${i}</span>`).join("")||"None, a starting point";
const need=n.pre.filter(i=>S[i]!=="m").length;
const started=(kids[n.id]||[]).some(k=>S[k]);
const progress=checklistProgress(n),checklist=n.checklist.map(t=>`<label class="check-item${t.mandatory?"":" optional"}"><input type="checkbox" data-task="${t.id}" ${taskDone(n,t.id)?"checked":""} ${s!=="p"?"disabled":""}><span>${esc(t.label)}${t.mandatory?"":" <small>(optional)</small>"}</span></label>`).join("");
const resources=n.resources.map(r=>`<li><span class="tag">${esc(r.type)}</span> ${r.url?`<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>`:`<b>${esc(r.name)}</b>`}<br><span class="note">${esc(r.description)}</span></li>`).join("");
let a="";
if(s==="a")a=`<button class="pri" data-a="p">Begin this node</button>`;
if(s==="p")a=`<button class="pri" data-a="m" ${checklistComplete(n)?"":"disabled"}>Confirm mastery (+${n.xp} XP)</button><button data-a="x">Set aside</button>${checklistComplete(n)?"":"<span class=\"note\">Complete all mandatory tasks to enable mastery.</span>"}`;
if(s==="m")a=started?`<span class="note">Mastery stays. Later nodes depend on it, so it can’t be undone.</span>`:`<button data-a="p">Revisit (move back to in progress)</button>`;
if(s==="l")a=`<span class="note">${need} prerequisite${need>1?"s":""} still to master.</span>`;
p.innerHTML=`<div class="tag">${DISC[n.d][0]} · Quarter ${["I","II","III","IV"][n.q-1]}, week ${n.w} · ${SL[s]}</div><h2>${esc(n.name)}</h2><p>${esc(n.desc)}</p>
<p><b>Mastery requirement.</b> ${esc(n.mast)}</p><p class="pre"><b>Prerequisites.</b> ${pre}</p><section class="learning-block"><h3>Learning checklist</h3><p class="note">${progress.done}/${progress.total} tasks completed · ${progress.mandatoryDone}/${progress.mandatoryTotal} mandatory</p><div class="check-progress" role="progressbar" aria-label="Learning checklist progress" aria-valuemin="0" aria-valuemax="${progress.total}" aria-valuenow="${progress.done}"><i style="width:${progress.total?progress.done/progress.total*100:0}%"></i></div><div class="checklist">${checklist}</div></section><section class="learning-block"><h3>Suggested resources</h3><ul class="resources">${resources}</ul></section><p><b>Reward.</b> ${n.xp} XP</p><div class="acts">${a}</div>${n.id==="B1"?sandboxHTML():""}`;if(n.id==="B1")runBox()}
function render(){head();terr();map();panel()}
function pick(id){if(!N[id])return;if(N[id].q!==cq)quarter(N[id].q-1);sel=id;render();const mm=document.getElementById("map");mm.scrollTo({left:Math.max(0,pos(N[id]).x-mm.clientWidth/2),behavior:"smooth"});if(innerWidth<800)document.getElementById("panel").scrollIntoView({behavior:"smooth",block:"nearest"})}
document.addEventListener("click",e=>{
if(e.target.id==="go"){const c=D.find(n=>st(n)==="p")||D.filter(n=>st(n)==="a").sort((a,b)=>a.q-b.q||a.w-b.w)[0];if(c)pick(c.id);return}if(e.target.id==="clr"){sel=null;fil=null;render();return}
const g=e.target.closest("[data-id]");if(g)return pick(g.dataset.id);
const f=e.target.closest("[data-f]");if(f){fil=fil===f.dataset.f?null:f.dataset.f;return render()}
const a=e.target.closest("[data-a]");if(a&&sel){const v=a.dataset.a,n=N[sel];if(!n)return;const l0=lvl(),a0=av();if(v==="x")delete S[sel];else if(v==="p"&&st(n)==="a")S[sel]=v;else if(v==="m"&&st(n)==="p"&&checklistComplete(n))S[sel]=v;else return;save();render();if(v==="m"){burst(sel);const nu=av().filter(i=>!a0.includes(i)).map(i=>N[i].name),l1=lvl();toast(n.name+" mastered, +"+n.xp+" XP."+(l1>l0?" New rank: "+TITLES[l1]+".":"")+(nu.length?" Unlocked: "+nu.join(", ")+".":""))}}
const q=e.target.closest("[data-q]");if(q)quarter(+q.dataset.q)});
document.addEventListener("change",e=>{const input=e.target.closest("input[data-task]");if(!input||!sel||input.disabled)return;const n=N[sel];C[n.id]=C[n.id]||{};if(input.checked)C[n.id][input.dataset.task]=true;else delete C[n.id][input.dataset.task];saveChecklists();panel()});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("g[data-id]")){e.preventDefault();pick(e.target.dataset.id)}});
const QN=["I · Foundations of Scientific Thinking","II","III","IV"];
function quarter(i){if(!QL[i+1]||!QI[i])return;cq=i+1;LANES=QL[cq];sel=null;fil=null;document.getElementById("qh").textContent=QI[i][0];document.getElementById("qn").textContent=QI[i][1]+" Twelve weeks, about 150 minutes each. Tap a node to inspect it.";
document.getElementById("qs").innerHTML=["I","II","III","IV"].map((r,j)=>`<button data-q="${j}" aria-pressed="${j===i}">Quarter ${r}</button>`).join("");render()}
const lvl=()=>{const x=xpNow();let l=0;TH.forEach((t,i)=>{if(x>=t)l=i});return l};
const av=()=>D.filter(n=>st(n)==="a").map(n=>n.id);
function toast(t){let e=document.getElementById("ts");if(!e){e=document.createElement("div");e.id="ts";e.setAttribute("role","status");document.body.appendChild(e)}e.textContent=t;e.className="toast show";clearTimeout(toast.h);toast.h=setTimeout(()=>e.className="toast",5000)}
function burst(id){const p=pos(N[id]),sv=document.querySelector("#map svg");if(!sv)return;const c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("cx",p.x);c.setAttribute("cy",p.y);c.setAttribute("r",24);c.setAttribute("class","burst");sv.appendChild(c);setTimeout(()=>c.remove(),1000)}
const mp=document.getElementById("map");let dr=null;
mp.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&!e.target.closest("g[data-id]"))dr={x:e.clientX,s:mp.scrollLeft}});
addEventListener("pointermove",e=>{if(dr)mp.scrollLeft=dr.s-(e.clientX-dr.x)});addEventListener("pointerup",()=>dr=null);
let raf=0;
function sandboxHTML(){return `<div style="margin-top:14px"><b>Try the Box.</b> <span class="note">Tap inside it to launch the ball toward that point. This previews what you will build.</span><canvas id="bb" width="520" height="220" style="width:100%;max-width:520px;border:1px solid var(--sepia);background:var(--parch);touch-action:none;display:block;margin-top:6px"></canvas><label>Gravity <input id="bg" type="range" min="0" max="20" value="9"></label> <label>Bounce <input id="be" type="range" min="30" max="100" value="80"></label><div class="note" id="bk"></div></div>`}
function runBox(){cancelAnimationFrame(raf);const c=document.getElementById("bb");if(!c)return;const x=c.getContext("2d"),W=c.width,H=c.height,R=10;let b={x:60,y:40,vx:140,vy:0},tr=[],t=performance.now();
c.onpointerdown=e=>{const r=c.getBoundingClientRect(),mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;b.vx=(mx-b.x)*2;b.vy=(my-b.y)*2};
(function f(now){if(document.getElementById("bb")!==c)return;const dt=Math.min((now-t)/1000,.03);t=now;const g=+document.getElementById("bg").value*40,e=+document.getElementById("be").value/100;
b.vy+=g*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
if(b.x<R){b.x=R;b.vx*=-e}if(b.x>W-R){b.x=W-R;b.vx*=-e}if(b.y>H-R){b.y=H-R;b.vy*=-e;if(Math.abs(b.vy)<12)b.vy=0}if(b.y<R){b.y=R;b.vy*=-e}
tr.push([b.x,b.y]);if(tr.length>40)tr.shift();
x.clearRect(0,0,W,H);x.strokeStyle="rgba(138,106,63,.5)";x.beginPath();tr.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();
x.fillStyle="#b08a2e";x.strokeStyle="#3b2716";x.beginPath();x.arc(b.x,b.y,R,0,7);x.fill();x.stroke();
const ke=.5*(b.vx*b.vx+b.vy*b.vy)/1e3,pe=g*(H-R-b.y)/1e3;
document.getElementById("bk").textContent="Kinetic "+ke.toFixed(0)+" · Potential "+pe.toFixed(0)+" · Total "+(ke+pe).toFixed(0)+" (arbitrary units). Lower the bounce and watch the total fall at each collision.";
raf=requestAnimationFrame(f)})(t)}
quarter(0);render();
