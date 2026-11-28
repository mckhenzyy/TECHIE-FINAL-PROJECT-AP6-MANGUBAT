import {library,recordKey,courseState,completedLessons,totalChapters,historyTitle} from './library.js';
import {students,grade,recordAttempt,sequence,countLessons,languageReference,withStudent} from './core.js';
import * as db from './store.js'; import {renderDiscussion} from './lesson-view.js';
// ACT1 DEMO A — CONST: the fixed reference to the page's main container.
/*
topic: const
file path: dist/app.js
line: 12
purpose: Keep the same reference to the main page container.
applied at: Main portal container (#app).
*/
const app=document.querySelector('#app');
/*
topic: RegExp
file path: dist/app.js
line: 20
purpose: Find special characters before replacing them with HTML-safe text.
applied at: Rendering names, lesson text, and code as text in the interface.
*/
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(name)=>({home:'⌂',courses:'▤',grades:'▥',profile:'♙',arrow:'↗',code:'⌘',logout:'↪'}[name]||name);
// ACT1 DEMO B — LET: these values change as the student navigates and takes tests.
// view is the current screen, chapter is the selected chapter, and slide is its current slide.
let student = db.session();
/*
topic: Object Literal
file path: dist/app.js
line: 32
purpose: Create an object using braces and named properties.
applied at: Student records held in the portal before and after loading.
*/
let allData = { attempts: [], slides: {} };
let data = { attempts: [], slides: {} };
/*
topic: let
file path: dist/app.js
line: 41
purpose: Store a value that changes during navigation.
applied at: Current screen: dashboard, lessons, grades, or profile.
*/
let view = 'dashboard';
let chapter = 1;
let slide = 0;
/*
topic: Null
file path: dist/app.js
line: 51
purpose: Represent that no quiz is currently selected.
applied at: Quiz state before a test starts.
*/
let quiz = null;
let result = null;
let busy = false;
let codeWorker = null;
let course=library.find(c=>c.id===sessionStorage.getItem('techie-course'))||library[0];
let chapters=course.lessons,finalQuestions=course.finalQuestions;
function selectCourse(id){
  course=library.find(c=>c.id===id)||library[0];chapters=course.lessons;finalQuestions=course.finalQuestions;
  data=courseState(allData,course.id);chapter=1;slide=0;quiz=null;result=null;
  sessionStorage.setItem('techie-course',course.id);
}
function setRecords(records){allData=records;data=courseState(allData,course.id);}
const totalCompletion=()=>library.reduce((n,c)=>n+completedLessons(courseState(allData,c.id)),0);
function courseTabs(){return '<div class="course-tabs" role="group" aria-label="Select course">'+library.map(c=>'<button data-action="select-course" data-course="'+c.id+'" class="'+(c.id===course.id?'selected':'')+'">'+c.activity+' · '+c.shortTitle+'</button>').join('')+'</div>';}
function courseCard(c){const state=courseState(allData,c.id),done=completedLessons(state),g=grade(state.attempts,c.chapters);return `<article class="course-card library-card theme-${c.id}" aria-label="${escape(c.label())}"><div class="course-art"><span class="course-badge">COURSE 0${c.number} · ${c.activity.toUpperCase()}</span><span class="js-mark">${c.mark}</span><span class="art-foot">${c.tagline.toUpperCase()} <b>↗</b></span></div><div class="course-body"><span class="eyebrow">JAVASCRIPT · ${c.activity.toUpperCase()}</span><h3>${c.title}</h3><p>${c.description}</p><div class="course-meta"><span>▤ ${c.chapters} chapters</span><span>⌘ Run & learn</span></div><div class="progress-line"><span>${done} / ${c.chapters} learned</span><b>${Math.round(done/c.chapters*100)}%</b></div><div class="track"><i style="width:${done/c.chapters*100}%"></i></div><div class="library-grade"><span>Official grade</span><b>${percent(g.total)}</b></div>${btn(done?'Continue course →':'Explore course →','open-course','primary wide',`data-course="${c.id}"`)}</div></article>`;}

