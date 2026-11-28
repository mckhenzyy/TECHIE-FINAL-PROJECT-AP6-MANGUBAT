import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {chapters,finalQuestions} from './dist/content.js';
import {grade,recordAttempt,students,normalize,languageReference,countLessons} from './dist/core.js';
import {library,recordKey,courseState,totalChapters,completedLessons,historyTitle} from './dist/library.js';
if(!globalThis.crypto)globalThis.crypto=webcrypto;
assert.equal(chapters.length,14);assert.equal(finalQuestions.length,20);
for(const c of chapters){assert.equal(c.slides.length,3);assert.equal(c.questions.length,5);for(const q of c.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.answer>=0&&q.answer<4);}}
assert.equal(students.length,3);assert.equal(normalize(' REYES '),'reyes');assert.equal(countLessons(chapters),14);assert.equal(languageReference().sample.length,8);
let attempts=recordAttempt([],'1',[0,0,0,1,1],chapters[0].questions);assert.equal(attempts[0].percent,60);assert.equal(attempts[0].official,true);
attempts=recordAttempt(attempts,'1',[0,0,0,0,0],chapters[0].questions);assert.equal(attempts[1].official,false);assert.equal(grade(attempts).chapterAverage,60);assert.equal(grade(attempts).total,null);
assert.throws(()=>recordAttempt([],'1',[0,0],chapters[0].questions));assert.throws(()=>recordAttempt([],'1',[0,0,0,0,undefined],chapters[0].questions));
for(let i=2;i<=14;i++)attempts=recordAttempt(attempts,String(i),[0,0,0,0,1],chapters[i-1].questions);
assert.equal(grade(attempts).total,null);
attempts=recordAttempt(attempts,'final',Array(20).fill(0),finalQuestions);
assert.ok(Math.abs(grade(attempts).total-85)<.0001); // (60 + 13*80)/14*.7 + 100*.3 = 85
const asyncFunction=Object.getPrototypeOf(async function(){}).constructor;
for(const c of chapters){const lines=[];await new asyncFunction('console',c.code)({log:(...args)=>lines.push(args)});assert.ok(lines.length>0, c.title+' prints output');}
// Browser-local persistence and per-student isolation without a browser dependency.
const memory=new Map();globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};globalThis.sessionStorage={...globalThis.localStorage,removeItem:k=>memory.delete(k)};
// Force offline storage in unit tests, even when the real portal is cloud-connected.
const {config:testConfig}=await import('./dist/config.js');
Object.assign(testConfig,{url:'',anonKey:''});
const db=await import('./dist/store.js');const alex=await db.login(' REYES ','2005-04-15');await assert.rejects(db.login('Reyes','2000-01-01'));
await db.submit(alex,attempts[0]);await db.submit(alex,{...attempts[1],official:true});const saved=await db.load(alex);assert.equal(saved.attempts[1].official,false);assert.equal((await db.load(students[1])).attempts.length,0);
await db.saveSlides(alex,{'1':[0,1,2]});assert.deepEqual((await db.load(alex)).slides['1'],[0,1,2]);db.logout();assert.equal(db.session(),null);
console.log('PASS: 14 chapters, 70 chapter questions, 20 final questions, runnable examples, immutable first grade, 70/30 grading, login, student isolation, progress persistence.');

assert.deepEqual(library.map(c=>c.chapters),[14,20,20,8,8,8]);assert.equal(totalChapters,78);
assert.equal(library.flatMap(c=>c.lessons.flatMap(l=>l.questions)).length,390);
assert.equal(library.flatMap(c=>c.finalQuestions).length,120);
assert.equal(recordKey('functions',1),'1');assert.equal(recordKey('factories',1),'factories:1');
const legacy={attempts:[{quiz:'1',percent:60,official:true}],slides:{'1':[0,1,2]}};
assert.equal(courseState(legacy,'functions').attempts[0].percent,60);
assert.equal(completedLessons(courseState(legacy,'functions')),1);
assert.equal(courseState(legacy,'factories').attempts.length,0);
assert.equal(completedLessons(courseState(legacy,'singletons')),0);
assert.match(historyTitle('factories:20'),/Plugin Architecture/);
assert.match(historyTitle('singletons:20'),/State Manager/);
for(const c of library){
 assert.equal(c.finalQuestions.length,20);
 for(const lesson of c.lessons){
  assert.equal(lesson.slides.length,3);assert.equal(lesson.questions.length,5);assert.ok(lesson.source.startsWith('https://'));
  for(const q of lesson.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);}
  const output=[];await new asyncFunction('console',lesson.code)({log:(...args)=>output.push(args)});assert.ok(output.length>0,c.title+': '+lesson.title);
 }
 let records=[];
 for(const lesson of c.lessons)records=recordAttempt(records,String(lesson.id),[0,0,0,0,1],lesson.questions);
 assert.equal(grade(records,c.chapters).total,null);
 records=recordAttempt(records,'final',Array(20).fill(0),c.finalQuestions);
 assert.equal(grade(records,c.chapters).total,86);
 records=recordAttempt(records,'1',Array(5).fill(0),c.lessons[0].questions);
 assert.equal(grade(records,c.chapters).total,86);assert.equal(records.at(-1).official,false);
 await db.submit(students[2],{...records[0],id:crypto.randomUUID(),quiz:recordKey(c.id,1)});
}
const combined=await db.load(students[2]);
for(const c of library)assert.equal(courseState(combined,c.id).attempts.length,1);
console.log('PASS: 6 courses, 78 runnable lessons, 390 chapter questions, 120 final questions, independent grades, namespaced persistence, legacy Activity 1 compatibility.');

// Final-project requirements: actual singleton/factory, balanced finals, runnable expected output.
const {catalog,CourseCatalog,createCourse,localKey}=await import('./dist/library.js');
assert.equal(CourseCatalog.getInstance(),catalog);
assert.equal(new CourseCatalog([]),catalog);
assert.equal(Object.isFrozen(catalog.courses),true);
const definition={title:'Sample',lessons:[]};
assert.notEqual(createCourse(definition),createCourse(definition));
for(const c of library.slice(3)){
 assert.equal(localKey(c.id,c.id+':8'),'8');
 assert.equal(localKey(c.id,c.id+':9'),null);
 assert.equal(localKey(c.id,c.id+':01'),null);
 assert.equal(new Set(c.finalQuestions.map(q=>q.id)).size,20);
 const tested=new Set(c.finalQuestions.map(q=>q.id));assert.equal(tested.size,20);
 for(const l of c.lessons){
  assert.ok(c.finalQuestions.some(q=>l.questions.some(original=>original.prompt===q.prompt)));
  const lines=[];await new asyncFunction('console',l.code)({log:(...args)=>lines.push(args.map(String).join(' '))});
  assert.equal(lines.join('\n'),l.expectedOutput,c.title+': '+l.title);
  assert.ok(l.goal&&l.slides[0].syntax&&l.slides[1].steps&&l.slides[2].check);
 }
}
assert.equal(localKey('missing','missing:1'),null);
console.log('PASS final upgrade: singleton identity, fresh factory products, exact example outputs, balanced finals, bounded course keys.');
