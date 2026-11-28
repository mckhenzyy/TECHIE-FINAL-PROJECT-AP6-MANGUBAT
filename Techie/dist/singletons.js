// One instance is scoped to the current runtime/module instance, not the world.
export const singletonRows = [
{
title:'Class Singleton',tagline:'Reuse one class instance.',
idea:'A class singleton controls construction so repeated creation requests resolve to one object. A class alone does not do this: ordinary new calls normally create different objects.',
how:'Portal returns its existing static instance from the constructor when one is available. The first call initializes the theme and stores the new object for later calls.',
warning:'The public instance field can be overwritten. This classroom version demonstrates identity reuse; stronger encapsulation can use private static fields.',
code:`class Portal {
  static instance;
  constructor() {
    if (Portal.instance) return Portal.instance;
    this.theme = 'maroon';
    Portal.instance = this;
  }
}
console.log(new Portal() === new Portal());`,challenge:'Add a creation counter and confirm that initialization happens once.',
questions:[['Does every class automatically behave as a singleton?','No','Yes','Only if named Portal','Only with a constructor'],['What stores the cached object?','Portal.instance','this.theme only','The console','A local loop counter'],['What happens on the second construction here?','The existing object is returned','A separate object is initialized','The theme is deleted','An array is created'],['What is a limitation of the public instance field?','Other code can overwrite it','It cannot store objects','It is shared across all machines','It makes every property private'],['What does the example print?','true','false','maroon','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/constructor'
},
{
title:'Static Property Singleton',tagline:'Keep the shared reference on the class.',
idea:'A static property belongs to the class constructor rather than to each instance. It can hold a shared reference, but the property by itself does not prevent other instances from being created.',
how:'Preferences.shared is initialized once after the class declaration. Code that uses that access point receives the same reference.',
warning:'new Preferences() remains possible here. This is a shared-instance convention, not strict enforcement against direct construction or reassignment.',
code:`class Preferences {
  constructor() { this.theme = 'maroon'; }
}
Preferences.shared = new Preferences();
const a = Preferences.shared;
const b = Preferences.shared;
console.log(a === b);
console.log(new Preferences() === a);`,challenge:'Change the theme through a and inspect it through b.',
questions:[['Where does shared live?','On the Preferences class object','On every string','Only in each instance','Inside the console'],['Does the static property block direct new calls?','No','Yes','Only after first use','Only on desktop'],['What do a and b reference?','The same shared instance','Two independent instances','Two class definitions','The theme string itself'],['When is shared created in this example?','When the assignment executes','Only after a click','On every read','Never'],['What does the second log print?','false','true','maroon','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static'
},
{
title:'Private Constructor-style Singleton',tagline:'Guard construction with a hidden token.',
idea:'JavaScript has no private constructor keyword. A private-constructor-style singleton can instead make a public constructor reject calls that lack an internal token, while getInstance performs authorized construction.',
how:'Vault keeps its token and instance in private static fields. getInstance passes the token internally; external callers cannot read that field to create another valid object.',
warning:'This is an emulation of a private constructor, not TypeScript private syntax. Private fields are accessed only from code with the matching class-private declaration.',
code:`class Vault {
  static #key = Symbol('internal');
  static #instance;
  constructor(key) {
    if (key !== Vault.#key) throw new Error('Use getInstance');
  }
  static getInstance() {
    return Vault.#instance ??= new Vault(Vault.#key);
  }
}
console.log(Vault.getInstance() === Vault.getInstance());
try { new Vault(); } catch (error) { console.log(error.message); }`,challenge:'Add a private value and expose a method to read it.',
questions:[['Does JavaScript provide a private constructor keyword?','No','Yes','Only inside modules','Only with let'],['What authorizes construction here?','A hidden internal token','Any string','The class name as text','A browser permission'],['What does #instance indicate?','A private class field','A CSS ID','A public global','A comment'],['Which access path should callers use?','Vault.getInstance()','new Vault()','Vault.#key','Math.Vault()'],['What message is logged after the rejected direct call?','Use getInstance','undefined','Vault created','Invalid theme']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements'
},
{
title:'Static Method Singleton',tagline:'Make getInstance the access point.',
idea:'A static getInstance method can manage retrieval and lazy creation of one object. This keeps client code independent of the details of where the shared reference is stored.',
how:'The registry constructor rejects unauthorized calls. getInstance uses a private static field and constructs only when that field has no object yet.',
warning:'A getInstance name alone proves nothing. The implementation must actually cache the result, and any direct-construction policy must also be enforced.',
code:`const permit = Symbol('permit');
class Registry {
  static #instance;
  constructor(key) {
    if (key !== permit) throw new Error('Use getInstance');
    this.count = 0;
  }
  static getInstance() {
    return Registry.#instance ??= new Registry(permit);
  }
}
Registry.getInstance().count++;
console.log(Registry.getInstance().count);`,challenge:'Add a resetCount method while retaining the same instance.',
questions:[['Where is getInstance called?','On Registry','On a newly created registry only','On console','On a score array'],['What makes this method reuse its result?','The cached #instance field','Its name alone','The static keyword alone','The count field alone'],['When is construction performed?','When the instance is missing','On every getInstance call','Only during import always','Never'],['What does the constructor guard reject?','Calls without the permit token','All static methods','All numeric fields','Every second method call'],['What does the example print?','1','0','2','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing_assignment'
},
{
title:'Closure Singleton',tagline:'Hide the reference in a lexical scope.',
idea:'A closure singleton retains its shared reference in an enclosing function scope. Clients receive a getter but cannot access the local instance variable directly.',
how:'makeAccessor runs once to produce getNotebook. The returned function initializes and reuses the enclosed notebook object.',
warning:'Calling makeAccessor again creates a separate closure with its own instance. The one-instance guarantee is per accessor closure.',
code:`function makeAccessor() {
  let instance;
  return function () {
    if (!instance) instance = { notes: [] };
    return instance;
  };
}
const getNotebook = makeAccessor();
getNotebook().notes.push('Review');
console.log(getNotebook().notes.length);`,challenge:'Make a second accessor and show that its notebook starts empty.',
questions:[['Where is instance hidden?','In the enclosing function scope','In a public window property','In CSS','In the notes string'],['What preserves access to instance?','A closure','An HTML form','A regular expression','The console'],['What happens if makeAccessor is called again?','It creates an independent accessor closure','It always returns the first closure','It deletes the notebook','It changes the JavaScript engine'],['When does this notebook appear?','At its first accessor call','At every push','Only after a timeout','Before the script exists'],['What does the example print?','1','0','2','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures'
},
{
title:'Module Singleton',tagline:'Export a shared module value.',
idea:'An ES module can create an object once during module evaluation and export that object. Importers using the same module identity within a module graph share the exported reference.',
how:'The playground builds a small module as a data URL, then imports the exact same URL twice. The exported settings object is shared by both imports. In a project, use a normal settings.js file with export and import.',
warning:'A separate worker, tab, or distinct module URL can have its own instance. A const export prevents rebinding in its declaration; it does not make the object immutable.',
code:`// settings.js would contain: export const settings = { theme: 'maroon' };
const source = "export const settings = { theme: 'maroon' };";
const url = 'data:text/javascript,' + encodeURIComponent(source);
const a = await import(url);
const b = await import(url);
console.log(a.settings === b.settings);`,challenge:'Change the theme through a.settings and inspect b.settings.',
questions:[['What is shared for the same module identity here?','The exported settings object','Every object in all tabs','Every database connection worldwide','The source text only'],['Which syntax loads the demonstration module?','import(url)','requireCSS(url)','new ModuleOnly(url)','fetchInstance(url)'],['Does const make settings deeply immutable?','No','Yes','Only with imports','Only with data URLs'],['Can another worker have a separate module instance?','Yes','No','Only when offline','Only without const'],['What does the example print?','true','false','maroon','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules'
},
{
title:'IIFE Singleton',tagline:'Create and expose one object immediately.',
idea:'An IIFE runs as soon as it is evaluated. It can create one internal object and return the public reference or interface that the rest of the application will share.',
how:'The IIFE initializes a counter before any increment call occurs. Its public object closes over the private count value.',
warning:'Running a separate copy of the IIFE creates a separate counter. This example is eager because initialization occurs during evaluation.',
code:`const counter = (() => {
  let count = 0;
  return {
    increment() { return ++count; },
    read() { return count; }
  };
})();
counter.increment();
console.log(counter.read());`,challenge:'Add a decrement method without exposing count directly.',
questions:[['When does the IIFE execute?','Immediately during evaluation','Only on the first increment','After every render','Only when called with new'],['Where is count stored?','In the IIFE closure','As a public count property','In a global cookie','In the console'],['Is this initialization eager or lazy?','Eager','Lazy','Neither because it returns an object','Always asynchronous'],['What does copying and running the IIFE again create?','Another independent counter','The same original object necessarily','A shared tab session','An abstract factory'],['What does the example print?','1','0','2','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Glossary/IIFE'
},
{
title:'Object Literal Singleton',tagline:'Share a single object directly.',
idea:'One object literal bound to a variable can serve as a shared service. Code that receives that reference uses the same object without requiring a class or getInstance method.',
how:'Both aliases point at the same literal. Updating its theme through one alias is visible through the other.',
warning:'A second object literal with identical properties is still a different object. Const controls the variable binding, not the mutability of the object.',
code:`const settings = { theme: 'maroon' };
const a = settings;
const b = settings;
a.theme = 'rose';
console.log(b.theme);
console.log(a === b);`,challenge:'Use Object.freeze and observe how it changes permitted updates.',
questions:[['What do a and b share?','One object reference','Only a copied theme value','Two independent objects','A constructor'],['Does a matching second literal have the same identity?','No','Yes','Only for maroon','Only with const'],['Can this const object have a property changed?','Yes','No','Only after await','Only with a constructor'],['What is the simplest service access point here?','The settings reference','getInstance is mandatory','A subclass is mandatory','An event listener is mandatory'],['What does the first log print?','rose','maroon','undefined','true']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer'
},
{
title:'Factory Singleton',tagline:'Use a function that returns the cached object.',
idea:'A factory singleton exposes a function that always returns its retained product. The factory interface can hide how the instance is constructed and whether it is already available.',
how:'getTracker creates its object only once. The next call returns the same reference, so a visits update is visible on the next retrieval.',
warning:'A normal factory usually creates new products. Caching changes that lifecycle and must be intentional for callers who may otherwise expect independent state.',
code:`let trackerInstance;
function getTracker() {
  if (!trackerInstance) trackerInstance = { visits: 0 };
  return trackerInstance;
}
getTracker().visits++;
console.log(getTracker().visits);
console.log(getTracker() === getTracker());`,challenge:'Add a method to the tracker and call it through two aliases.',
questions:[['How does this differ from a fresh-object factory?','It caches and returns the same product','It must use a class','It cannot return objects','It must use new at the call site'],['When is trackerInstance assigned?','On the first retrieval','On every retrieval','Only on logout','Never'],['What does a later call observe?','Updates to the shared product','A reset copy every time','Only undefined','Only the original source code'],['What should callers understand?','The product has a shared lifecycle','Every call has isolated state','The object is deeply frozen','The object is shared across devices'],['What does the identity comparison print?','true','false','0','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality'
},
{
title:'Lazy Singleton',tagline:'Wait until someone actually needs it.',
idea:'Lazy initialization postpones construction until first access. This can avoid setup work for a service that the user never ends up using.',
how:'getSearch creates its index on the first request and increments a counter at that time. A later request reuses the object without increasing the construction count.',
warning:'If initialization is asynchronous, cache the initialization promise before awaiting it. Otherwise overlapping first requests can start duplicate work.',
code:`let search;
let creations = 0;
function getSearch() {
  if (!search) {
    creations++;
    search = { ready: true };
  }
  return search;
}
console.log(creations);
getSearch(); getSearch();
console.log(creations);`,challenge:'Add a fake async initializer and cache its promise.',
questions:[['When is a lazy instance created?','When first requested','Always at application startup','At every read','Only at shutdown'],['What is a possible benefit?','Avoiding unused setup work','Guaranteeing zero memory use','Sharing across every server','Removing all errors'],['What should async lazy setup cache promptly?','The initialization promise','Only the final console line','The current date string','A CSS class'],['What is the initial creation count?','0','1','2','undefined'],['What does the second log print?','1','0','2','true']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise'
},
{
title:'Eager Singleton',tagline:'Initialize at startup.',
idea:'Eager initialization creates the shared service when its defining code is evaluated. It is useful when the service is always needed and early initialization makes failures easier to notice.',
how:'The object is constructed during the declaration before either alias is used. Its ready field is immediately available to both clients.',
warning:'Eager work contributes to startup cost even if the service is never used. Avoid heavyweight initialization without considering user-facing load time.',
code:`const service = { ready: true, starts: 1 };
const a = service;
const b = service;
console.log(a.ready);
console.log(a === b);`,challenge:'Contrast this with a getService function that initializes lazily.',
questions:[['When is an eager instance created?','When its defining code executes','Only on first getter access','After each API call','At logout'],['Which trade-off can eager setup have?','Extra startup work','No memory use','Automatic cross-tab sharing','No initialization errors'],['What is already available before alias access?','The service object','Only a pending constructor','A separate service per alias','Nothing'],['Which use case favors eager setup?','A small service needed immediately','A huge optional feature rarely used','Every possible background task','An unknown plugin from any source'],['What does the identity comparison print?','true','false','1','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const'
},
{
title:'Database Singleton',tagline:'Share a connection manager, not every user’s data.',
idea:'A database singleton can coordinate access to one database client or connection pool in an application runtime. It centralizes setup while individual requests still need their own authorization and transaction boundaries.',
how:'This example simulates asynchronous connection setup. DatabaseManager caches the connecting promise immediately, so concurrent requests share the same initialization work.',
warning:'This does not open a real database connection. Browser applications should use a permitted backend API or SDK; never put a server database password in client code.',
code:`const DatabaseManager = (() => {
  let connectionPromise;
  return {
    connect() {
      return connectionPromise ??= Promise.resolve({ mode: 'demo', connected: true });
    }
  };
})();
const [a, b] = await Promise.all([DatabaseManager.connect(), DatabaseManager.connect()]);
console.log(a === b);
console.log(a.mode);`,challenge:'Add a simulated initialization counter to verify one connection setup.',
questions:[['What is being shared here?','A simulated connection initialization result','All students authentication tokens','Every database in the world','A production database password'],['Why cache the promise immediately?','To avoid duplicate concurrent initialization','To expose credentials','To skip authorization','To create more connections'],['Is this example a live database connection?','No','Yes','Only on mobile','Only after two calls'],['Where should server database secrets stay?','On a trusted server','In browser JavaScript','In the course title','In localStorage'],['What does the first log print?','true','false','connected','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all'
},
{
title:'Logger Singleton',tagline:'Keep one consistent logging interface.',
idea:'A centralized logger gives different parts of an application the same logging methods and policy. Shared formatting or filtering can be configured in one place.',
how:'One logger object closes over an entries array. Its info method records a message; read returns a new array so callers cannot directly push into the stored array.',
warning:'Do not log secrets or unnecessary personal data. An in-memory log is lost on reload and is not a durable monitoring system.',
code:`const logger = (() => {
  const entries = [];
  return {
    info(message) { entries.push('[INFO] ' + message); },
    read() { return [...entries]; }
  };
})();
logger.info('Course opened');
console.log(logger.read()[0]);`,challenge:'Add a warn method with a distinct prefix.',
questions:[['What does central logging make consistent?','The logging interface and formatting','Every student grade','Every browser clock','All network responses'],['Why return a new array from read?','To avoid exposing the original array directly','To encrypt all entries','To force persistence','To delete old messages'],['What should be excluded from logs?','Secrets and unnecessary personal information','All harmless event names','All timestamps always','All log levels'],['Are these logs durable across reloads?','No','Yes','Only if info is used','Only for one user'],['What does the example print?','[INFO] Course opened','Course opened [WARN]','logger','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice'
},
{
title:'Configuration Singleton',tagline:'Read shared settings from one source.',
idea:'A shared configuration object can hold public application settings such as the theme or passing mark. One reference helps consumers agree on the same values.',
how:'Object.freeze prevents adding, removing, or rewriting the top-level properties of this configuration object. Its settings are then read through one shared reference.',
warning:'Freeze is shallow. Nested objects require their own protection if immutability is needed. Configuration in browser source is public, so it must not contain private keys.',
code:`const config = Object.freeze({
  theme: 'maroon',
  passingMark: 80
});
function hasPassed(score) { return score >= config.passingMark; }
console.log(hasPassed(85));
console.log(Object.isFrozen(config));`,challenge:'Add a public siteName setting and explain why it is safe to expose.',
questions:[['What is stored in this configuration?','Public application settings','A database service-role key','A student password','An unrestricted secret token'],['What does Object.freeze protect here?','Top-level properties','All nested values recursively','Every object in the app','All network requests'],['What is the passing mark?','80','85','70','100'],['Should browser configuration hold server secrets?','No','Yes','Only when frozen','Only with const'],['What does the first log print?','true','false','80','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze'
},
{
title:'Cache Singleton',tagline:'Reuse results through a shared cache.',
idea:'A shared cache retains values so consumers can avoid repeating work. Cache keys identify results; expiration and invalidation determine whether those results are still suitable to reuse.',
how:'The cache wraps a Map and exposes set, get, and clear. One caller stores a lesson value and another caller can retrieve it through the same service.',
warning:'An unbounded cache can grow indefinitely or serve stale data. User-specific data must be scoped correctly and cleared when the relevant user context changes.',
code:`const cache = (() => {
  const values = new Map();
  return {
    set(key, value) { values.set(key, value); },
    get(key) { return values.get(key); },
    clear() { values.clear(); }
  };
})();
cache.set('lesson:1', 'Functions');
console.log(cache.get('lesson:1'));`,challenge:'Add delete(key), then test invalidating a single entry.',
questions:[['What identifies a cached result?','Its cache key','Only its display color','The JavaScript filename','A constructor name alone'],['What collection stores values here?','Map','Date','RegExp','WeakSet'],['Which issue must a real cache address?','Stale values and memory growth','Guaranteed zero memory','Automatic database backups','All CSS layout shifts'],['How should user-specific cached data be handled?','Scope it correctly and clear it on context changes','Share it with every user','Ignore logout','Store all passwords in it'],['What does the example print?','Functions','lesson:1','undefined','0']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/clear'
},
{
title:'Authentication Singleton',tagline:'Centralize the current authentication view.',
idea:'A client-side authentication service can expose the current signed-in identity and sign-in or sign-out actions to the interface. It coordinates local state; it does not become the authority that decides server access.',
how:'auth keeps a private user reference. The demo signIn method stores a fictional identity, and signOut clears it. All consumers read that same current value.',
warning:'Changing local authentication state is not proof of identity. A real backend must validate trusted credentials and enforce access for every protected operation.',
code:`const auth = (() => {
  let user = null;
  return {
    signIn(name) { user = { name }; }, // demonstration only
    current() { return user; },
    signOut() { user = null; }
  };
})();
auth.signIn('Mia');
console.log(auth.current().name);
auth.signOut();
console.log(auth.current());`,challenge:'Add isSignedIn() and test it before and after signOut.',
questions:[['What does this service centralize?','The local signed-in identity state','All backend authorization rules automatically','Every account password','A global database connection'],['Is changing this local state proof of identity?','No','Yes','Only for Mia','Only after a reload'],['Who must enforce protected server access?','The backend','The CSS file','The display name','The lesson title'],['What does signOut do here?','Sets the stored user to null','Deletes the class definition','Creates another student','Changes the theme'],['What does the final log print?','null','Mia','true','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication'
},
{
title:'Session Singleton',tagline:'Coordinate one local session lifecycle.',
idea:'A session manager groups session identity, start time, expiration, and cleanup behavior behind one interface. Consumers can check the same active-session state instead of maintaining conflicting copies.',
how:'The demo session has an expiry timestamp. active accepts a time value, which makes expiry behavior easy to test without waiting in real time.',
warning:'An in-memory singleton does not synchronize tabs and cannot enforce server expiration. Session tokens and authoritative expiry checks belong in the real authentication design.',
code:`const session = (() => {
  let expiresAt = 0;
  return {
    start(now, lifetime) { expiresAt = now + lifetime; },
    active(now) { return now < expiresAt; },
    end() { expiresAt = 0; }
  };
})();
session.start(1000, 500);
console.log(session.active(1200));
console.log(session.active(1500));`,challenge:'Add remaining(now) that never returns a negative duration.',
questions:[['What marks the session end in this example?','An expiry timestamp','A CSS animation','A chapter number','An object property name only'],['Why accept now as an argument?','To make expiry behavior deterministic in tests','To bypass authorization','To force a browser refresh','To require a database'],['Is active true exactly at expiresAt?','No','Yes','Only for even timestamps','Only after start is called twice'],['Does local memory enforce server expiry?','No','Yes','Only in a singleton','Only in a module'],['What does the second log print?','false','true','1500','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage'
},
{
title:'API Client Singleton',tagline:'Reuse a client with consistent request behavior.',
idea:'An API client centralizes request construction and common response handling. A shared instance can reuse a public base URL and transport dependency while exposing a stable interface to consumers.',
how:'This example injects a fake transport so the playground makes no network call. Both calls to getClient return the same client, and get delegates to its configured transport.',
warning:'Sharing one client does not mean sharing one user’s token with everyone. Handle identity changes carefully, check failed responses, and keep server-only secrets out of browser code.',
code:`const fakeTransport = async path => ({ path, ok: true });
const getClient = (() => {
  let client;
  return () => client ??= {
    get: path => fakeTransport('/api' + path)
  };
})();
console.log(getClient() === getClient());
console.log((await getClient().get('/courses')).path);`,challenge:'Inject a fake failed response and add explicit error handling.',
questions:[['What is reused?','The API client object','Every users private token globally','A live database password','Every response forever'],['Does this example make a real network call?','No','Yes','Only on desktop','Only on the second request'],['What does the client delegate to?','The fake transport','A CSS renderer','A constructor factory always','localStorage automatically'],['What needs care when a user signs out?','User-specific authorization state','The spelling of GET only','The course title font','The object name'],['What path is printed by the second log?','/api/courses','/courses/api','/api','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch'
},
{
title:'Event Manager Singleton',tagline:'Publish and subscribe through one hub.',
idea:'An event manager lets publishers emit named events while subscribers register handlers. A shared manager provides one coordination point without making each publisher know every subscriber.',
how:'The events object stores handler sets by event name. on returns an unsubscribe function, and emit invokes the current handlers for that event.',
warning:'Remove listeners when consumers are disposed. A forgotten listener can retain objects or cause duplicate work. This small manager has synchronous handlers and no special error policy.',
code:`const events = (() => {
  const listeners = new Map();
  return {
    on(name, handler) {
      if (!listeners.has(name)) listeners.set(name, new Set());
      listeners.get(name).add(handler);
      return () => listeners.get(name).delete(handler);
    },
    emit(name, value) {
      for (const handler of [...(listeners.get(name) || [])]) handler(value);
    }
  };
})();
const off = events.on('learned', name => console.log('Learned: ' + name));
events.emit('learned', 'Singletons');
off();
events.emit('learned', 'No listener');`,challenge:'Register a second listener, then unsubscribe just one.',
questions:[['What does on return?','An unsubscribe function','A new database','The event name only','A boolean always'],['Who needs to know every listener?','The event manager, not each publisher','Every publisher necessarily','Every student','The CSS parser'],['Why unsubscribe?','To avoid stale listeners and duplicate work','To erase the whole program','To freeze all objects','To create a second singleton'],['Do handlers run synchronously in this implementation?','Yes','No, always in a worker','Only after a timeout','Only after await'],['Which message is logged?','Learned: Singletons only','Learned: No listener only','Both event messages','No messages']],
source:'https://developer.mozilla.org/en-US/docs/Web/API/EventTarget'
},
{
title:'State Manager Singleton',tagline:'Give state changes one consistent path.',
idea:'A state manager exposes a shared state snapshot and controlled update methods. Central updates can help coordinate an interface, especially when consumers otherwise maintain mismatched local copies.',
how:'The store holds its state privately, returns a shallow snapshot, and replaces state through set. Two reads observe the updated learned count.',
warning:'Shared mutable state can create coupling and make tests interfere. Prefer explicit ownership and small interfaces; a singleton is not automatically the right choice for every piece of data.',
code:`const store = (() => {
  let state = { learned: 0 };
  return {
    get() { return { ...state }; },
    set(patch) { state = { ...state, ...patch }; }
  };
})();
store.set({ learned: 2 });
const snapshot = store.get();
snapshot.learned = 99;
console.log(store.get().learned);`,challenge:'Add subscribe/unsubscribe support that announces state updates.',
questions:[['What controls updates to private state here?','The set method','Any returned primitive','The console alone','A global CSS selector'],['Why return a snapshot?','To avoid exposing the original top-level state object','To deep-freeze every nested value','To save automatically to a database','To create global cross-tab state'],['Does a shallow snapshot isolate nested objects?','No','Yes','Only when named snapshot','Only with const'],['What is a shared-state trade-off?','Coupling and possible test interference','Guaranteed zero bugs','Automatic authorization','Automatic persistence'],['What does the example print?','2','99','0','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax'
}
];