/*
topic: Math
file path: dist/app.js
line: 74
purpose: Round percentages for readable display.
applied at: Grades and percentage labels across the portal.
*/
const percent=n=>n===null||n===undefined?'Pending':`${Math.round(n*10)/10}%`;
const first=id=>data.attempts.find(a=>a.quiz===String(id));
const title=id=>id==='final'?'Final course test':chapters[Number(id)-1].title;
const btn=(label,action,cls='primary',extra='')=>`<button class="${cls}" data-action="${action}" ${extra}>${label}</button>`;
const logo='<span class="wordmark">techie<span>✳</span></span>';
const completion=()=>completedLessons(data);
function notice(message){const n=document.createElement('div');n.className='toast';n.role='status';n.textContent=message;document.body.append(n);setTimeout(()=>n.remove(),4500);}
function loginScreen(){app.innerHTML=`<main class="login"><section class="login-story">${logo}<span class="eyebrow">YOUR SPACE TO GROW</span><h1>A little learning.<br>A <em>bigger</em> future.</h1><p>Big ideas start with small steps. Learn JavaScript, try things out, and make progress your own.</p><div class="login-art" aria-hidden="true"><span class="orb"></span><div class="floating-code"><small>your-next-chapter.js</small><pre><span>const</span> future = () => {<br>  learn();<br>  practice();<br>  <span>return</span> "possibilities";<br>};</pre></div><span class="art-tag">&lt;/&gt; made for curious minds</span></div><footer>TECHIE STUDENT PORTAL <span>SIX COURSES / ONE LEARNING SPACE</span></footer></section><section class="login-side"><div class="login-box"><span class="pill">✦ Let's pick up where you left off</span><h2>Welcome to Techie.</h2><p>Sign in to your student learning space.</p><form id="login-form"><label>Last name<input name="last" autocomplete="family-name" placeholder="Enter your last name" required></label><label>Date of birth<input type="date" name="dob" required></label><p class="form-error" id="login-error" role="alert"></p><button class="primary wide" type="submit">Enter my portal <span>→</span></button></form><div class="demo-accounts"><small>JUST EXPLORING? TRY A DEMO STUDENT</small>${students.map((s,i)=>`<button class="demo-student" data-action="demo" data-index="${i}"><span class="avatar a${i}">${s.first[0]}${s.last[0]}</span><span><strong>${s.first} ${s.last}</strong><small>${s.dob}</small></span><span>↗</span></button>`).join('')}</div><p class="storage-note">Progress saved on this browser</p></div></section></main>`;document.querySelector('#login-form').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget;const submit=form.querySelector('button');submit.disabled=true;try{student=await db.login(form.elements.namedItem('last').value,form.elements.namedItem('dob').value);setRecords(await db.load(student));view='dashboard';render();}catch(err){document.querySelector('#login-error').textContent=err.message;}finally{submit.disabled=false;}});}
function shell(content){app.innerHTML=`<div class="portal"><aside class="sidebar"><a href="#dashboard" class="brand" aria-label="Techie dashboard">${logo}</a><small class="side-label">YOUR WORKSPACE</small><nav>${['dashboard','courses','grades','profile'].map((v,i)=>`<button data-action="nav" data-view="${v}" class="nav-item ${view===v||(v==='courses'&&['outline','lesson','quiz','result'].includes(view))?'active':''}"><span>${icon(['home','courses','grades','profile'][i])}</span>${['Dashboard','Course library','My grades','My profile'][i]}${v==='courses'?`<b>${String(library.length).padStart(2,'0')}</b>`:''}</button>`).join('')}</nav><div class="sidebar-note"><span>✦</span><h4>A little every day.</h4><p>Your next big idea starts with one small lesson.</p><div class="mini-track"><i style="width:${totalCompletion()/totalChapters*100}%"></i></div><small>${totalCompletion()} of ${totalChapters} chapters learned</small></div><div class="sidebar-bottom"><span class="connection"><i></i>Saved on this browser</span><button class="nav-item" data-action="logout"><span>↪</span>Sign out</button><small>TECHIE © 2026</small></div></aside><div class="workspace"><header class="topbar"><span>Student portal <span class="divider">/</span> <strong>${['outline','lesson','quiz','result'].includes(view)?'My courses':{dashboard:'Overview',courses:'Course library',grades:'My grades',profile:'My profile'}[view]}</strong></span><div class="top-user"><span class="term">1st semester · 2026–2027</span><span class="avatar">${student.first[0]}${student.last[0]}</span><span>${escape(student.first)} ${escape(student.last)}<small>${student.id}</small></span></div></header><main class="main-content">${content}</main><footer class="page-footer"><span>A little learning. A bigger future.</span><span>Built for your next chapter <b>✳</b></span></footer></div></div>`;}
function heading(kicker,h,sub,extra=''){return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${h}</h1><p>${sub}</p></div>${extra}</div>`;}
function dashboard(){
  const ready=library.filter(c=>grade(courseState(allData,c.id).attempts,c.chapters).total!==null).length;
  return heading('LEARN SOMETHING NEW',`Hey, ${escape(student.first)} <span class="wave">✦</span>`,'Six courses. A growing set of possibilities.',`<div class="date-chip">${new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</div>`)+`
  <section class="hero"><div class="hero-copy"><span class="pill">YOUR NEXT CHAPTER STARTS HERE</span><h2>Small steps.<br><em>Bigger possibilities.</em></h2><p>Basics. Arrays. Objects. Functions.<br>Factories. Singletons.<br>Build your JavaScript skills, one idea at a time.</p>${btn('Explore the library <span>→</span>','courses')}</div><div class="hero-art" aria-hidden="true"><span class="hero-orbit"></span><div class="code-glass"><div><i></i><i></i><i></i><small>hello-future.js</small></div><pre><span>function</span> grow(you) {<br>  <b>const</b> next = you + 1;<br>  <span>return</span> next;<br>}<br><br><b>grow</b>(yourPotential);</pre></div><span class="glass-label">✧ A new skill is a new possibility.</span></div></section>
  <section class="stats"><article><span class="stat-icon">▤</span><div><small>ENROLLED COURSES</small><strong>${String(library.length).padStart(2,'0')} <span>Ready to explore</span></strong></div></article><article><span class="stat-icon">✓</span><div><small>CHAPTERS LEARNED</small><strong>${String(totalCompletion()).padStart(2,'0')} <span>/ ${totalChapters} chapters</span></strong></div></article><article><span class="stat-icon">▥</span><div><small>COURSES FULLY GRADED</small><strong>${String(ready).padStart(2,'0')} <span>/ ${library.length} courses · 70/30 each</span></strong></div></article></section>
  <div class="section-title"><h2>Your learning space <span>${String(library.length).padStart(2,'0')} COURSES</span></h2>${btn('View course library ↗','courses','text-button')}</div><div class="library-grid">${library.map(courseCard).join('')}</div><article class="note-card library-note"><span>✦ THE TECHIE WAY</span><h3>Learn. Try. Make it stick.</h3><p>Read the slides, experiment with working code, and test your understanding. Each course has its own grades and practice history.</p></article>`;
}

function courses(){return heading('YOUR COURSE LIBRARY','A new chapter in every direction.','Your midterm and final-project courses are ready. Choose a course and start anywhere.')+`<div class="library-overview"><span>${library.length} courses</span><span>${totalChapters} chapters</span><span>${library.reduce((n,c)=>n+c.chapters*5,0)} chapter questions</span><span>${library.length} final tests</span></div><div class="library-grid">${library.map(courseCard).join('')}</div><section class="library-how"><div><span>01</span><h3>Learn the idea</h3><p>Three focused slides in every chapter.</p></div><div><span>02</span><h3>Make it work</h3><p>Edit the example and run your own experiment.</p></div><div><span>03</span><h3>Check your understanding</h3><p>Five chapter questions and a 20-question course final.</p></div></section>`;}
function outline(){return `<div class="breadcrumbs">${btn('← Course library','courses','text-button')}</div>`+heading(course.activity.toUpperCase(),course.title,course.description)+`<section class="course-intro theme-${course.id}"><span class="square-js">${course.mark}</span><div><span class="eyebrow">COURSE 0${course.number} · ${course.activity.toUpperCase()}</span><h2>${course.tagline}</h2><p>${course.chapters} chapters · ${course.chapters*5} chapter questions · 20-question final</p></div><span class="pill">All chapters unlocked</span></section><div class="course-context">✦ ${course.note}</div><div class="section-title"><h2>The course outline</h2><span>${completion()} / ${course.chapters} learned</span></div><div class="chapter-grid">${chapters.map(c=>`<button class="chapter-card" data-action="chapter" data-id="${c.id}"><span class="chapter-num">${String(c.id).padStart(2,'0')}</span><div><h3>${c.title}</h3><p>${c.tagline}</p><small>${(data.slides[c.id]||[]).length===3?'✓ Learned':'3 learning slides'} · ${first(c.id)?'Test: '+percent(first(c.id).percent):'5-question test'}</small></div><span>↗</span></button>`).join('')}</div><section class="exam-banner"><div><span class="eyebrow">PUT IT ALL TOGETHER</span><h2>The final course test</h2><p>20 questions · 30% of this course grade · First submission is official</p></div>${btn(first('final')?'Practice final test →':'Take final test →','final')}</section>`;}


// ACT1 DEMO C — Lesson screen: uses the chapter array to show slides and the code editor.
function lesson(){const c=chapters[chapter-1],s=c.slides[slide];const labels=[...sequence(c.slides.length)];return `<div class="breadcrumbs">${btn('← Course outline','outline','text-button')}<span>/ Chapter ${String(chapter).padStart(2,'0')}</span></div><div class="lesson-layout"><aside class="chapter-sidebar"><small>${escape(course.title.toUpperCase())}</small>${chapters.map(c=>`<button class="${c.id===chapter?'selected':''}" data-action="chapter" data-id="${c.id}"><span>${String(c.id).padStart(2,'0')}</span>${c.title}${(data.slides[c.id]||[]).length===3?' ✓':''}</button>`).join('')}</aside><div class="lesson-main">${heading(`CHAPTER ${String(chapter).padStart(2,'0')} / ${course.chapters}`,c.title,c.tagline)}${c.goal?`<div class="learning-goal"><strong>Learning goal</strong><p>${escape(c.goal)}</p></div>`:""}<div class="slide-tabs">${labels.map((n,i)=>`<button data-action="slide" data-id="${i}" class="${i===slide?'current':''}">${n}. ${c.slides[i].title}${(data.slides[chapter]||[]).includes(i)?' ✓':''}</button>`).join('')}</div><article class="lesson-card"><span class="eyebrow">SLIDE ${slide+1} OF 3</span><h2>${s.title}</h2>${renderDiscussion(s)}<div class="takeaway">✦ ${escape(s.keyPoint||course.note)}</div><div class="slide-actions">${btn('← Previous','prev-slide','secondary',slide===0?'disabled':'')}${btn(slide===2?'Mark learned ✓':'Mark read & next →','next-slide')}</div></article><section class="playground"><div class="editor-top"><span><b>⌘</b> Try it yourself</span><small>JavaScript playground</small></div><label class="sr-only" for="editor">Editable JavaScript example</label><textarea id="editor" spellcheck="false">${escape(c.code)}</textarea><div class="editor-toolbar">${btn('▶ Run code','run')}${btn('Reset example','reset-code','text-button')}<span>Experiment. It’s how you learn.</span></div><div class="output"><small>CONSOLE OUTPUT</small><pre id="output" role="status">Run your code to see what happens.</pre></div></section><div class="challenge"><span>✦ YOUR TURN</span><p>${c.challenge}</p></div><div class="lesson-bottom"><div class="lesson-references">${(c.references||[{label:"Lesson reference",url:c.source}]).map(r=>`<a href="${escape(r.url)}" target="_blank" rel="noopener">${escape(r.label)} ↗</a>`).join("")}</div>${btn(first(chapter)?'Further practice · 5 questions →':'Take chapter test · 5 questions →','chapter-test')}</div></div></div>`;}
function startQuiz(id){quiz={id:String(id),requestId:crypto.randomUUID(),questions:(id==='final'?finalQuestions:chapters[id-1].questions).map(q=>{const order=q.options.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}return {...q,order};}),answers:{}};view='quiz';render();}
function quizView(){const practice=Boolean(first(quiz.id));return heading(practice?'FURTHER PRACTICE':'OFFICIAL FIRST ATTEMPT',title(quiz.id),`${quiz.questions.length} questions · ${practice?'Your official grade stays unchanged.':'Your first submitted score becomes your permanent grade.'}`)+`<form id="quiz-form"><div class="quiz-notice">${practice?'✦ This score will be saved to your practice history.':'✦ Take your time. You can change answers before submitting.'}</div><div class="quiz-list">${quiz.questions.map((q,i)=>`<fieldset><legend><span>${String(i+1).padStart(2,'0')}</span>${escape(q.prompt)}</legend>${q.showCode||/example|here|greet\(|triple\(|factorial\(|total\(|retained factor/.test(q.prompt)?`<pre class="question-code">${escape(q.code)}</pre>`:""}<div class="answer-grid">${q.order.map((actual,j)=>`<label><input type="radio" name="q${i}" value="${actual}" ${quiz.answers[i]===actual?'checked':''} required><span>${String.fromCharCode(65+j)}</span><code>${escape(q.options[actual])}</code></label>`).join('')}</div></fieldset>`).join('')}</div><div class="quiz-footer"><span id="answered">${Object.keys(quiz.answers).length} / ${quiz.questions.length} answered</span><button type="submit" class="primary" ${busy?'disabled':''}>${busy?'Saving…':'Submit '+(practice?'practice':'official')+' test →'}</button></div><p class="form-error" id="quiz-error" role="alert"></p></form>`;}
function resultView(){const r=result;return `<section class="result-card"><span class="result-symbol">${r.percent>=80?'✦':'↗'}</span><span class="eyebrow">${r.official?'OFFICIAL RESULT SAVED':'PRACTICE RESULT SAVED'}</span><h1>${r.percent>=80?'Look at you grow.':'Every attempt teaches you.'}</h1><p>${title(r.quiz)}</p><strong class="result-score">${percent(r.percent)}</strong><p>${r.score} of ${r.total} correct · ${r.percent>=80?'Passed':'Keep practicing'} (80% passing mark)</p><p>${r.official?'This is your permanent first-attempt grade.':'Your original official grade has not changed.'}</p><div>${btn('View my grades','grades')}${btn('Back to course','outline','secondary')}</div></section><div class="section-title"><h2>Let’s learn from it</h2></div>${quiz.questions.map((q,i)=>`<article class="review ${r.answers[i]===q.answer?'correct':'incorrect'}"><small>${r.answers[i]===q.answer?'✓ CORRECT':'↗ REVIEW THIS'}</small><h3>${escape(q.prompt)}</h3><p>Your answer: ${escape(q.options[r.answers[i]])}</p><p><strong>Correct answer:</strong> ${escape(q.options[q.answer])}</p><a href="${q.source||chapters.find(c=>c.questions.some(cq=>cq.prompt===q.prompt))?.source||chapters[0].source}" target="_blank" rel="noopener">Revisit the explanation ↗</a></article>`).join('')}`;}
function grades(){const g=grade(data.attempts,course.chapters);return heading('YOUR PROGRESS, MADE VISIBLE','Every step counts.','Each course keeps its own official grade and further practice history.')+courseTabs()+`<h2 class="selected-course-title">${course.title}</h2><section class="grade-summary"><div><small>OFFICIAL COURSE GRADE</small><h2>${percent(g.total)}</h2><p>${g.total===null?`Complete all ${course.chapters} chapter tests and this course’s final test.`:g.total>=80?'Passed · Nicely done!':'Below 80% · Keep building your understanding.'}</p></div><div><small>CHAPTER AVERAGE · 70%</small><h3>${percent(g.chapterAverage)}</h3><p>${g.chapters}/${course.chapters} submitted ${g.chapters<course.chapters?'· provisional average':''}</p></div><div><small>FINAL TEST · 30%</small><h3>${percent(g.final)}</h3><p>20 questions</p></div></section><div class="table-wrap"><table><thead><tr><th>ASSESSMENT</th><th>FIRST SCORE</th><th>OFFICIAL GRADE</th><th>PRACTICE ATTEMPTS</th><th></th></tr></thead><tbody>${[...chapters.map(c=>String(c.id)),'final'].map(id=>{const a=first(id);return `<tr><td>${id==='final'?'✦':String(id).padStart(2,'0')} <strong>${title(id)}</strong></td><td>${a?`${a.score}/${a.total}`:'—'}</td><td><span class="status ${a?(a.percent>=80?'passed':'review-status'):''}">${a?percent(a.percent):'Pending'}</span></td><td>${data.attempts.filter(a=>a.quiz===id).length-(a?1:0)}</td><td><button class="text-button" data-action="test" data-id="${id}">${a?'Practice ↗':'Take test ↗'}</button></td></tr>`;}).join('')}</tbody></table></div>`;}
function profile(){const ref=languageReference();return heading('THE PERSON BEHIND THE PROGRESS','My profile','Your details, your milestones, your learning story.')+`<section class="profile-card"><span class="avatar large">${student.first[0]}${student.last[0]}</span><div><span class="eyebrow">STUDENT · ${student.id}</span><h2>${escape(student.first)} ${escape(student.last)}</h2><p>${escape(student.program)}</p></div><span class="pill">✦ Curious mind</span></section><div class="profile-grid"><article class="detail-card"><h3>Student details</h3>${[['Student number',student.id],['Date of birth',student.dob],['Year & section',student.year+' · '+student.section],['Enrolled courses',library.length+' · '+library.map(c=>c.shortTitle).join(', ')],['Lessons available',countLessons(library.map(c=>({children:c.lessons})))-library.length],['Record storage','This browser only']].map(([a,b])=>`<div><span>${a}</span><strong>${escape(b)}</strong></div>`).join('')}</article><article class="detail-card"><h3>Learning snapshot</h3><div><span>Chapters learned</span><strong>${totalCompletion()} / ${totalChapters}</strong></div><div><span>Official tests submitted</span><strong>${allData.attempts.filter(a=>a.official).length} / ${totalChapters+library.length}</strong></div><div><span>Further practice attempts</span><strong>${allData.attempts.filter(a=>!a.official).length}</strong></div><p>Progress is tracked separately for all six courses.</p></article></div><div class="section-title"><h2>Course grades</h2></div><div class="profile-course-grades">${library.map(c=>{const state=courseState(allData,c.id),g=grade(state.attempts,c.chapters);return `<button data-action="course-grades" data-course="${c.id}"><small>${c.activity}</small><h3>${c.title}</h3><strong>${percent(g.total)}</strong><span>${g.chapters}/${c.chapters} chapter tests · ${completedLessons(state)} learned ↗</span></button>`;}).join('')}</div><div class="section-title"><h2>Attempt history</h2><span>All courses · Official + further practice</span></div>${allData.attempts.length?`<div class="table-wrap"><table><thead><tr><th>ASSESSMENT</th><th>TYPE</th><th>SCORE</th><th>SUBMITTED</th></tr></thead><tbody>${[...allData.attempts].reverse().map(a=>`<tr><td>${escape(historyTitle(a.quiz))}</td><td><span class="status">${a.official?'Official':'Further practice'}</span></td><td>${a.score}/${a.total} · ${percent(a.percent)}</td><td>${new Date(a.at).toLocaleString()}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty-state">Your story is just getting started. Submitted tests will appear here.</div>'}<details class="reference-panel"><summary>Under the hood · JavaScript data reference</summary><p>This portal also demonstrates the Activity 1 language requirements.</p><pre>${escape(ref.sample.map(([type,value])=>`${type}: ${typeof value==='object'?JSON.stringify(value):String(value)}`).join('\n'))}</pre><p>Array and object are object structures in JavaScript. BigInt is converted to text before JSON storage.</p></details>`;}


function render(){if(!student){loginScreen();return;}shell(({dashboard,courses,outline,lesson,quiz:quizView,result:resultView,grades,profile}[view]||dashboard)());if(view==='quiz'){const form=document.querySelector('#quiz-form');form.addEventListener('change',e=>{if(e.target.matches('input[type=radio]')){quiz.answers[Number(e.target.name.slice(1))]=Number(e.target.value);document.querySelector('#answered').textContent=`${Object.keys(quiz.answers).length} / ${quiz.questions.length} answered`;}});form.addEventListener('submit',submitQuiz);}window.scrollTo(0,0);}
// ACT1 DEMO D — ASYNC FUNCTION: score the test, await saving, then show the result.
async function submitQuiz(e){e.preventDefault();if(busy)return;busy=true;const button=e.currentTarget.querySelector('button[type=submit]');button.disabled=true;button.textContent='Saving…';try{const answers=quiz.questions.map((_,i)=>quiz.answers[i]);const next=recordAttempt(data.attempts,quiz.id,answers,quiz.questions);const entry={...next.at(-1),id:quiz.requestId};setRecords(await db.submit(student,{...entry,quiz:recordKey(course.id,entry.quiz)}));result=data.attempts.find(a=>a.id===entry.id)||data.attempts.at(-1);view='result';render();}catch(err){document.querySelector('#quiz-error').textContent=err.message;button.disabled=false;button.textContent='Retry submission';}finally{busy=false;}}
async function markSlide(){
  if(busy)return;busy=true;
  const slides=structuredClone(allData.slides);
  const key=recordKey(course.id,chapter);
  slides[key]=[...new Set([...(slides[key]||[]),slide])];
  try{await db.saveSlides(student,slides);setRecords({...allData,slides});if(slide<2)slide++;else notice('Chapter learned! Ready to put it into practice?');render();}
  catch(err){notice(err.message);}finally{busy=false;}
}

function runCode(){if(codeWorker)codeWorker.terminate();const output=document.querySelector('#output');output.textContent='Running…';const source=document.querySelector('#editor').value;const payload=`const show=v=>{try{return typeof v==='string'?v:typeof v==='bigint'?v+'n':v===undefined?'undefined':JSON.stringify(v)}catch{return String(v)}};globalThis.console={log:(...a)=>postMessage({line:a.map(show).join(' ')}),error:(...a)=>postMessage({line:a.map(show).join(' ')})};(async()=>{try{await (Object.getPrototypeOf(async function(){}).constructor)(${JSON.stringify(source)})();postMessage({done:true})}catch(e){postMessage({line:e.name+': '+e.message,done:true})}})();`;
const url=URL.createObjectURL(new Blob([payload],{type:'text/javascript'}));codeWorker=new Worker(url);URL.revokeObjectURL(url);output.textContent='';const worker=codeWorker;const timeout=setTimeout(()=>{worker.terminate();output.textContent+='\nStopped after 3 seconds. Check for an infinite loop.';},3000);worker.onmessage=e=>{if(e.data.line!==undefined)output.textContent+=(output.textContent?'\n':'')+e.data.line;if(e.data.done){clearTimeout(timeout);if(!output.textContent)output.textContent='Finished. Use console.log() to display a result.';worker.terminate();}};worker.onerror=e=>{clearTimeout(timeout);output.textContent=e.message;worker.terminate();};}
// Named wrapper is a higher-order function; this listener is an anonymous callback.
// ACT1 DEMO E — ANONYMOUS CALLBACK: the browser calls this function for clicks.
// withStudent is the higher-order wrapper defined in core.js.
document.addEventListener('click',withStudent(async function(e){
  const b=e.target.closest('[data-action]');if(!b||b.disabled||busy)return;
  const action=b.dataset.action;
  if(action==='demo'){const s=students[Number(b.dataset.index)],f=document.querySelector('#login-form');f.elements.namedItem('last').value=s.last;f.elements.namedItem('dob').value=s.dob;f.requestSubmit();return;}
  if(action==='logout'){db.logout();student=null;setRecords({attempts:[],slides:{}});render();return;}
  if(action==='open-course'){selectCourse(b.dataset.course);view='outline';}
  if(action==='select-course'){selectCourse(b.dataset.course);}
  if(action==='course-grades'){selectCourse(b.dataset.course);view='grades';}
  if(action==='run'){runCode();return;}
  if(action==='reset-code'){document.querySelector('#editor').value=chapters[chapter-1].code;return;}
  if(action==='next-slide'){await markSlide();return;}
  if(action==='prev-slide')slide=Math.max(0,slide-1);
  if(action==='slide')slide=Number(b.dataset.id);
  if(action==='nav')view=b.dataset.view;
  if(['courses','grades','outline'].includes(action))view=action;
  if(action==='chapter'){chapter=Number(b.dataset.id);slide=0;view='lesson';}
  if(action==='continue'){chapter=(chapters.find(c=>(data.slides[c.id]||[]).length<3)||chapters[0]).id;slide=0;view='lesson';}
  if(action==='chapter-test'){startQuiz(chapter);return;}
  if(action==='final'){startQuiz('final');return;}
  if(action==='test'){startQuiz(b.dataset.id);return;}
  render();
}));
window.addEventListener('hashchange',()=>{if(location.hash==='#dashboard'){view='dashboard';render();}});
// IIFE initializes the app; async awaits durable records before rendering.
// ACT1 DEMO F — ASYNC IIFE: runs immediately to load the session and display the portal.
(async function(){if(student){try{setRecords(await db.load(student));}catch(err){db.logout();student=null;notice(err.message);}}render();})();
