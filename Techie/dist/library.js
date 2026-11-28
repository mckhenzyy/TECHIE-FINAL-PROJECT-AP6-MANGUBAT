import {chapters as functions, finalQuestions as functionsFinal} from './content.js';
import {factoryRows} from './factories.js';
import {singletonRows} from './singletons.js';
import {basicsRows,arrayRows,objectRows,createFoundationLessons,createFoundationFinal} from './foundations.js';

function makeChapters(rows, prefix) {
  return rows.map((row,index)=>({
    id:index+1,title:row.title,tagline:row.tagline,
    slides:[{title:'The idea',text:row.idea},{title:'How it works',text:row.how},{title:'Watch out',text:row.warning}],
    code:row.code,challenge:row.challenge,source:row.source,
    questions:row.questions.map((q,j)=>({id:`${prefix}-${index+1}-${j}`,prompt:q[0],options:q.slice(1),answer:0,code:row.code,showCode:j===4,source:row.source}))
  }));
}
const factories=makeChapters(factoryRows,'factories');
const singletons=makeChapters(singletonRows,'singletons');
const basics=createFoundationLessons(basicsRows,'basics');
const arrays=createFoundationLessons(arrayRows,'arrays');
const objects=createFoundationLessons(objectRows,'objects');

/*
topic: Factory function, reusable function, and Object
file path: dist/library.js
line: 27
purpose: Build each course object with the same metadata and label method.
applied at: All six course cards, course outlines, and grade selectors.
*/
export function createCourse(definition) {
  return {...definition,chapters:definition.lessons.length,label(){return `${this.title} · ${this.chapters} chapters`;}};
}

/*
topic: Class Singleton with a static instance
file path: dist/library.js
line: 38
purpose: Keep one shared catalog per module/runtime instead of creating competing catalogs.
applied at: Course library, dashboard, grades, and progress key validation.
*/
export class CourseCatalog {
  static #instance;
  #courses;
  constructor(definitions) {
    if (CourseCatalog.#instance) return CourseCatalog.#instance;
    if (!Array.isArray(definitions)) throw new TypeError('Course definitions are required.');
    this.#courses=Object.freeze(definitions.map(createCourse));
    CourseCatalog.#instance=this;
  }
  static getInstance(definitions) { return CourseCatalog.#instance || new CourseCatalog(definitions); }
  get courses() { return this.#courses; }
}
const courseDefinitions=[
  {id:'functions',number:1,title:'JavaScript Functions',shortTitle:'Functions',mark:'ƒ',activity:'Activity 1',tagline:'Build a strong foundation.',description:'Fourteen ways to think, create, and solve with JavaScript functions.',lessons:functions,finalQuestions:functionsFinal,note:'These names describe overlapping characteristics: a function can be an anonymous expression, a callback, and async at the same time.'},
  {id:'factories',number:2,title:'Factory Patterns',shortTitle:'Factories',mark:'{ }',activity:'Activity 2',tagline:'Create objects with intention.',description:'Twenty factory techniques, from simple creators to plugin-driven systems.',lessons:factories,finalQuestions:factories.map(c=>({...c.questions[4],id:`factory-final-${c.id}`})),note:'Several chapter names are related implementation techniques. Factory Method and Abstract Factory have specific design-pattern meanings; not every factory technique is a separate formal pattern.'},
  {id:'singletons',number:3,title:'Singleton Patterns',shortTitle:'Singletons',mark:'①',activity:'Activity 3',tagline:'One instance. A clear purpose.',description:'Twenty singleton techniques and service examples, with their limits and trade-offs.',lessons:singletons,finalQuestions:singletons.map(c=>({...c.questions[4],id:`singleton-final-${c.id}`})),note:'Singleton variants overlap. Sharing is scoped to a runtime or module instance; it does not automatically span tabs, workers, users, or servers.'}
  ,{id:'basics',number:4,title:'JavaScript Basics',shortTitle:'Basics',mark:'JS',activity:'Final Project',tagline:'Start with the essentials.',description:'Variables, data types, conversion, operators, conditions, and loops in eight practical chapters.',lessons:basics,finalQuestions:createFoundationFinal(basics,'basics'),note:'Start here if you are new to JavaScript. Prefer const for stable bindings and let for reassignment; var is included to explain older code.'}
  ,{id:'arrays',number:5,title:'JavaScript Arrays',shortTitle:'Arrays',mark:'[ ]',activity:'Final Project',tagline:'Turn lists into useful results.',description:'Create, read, transform, and combine arrays with examples based on students, topics, and scores.',lessons:arrays,finalQuestions:createFoundationFinal(arrays,'arrays'),note:'Array shapes describe their contents. JavaScript arrays are objects; copying an array with spread copies only one level.'}
  ,{id:'objects',number:6,title:'JavaScript Objects',shortTitle:'Objects',mark:'{ : }',activity:'Final Project',tagline:'Give your data structure and behavior.',description:'Properties, methods, constructors, built-in objects, copying, and JSON for real application records.',lessons:objects,finalQuestions:createFoundationFinal(objects,'objects'),note:'Objects group related data and behavior. Shared references, shallow copies, and method receivers matter when updating application state.'}
];
export const catalog=CourseCatalog.getInstance(courseDefinitions);
export const library=catalog.courses;

// Keep Activity 1's existing keys so older browser/Supabase records still work.
export function recordKey(courseId,localId) { return courseId==='functions'?String(localId):`${courseId}:${localId}`; }
export function localKey(courseId,key) {
  const text=String(key);
  if(courseId==='functions')return /^(?:[1-9]|1[0-4]|final)$/.test(text)?text:null;
  const prefix=courseId+':';
  const local=text.startsWith(prefix)?text.slice(prefix.length):null;
  const course=library.find(c=>c.id===courseId);
  if(!course || local===null) return null;
  return local==='final'||/^[1-9]\d*$/.test(local)&&Number(local)<=course.chapters?local:null;
}
export function courseState(allData,courseId) {
  return {
    attempts:(allData.attempts||[]).filter(a=>localKey(courseId,a.quiz)!==null).map(a=>({...a,quiz:localKey(courseId,a.quiz)})),
    slides:Object.fromEntries(Object.entries(allData.slides||{}).filter(([key])=>localKey(courseId,key)!==null).map(([key,value])=>[localKey(courseId,key),value]))
  };
}
export function completedLessons(state) { return Object.values(state.slides||{}).filter(s=>Array.isArray(s)&&s.length===3&&new Set(s).size===3).length; }
export const totalChapters=library.reduce((sum,c)=>sum+c.chapters,0);
export function historyTitle(key) {
  for(const c of library){const id=localKey(c.id,key);if(id!==null)return `${c.shortTitle} · ${id==='final'?'Final test':c.lessons[Number(id)-1]?.title||'Assessment'}`;}
  return 'Assessment';
}
