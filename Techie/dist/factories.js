// Original examples. These chapter names include related implementation techniques,
// not twenty mutually exclusive language constructs or formal GoF patterns.
export const factoryRows = [
{
title:'Simple Factory', tagline:'One entry point for object creation.',
idea:'A simple factory selects and creates a product for its caller. The caller supplies a type, while the factory hides the concrete object construction. Products can expose the same small interface even when their internal behavior differs.',
how:'In this example, createResource chooses a reader for a lesson or a quiz. The caller uses open without knowing how either product was assembled. Each call creates a new product.',
warning:'Reject unsupported types explicitly. A simple factory is a useful idiom, but it is not the subclass-based Factory Method pattern.',
code:`function createResource(type) {
  if (type === 'lesson') return { open: () => 'Read lesson' };
  if (type === 'quiz') return { open: () => 'Start quiz' };
  throw new Error('Unsupported resource');
}
const resource = createResource('quiz');
console.log(resource.open());`, challenge:'Add a video resource while keeping the open interface.',
questions:[['What does this factory hide?','Concrete product construction','All function calls','All input values','The JavaScript runtime'],['Which interface do these products share?','open()','save()','connect()','renderHTML()'],['Which request is unsupported?','video','lesson','quiz','Both lesson and quiz'],['What should happen for an unknown resource?','An explicit error or documented fallback','Silently return any product','Modify the caller','Create a global variable'],['What does the example print?','Start quiz','Read lesson','undefined','Unsupported resource']],
source:'https://www.patterns.dev/vanilla/factory-pattern/'
},
{
title:'Factory Method',tagline:'Let a subclass choose the product.',
idea:'Factory Method puts a creation hook in a creator class. Subclasses override that hook to supply different products, while the inherited workflow can keep using the common product interface.',
how:'CoursePage publishes a resource by calling this.createResource. VideoPage changes only the creation step. The publish workflow stays in the parent creator.',
warning:'A method named create is not automatically this pattern. Its distinguishing feature here is an overridable creation hook used by a broader workflow.',
code:`class CoursePage {
  createResource() { return { open: () => 'Text lesson' }; }
  publish() { return this.createResource().open(); }
}
class VideoPage extends CoursePage {
  createResource() { return { open: () => 'Video lesson' }; }
}
console.log(new VideoPage().publish());`,challenge:'Add an AudioPage subclass without rewriting publish.',
questions:[['Who chooses the specialized product here?','The VideoPage subclass','The console','The CSS file','The quiz answer'],['Which method is the creation hook?','createResource','publish','log','extends'],['What can remain inherited?','The publish workflow','Every product identity','The page URL','All subclass names'],['Which keyword expresses inheritance?','extends','implementsOnly','inheritsFrom','parentOf'],['What does the example print?','Video lesson','Text lesson','CoursePage','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends'
},
{
title:'Abstract Factory',tagline:'Create products that belong together.',
idea:'An abstract factory supplies a family of related products through a consistent interface. For example, one theme family can create both buttons and cards without making a screen choose individual concrete implementations.',
how:'The maroon family provides createButton and createCard. A client can replace the entire family with another compatible theme factory. JavaScript can express this contract with ordinary objects.',
warning:'Keep product families compatible. JavaScript does not enforce an abstract interface automatically, so validate that each family implements the required operations.',
code:`const maroonTheme = {
  createButton: () => ({ color: 'maroon' }),
  createCard: () => ({ border: 'maroon' })
};
function makeScreen(factory) {
  return [factory.createButton(), factory.createCard()];
}
console.log(makeScreen(maroonTheme));`,challenge:'Create a lightTheme family that supports the same two methods.',
questions:[['What is the main unit of selection?','A family of related products','A single number','A DOM event','A date format'],['Which two products are created?','A button and a card','Two databases','A student and a grade','A promise and a timer'],['What must another theme family provide?','The same factory operations','The same object identity','Only a constructor name','No methods'],['Does JavaScript enforce abstract interfaces by itself?','No','Yes, for all objects','Only with const','Only inside arrays'],['What color values does this example produce?','maroon for both products','red and blue','white for both products','No color values']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects'
},
{
title:'Static Factory',tagline:'Create through a class, without an instance.',
idea:'A static factory exposes creation as a method on a class itself. Named creation methods can make an input format or intention clearer than an overloaded constructor call.',
how:'Student.fromRecord receives a database-shaped record, adapts its fields, and returns a Student instance. No Student instance is required to call the static method.',
warning:'Static does not mean singleton. This method still constructs a fresh Student on each call.',
code:`class Student {
  constructor(name) { this.name = name; }
  static fromRecord(record) { return new Student(record.first_name); }
}
const student = Student.fromRecord({ first_name: 'Mia' });
console.log(student.name);`,challenge:'Add a static guest() method that creates a guest student.',
questions:[['Where is fromRecord called?','On Student itself','On Math only','On a stylesheet','On a timer'],['What does it return?','A Student instance','The Student class definition','A boolean only','The input unchanged'],['Does static imply a single shared instance?','No','Always','Only on mobile','Only with strings'],['Which input field is adapted?','first_name','lastName','score','dob_hash'],['What does the example print?','Mia','Student','undefined','Guest']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static'
},
{
title:'Function Factory',tagline:'Capture behavior in a returned function.',
idea:'For this chapter, a function factory is a higher-order function that creates another function. The returned function keeps access to construction-time settings through a closure.',
how:'makeFormatter captures a prefix and returns a formatter tailored to it. A second factory call can capture a different prefix without changing the first formatter.',
warning:'The phrase factory function is also used for functions returning objects. Here the focus is specifically on a returned callable function.',
code:`function makeFormatter(prefix) {
  return value => prefix + ': ' + value;
}
const formatGrade = makeFormatter('Grade');
const formatCourse = makeFormatter('Course');
console.log(formatGrade(90));
console.log(formatCourse('Functions'));`,challenge:'Create a formatter that wraps each message in square brackets.',
questions:[['What does makeFormatter return?','A function','A date','A static field','A class instance necessarily'],['How is prefix retained?','Through a closure','Through CSS','Through a database automatically','Through an HTML tag'],['Do two calls need the same prefix?','No','Yes','Only if const is used','Only in strict mode'],['Which expression creates the grade formatter?','makeFormatter("Grade")','formatGrade(90)','console.log(90)','new Date()'],['What does the first log print?','Grade: 90','Course: 90','90: Grade','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures'
},
{
title:'Class-Based Factory',tagline:'Let a factory object own creation settings.',
idea:'A class-based factory uses an instance of a factory class to create products. The factory instance can retain settings reused for each product it creates.',
how:'LessonFactory stores its subject. Its create method combines that factory-level setting with a new lesson title. Different factory instances can represent different subjects.',
warning:'This arrangement does not require inheritance or an overridable creation hook. Distinguish organizing a factory in a class from the Factory Method design pattern.',
code:`class LessonFactory {
  constructor(subject) { this.subject = subject; }
  create(title) { return { subject: this.subject, title }; }
}
const factory = new LessonFactory('JavaScript');
console.log(factory.create('Closures'));`,challenge:'Add a level setting to each lesson produced.',
questions:[['What stores the shared creation setting?','A LessonFactory instance','The console output','Every browser tab globally','The title string alone'],['Which method creates a product?','create','constructor only','toString only','freeze'],['Is subclassing mandatory here?','No','Yes','Only when subject is a string','Only for two products'],['What subject is assigned to the lesson?','JavaScript','Mathematics','HTML','Unknown'],['What title does the example produce?','Closures','LessonFactory','JavaScript','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes'
},
{
title:'Constructor Factory',tagline:'Choose which constructor to invoke.',
idea:'A constructor factory wraps the choice of constructor and the use of new. Callers request a product category rather than assembling its concrete constructor call themselves.',
how:'createActivity selects Reading or Exercise and passes the title into that constructor. The resulting object still has the selected constructor in its prototype chain.',
warning:'Constructors and factories are different roles. The factory is called normally; it invokes the selected constructor with new internally.',
code:`function Reading(title) { this.title = title; this.kind = 'reading'; }
function Exercise(title) { this.title = title; this.kind = 'exercise'; }
function createActivity(kind, title) {
  const Type = kind === 'reading' ? Reading : kind === 'exercise' ? Exercise : null;
  if (!Type) throw new Error('Unknown activity');
  return new Type(title);
}
const task = createActivity('exercise', 'Practice');
console.log(task instanceof Exercise);`,challenge:'Add a third constructor and allow the factory to select it.',
questions:[['Where is new used?','Inside the factory','Only by the caller','Inside CSS','It is never used'],['What does Type refer to?','The selected constructor','Always a string','A timer ID','The return keyword'],['What does instanceof inspect?','The prototype chain','A CSS class','The object title only','The database key'],['What happens for an unknown kind?','An error is thrown','Reading is always created','A singleton is guaranteed','The input is deleted'],['What does the example print?','true','false','Exercise','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new'
},
{
title:'Factory Function with switch',tagline:'Dispatch clearly between named cases.',
idea:'A switch-based factory selects a creation branch using a discrete type value. It is readable when there are a small number of well-defined categories.',
how:'Each matching case returns its own product immediately. Because those branches return, they cannot fall through into the next case.',
warning:'Without return or break, execution can fall through. Include a default branch so an unsupported type has an explicit outcome.',
code:`function makeTask(type) {
  switch (type) {
    case 'read': return { points: 1 };
    case 'code': return { points: 3 };
    default: throw new Error('Unknown task');
  }
}
console.log(makeTask('code').points);`,challenge:'Add a discuss case worth two points.',
questions:[['What does switch compare here?','The type value against case values','Only object identities','Only booleans','The source file name'],['Why do these cases not fall through?','They return immediately','They use const','They have quotes','They are inside a function'],['What handles an unsupported type?','default','finally','extends','yield'],['What is a risk of omitting break or return?','Unintended fall-through','Automatic caching','A private constructor','A forced singleton'],['What does the example print?','3','1','0','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch'
},
{
title:'Factory Function with if/else',tagline:'Select products using richer conditions.',
idea:'An if/else factory selects construction using boolean conditions. Unlike a lookup keyed by an exact tag, branches can test ranges or combine several conditions.',
how:'makeFeedback chooses a message from the score range. The first matching branch returns, so its ordering affects which product is selected.',
warning:'Validate inputs and place more specific conditions before broader ones. A broad branch at the top can hide all later branches.',
code:`function makeFeedback(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) throw new Error('Invalid score');
  if (score >= 90) return { message: 'Excellent' };
  else if (score >= 80) return { message: 'Passed' };
  else return { message: 'Keep practicing' };
}
console.log(makeFeedback(85).message);`,challenge:'Add a 95-and-above message without hiding the other ranges.',
questions:[['Why use if/else here?','It can test score ranges','It requires subclasses','It forbids comparisons','It automatically caches products'],['Which branch matches 85?','The score >= 80 branch','The score >= 90 branch','The invalid-input branch','No branch'],['Why validate the input?','To reject values outside the expected domain','To force an array result','To convert every score to zero','To make it a singleton'],['Which order is correct for these thresholds?','90 before 80','80 before 90','Any order has the same behavior','Only alphabetical order'],['What does the example print?','Passed','Excellent','Keep practicing','Invalid score']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else'
},
{
title:'Factory with Object Mapping',tagline:'Map each name to a creator.',
idea:'An object mapping stores creator functions under property names. The factory looks up the requested creator and invokes it, avoiding a growing conditional chain.',
how:'The makers object contains functions, not prebuilt products. Calling one produces a fresh task. An own-property check prevents inherited property names from acting as registrations.',
warning:'Do not treat every inherited property as a valid type. Use Object.hasOwn or a null-prototype object when accepting arbitrary keys.',
code:`const makers = {
  reading: () => ({ minutes: 5 }),
  coding: () => ({ minutes: 15 })
};
function makeTask(type) {
  if (!Object.hasOwn(makers, type)) throw new Error('Unknown task');
  return makers[type]();
}
console.log(makeTask('coding').minutes);`,challenge:'Add a review maker without changing makeTask.',
questions:[['What do the mapping values contain?','Creator functions','Only prebuilt shared objects','Only strings','Only promises'],['What produces a new task?','Calling the selected creator','Reading its key alone','Calling Object.hasOwn alone','Freezing the table'],['Why use Object.hasOwn?','To reject inherited property names','To copy all prototypes','To create a singleton','To sort the keys'],['How is a new type added?','Add another creator property','Rewrite every caller','Change the JavaScript engine','Remove the factory'],['What does the example print?','15','5','0','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn'
},
{
title:'Factory with Dictionary/Lookup Table',tagline:'Use a Map as a creator dictionary.',
idea:'A lookup-table factory chooses a creator from a dictionary. This chapter uses Map to show an alternative to object properties; both techniques solve the same dispatch problem.',
how:'Map.get retrieves the creator associated with a key. A missing entry returns undefined, so the factory checks the result before invoking it.',
warning:'Mapping and lookup-table factories are closely related techniques, not unrelated formal patterns. Decide on one registry representation that fits your keys and lifecycle.',
code:`const makers = new Map([
  ['quiz', () => ({ questions: 5 })],
  ['exam', () => ({ questions: 20 })]
]);
function makeAssessment(type) {
  const make = makers.get(type);
  if (!make) throw new Error('Unknown assessment');
  return make();
}
console.log(makeAssessment('exam').questions);`,challenge:'Register an oral assessment with three questions.',
questions:[['Which collection is used as the dictionary?','Map','Date','RegExp','Promise'],['Which operation retrieves a creator?','get','push','join','round'],['What does Map.get return for a missing key?','undefined','A new factory','An empty object always','false always'],['How does this relate to object mapping?','They are alternative lookup implementations','They cannot serve the same purpose','Map requires inheritance','Object mapping only returns numbers'],['What does the example print?','20','5','2','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map'
},
{
title:'Factory with Registration',tagline:'Add new creators through a controlled API.',
idea:'A registration factory exposes a way to add product creators after the registry is defined. This separates the factory dispatcher from the code that supplies available products.',
how:'register stores a creator after validating its type and checking for duplicates. create resolves and invokes the registered creator.',
warning:'Define a duplicate-registration policy. Silent overwrites can unexpectedly replace a product implementation.',
code:`const registry = new Map();
function register(name, make) {
  if (registry.has(name)) throw new Error('Duplicate type');
  if (typeof make !== 'function') throw new Error('Creator required');
  registry.set(name, make);
}
function create(name) {
  if (!registry.has(name)) throw new Error('Unknown type');
  return registry.get(name)();
}
register('note', () => ({ text: 'Review today' }));
console.log(create('note').text);`,challenge:'Register a reminder and test the duplicate-name error.',
questions:[['What can registration change?','The available creator entries','The syntax of JavaScript','The current time','Every class prototype'],['What type must make have?','function','number','boolean','undefined'],['How are duplicate names handled here?','An error is thrown','The previous entry is silently replaced','Both are invoked','A random creator wins'],['Which function invokes a registered creator?','create','register only','has','set'],['What does the example print?','Review today','note','Duplicate type','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set'
},
{
title:'Factory with Dependency Injection',tagline:'Supply collaborators from the outside.',
idea:'Dependency injection means passing a required collaborator into the code that uses it. A factory can receive a repository, logger, or clock rather than constructing that dependency internally.',
how:'makeGradeService receives a repository and returns an interface that delegates to it. The in-memory fake makes this example runnable without a database.',
warning:'Validate the collaborator contract. Injecting a dependency does not guarantee that it has the methods your service expects.',
code:`function makeGradeService(repository) {
  return { read: id => repository.find(id) };
}
const fakeRepository = { find: id => ({ id, grade: 88 }) };
const service = makeGradeService(fakeRepository);
console.log(service.read('A1').grade);`,challenge:'Inject a different repository returning another grade.',
questions:[['Which value is injected?','The repository','The return keyword','The console implementation automatically','The filename'],['Why is a fake repository useful?','It allows a test without a real database','It creates a production database','It prevents all errors','It encrypts every grade'],['Which method must the dependency supply?','find','render','listen','freeze'],['Who selects the repository implementation?','The factory caller','The service secretly always','The CSS parser','The student ID string'],['What does the example print?','88','A1','0','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions'
},
{
title:'Factory with Configuration',tagline:'Make construction respond to explicit options.',
idea:'A configuration factory accepts settings describing the product to create. An options object is easier to extend than a long list of positional arguments.',
how:'makeCourse merges supplied options with defaults through destructured parameters. The factory validates chapterCount before returning a course object.',
warning:'A missing or undefined option can use a default; null does not activate that default. Validate values instead of assuming all provided options are usable.',
code:`function makeCourse({ title = 'Untitled', chapterCount = 1 } = {}) {
  if (!Number.isInteger(chapterCount) || chapterCount < 1) throw new Error('Invalid count');
  return { title, chapterCount };
}
console.log(makeCourse({ title: 'Factories', chapterCount: 20 }));`,challenge:'Add an optional passingMark setting with a default of 80.',
questions:[['What supplies the construction settings?','An options object','Only a global variable','A required subclass','A prototype mutation'],['What is the default title?','Untitled','Factories','Course','undefined'],['What must chapterCount be?','A positive integer','Any string','Always zero','A negative number'],['Does null automatically activate a parameter default?','No','Yes','Only for titles','Only inside factories'],['What chapterCount does the example return?','20','1','0','14']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters'
},
{
title:'Factory with Prototype',tagline:'Create objects with shared inherited behavior.',
idea:'A prototype-based factory can use Object.create to link new products to a shared behavior object. Instance-specific data belongs on each new object.',
how:'makeLesson creates an object whose prototype is lessonBehavior, then assigns its own title. The describe method is inherited instead of copied into every instance.',
warning:'Object.create is not a deep clone. Mutable objects stored on the shared prototype remain shared unless the factory creates per-instance replacements.',
code:`const lessonBehavior = {
  describe() { return 'Lesson: ' + this.title; }
};
function makeLesson(title) {
  const lesson = Object.create(lessonBehavior);
  lesson.title = title;
  return lesson;
}
console.log(makeLesson('Factories').describe());`,challenge:'Add an independent notes array inside makeLesson.',
questions:[['What does Object.create establish?','A prototype link','A deep JSON copy','A new database','A singleton guarantee'],['Where is describe stored?','On the shared prototype','As an own property on every instance','In the title string','In a timer'],['Where is title stored here?','On each created lesson','Only on the shared prototype','On Object globally','In localStorage'],['What is a shared-prototype risk?','Accidentally sharing mutable referenced data','Automatic data encryption','A forced async call','An immutable title'],['What does the example print?','Lesson: Factories','Factories: Lesson','Untitled','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/create'
},
{
title:'Factory with Builder Pattern',tagline:'Separate gradual setup from final creation.',
idea:'A builder collects construction choices step by step. A factory can supply the builder, while build creates the final product after those choices are ready.',
how:'makeCourseBuilder returns chainable methods that store intermediate settings in a closure. build returns a new result object so later builder changes do not overwrite its primitive fields.',
warning:'A builder and a factory serve different roles. Be careful with nested mutable settings: a shallow spread would still share their references.',
code:`function makeCourseBuilder() {
  const draft = { title: 'Untitled', chapters: 1 };
  return {
    title(value) { draft.title = value; return this; },
    chapters(value) { draft.chapters = value; return this; },
    build() { return { ...draft }; }
  };
}
const course = makeCourseBuilder().title('Factories').chapters(20).build();
console.log(course.chapters);`,challenge:'Add a level setter, then build two separate course objects.',
questions:[['What does the builder retain?','Intermediate construction choices','Only a final score','The entire browser history','A single function name'],['Why return this from a setter?','To support chaining','To force a singleton','To create a promise','To stop the builder'],['Which method creates the final result?','build','title only','chapters only','spread'],['Does object spread deep-copy nested objects?','No','Always','Only with const','Only in builders'],['What does the example print?','20','1','Factories','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax'
},
{
title:'Factory with Singleton',tagline:'Return one cached product when sharing is intended.',
idea:'A factory can cache its first result and return that same object on later calls. This combines a creation interface with a single shared product within that factory closure.',
how:'getSettings checks whether instance exists. The first call creates it; later calls return the retained reference. Identity comparison demonstrates reuse.',
warning:'A singleton is scoped to this runtime and factory instance. It is not automatically shared across browser tabs, workers, servers, or independently loaded modules.',
code:`const getSettings = (() => {
  let instance;
  return () => {
    if (!instance) instance = { theme: 'maroon' };
    return instance;
  };
})();
console.log(getSettings() === getSettings());`,challenge:'Count creations and prove the counter stays at one.',
questions:[['What is cached?','The created settings object','Only its string representation','Every possible product type','All browser tabs'],['When is the product created here?','On the first getSettings call','On every call','Only after a timeout','Never'],['What does === compare for these objects?','Reference identity','Deep property equality','Alphabetical order','Object size'],['Is this shared automatically across tabs?','No','Yes','Only for maroon themes','Only after two calls'],['What does the example print?','true','false','maroon','undefined']],
source:'https://www.patterns.dev/vanilla/singleton-pattern/'
},
{
title:'Factory with Strategy Pattern',tagline:'Choose a product’s interchangeable behavior.',
idea:'A strategy packages an algorithm behind a common interface. A factory can choose a strategy and return a product that delegates its work to that algorithm.',
how:'makeGrader selects either the best-score or first-score algorithm. The returned grade method can be used without repeating the selection logic at each call.',
warning:'Validate strategy names and input assumptions. Here the examples expect a nonempty score array.',
code:`const strategies = {
  best: scores => Math.max(...scores),
  first: scores => scores[0]
};
function makeGrader(mode) {
  if (!Object.hasOwn(strategies, mode)) throw new Error('Unknown mode');
  return { grade: strategies[mode] };
}
console.log(makeGrader('first').grade([60, 100]));`,challenge:'Add an average-score strategy and validate empty arrays.',
questions:[['What is interchangeable here?','The grading algorithm','The syntax of arrays','The console itself','The student identity'],['Which policy keeps the original result?','first','best','largest','latest'],['Why keep a common grade method?','Callers can use different strategies consistently','It prevents all invalid inputs','It forces inheritance','It makes every result equal'],['What input assumption needs validation?','Scores must be nonempty','Scores must be strings','Scores must be dates','Scores must contain exactly twenty items'],['What does the example print?','60','100','80','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max'
},
{
title:'Factory with Dependency Injection Container',tagline:'Resolve a graph of service creators.',
idea:'A dependency injection container associates service names with providers. A provider can resolve its dependencies through the container instead of manually assembling the entire graph at every entry point.',
how:'The gradeService provider resolves repository when requested. This minimal container invokes a provider on every resolution, so its lifetime is transient rather than automatically singleton.',
warning:'Production containers need explicit lifetime rules and cycle detection. A dependency cycle in this minimal resolver would recurse until the call stack fails.',
code:`const providers = new Map();
const container = {
  register(name, provider) { providers.set(name, provider); },
  resolve(name) {
    if (!providers.has(name)) throw new Error('Missing service');
    return providers.get(name)(this);
  }
};
container.register('repository', () => ({ read: () => 92 }));
container.register('gradeService', c => ({ grade: () => c.resolve('repository').read() }));
console.log(container.resolve('gradeService').grade());`,challenge:'Register a report service that depends on gradeService.',
questions:[['What does a provider describe?','How to create a service','Only its display color','A CSS selector','A database password'],['How is a dependency obtained?','container.resolve(name)','Math.round(name)','JSON.stringify only','new Date(name)'],['Does this resolver cache all services?','No','Yes','Only strings','Only repositories'],['What happens with an unresolved dependency cycle here?','Recursive resolution can exhaust the stack','It is automatically fixed','It becomes a module','Every service becomes null'],['What does the example print?','92','0','repository','undefined']],
source:'https://github.com/microsoft/tsyringe'
},
{
title:'Factory with Plugin Architecture',tagline:'Let extensions supply new creators.',
idea:'A plugin architecture gives extensions a controlled registration interface. A plugin can install creator functions so the central factory does not need to know every product in advance.',
how:'The markdownPlugin installs one renderer into the registry. createRenderer looks up the installed creator and returns a renderer supporting render.',
warning:'Registration is an extension point, not a security sandbox. Only load trusted plugin code and define contracts, duplicate policies, and lifecycle rules.',
code:`const renderers = new Map();
const api = {
  register(name, make) {
    if (renderers.has(name)) throw new Error('Duplicate renderer');
    renderers.set(name, make);
  }
};
function markdownPlugin(api) {
  api.register('markdown', () => ({ render: text => 'Preview: ' + text }));
}
markdownPlugin(api);
function createRenderer(name) {
  if (!renderers.has(name)) throw new Error('Plugin not installed');
  return renderers.get(name)();
}
console.log(createRenderer('markdown').render('Hello'));`,challenge:'Write a plainTextPlugin that registers another renderer.',
questions:[['How does the plugin extend the factory?','By registering a creator','By rewriting the JavaScript runtime','By adding a database password','By disabling functions'],['Which interface does a renderer expose?','render','connect','getInstance','grade'],['What if a plugin has not been installed?','The factory throws an explicit error','It is automatically downloaded','All renderers are deleted','The browser chooses one randomly'],['Does this registry sandbox plugin code?','No','Yes','Only for Map keys','Only in strict mode'],['What does the example print?','Preview: Hello','markdown','Hello: Preview','undefined']],
source:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules'
}
];
