// ACT1 DEMO 1 — OBJECTS: constructor creates each student's profile object.
export function Student(id, first, last, dob) {
  this.id = id;
  /*
  topic: String
  file path: dist/core.js
  line: 11
  purpose: Store a student’s first name as text.
  applied at: Student profile and sample account names.
  */
  this.first = first;
  this.last = last;
  this.dob = dob;
  this.program = 'BS Information Technology';
  this.year = '2nd year';
  this.section = 'BSIT 2-A';
}

// ACT1 DEMO 2 — ARRAY OF OBJECTS + CONST: three ready-to-log-in students.
// const protects the variable binding; it does not freeze the array or its objects.
/*
topic: Array (object)
file path: dist/core.js
line: 28
purpose: Create an Array object containing the sample accounts.
applied at: Sample account cards on the login page.
*/
export const students = [
  /*
  topic: Array of Objects
  file path: dist/core.js
  line: 36
  purpose: Keep several student objects in the students array.
  applied at: Sample student accounts shown on the login page.
  */
  new Student('2026001', 'Alex', 'Reyes', '2005-04-15'),
  new Student('2026002', 'Mia', 'Santos', '2005-08-22'),
  new Student('2026003', 'Liam', 'Cruz', '2004-12-03')
];

// ACT1 DEMO 3 — FUNCTION EXPRESSION + DEFAULT PARAMETER.
// Login uses this to ignore extra spaces and capitalization in last names.
export const normalize = function(value = '') {
  return String(value).trim().toLocaleLowerCase();
};

// ACT1 DEMO 4 — ARROW + REST PARAMETER + CALLBACK.
// ...numbers collects inputs as an array; reduce adds them using a callback.
export const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0);
/*
topic: Function (object)
file path: dist/core.js
line: 57
purpose: Store a callable function value in a variable.
applied at: Chapter-score averages used in course grades.
*/
export const average = numbers => numbers.length ? sum(...numbers) / numbers.length : null;

// ACT1 DEMO 5 — FUNCTION DECLARATION: calculate one course's grade.
// Activity 1 defaults to 14 chapters. find selects the FIRST attempt per test.
/*
topic: Function (reusable code)
file path: dist/core.js
line: 68
purpose: Reuse the same course-grade calculation.
applied at: Course library cards and My grades.
*/
export function grade(attempts, chapterCount = 14) {
  const first = id => attempts.find(a => a.quiz === id);
  const scores = Array.from({ length: chapterCount }, (_, i) => first(String(i + 1))?.percent);
  const final = first('final')?.percent;
  const completed = scores.filter(score => score !== undefined);
  return {
    chapters: completed.length,
    chapterAverage: average(completed),
    final: final ?? null,
    // A final grade appears only after every chapter test and final are submitted.
    total: completed.length === chapterCount && final !== undefined
      ? average(scores) * .7 + final * .3
      : null
  };
}

// ACT1 DEMO 6 — ARRAYS + OBJECT LITERAL: score and record a submitted test.
export function recordAttempt(attempts, quiz, answers, questions) {
  if (answers.length !== questions.length || answers.some((answer, i) =>
    !Number.isInteger(answer) || answer < 0 || answer >= questions[i].options.length
  )) throw Error('Answer every question before submitting.');

  /*
  topic: Number
  file path: dist/core.js
  line: 97
  purpose: Store the number of correct answers.
  applied at: Chapter and final-test score calculation.
  */
  const score = questions.filter((question, i) => question.answer === answers[i]).length;
  // One object groups all fields belonging to this attempt.
  /*
  topic: Object (data type)
  file path: dist/core.js
  line: 106
  purpose: Group the information belonging to one test attempt.
  applied at: Test result and attempt-history data.
  */
  const entry = {
    id: crypto.randomUUID(),
    quiz: String(quiz),
    /*
    topic: Array (data type)
    file path: dist/core.js
    line: 116
    purpose: Store the selected answers as a list.
    applied at: Submitted test-attempt record.
    */
    answers: [...answers],
    score,
    total: questions.length,
    percent: score / questions.length * 100,
    /*
    topic: Date
    file path: dist/core.js
    line: 127
    purpose: Record the submission date and time.
    applied at: Submitted timestamp in attempt history.
    */
    at: new Date().toISOString(),
    // No previous attempt means official. Later attempts are further practice.
    /*
    topic: Boolean
    file path: dist/core.js
    line: 136
    purpose: Record whether this is the first submitted attempt.
    applied at: Official and further-practice labels in attempt history.
    */
    official: !attempts.some(attempt => attempt.quiz === String(quiz))
  };
  return [...attempts, entry];
}

