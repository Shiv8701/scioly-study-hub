"use strict";

const main = document.querySelector("#main");
const nav = document.querySelector("#navigation");
const key = "scioly-study-2027-v1";
const blankState = {done:{}, results:[], notes:{}, formulaIds:[], trials:[], missed:{}};
function readState() {
  try { return {...blankState, ...JSON.parse(localStorage.getItem(key) || "{}")}; }
  catch { return structuredClone(blankState); }
}
let state = readState();
let quiz = null;
let ephemeralFiles = [];
let libraryEvent = "all";
let libraryQuery = "";
let studyEvent = {review:"circuit",quiz:"mixed",drills:"circuit",reference:"all"};
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const icon = value => `<span class="icon" aria-hidden="true">${value}</span>`;
const badge = event => `<span class="tag ${event === "thermo" ? "warm" : ""}">${EVENTS[event].name}</span>`;
const pageHead = (label,title,copy) => `<header class="page-head"><span class="eyebrow">${label}</span><h1>${title}</h1><p>${copy}</p></header>`;
const link = (url, label, classes="") => `<a class="${classes}" href="${url}">${label}</a>`;
const fileLink = (url, label, classes="text-link") => `<a class="${classes}" href="./resources/${url}" ${url.includes(".pdf") ? 'target="_blank" rel="noopener"' : "download"}>${label}</a>`;
const btn = (url,label,level="") => link(url,label,`btn ${level}`);
const lessonFile = (event,page) => event === "circuit" ? `circuit-starter.pdf#page=${page}` : page < 120 ? `thermo-starter-1.pdf#page=${page}` : `thermo-starter-2.pdf#page=${page-119}`;
const cite = (event,page) => `<span class="source">${page ? fileLink(lessonFile(event,page),`${EVENTS[event].name} 2027 Starter Pack, original PDF p. ${page}`) : fileLink(EVENTS[event].handbook,`${EVENTS[event].name} Season Handbook`)}</span>`;
const listSteps = steps => `<ol class="steps">${steps.map(step=>`<li>${step}</li>`).join("")}</ol>`;
const titles = Object.fromEntries(NAV.flatMap(([,items])=>items).map(([id,title])=>[id,title]));
function writeState() {
  try { localStorage.setItem(key,JSON.stringify(state)); }
  catch { status("This browser couldn’t save progress. Changes are available for this visit."); }
}
function status(message) {
  const target = main.querySelector("[data-status]");
  if (target) target.textContent=message;
}
function countDone(id) {
  return EVENTS[id].milestones.filter((_,i)=>state.done[`${id}-${i}`]).length;
}
function eventSelect(mode, allowAll=false, allowMixed=false) {
  const options = [...(allowAll ? [["all","Both events"]] : []),...(allowMixed ? [["mixed","Mixed events"]] : []),...Object.entries(EVENTS).map(([id,e])=>[id,e.name])];
  return `<label>Event<select name="event" data-mode="${mode}">${options.map(([id,name])=>`<option value="${id}" ${studyEvent[mode] === id ? "selected" : ""}>${name}</option>`).join("")}</select></label>`;
}
function home() {
  const stats = [["▤",SOURCES.length,"Study resources"],["✓",state.results.length,"Quizzes completed"],["◎",`${countDone("circuit")+countDone("thermo")}/25`,"Milestones complete"]];
  return `<section class="hero"><div class="hero-copy"><span class="eyebrow">2027 Season · Division B</span><h1>Science Olympiad<br>Study Hub</h1><p>Prepare for Circuit Lab and Thermodynamics with your season materials, practice questions, and lab drills.</p>${btn("#quiz","Start practice","light")}</div><canvas id="hero-art" aria-hidden="true"></canvas></section>
  <section class="stats" aria-label="Study progress">${stats.map(([i,n,l])=>`<div class="stat"><span class="stat-icon" aria-hidden="true">${i}</span><div><div class="stat-value">${n}</div><span class="stat-label">${l}</span></div></div>`).join("")}</section>
  <section class="section"><div class="section-head"><h2>Your events</h2></div><div class="events">${Object.entries(EVENTS).map(([id,e])=>`<a class="event-card ${id}" href="#${id}"><span class="tile-icon" aria-hidden="true">${e.icon}</span><h3>${e.name}</h3><p>${e.intro}</p><div class="event-foot"><div class="meter" aria-hidden="true"><span style="width:${100*countDone(id)/e.milestones.length}%"></span></div><span>${countDone(id)}/${e.milestones.length} milestones</span></div></a>`).join("")}</div></section>
  <section class="section"><div class="section-head"><h2>Study modes</h2></div><div class="modes">${MODES.map(([id,title,i,desc])=>`<a class="mode-card" href="#${id}"><span class="tile-icon" aria-hidden="true">${i}</span><h3>${title}</h3><p>${desc}</p></a>`).join("")}</div></section>
  ${state.results.length ? `<section class="panel"><h2>Recent practice</h2><div class="details-list">${state.results.slice(0,5).map(r=>`<div class="milestone"><div><strong>${esc(r.label)} · ${r.correct}/${r.total}</strong><span class="quiet">${esc(new Date(r.date).toLocaleDateString())}</span></div></div>`).join("")}</div></section>`: ""}`;
}
function examRows(event) {
  return EXAMS.filter(row=>event==="all" || row[0]===event).map(([id,div,level,exam,answers])=>`<div class="resource-row"><span class="tile-icon ${id==="thermo"?"warm":""}" aria-hidden="true">▤</span><div><h3>${EVENTS[id].name} · Division ${div} ${level}</h3><p>Original PDF pages ${exam} and ${answers}</p></div><div class="resource-actions">${fileLink(lessonFile(id,exam),"Open test","btn secondary small")}${fileLink(lessonFile(id,answers),"Answer key","text-link")}</div></div>`).join("");
}
function resourceRows(items) {
  return items.map(({event,title,type,description,files=[],extras=[],links=[]})=>`<div class="resource-row"><span class="tile-icon ${event==="thermo"?"warm":""}" aria-hidden="true">▤</span><div>${badge(event)} <span class="tag">${type}</span><h3>${title}</h3><p>${description}</p>${extras.length?`<div class="button-row">${extras.map(([label,url])=>fileLink(url,label)).join("")}</div>`:""}</div><div class="resource-actions">${files.map(([label,url])=>fileLink(url,label,"btn secondary small")).join("")}${links.map(([label,url])=>`<a class="btn secondary small" href="${url}" target="_blank" rel="noopener">${label}</a>`).join("")}</div></div>`).join("");
}
function filteredLibrary() {
  const q = libraryQuery.trim().toLowerCase();
  const matches = SOURCES.filter(item=>(libraryEvent==="all"||item.event===libraryEvent) && [item.title,item.description,item.type].join(" ").toLowerCase().includes(q));
  return resourceRows(matches) || '<p class="quiet">No resources match this search.</p>';
}
function library() {
  return pageHead("Workspace","Resource Library","Find the uploaded handbooks, starter packs, formula sheets, and exam keys. PDF citations use the original page numbers.")+
  `<div class="toolbar"><label>Find a resource<input id="library-query" type="search" placeholder="Search notes, handbooks, and PDFs" value="${esc(libraryQuery)}"></label><label>Event<select id="library-event"><option value="all">Both events</option>${Object.entries(EVENTS).map(([id,e])=>`<option value="${id}" ${libraryEvent===id?"selected":""}>${e.name}</option>`).join("")}</select></label></div>
  <section class="panel" id="resource-items" aria-label="Uploaded resources">${filteredLibrary()}</section>
  <section class="panel"><details><summary><strong>Practice exams and answer keys</strong></summary><div id="exam-items">${examRows(libraryEvent)}</div></details></section>
  <section class="panel"><h2>Personal files</h2><p class="quiet">Add files to this browser’s library. Personal files stay on this device.</p><form id="personal-file-form" class="toolbar"><label>File<input class="file-input" type="file" name="file" required></label><button class="btn" type="submit">Add file</button></form><div id="personal-files"><p class="quiet">Loading personal files…</p></div><p class="status" data-status role="status"></p></section>`;
}
function practiceCheck(p) {
  if (!p) return "";
  return `<div class="panel" style="margin-top:10px"><p class="quiet">Try it</p><p>${p.prompt}</p><ul class="choices plain">${p.options.map(o=>`<li>${o}</li>`).join("")}</ul><details><summary>Show answer</summary><p><strong>${p.options[p.correct]}</strong> — ${p.explanation}</p></details></div>`;
}
function renderBlock(b) {
  if (b.t==="p") return `<p>${b.text}</p>`;
  if (b.t==="table") return `<table class="guide-table"><thead><tr>${b.headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  if (b.t==="callout") {
    const body = b.items ? `<ul>${b.items.map(i=>`<li>${i}</li>`).join("")}</ul>`
      : b.steps ? `<ol>${b.steps.map(s=>`<li>${s}</li>`).join("")}</ol>`
      : `<p>${b.text}</p>`;
    return `<div class="callout ${b.kind}"><span class="callout-label">${b.label}</span>${b.title?`<h3>${b.title}</h3>`:""}${body}</div>`;
  }
  if (b.t==="reference") {
    return `<details class="reference"><summary>${b.title} <span class="quiet">(${b.rows.length} rows)</span></summary><input class="ref-filter" type="search" placeholder="Filter rows…" data-ref-filter><table class="guide-table"><thead><tr>${b.headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></details>`;
  }
  return "";
}
function guidePage(id) {
  const event=EVENTS[id];
  const g=GUIDES[id];
  const guideSections = g ? g.sections.map(s=>`<section id="${s.id}"><h2>${s.title}</h2>${s.blocks.map(renderBlock).join("")}</section>`).join("") : "";
  const tocGuide = g ? g.sections.map(s=>`<li><a href="#" data-scroll="${s.id}">${s.title}</a></li>`).join("") : "";
  return pageHead("2027 Season",event.name,event.intro)+
  `<div class="guide"><nav class="guide-toc"><span class="guide-toc-label">On this page</span><ul>
  ${tocGuide}
  <li><a href="#" data-scroll="study-milestones">Study milestones</a></li>
  <li><a href="#" data-scroll="lessons-practice">Lessons with practice problems</a></li>
  <li><a href="#" data-scroll="resources-notes">Resources &amp; notes</a></li>
  </ul></nav>
  <div class="guide-content">
  ${g?`<p class="guide-intro">${g.intro}</p>`:""}
  ${guideSections}
  <section id="study-milestones"><h2>Study milestones</h2>
  <div class="toolbar no-print">${btn(`#review/${id}`,"Review formulas")}${btn(`#quiz/${id}`,"Practice quiz","secondary")}${btn(`#drills/${id}`,"Open lab drills","secondary")}</div>
  <p id="event-progress" class="quiet">${countDone(id)} of ${event.milestones.length} complete</p>
  ${event.milestones.map(([title,desc],i)=>`<label class="milestone"><input type="checkbox" data-milestone="${id}-${i}" ${state.done[`${id}-${i}`]?"checked":""}><span><strong>${title}</strong><span class="quiet">${desc}</span></span></label>`).join("")}
  ${cite(id,null)}</section>
  <section id="lessons-practice"><div class="section-head"><h2>Lessons with practice problems</h2><p class="quiet">Read the concept, work the example, then try the practice problem below it in scio.ly's style — answer first, then reveal.</p></div>
  <div class="lesson-grid">${LESSONS.filter(l=>l.event===id).map(l=>`<section class="panel"><h2>${l.title}</h2><div class="formula">${l.formula}</div><p>${l.units}</p><p class="quiet">${l.tip}</p><details><summary>Worked example</summary><p>${l.example}</p>${listSteps(l.steps)}</details>${practiceCheck(l.practice)}${l.page?cite(l.event,l.page):l.source?`<span class="source"><a class="text-link" href="${l.source[1]}" target="_blank" rel="noopener">${l.source[0]}</a></span>`:""}</section>`).join("")}</div></section>
  <section id="resources-notes"><div class="columns"><section class="panel"><h2>Resources</h2>${resourceRows(SOURCES.filter(s=>s.event===id))}</section>
  <section class="panel"><h2>My notes</h2><form id="note-form" data-event="${id}"><label class="field">Notes<textarea name="notes" placeholder="Formulas, corrections, or questions to revisit">${esc(state.notes[id]||"")}</textarea></label><div class="button-row"><button class="btn small" type="submit">Save notes</button></div></form><p class="status" data-status role="status"></p></section></div></section>
  </div></div>`;
}
function eventPage(id) { return guidePage(id); }
function review() {
  return pageHead("Study modes","Concept Review","Work through an example and check the units and rounding before trying it yourself.")+
  `<div class="toolbar">${eventSelect("review",true)}</div><div class="lesson-grid">${LESSONS.filter(l=>studyEvent.review==="all"||l.event===studyEvent.review).map(l=>`<section class="panel">${badge(l.event)}<h2>${l.title}</h2><div class="formula">${l.formula}</div><p>${l.units}</p><p class="quiet">${l.tip}</p><details><summary>Worked example</summary><p>${l.example}</p>${listSteps(l.steps)}</details>${l.page?cite(l.event,l.page):l.source?`<span class="source"><a class="text-link" href="${l.source[1]}" target="_blank" rel="noopener">${l.source[0]}</a></span>`:""}</section>`).join("")}</div>`;
}
function quizSetup() {
  const set=QUESTIONS.filter(q=>studyEvent.quiz==="mixed"||q[0]===studyEvent.quiz);
  const topics=[...new Set(set.map(q=>q[1]))];
  return `<form id="quiz-setup" class="toolbar">${eventSelect("quiz",false,true)}<label>Topic<select name="topic"><option value="all">All topics</option>${topics.map(t=>`<option>${t}</option>`).join("")}</select></label><button class="btn">Start quiz</button></form><p class="quiet">Each quiz draws up to five questions. Answer first, then review the explanation and its source.</p>`;
}
function quizPage() {
  const header=pageHead("Study modes","Practice Quiz","Choose an event or mix both. Review each answer after you submit it.");
  if (!quiz) return header+`<section class="panel">${quizSetup()}</section>`;
  const q=quiz.questions[quiz.index];
  if (!q) return header+`<section class="panel"><h2>${quiz.score}/${quiz.questions.length} correct</h2><p>${esc(quiz.label)}</p><p class="quiet">This result was added to your progress on this browser.</p><button class="btn" data-action="reset-quiz">New quiz</button></section>`;
  const [,topic,prompt,options,correct,hint,explanation,page]=q;
  const answer=quiz.answer;
  return header+`<section class="panel">${badge(q[0])} <span class="tag">Question ${quiz.index+1} of ${quiz.questions.length}</span><h2>${topic}</h2><p>${prompt}</p>
  <form id="answer-form"><fieldset class="choices"><legend class="quiet">Choose one answer</legend>${options.map((option,i)=>`<label><input type="radio" name="answer" value="${i}" ${answer===i?"checked":""} ${answer!==null?"disabled":""} required>${option}</label>`).join("")}</fieldset>
  <div class="button-row">${answer===null?`<button class="btn">Check answer</button><button type="button" class="btn secondary" data-action="show-hint" aria-expanded="${quiz.hint}">Hint</button>`:`<button type="button" class="btn" data-action="next-question">${quiz.index+1===quiz.questions.length?"See result":"Next question"}</button>`}</div></form>
  ${quiz.hint&&answer===null?`<p class="note" role="status">${hint}</p>`:""}
  ${answer===null?"":`<div class="feedback ${answer===correct?"correct":"incorrect"}" role="status"><strong>${answer===correct?"Correct":`Correct answer: ${options[correct]}`}</strong><p>${explanation}</p>${cite(q[0],page)}</div>`}</section>`;
}
function trialRows() {
  return state.trials.length ? state.trials.map((t,i)=>`<div class="resource-row"><span class="tag warm">Trial</span><div><h3>${esc(t.start)} °C to ${esc(t.end)} °C in ${esc(t.minutes)} min</h3><p>Temperature change ${(t.end-t.start).toFixed(2)} °C${t.note?` · ${esc(t.note)}`:""}</p></div><button class="btn secondary small" data-action="remove-trial" data-index="${i}">Remove</button></div>`).join("") : '<p class="quiet">No device runs logged yet.</p>';
}
function drills() {
  const id=studyEvent.drills;
  return pageHead("Study modes","Lab Drills","Write down a setup or solution before opening the check. Use the device log to keep track of Thermodynamics trials.")+
  `<div class="toolbar">${eventSelect("drills")}</div><div class="lesson-grid">${DRILLS[id].map(([title,prompt,check,page])=>`<section class="panel"><h2>${title}</h2><p>${prompt}</p><details><summary>Check your approach</summary><p>${check}</p>${cite(id,page)}</details></section>`).join("")}</div>
  ${id==="thermo"?`<section class="panel section" style="margin-top:15px"><h2>Device trial log</h2><form id="trial-form"><div class="inline-fields"><label class="field">Start (°C)<input name="start" type="number" step="any" required></label><label class="field">Finish (°C)<input name="end" type="number" step="any" required></label><label class="field">Elapsed time (min)<input name="minutes" type="number" min="0.01" step="any" required></label></div><label class="field">Setup notes<input name="note" maxlength="180" placeholder="What changed in this trial?"></label><div class="button-row"><button class="btn small">Save trial</button></div></form><div id="trial-items">${trialRows()}</div><p class="status" data-status role="status"></p></section>`:""}`;
}
function reference() {
  const selected=LESSONS.filter(l=>state.formulaIds.includes(l.id));
  return pageHead("Study modes","Reference Builder","Select formulas from either event to build a printable reference with units, tips, and source pages.")+
  `<div class="columns"><section class="panel no-print"><div class="toolbar">${eventSelect("reference",true)}</div>
  ${LESSONS.filter(l=>studyEvent.reference==="all"||l.event===studyEvent.reference).map(l=>`<label class="milestone"><input type="checkbox" data-formula="${l.id}" ${state.formulaIds.includes(l.id)?"checked":""}><span><strong>${l.title}</strong><span class="quiet">${EVENTS[l.event].name}</span></span></label>`).join("")}</section>
  <section class="panel sheet-builder"><div class="section-head"><h2>My formula sheet</h2><button class="btn secondary small no-print" data-action="print" ${selected.length?"":"disabled"}>Print</button></div>${selected.length?selected.map(l=>`<div class="panel"><h3>${l.title}</h3><div class="formula">${l.formula}</div><p>${l.units}</p><p class="quiet">${l.tip}</p>${cite(l.event,l.page)}</div>`).join(""):'<p class="quiet">Select a formula to start your sheet.</p>'}</section></div>`;
}
function schedule() {
  const today = new Date(); today.setHours(0,0,0,0);
  const dated = SCHEDULE.filter(e=>e.date).map(e=>({...e,d:new Date(`${e.date}T00:00:00`)})).sort((a,b)=>a.d-b.d);
  const tbd = SCHEDULE.filter(e=>!e.date);
  const upcoming = dated.filter(e=>e.d>=today);
  const next = upcoming[0] || dated[dated.length-1];
  const pacingTarget = upcoming[upcoming.length-1] || dated[dated.length-1];
  const daysLeft = next ? Math.round((next.d-today)/86400000) : null;
  const pacingDays = pacingTarget ? Math.round((pacingTarget.d-today)/86400000) : null;
  const remaining = [...EVENTS.circuit.milestones.map((m,i)=>({event:"circuit",title:m[0],done:state.done[`circuit-${i}`]})),...EVENTS.thermo.milestones.map((m,i)=>({event:"thermo",title:m[0],done:state.done[`thermo-${i}`]}))].filter(m=>!m.done);
  const weeksLeft = pacingDays!==null && pacingDays>0 ? Math.max(1,Math.ceil(pacingDays/7)) : 4;
  const perWeek = Math.max(1,Math.ceil(remaining.length/weeksLeft));
  const weeks = [];
  for (let i=0;i<remaining.length;i+=perWeek) weeks.push(remaining.slice(i,i+perWeek));
  const row = e => `<div class="milestone"><div><strong>${esc(e.name)}</strong><span class="quiet">${e.division} · ${e.date?new Date(`${e.date}T00:00:00`).toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"}):"Date TBD"}</span><p class="quiet">${esc(e.note)}</p></div>${e.source?`<a class="text-link" href="${e.source}" target="_blank" rel="noopener">Source</a>`:""}</div>`;
  return pageHead("Workspace","Schedule",`Upcoming Division B competitions from the Virginia Science Olympiad Association (VASO), plus a study plan for the ${EVENTS.circuit.name} and ${EVENTS.thermo.name} milestones you have left.`)+
  `${next&&daysLeft!==null?`<section class="hero"><div class="hero-copy"><span class="eyebrow">Next up</span><h1>${daysLeft>0?`${daysLeft} day${daysLeft===1?"":"s"} away`:daysLeft===0?"Today":"This was the most recent event"}</h1><p>${esc(next.name)} · ${next.division} · ${next.d.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"})}</p></div></section>`:""}
  <div class="columns"><section class="panel"><h2>Confirmed dates</h2><div class="details-list">${dated.length?dated.map(row).join(""):'<p class="quiet">No confirmed dates yet.</p>'}</div></section>
  <section class="panel"><h2>Not yet published</h2><div class="details-list">${tbd.map(row).join("")}</div><p class="quiet">VASO had not posted 2026–27 Division B/C regional or state dates at the time these were checked. Check <a class="text-link" href="https://www.virginiaso.org/events-bc" target="_blank" rel="noopener">virginiaso.org</a> for updates.</p></section></div>
  <section class="section"><div class="section-head"><h2>Study plan${pacingTarget?` before ${esc(pacingTarget.name)}`:""}</h2></div>${remaining.length?`<div class="lesson-grid">${weeks.map((w,i)=>`<section class="panel"><h2>Week ${i+1}</h2><div class="details-list">${w.map(m=>`<div class="milestone"><div><strong>${esc(m.title)}</strong><span class="quiet">${EVENTS[m.event].name}</span></div></div>`).join("")}</div></section>`).join("")}</div>`:'<p class="quiet">Every milestone is marked complete. Switch to Practice Quiz or Gap Check to keep sharp.</p>'}</section>`;
}
function weakTopics(limit=5) {
  return Object.entries(state.missed).map(([key,count])=>{const [event,topic]=key.split("|");return {event,topic,count};}).sort((a,b)=>b.count-a.count).slice(0,limit);
}
function gaps() {
  const weak=weakTopics();
  return pageHead("Study modes","Gap Check","See where your practice results, milestones, and hands-on builds leave room for more work — and exactly what to do about it.")+
  `<section class="panel section"><h2>Your weakest topics</h2>${weak.length?`<p class="quiet">Ranked by missed practice questions in this browser. Clear these before test day.</p><div class="details-list">${weak.map(w=>`<div class="milestone"><div>${badge(w.event)} <strong>${esc(w.topic)}</strong><span class="quiet">${w.count} missed answer${w.count===1?"":"s"}</span></div><div class="button-row">${btn(`#review/${w.event}`,"Review concept","secondary small")}${btn(`#quiz`,"Retry quiz","secondary small")}</div></div>`).join("")}</div>`:`<p class="quiet">No missed questions logged yet in this browser. ${btn("#quiz","Take a practice quiz","secondary small")} and this list will fill in with your actual weak spots.</p>`}</section>
  <div class="lesson-grid"><section class="panel"><h2>Circuit Lab — build the station, not just the theory</h2><p class="quiet">${countDone("circuit")} of ${EVENTS.circuit.milestones.length} milestones complete.</p>
  <details open><summary>Breadboard a series–parallel circuit from a schematic</summary>${listSteps([
    "Lay the schematic flat and label every node (junction) with a letter before touching the breadboard — this is what trips people up under time pressure, not the wiring itself.",
    "Power rails run the long way on the breadboard edges; the five-hole rows in the middle are only connected within each short row, split at the center gap. Place resistors spanning that center gap only if they're meant to be in series across it.",
    "Build series sections first: chain components row-to-row with short jumpers so current has exactly one path. Build parallel sections by landing multiple components in rows tied to the same two nodes.",
    "Connect the source last, and only after you've traced current flow with your finger from + to − to confirm there's no direct short across the rails.",
    "Before switching on, set your multimeter to the highest resistance range and check for unintended continuity between the two power rails with the source disconnected."
  ])}${cite("circuit",21)}</details>
  <details><summary>Multimeter technique that holds up at a timed station</summary>${listSteps([
    "Voltage: meter in parallel with the component, red lead toward the higher-potential side if you want a positive reading. Never need to break the circuit for this — that's the tell you're measuring voltage, not current.",
    "Current: meter in series — you must break the circuit and insert the meter in-line, red lead toward the current source. Measuring current in parallel by mistake blows the meter's fuse or trips its protection; if a station's ammeter reads 0 unexpectedly, check this first.",
    "Resistance: power must be OFF and the component isolated from the rest of the circuit (lift at least one lead), or you'll read the resistance of every parallel path at once, not just the part you want.",
    "Always start on the highest range for an unknown value and step down, to avoid pegging the needle or an overload reading on a digital meter.",
    "Narrate your plan out loud before you touch the leads (\"parallel, red on the far node, expect about 4 to 5 volts\") — graders and self-checks both catch mistakes faster when you commit to a predicted value first."
  ])}${cite("circuit",21)}</details>
  ${btn("#drills/circuit","Practice lab drills","secondary small")}</section>
  <section class="panel"><h2>Thermodynamics — build and calibrate the heat-collecting device</h2><p class="quiet">${countDone("thermo")} of ${EVENTS.thermo.milestones.length} milestones complete. ${state.trials.length?`${state.trials.length} device trial${state.trials.length===1?"":"s"} logged in this browser.`:"No device trials logged yet — log one below."}</p>
  <details open><summary>Construction checklist</summary>${listSteps([
    "Confirm the current rules manual's exact size, material, and cost limits for your device <strong>before</strong> cutting anything — these constraints change by season and are the single most common reason teams lose points at impound, independent of how well the device performs.",
    "Know what the supervisor provides so you don't build the wrong thing: under the 2027 rules, the heat lamp setup, the water bath, the 9 oz cup with 100 mL of water, and the thermometer are all supplied at the tournament — you bring only your device and spare parts, built and impounded at room temperature beforehand. You do not bring your own lamp, cup, or thermometer.",
    "Your device's job is to sit between the lamp and the cup and get as much of the lamp's radiated energy into that water as possible, then hold onto it. Dedicate your heat-collecting surface to absorbing radiation efficiently: matte black, non-reflective surfaces absorb (and therefore heat up) far faster than shiny ones — absorptivity and emissivity are linked, and a good absorber radiates heat back out just as well, so insulate the parts that aren't meant to re-radiate.",
    "Insulate every surface that isn't your absorbing face, and minimize the path between where you collect heat and the water the cup holds — conduction losses through an uninsulated side cost you more predicted-temperature accuracy than almost any other design choice, since they change your heating curve if room conditions vary.",
    "Design so nothing shifts between trials or between practice and competition: a device that performs differently each run because a part moved or warps under heat is far more costly than one with a merely average heating rate."
  ])}${cite("thermo",null)}</details>
  <details><summary>Calibration and prediction protocol</summary>${listSteps([
    "Run at least three timed trials with your actual device, holding its setup and starting conditions as close to competition conditions as you can, and log each in the device trial tool below.",
    "Hold everything but elapsed time constant across those trials so you get a clean heating-rate curve, not noise from changed conditions.",
    "Plot (or at least tabulate) temperature versus time from your trials, and use that curve — not a single run — to predict the final temperature for the actual competition time limit. A prediction built from one lucky trial is the most common way teams lose accuracy points.",
    "Remember your trials are a stand-in for the competition's own lamp, cup, and thermometer, which you won't have at home — build in a safety margin for a heat lamp or water-volume that behaves slightly differently than whatever you practiced with."
  ])}${cite("thermo",null)}</details>
  ${btn("#drills/thermo","Open device log","secondary small")}</section>
  <section class="panel"><h2>Final competition rules</h2><p>Practice quiz topics match the official 2027 Division B Rules Manual's written-test categories for both events. The build and calibration steps above are strategy guidance, not the rules manual itself — confirm exact size, material, cost, and safety limits against your current season's official manual before you build or impound anything.</p>${cite("circuit",1)}${cite("thermo",32)}</section></div>`;
}
const renderers={home,library,schedule,circuit:()=>eventPage("circuit"),thermo:()=>eventPage("thermo"),review,quiz:quizPage,drills,reference,gaps};
let lastRoute="";
function render(autofocus=false) {
  const [candidate,option]=location.hash.slice(1).split("/");
  const route=Object.hasOwn(renderers,candidate)?candidate:"home";
  if (route!==lastRoute || (option && autofocus)) {
    if (Object.hasOwn(studyEvent,route)&&Object.hasOwn(EVENTS,option)) studyEvent[route]=option;
    if (route==="quiz") quiz=null;
  }
  lastRoute=route;
  nav.innerHTML=NAV.map(([label,items])=>`<div class="nav-group"><span class="nav-label">${label}</span>${items.map(([id,title,i])=>`<a class="nav-link" href="#${id}" ${route===id?'aria-current="page"':""}>${icon(i)}${title}</a>`).join("")}</div>`).join("");
  document.querySelector("#crumb").textContent=titles[route];
  document.title=`${titles[route]} | SciOly.eshiv.net`;
  main.innerHTML=renderers[route]();
  if(route==="home") drawHero();
  if(route==="library") showPersonalFiles();
  if(autofocus){window.scrollTo(0,0);main.focus({preventScroll:true});}
}
function drawHero() {
  const canvas=document.querySelector("#hero-art");
  if (!canvas) return;
  const c=canvas.getContext("2d");
  const W=600,H=300;
  canvas.width=W*2;canvas.height=H*2;c.scale(2,2);
  const fade=c.createLinearGradient(20,0,535,0);fade.addColorStop(0,"#c0b3ff00");fade.addColorStop(1,"#c0b3ffaa");
  c.strokeStyle="#b6a9ff20";c.lineWidth=1;
  for(let x=24;x<600;x+=18){c.beginPath();c.moveTo(x,0);c.lineTo(x,300);c.stroke();}
  for(let y=8;y<300;y+=18){c.beginPath();c.moveTo(48,y);c.lineTo(600,y);c.stroke();}
  function line(points,color,width=1.5){c.beginPath();c.strokeStyle=color;c.lineWidth=width;points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
  function dot(x,y,r,color){c.beginPath();c.fillStyle=color;c.arc(x,y,r,0,Math.PI*2);c.fill();}
  line([[55,153],[156,153],[156,78],[262,78],[270,70],[278,86],[286,70],[294,86],[302,70],[310,78],[399,78],[399,111]],fade,2);
  line([[157,153],[224,153],[224,215],[280,215],[286,207],[294,223],[302,207],[310,223],[318,207],[326,215],[390,215],[390,180]],"#a69af17f",2);
  line([[224,153],[254,153],[254,119],[315,119]],"#a69af16f",1.5);
  line([[334,78],[334,44],[478,44],[478,66],[548,66]],"#baacf36f",1.5);
  line([[400,111],[490,111],[490,99],[570,99]],"#baacf36f",1.5);
  line([[390,180],[449,180],[449,210],[544,210],[544,166],[580,166]],"#baacf36f",1.5);
  line([[425,179],[425,145],[472,145],[472,195],[425,195],[425,179]],"#e7a4a0aa",2);
  line([[408,203],[408,133]],"#e9c8e480");line([[408,203],[484,203]],"#e9c8e480");
  [[157,153],[224,153],[399,111],[390,180],[334,78],[315,119],[478,44],[548,66],[570,99],[580,166],[544,210]].forEach(([x,y],i)=>dot(x,y,i<4?4:3,i%3===1?"#efb3a6":"#baa8ff"));
  c.strokeStyle="#cfbeff65";c.lineWidth=1;[19,26,35].forEach(r=>{c.beginPath();c.arc(500,113,r,0,2*Math.PI);c.stroke();});
  c.fillStyle="#ede4ff96";c.font="12px monospace";c.fillText("P",399,132);c.fillText("V",486,206);
}
function database() {
  return new Promise((resolve,reject)=>{
    if(!window.indexedDB){reject(new Error("Local file storage is unavailable."));return;}
    const request=indexedDB.open("scioly-personal-files",1);
    request.onupgradeneeded=()=>request.result.createObjectStore("files",{keyPath:"id"});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
async function fileOperation(mode, operation) {
  const db=await database();
  try {
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction("files",mode);
      const request=operation(tx.objectStore("files"));
      tx.oncomplete=()=>resolve(request.result);
      tx.onerror=()=>reject(tx.error);
      tx.onabort=()=>reject(tx.error);
    });
  } finally {db.close();}
}
async function showPersonalFiles() {
  const target=main.querySelector("#personal-files");
  if(!target)return;
  try {
    const items=await fileOperation("readonly",s=>s.getAll());
    if(!target.isConnected)return;
    ephemeralFiles=items;
    target.innerHTML=items.length?items.map(f=>`<div class="resource-row"><span class="tile-icon" aria-hidden="true">▤</span><div><h3>${esc(f.name)}</h3><p>${Math.max(1,Math.round(f.blob.size/1024))} KB</p></div><div class="resource-actions"><button class="btn secondary small" data-action="download-file" data-id="${f.id}">Download</button><button class="btn secondary small" data-action="remove-file" data-id="${f.id}">Remove</button></div></div>`).join(""):'<p class="quiet">No personal files added.</p>';
  } catch {target.textContent="Local file storage is unavailable in this browser.";}
}
function shuffled(items) {
  const result=[...items];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
main.addEventListener("input",event=>{
  const t=event.target;
  if(t.id==="library-query"){
    libraryQuery=t.value;
    document.querySelector("#resource-items").innerHTML=filteredLibrary();
    return;
  }
  if(t.matches("[data-ref-filter]")){
    const q=t.value.trim().toLowerCase();
    const rows=t.closest("details.reference").querySelectorAll("tbody tr");
    rows.forEach(r=>{r.classList.toggle("ref-row-hidden",q&&!r.textContent.toLowerCase().includes(q));});
  }
});
main.addEventListener("change",event=>{
  const t=event.target;
  if(t.dataset.mode){studyEvent[t.dataset.mode]=t.value;render();main.querySelector(`[data-mode="${t.dataset.mode}"]`)?.focus();}
  if(t.id==="library-event"){libraryEvent=t.value;document.querySelector("#resource-items").innerHTML=filteredLibrary();document.querySelector("#exam-items").innerHTML=examRows(libraryEvent);}
  if(t.dataset.milestone){state.done[t.dataset.milestone]=t.checked;writeState();const id=t.dataset.milestone.split("-")[0];document.querySelector("#event-progress").textContent=`${countDone(id)} of ${EVENTS[id].milestones.length} complete`;}
  if(t.dataset.formula){state.formulaIds=state.formulaIds.filter(id=>id!==t.dataset.formula);if(t.checked)state.formulaIds.push(t.dataset.formula);writeState();render();main.querySelector(`[data-formula="${t.dataset.formula}"]`)?.focus();}
});
main.addEventListener("submit",async event=>{
  const form=event.target;
  const data=new FormData(form);
  event.preventDefault();
  if(form.id==="quiz-setup"){
    const id=data.get("event"),topic=data.get("topic");
    const pool=QUESTIONS.filter(q=>(id==="mixed"||q[0]===id)&&(topic==="all"||q[1]===topic));
    if(!pool.length)return;
    const label=`${id==="mixed"?"Mixed events":EVENTS[id].name}${topic==="all"?"":` · ${topic}`}`;
    quiz={questions:shuffled(pool).slice(0,5),index:0,answer:null,hint:false,score:0,label};
    render();main.querySelector('input[name="answer"]')?.focus();
  }
  if(form.id==="answer-form"&&quiz&&quiz.answer===null&&data.has("answer")){
    quiz.answer=Number(data.get("answer"));
    const activeQ=quiz.questions[quiz.index];
    if(quiz.answer===activeQ[4])quiz.score++;
    else {const key=`${activeQ[0]}|${activeQ[1]}`;state.missed[key]=(state.missed[key]||0)+1;writeState();}
    render();main.querySelector('[data-action="next-question"]')?.focus();
  }
  if(form.id==="note-form"){state.notes[form.dataset.event]=String(data.get("notes"));writeState();status("Notes saved on this browser.");}
  if(form.id==="trial-form"){
    state.trials.push({start:Number(data.get("start")),end:Number(data.get("end")),minutes:Number(data.get("minutes")),note:String(data.get("note"))});
    form.reset();writeState();document.querySelector("#trial-items").innerHTML=trialRows();status("Trial saved on this browser.");
  }
  if(form.id==="personal-file-form"){
    const file=data.get("file");
    if(!file?.name)return;
    const submit=form.querySelector("button");
    submit.disabled=true;
    try{await fileOperation("readwrite",s=>s.add({id:crypto.randomUUID(),name:file.name,blob:file}));form.reset();await showPersonalFiles();status("File added to this browser.");}
    catch{status("Couldn’t add the file. Check available space or browser permissions.");}
    finally{submit.disabled=false;}
  }
});
main.addEventListener("click",async event=>{
  const scrollLink=event.target.closest("[data-scroll]");
  if(scrollLink){
    event.preventDefault();
    document.getElementById(scrollLink.dataset.scroll)?.scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  const button=event.target.closest("button[data-action]");
  if(!button)return;
  switch(button.dataset.action){
    case "show-hint": {
      quiz.hint=true;
      button.setAttribute("aria-expanded","true");
      const previous=main.querySelector(".note");
      if(!previous){
        const note=document.createElement("p");
        note.className="note";note.setAttribute("role","status");
        note.textContent=quiz.questions[quiz.index][5];
        button.closest("form").after(note);
      }
      break;
    }
    case "next-question":
      if(quiz.answer===null)return;
      quiz.index++;quiz.answer=null;quiz.hint=false;
      if(quiz.index===quiz.questions.length){
        state.results.unshift({date:new Date().toISOString(),label:quiz.label,correct:quiz.score,total:quiz.questions.length});writeState();
      }
      render();(main.querySelector('input[name="answer"]')||main.querySelector('[data-action="reset-quiz"]'))?.focus();break;
    case "reset-quiz": quiz=null;render();main.querySelector('#quiz-setup select')?.focus();break;
    case "print": window.print();break;
    case "remove-trial": state.trials.splice(Number(button.dataset.index),1);writeState();document.querySelector("#trial-items").innerHTML=trialRows();status("Trial removed.");break;
    case "download-file": {
      const file=ephemeralFiles.find(f=>f.id===button.dataset.id);
      if(!file)return;
      const url=URL.createObjectURL(file.blob);
      const anchor=document.createElement("a");
      anchor.href=url;anchor.download=file.name;anchor.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      break;
    }
    case "remove-file":
      try{await fileOperation("readwrite",s=>s.delete(button.dataset.id));await showPersonalFiles();status("File removed.");}
      catch{status("Couldn’t remove the file.");}
      break;
  }
});
document.querySelector(".skip").addEventListener("click",event=>{
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange",()=>render(true));
render();