// ACT1 DEMO 7 — GENERATOR + LET: yield the labels for the lesson slides.
// i changes on each loop; let is block-scoped.
export function* sequence(count) {
  for (let i = 1; i <= count; i++) yield i;
}

// ACT1 DEMO 8 — RECURSION: count lessons inside a nested course outline.
export function countLessons(nodes) {
  return nodes.reduce((n, node) => n + 1 + (node.children ? countLessons(node.children) : 0), 0);
}

// ACT1 DEMO 9 — HIGHER-ORDER FUNCTION: receive a function and return a wrapper.
export function withStudent(fn) {
  return (...args) => fn(...args);
}

// ACT1 DEMO 10 — OBJECT LITERAL + METHOD: Activity 1 course reference data.
export const course = {
  title: 'JavaScript Functions',
  chapters: 14,
  description: 'Small lessons. Real understanding.',
  label() { return this.title + ' · ' + this.chapters + ' chapters'; }
};

// ACT1 DEMO 11 — VAR + DATA TYPES + ARRAY TYPES.
// These are teaching/reference examples used by the profile reference panel.
// var is function-scoped. Prefer const/let in new application logic.
export function languageReference() {
  /*
  topic: var
  file path: dist/core.js
  line: 176
  purpose: Demonstrate a function-scoped variable.
  applied at: languageReference() teaching example.
  */
  var legacyLabel = 'var: function-scoped';
  /*
  topic: Undefined
  file path: dist/core.js
  line: 184
  purpose: Demonstrate a variable without an assigned value.
  applied at: Profile JavaScript reference panel.
  */
  let notAssigned; // undefined because it has not received a value.
  /*
  topic: BigInt
  file path: dist/core.js
  line: 192
  purpose: Demonstrate an integer represented as BigInt.
  applied at: Profile JavaScript reference panel; converted to text for display.
  */
  const enrollmentId = BigInt('2026001');
  /*
  topic: String Object
  file path: dist/core.js
  line: 200
  purpose: Demonstrate a boxed String object.
  applied at: Profile reference example; converted to a primitive string.
  */
  const wrappedTitle = new String('Techie'); // String object example.
  /*
  topic: Number Object
  file path: dist/core.js
  line: 208
  purpose: Demonstrate a boxed Number object.
  applied at: Profile reference example; converted to a primitive number.
  */
  const wrappedCount = new Number(14); // Number object example.
  /*
  topic: Nested / 2D Array
  file path: dist/core.js
  line: 216
  purpose: Organize reference entries as arrays inside another array.
  applied at: Rows in the profile JavaScript reference panel.
  */
  const sample = [
    ['String', String(wrappedTitle)],
    ['Number', Number(wrappedCount)],
    ['BigInt', enrollmentId.toString() + 'n'], // Text avoids BigInt JSON errors.
    ['Boolean', true],
    ['Undefined', notAssigned],
    ['Null', null],
    ['Array', [1, 2, 3]],
    ['Object', { course: course.title }]
  ];
  return {
    legacyLabel,
    sample,
    /*
    topic: Mixed-Type Array
    file path: dist/core.js
    line: 236
    purpose: Demonstrate one array containing different data types.
    applied at: languageReference() source example; not a separate portal feature.
    */
    mixed: ['Techie', 14, true, null],
    /*
    topic: Number Array
    file path: dist/core.js
    line: 244
    purpose: Demonstrate an array containing only numbers.
    applied at: languageReference() source example; not a separate portal feature.
    */
    numberArray: [5, 5, 20],
    /*
    topic: String Array
    file path: dist/core.js
    line: 252
    purpose: Demonstrate an array containing only strings.
    applied at: languageReference() source example; not a separate portal feature.
    */
    stringArray: ['Learn', 'Practice', 'Test'],
    nested: [[1, 2], [3, 4]],
    today: new Date(),
    pi: Math.PI
  };
}
