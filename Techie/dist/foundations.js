// Original, concise lessons; each chapter links to the relevant MDN reference.
// Question tuples: prompt, correct answer, three plausible distractors.
const ref = path => `https://developer.mozilla.org/en-US/docs/Web/JavaScript/${path}`;
export const basicsRows = [
  {
    title:'Variables and values', tagline:'Give useful names to information.',
    goal:'Declare a variable, assign a value, and read it in a program.',
    idea:'A variable is a named binding to a value. A declaration introduces the name; assignment gives it a value. JavaScript is case-sensitive, so score and Score are different names. Use descriptive names that explain the information they hold.',
    syntax:'let name = value;\nconst fixedName = value;',
    bullets:['Strings use quotes; numbers do not need quotes.','Identifiers can contain letters, digits, underscores, and dollar signs, but cannot start with a digit.','console.log() lets you inspect values while learning.'],
    code:`const portal = 'Techie';
let lessons = 2;
lessons = lessons + 1;
console.log(portal);
console.log(lessons);`, output:'Techie\n3',
    steps:['Create a text binding named portal.','Initialize lessons to 2, then assign the result of 2 + 1.','Read both bindings with console.log.'],
    warning:'An equals sign assigns a value; it does not test equality. Declare a name before using it. Reserved words such as return cannot be variable names.',
    check:{question:'Does lessons = lessons + 1 create another variable?',answer:'No. It reads the current value and assigns a new value to the existing binding.'},
    challenge:'Rename lessons to completedLessons and change its initial value to 4.',
    questions:[['What does a variable name identify?','A binding to a value','A CSS border','A browser tab','Only a function'],['Which name is valid?','lessonCount','2lessons','class','lesson-count'],['Which operator assigns a value?','=','===','!==','>='],['Are score and Score the same name?','No, names are case-sensitive','Yes, always','Only inside functions','Only for numbers'],['What final lessons value is printed in the example?','3','2','1','Techie']],
    source:ref('Guide/Grammar_and_types')
  },
  {
    title:'let and block scope',tagline:'Use let when a value changes.',goal:'Update a let binding and explain its block scope.',
    idea:'let creates a block-scoped binding. A block is commonly a group of statements inside braces. You can reassign the binding, but cannot declare the same name twice in the same scope.',
    syntax:'let score = 0;\nscore = 5;\n{ let localValue = 1; }',
    bullets:['Declare a let binding before accessing it.','An inner block can declare its own binding with the same name.','A let declaration without an initializer receives undefined when the declaration executes.'],
    code:`let score = 1;
if (true) {
  let score = 5;
  console.log(score);
}
score += 1;
console.log(score);`,output:'5\n2',
    steps:['The outer binding starts at 1.','The block has a separate score that prints 5.','After the block, increment the outer score and print 2.'],
    warning:'Accessing a let binding before its declaration executes throws a ReferenceError. The inner score does not replace the outer binding.',
    check:{question:'Can the inner score be read from outside its block?',answer:'No. Outside the block, score refers to the outer binding.'},
    challenge:'Change the inner score to 9 and predict which output line changes.',
    questions:[['What scope does let use?','Block scope','CSS scope','Always global scope','No scope'],['Can a let binding be reassigned?','Yes','Never','Only to strings','Only once'],['What does the inner declaration create?','A separate block binding','A new browser window','An object method','A global property'],['What happens if let is accessed before its declaration executes?','ReferenceError','It always returns 0','It returns null','It becomes const'],['What outer score is printed in the example?','2','5','6','1']],source:ref('Reference/Statements/let')
  },
  {
    title:'const and references',tagline:'Keep a binding stable.',goal:'Distinguish reassignment from changing an object property.',
    idea:'const creates a block-scoped binding that must be initialized and cannot be reassigned. When its value is an object or array, the binding stays fixed while the object contents can still change.',
    syntax:"const school = 'Techie';\nconst student = { name: 'Alex' };\nstudent.name = 'Mia';",
    bullets:['Prefer const when reassignment is unnecessary.','Use let for a binding that must change.','const does not recursively freeze objects or arrays.'],
    code:`const profile = { name: 'Alex', completed: 0 };
profile.completed = 1;
const topics = ['Variables'];
topics.push('Arrays');
console.log(profile.completed);
console.log(topics.length);`,output:'1\n2',
    steps:['Bind profile to an object.','Update its completed property without replacing the binding.','Append a topic to the existing array and print its new length.'],
    warning:'profile = {} would throw a TypeError because it reassigns the binding. Object.freeze is a separate, shallow operation; const alone does not make data immutable.',
    check:{question:'Why is topics.push allowed?',answer:'It changes the existing array rather than assigning a different value to topics.'},
    challenge:'Add a year property to profile and log it.',
    questions:[['What does const prevent?','Reassigning its binding','Calling methods','Reading properties','Changing every nested value'],['Must a const declaration have an initializer?','Yes','Only in loops','Only for numbers','No'],['Can profile.completed change in the example?','Yes','No','Only if profile is let','Only in HTML'],['Which is suitable for a reassigned counter?','let','const without a value','return','class'],['What topics length is printed?','2','1','0','3']],source:ref('Reference/Statements/const')
  },
  {
    title:'var and function scope',tagline:'Understand older JavaScript code.',goal:'Recognize function scope and var initialization behavior.',
    idea:'var is scoped to its enclosing function, or to a top-level context when outside a function. Ordinary blocks do not create a separate var scope. Its declaration is processed before execution, but its assignment happens at the written statement.',
    syntax:'function example() {\n  var count = 1;\n  if (true) { var count = 2; }\n}',
    bullets:['Reading var before its assignment can produce undefined.','A var name can be redeclared in the same function scope.','Modern code usually uses const and let to make scope clearer.'],
    code:`function demo() {
  console.log(label);
  var label = 'Techie';
  if (true) { var count = 3; }
  console.log(count);
}
demo();`,output:'undefined\n3',
    steps:['The local label binding already exists with value undefined.','The assignment then gives it the text Techie.','count remains accessible within demo after the if block.'],
    warning:'Hoisting does not move the assignment earlier. At the top level of an ES module, var is module-scoped and is not automatically a window property.',
    check:{question:'Would let count inside the if block be accessible afterward?',answer:'No. That let binding would belong to the block.'},
    challenge:'Log label after the assignment to see how its value changes.',
    questions:[['What is var scope inside a function?','The enclosing function','Only the nearest if block','Only one line','Every browser tab'],['What is label before its assignment in the example?','undefined','Techie','null','false'],['Does hoisting run the assignment early?','No','Always','Only for strings','Only with console.log'],['Can var be redeclared in the same function scope?','Yes','Never','Only as const','Only as a class'],['What count is printed in the example?','3','0','undefined','1']],source:ref('Reference/Statements/var')
  },
  {
    title:'Data types and typeof',tagline:'Know the kind of value you have.',goal:'Identify the required data types and recognize objects versus primitives.',
    idea:'Common primitive types are string, number, bigint, boolean, undefined, and null. JavaScript also has symbol. Objects hold structured information; arrays and functions are special kinds of objects. A binding can later hold a different type if reassignment is allowed.',
    syntax:"typeof 'Techie'; // 'string'\ntypeof 14; // 'number'\nArray.isArray([]); // true",
    bullets:['BigInt represents integers, for example 2026001n; Number also supports fractions.','undefined often means no value has been assigned; null is an intentional empty value.','typeof null returns "object" for historical reasons. Use value === null to check null.'],
    code:`const name = 'Alex';
const year = 2;
const id = 2026001n;
const active = true;
let pending;
const selected = null;
const topics = ['Functions'];
const profile = { name };
console.log(typeof name, typeof year, typeof id, typeof active);
console.log(typeof pending, selected === null);
console.log(Array.isArray(topics), typeof profile);`,output:'string number bigint boolean\nundefined true\ntrue object',
    steps:['Create primitive values, an array, and an object literal.','Inspect primitive types using typeof.','Use explicit checks for null and arrays.'],
    warning:'Do not add BigInt and Number directly; convert deliberately. typeof [] is "object", so use Array.isArray for arrays. Array is not a separate primitive type.',
    check:{question:'Is null the same value as undefined?',answer:'No. They are distinct values; strict equality between them is false.'},
    challenge:'Add a decimal Number and log its type.',
    questions:[['Which creates a BigInt?','42n','42.5','"42"','true'],['Which value represents an intentional empty selection?','null','"null"','0n','[]'],['What is typeof null?','"object"','"null"','"array"','"boolean"'],['How do you check for an array?','Array.isArray(value)','typeof value === "array"','value === Array','Number(value)'],['What type is active in the example?','boolean','string','bigint','function']],source:ref('Reference/Operators/typeof')
  },
  {
    title:'Converting values',tagline:'Turn input into the type you need.',goal:'Convert text to numbers and recognize invalid numeric input.',
    idea:'HTML input values are usually strings. Number converts a whole value to a Number; String makes text; Boolean applies truthiness. Explicit conversion helps prevent accidental string concatenation when calculating scores.',
    syntax:"const score = Number('4');\nconst label = String(score);\nNumber.isNaN(Number('hello'));",
    bullets:['Number("4") gives 4, while Number("hello") gives NaN.','NaN is a special Number value; check it with Number.isNaN.','Number("") is 0, so check required or empty input separately.'],
    code:`const input = '4';
const score = Number(input);
console.log(input + 1);
console.log(score + 1);
console.log(Number.isNaN(Number('hello')));
console.log(Boolean('false'));`,output:'41\n5\ntrue\ntrue',
    steps:['Keep the input as text, then convert a separate value to Number.','Compare text concatenation with numeric addition.','Check a failed conversion and the truthiness of a non-empty string.'],
    warning:'The text "false" is truthy because it is non-empty. Number.isNaN does not coerce its argument. Use Number.isInteger and range checks when whole scores are required.',
    check:{question:'Does Number("hello") throw an error?',answer:'No. It returns NaN, which should be detected before using it in a calculation.'},
    challenge:'Change input to "7" and predict the first two outputs.',
    questions:[['What is Number("4")?','4','"4"','NaN','false'],['How do you check a Number value for NaN?','Number.isNaN(value)','value === NaN','typeof value === "NaN"','String.isNaN(value)'],['What is Number("")?','0','NaN','undefined','1'],['Is the non-empty string "false" truthy?','Yes','No','Only in arrays','Only with var'],['What does input + 1 print in the example?','41','5','4','NaN']],source:ref('Reference/Global_Objects/Number')
  },
  {
    title:'Operators and comparisons',tagline:'Calculate and compare deliberately.',goal:'Use arithmetic, strict comparisons, and logical operators.',
    idea:'Arithmetic operators calculate values. Comparison operators produce booleans. Strict equality (===) compares without converting different operand types. Logical operators combine conditions, although && and || actually return one of their operand values.',
    syntax:'const percent = correct / total * 100;\nconst passed = percent >= 80;\nconst same = value === expected;',
    bullets:['Use parentheses when you want to make evaluation order clear.','!== is strict inequality; >= includes the boundary.','! negates truthiness; && stops at a falsy operand and || stops at a truthy operand.'],
    code:`const correct = 4;
const total = 5;
const percent = correct / total * 100;
console.log(percent);
console.log(percent >= 80);
console.log(4 === '4');
console.log(percent >= 80 && total > 0);`,output:'80\ntrue\nfalse\ntrue',
    steps:['Divide the correct count by the question count and multiply by 100.','Include 80 in the passing condition.','Compare a Number and a String strictly, then combine two boolean conditions.'],
    warning:'= assigns, === compares. Loose equality (==) can convert types, which may surprise beginners. Check the denominator before dividing if zero is possible.',
    check:{question:'Why is 4 === "4" false?',answer:'The operands have different types, and strict equality does not convert them.'},
    challenge:'Change correct to 3 and predict the passing flag.',
    questions:[['Which operator tests strict equality?','===','=','=>','+='],['What is 4 === "4"?','false','true','4','undefined'],['Which condition includes a score of 80?','score >= 80','score > 80','score < 80','score !== 80'],['What is the arithmetic percentage for 4 out of 5?','80','45','0.8','125'],['What does the last line of the example print?','true','false','80','0']],source:ref('Reference/Operators/Strict_equality')
  },
  {
    title:'Conditions and loops',tagline:'Choose actions and repeat work.',goal:'Use if/else and a bounded loop to process scores.',
    idea:'if executes a branch when its condition is truthy; else handles the alternative. A for loop runs an initializer, checks a condition before each iteration, and runs an update after each iteration. Together they let a program repeat decisions over data.',
    syntax:'if (condition) { /* yes */ } else { /* no */ }\nfor (let i = 0; i < count; i++) { /* work */ }',
    bullets:['Use braces to make branch boundaries clear.','A zero-based loop commonly stops at i < array.length.','Ensure the update eventually makes the loop condition false.'],
    code:`const scores = [80, 60, 100];
let passed = 0;
for (let i = 0; i < scores.length; i++) {
  if (scores[i] >= 80) { passed++; }
}
if (passed === scores.length) {
  console.log('All passed');
} else {
  console.log('Keep practicing');
}
console.log(passed);`,output:'Keep practicing\n2',
    steps:['Visit indexes 0, 1, and 2.','Increment passed for the two scores at least 80.','Choose the else branch because not every score passed.'],
    warning:'i <= scores.length visits one index too far. A missing or incorrect loop update can cause an infinite loop; the playground stops long-running code.',
    check:{question:'What happens if every score is at least 80?',answer:'passed equals scores.length, so the program prints All passed.'},
    challenge:'Change 60 to 90 and predict both output lines.',
    questions:[['When does an if branch run?','When its condition is truthy','Only at page load','Only when false','Only inside a function'],['What is the first index in this loop?','0','1','3','-1'],['Which bound avoids reading past this array?','i < scores.length','i <= scores.length','i > scores.length','i === scores.length'],['What does passed++ do?','Increases passed by one','Clears the array','Declares a string','Ends the program'],['How many scores pass in the example?','2','3','1','0']],source:ref('Reference/Statements/if...else')
  }
];

export const arrayRows = [
  {
    title:'Creating arrays and array types',tagline:'Keep related values in a list.',goal:'Create number, string, mixed, nested, and object arrays.',
    idea:'An array is an ordered, zero-indexed object for storing a sequence. JavaScript arrays can grow and can hold different types. Number array, string array, and mixed array describe the contents, rather than different JavaScript array classes.',
    syntax:'const numbers = [80, 100];\nconst words = ["Learn", "Test"];\nconst mixed = ["Techie", 3, true];',
    bullets:['A nested array holds arrays; a 2D array often represents rows and columns.','An array of objects can represent students or courses.','Use Array.isArray to check whether a value is an array.'],
    code:`const numbers = [80, 100];
const words = ['Learn', 'Test'];
const mixed = ['Techie', 3, true];
const grid = [[1, 2], [3, 4]];
const students = [{ name: 'Alex' }, { name: 'Mia' }];
console.log(numbers.length, words[0], mixed[2]);
console.log(grid[1][0], students[1].name);
console.log(Array.isArray(grid));`,output:'2 Learn true\n3 Mia\ntrue',
    steps:['Create five array shapes using square brackets.','Read a nested row/column and a student property.','Confirm that grid is an array.'],
    warning:'typeof anArray returns "object". Avoid new Array(3) when you mean [3]; the constructor with one numeric argument creates empty slots.',
    check:{question:'Is a string array a separate primitive type?',answer:'No. It is an Array object whose elements happen to be strings.'},challenge:'Add a third student object and print its name.',
    questions:[['What index does an array start at?','0','1','-1','Its length'],['Which is a mixed-type array?','["Techie", 3, true]','[1, 2, 3]','["a", "b"]','[]'],['Which is a 2D array?','[[1, 2], [3, 4]]','[1, 2, 3, 4]','{ row: 1 }','"1,2"'],['Which is an array of objects?','[{ name: "Alex" }]','["Alex"]','{ name: "Alex" }','[["Alex"]]'],['What does grid[1][0] return in the example?','3','1','2','4']],source:ref('Reference/Global_Objects/Array')
  },
  {
    title:'Indexes, length, and finding values',tagline:'Read the item you need.',goal:'Read array positions and handle missing values.',
    idea:'Bracket access reads a zero-based index. length is one greater than the highest array index, which is not always the number of populated slots. at(-1) reads from the end. includes checks membership, while find returns the first matching element or undefined.',
    syntax:'items[0];\nitems.at(-1);\nitems.includes(value);\nitems.find(item => condition);',
    bullets:['The last ordinary index is length - 1.','Accessing a missing element usually returns undefined.','find is useful for locating an object by a property.'],
    code:`const topics = ['Variables', 'Arrays', 'Objects'];
console.log(topics[0]);
console.log(topics.at(-1));
console.log(topics.includes('Arrays'));
console.log(topics.find(topic => topic.startsWith('O')));
console.log(topics[9]);`,output:'Variables\nObjects\ntrue\nObjects\nundefined',
    steps:['Read the first and last items.','Check for an exact string match.','Find the first topic starting with O and read an absent position.'],
    warning:'items[-1] is a property named "-1", not last-element indexing. Use at(-1). includes compares case-sensitively for strings.',
    check:{question:'What does find return if nothing matches?',answer:'undefined; check for it before accessing properties.'},challenge:'Search for a topic that starts with Z and inspect the result.',
    questions:[['How do you read the first element?','items[0]','items[1]','items[-1]','items.length'],['How do you read the last element with at?','items.at(-1)','items[-1]','items.at(1)','items.last()'],['What does includes return?','A boolean','The first index','A new array','Always a string'],['What does find return when no element matches?','undefined','An empty object','false in every case','An empty array'],['What is topics[9] in the example?','undefined','Objects','Variables','9']],source:ref('Reference/Global_Objects/Array/at')
  },
  {
    title:'Adding, removing, and slicing',tagline:'Change a list intentionally.',goal:'Distinguish mutating methods from slice copies.',
    idea:'push adds at the end and returns the new length; pop removes and returns the last element. unshift and shift work at the start. splice can insert or remove in place; slice copies a selected range without changing the original array.',
    syntax:'items.push(value);\nitems.pop();\nitems.splice(start, deleteCount, newValue);\nitems.slice(start, end);',
    bullets:['slice excludes its end index.','splice returns an array of removed elements.','A const array can still be mutated.'],
    code:`const tasks = ['Read', 'Code'];
console.log(tasks.push('Quiz'));
console.log(tasks.pop());
tasks.unshift('Login');
const copy = tasks.slice(1);
tasks.splice(1, 1, 'Learn');
console.log(tasks.join(', '));
console.log(copy.join(', '));`,output:'3\nQuiz\nLogin, Learn, Code\nRead, Code',
    steps:['Add Quiz, print the new length, then remove Quiz.','Prepend Login and copy the range beginning at index 1.','Replace Read in the original; the copied string elements remain unchanged.'],
    warning:'slice makes a shallow copy, so nested objects are still shared. Do not confuse push return value (a length) with the array itself.',
    check:{question:'Does slice(1) remove the first element from the original?',answer:'No. It returns a new array starting at index 1.'},challenge:'Use shift to remove Login and log the remaining tasks.',
    questions:[['What does push return?','The new length','The removed item','A copied array','undefined always'],['Which removes the last element?','pop','push','unshift','slice'],['Which method changes the original array?','splice','slice','includes','at'],['Is the slice end index included?','No','Yes','Only for strings','Only for empty arrays'],['What does the copy contain at the end of the example?','Read, Code','Learn, Code','Login, Learn, Code','Quiz']],source:ref('Reference/Global_Objects/Array/push')
  },
  {
    title:'Iteration with for...of and forEach',tagline:'Visit each item.',goal:'Choose a loop for values and understand callback iteration.',
    idea:'for...of visits values from an iterable such as an array. forEach calls a callback for each present array element and passes its value, index, and array. Use for...of when you need break or sequential await.',
    syntax:'for (const value of items) { /* work */ }\nitems.forEach((value, index) => { /* work */ });',
    bullets:['for...of reads values, unlike for...in which enumerates property keys.','forEach returns undefined; use map when building a transformed array.','Returning from a forEach callback does not break the whole iteration.'],
    code:`const scores = [80, 100];
let total = 0;
for (const score of scores) { total += score; }
console.log(total);
scores.forEach((score, index) => {
  console.log(index + ': ' + score);
});`,output:'180\n0: 80\n1: 100',
    steps:['Visit both score values and add them to total.','Print the total once after the loop.','Use the callback index to label each score.'],
    warning:'forEach does not wait for async callbacks. Avoid changing an array while iterating unless you understand how that affects visited items.',
    check:{question:'Which loop is easier when you need to stop early?',answer:'for...of, because it supports break.'},challenge:'Add a third score and check the new total and indexes.',
    questions:[['What does for...of visit in an array?','Values','Only property names','Only lengths','CSS selectors'],['What is the second forEach callback argument?','The index','The final grade','The array length only','A DOM event'],['What does forEach return?','undefined','A transformed array','The last item','The total'],['Which supports break directly?','for...of','forEach callback','map callback','filter callback'],['What total is printed in the example?','180','80','100','2']],source:ref('Reference/Statements/for...of')
  },
  {
    title:'Transforming with map and filter',tagline:'Create a useful view of a list.',goal:'Transform elements and select matching elements.',
    idea:'map returns a new array of callback results. filter returns a new array of elements whose callback result is truthy. These methods do not themselves change the original array, though a callback could still mutate an object it receives.',
    syntax:'const labels = items.map(item => item.name);\nconst selected = items.filter(item => item.active);',
    bullets:['Return the desired value from a map callback.','A filter callback acts as a selection test.','Neither operation deep-clones nested objects.'],
    code:`const results = [
  { name: 'Alex', score: 80 },
  { name: 'Mia', score: 60 },
  { name: 'Liam', score: 100 }
];
const passed = results.filter(result => result.score >= 80);
const names = passed.map(result => result.name);
console.log(names.join(', '));
console.log(results.length, passed.length);`,output:'Alex, Liam\n3 2',
    steps:['Keep the two result objects scoring at least 80.','Transform those objects into their name strings.','The original still has three elements.'],
    warning:'An arrow callback with a block needs return to supply a mapped value. filter keeps the original object references, so editing one can affect the source object.',
    check:{question:'Why use filter before map here?',answer:'First select the passing students, then extract only their names.'},challenge:'Use map to produce each student name with its score.',
    questions:[['Which method transforms each element?','map','filter','includes','pop'],['Which method selects matching elements?','filter','map','push','at'],['What must a block-bodied map callback usually do?','Return the mapped value','Call break','Declare a global','Return the whole DOM'],['Does filter deep-clone result objects?','No','Always','Only with const','Only with numbers'],['Which names are printed in the example?','Alex, Liam','Alex, Mia','Mia, Liam','Mia']],source:ref('Reference/Global_Objects/Array/map')
  },
  {
    title:'Reducing scores',tagline:'Combine many values into one.',goal:'Calculate a sum and mean with reduce.',
    idea:'reduce carries an accumulator through the array. Each callback returns the accumulator for the next step. Supplying an initial value makes the starting state explicit and allows a sum of an empty array to return 0.',
    syntax:'const total = numbers.reduce((sum, value) => sum + value, 0);',
    bullets:['The callback receives the accumulator and current element.','Always return the next accumulator.','Check length before dividing to calculate a mean.'],
    code:`const scores = [80, 100, 60];
const total = scores.reduce((sum, score) => sum + score, 0);
const average = scores.length ? total / scores.length : null;
console.log(total);
console.log(average);
console.log([].reduce((sum, score) => sum + score, 0));`,output:'240\n80\n0',
    steps:['Start at 0, then accumulate 80, 180, and 240.','Divide 240 by three scores.','An empty array returns the provided initial value.'],
    warning:'Calling reduce on an empty array without an initial value throws a TypeError. Use a clear loop when it makes a more complicated operation easier to read.',
    check:{question:'Why does the mean expression return null for an empty list?',answer:'There is no mean to calculate, and checking length avoids division by zero.'},challenge:'Replace scores with an empty array and predict all outputs.',
    questions:[['What is an accumulator?','A value carried between callback calls','Only the final index','A stylesheet','An array constructor'],['What is the initial accumulator here?','0','80','100','null'],['What does reduce on an empty array without an initial value do?','Throws TypeError','Always returns 0','Always returns null','Creates one item'],['What prevents dividing by zero in this mean calculation?','Checking scores.length','Using const alone','Calling console.log','Using square brackets'],['What average is printed in the example?','80','240','60','100']],source:ref('Reference/Global_Objects/Array/reduce')
  },
  {
    title:'Sorting and copying arrays',tagline:'Order values without surprising changes.',goal:'Sort numbers correctly and preserve an original array.',
    idea:'sort changes an array in place and returns it. Its default order compares string representations. A numeric comparator such as (a, b) => a - b sorts ascending. Copy first when the original order should stay available.',
    syntax:'const ascending = [...scores].sort((a, b) => a - b);',
    bullets:['A negative comparator result puts a before b.','A positive result puts b before a; zero considers their order equal.','Spread copies one level; nested objects remain shared.'],
    code:`const scores = [100, 5, 80];
const ascending = [...scores].sort((a, b) => a - b);
console.log(ascending.join(', '));
console.log(scores.join(', '));
console.log([...scores].sort().join(', '));`,output:'5, 80, 100\n100, 5, 80\n100, 5, 80',
    steps:['Copy the original array before sorting numerically.','Print the preserved original order.','Compare the result of the default string-based sort.'],
    warning:'scores.sort() would mutate scores. A comparator should be consistent and should not mutate values while comparing them.',
    check:{question:'Why can default sorting put 100 before 5?',answer:'It compares their string forms, and "1" comes before "5".'},challenge:'Sort a copy in descending numeric order.',
    questions:[['Does sort mutate its receiver?','Yes','No','Only with strings','Only on weekends'],['Which comparator sorts numbers ascending?','(a, b) => a - b','(a, b) => b - a','() => true','(a, b) => a + b'],['What is the default comparison based on?','String representations','Always numeric magnitude','Random order','Array length'],['How is the original preserved in this example?','Copying with spread before sorting','Using const alone','Using sort twice','Calling join first'],['What numeric order is printed first?','5, 80, 100','100, 5, 80','100, 80, 5','80, 5, 100']],source:ref('Reference/Global_Objects/Array/sort')
  },
  {
    title:'Destructuring and nested data',tagline:'Unpack lists and work with rows.',goal:'Extract array elements and safely understand shallow copies.',
    idea:'Array destructuring assigns selected positions to named bindings. A rest element collects remaining elements into a new array. Nested arrays can represent a table, and two indexes select a row and a column.',
    syntax:'const [first, ...rest] = items;\nconst cell = table[rowIndex][columnIndex];',
    bullets:['Destructuring defaults apply when a value is undefined.','The rest element must be last.','Copying an outer array does not clone its inner arrays.'],
    code:`const topics = ['Basics', 'Arrays', 'Objects'];
const [first, ...rest] = topics;
const marks = [[80, 100], [60, 80]];
const copy = [...marks];
copy[0][0] = 90;
console.log(first);
console.log(rest.join(', '));
console.log(marks[0][0]);`,output:'Basics\nArrays, Objects\n90',
    steps:['Assign the first topic and collect the remaining two.','Copy the outer marks array.','Update a shared inner row, which is visible through marks too.'],
    warning:'Validate row and column bounds before reading dynamic table positions. To copy this numeric 2D table by row, use marks.map(row => [...row]).',
    check:{question:'Why did marks change when copy was edited?',answer:'The shallow outer copy still points to the same inner row arrays.'},challenge:'Copy each row separately and verify that changing the copy no longer edits marks.',
    questions:[['What does [first, ...rest] do?','Extracts the first item and collects the remaining items','Sorts the list','Deletes the first item','Creates an object method'],['Where must a rest element appear?','Last','First only','At any position','Outside the brackets'],['Which reads the second row and first column?','table[1][0]','table[0][1]','table[2][1]','table[1, 0]'],['Is an outer spread copy a deep copy?','No','Always','Only with let','Only with const'],['Why does the final example output become 90?','The inner row is shared','All numbers are global','Destructuring sorts scores','join changes numbers']],source:ref('Reference/Operators/Destructuring')
  }
];

export const objectRows = [
  {
    title:'Object literals and properties',tagline:'Group information about one thing.',goal:'Create an object literal and read its properties.',
    idea:'An object groups properties under keys. A property can hold a primitive, another object, or a function. An object literal uses braces and key-value pairs to describe data in one place.',
    syntax:"const student = { name: 'Alex', year: 2 };\nconsole.log(student.name);",
    bullets:['Use commas between properties.','Property shorthand { name } uses an existing name binding.','Property keys are strings or symbols; ordinary numeric keys are converted to strings.'],
    code:`const name = 'Alex';
const student = { name, year: 2, active: true };
student.year = 3;
console.log(student.name);
console.log(student.year);
console.log(typeof student);`,output:'Alex\n3\nobject',
    steps:['Use shorthand to store the name value.','Change the existing year property.','Read individual properties and inspect the object type.'],
    warning:'const keeps the student binding fixed but permits property updates. Two separately created objects are not strictly equal just because their properties match.',
    check:{question:'Can an object property contain an array?',answer:'Yes. A property value can be an array, another object, or any other JavaScript value.'},challenge:'Add a courses property containing two course names.',
    questions:[['What syntax creates an object literal?','{ name: "Alex" }','["Alex"]','(name = "Alex")','<name>Alex</name>'],['What is a property?','A key with an associated value','Only an array index','Only a CSS rule','Only a loop'],['What does { name } shorthand use?','The existing name binding','A random name','An HTML input automatically','The string "name" as its value'],['Can const object properties change?','Yes','Never','Only numeric keys','Only in a constructor'],['What year is printed in the example?','3','2','1','undefined']],source:ref('Reference/Operators/Object_initializer')
  },
  {
    title:'Dot, bracket, and nested access',tagline:'Read and update the right property.',goal:'Use dynamic property keys and safe nested access.',
    idea:'Dot notation uses a literal property name. Bracket notation evaluates an expression to select a key. Optional chaining (?.) stops with undefined when the receiver is null or undefined; nullish coalescing (??) supplies a fallback for those two values.',
    syntax:'record.name;\nrecord[key];\nrecord.contact?.email ?? "Not set";',
    bullets:['Use brackets for keys with spaces or a name stored in a variable.','Reading an absent property generally produces undefined.','Optional chaining does not protect an undeclared root variable.'],
    code:`const student = { name: 'Mia', 'year level': 2, contact: null };
const key = 'name';
console.log(student[key]);
console.log(student['year level']);
console.log(student.contact?.email ?? 'Not set');
console.log(student.score);`,output:'Mia\n2\nNot set\nundefined',
    steps:['Evaluate key to select name dynamically.','Use brackets for the spaced key.','Fall back from the null contact and inspect a missing score.'],
    warning:'student.key reads a property literally named key. ?? preserves valid falsy values such as 0 and false, unlike a common || fallback.',
    check:{question:'What does a score of 0 ?? 100 produce?',answer:'0, because it is neither null nor undefined.'},challenge:'Replace contact with an email object and inspect the displayed email.',
    questions:[['How do you read a property named by key?','student[key]','student.key','student(key)','student->key'],['Which notation handles a key with spaces?','Bracket notation','Dot notation alone','A for keyword','A return statement'],['What does optional chaining return for a null receiver?','undefined','An empty array','A new object','The string "null"'],['Does ?? replace a value of 0?','No','Always','Only in arrays','Only in strings'],['What email text is printed in the example?','Not set','Mia','null','contact']],source:ref('Reference/Operators/Property_accessors')
  },
  {
    title:'Methods and this',tagline:'Keep behavior with its data.',goal:'Call an object method and explain its receiver.',
    idea:'A method is a function-valued property. In a regular method called as object.method(), this refers to the receiving object. This lets a method read or update properties on that object.',
    syntax:'const counter = {\n  value: 0,\n  increment() { this.value++; }\n};\ncounter.increment();',
    bullets:['Method shorthand omits the function keyword.','The call form determines this for regular functions.','Arrow functions inherit this from surrounding code instead of using a method receiver.'],
    code:`const tracker = {
  completed: 0,
  finish() { this.completed++; },
  summary() { return this.completed + ' learned'; }
};
tracker.finish();
tracker.finish();
console.log(tracker.summary());`,output:'2 learned',
    steps:['Create an object with data and two methods.','Call finish twice with tracker as receiver.','Read the updated count through summary.'],
    warning:'Detaching a method into a variable can lose its receiver. Use bind or call deliberately when a method must be passed elsewhere. An arrow is usually unsuitable for a method needing this.',
    check:{question:'What is this in tracker.finish()?',answer:'tracker, because the function is invoked as its method.'},challenge:'Add a reset method and test the summary after calling it.',
    questions:[['What is a method?','A function-valued property','Only a string key','A special array length','A CSS selector'],['What is this in tracker.finish()?','tracker','Always window','The number 0','The function name string'],['Which function kind inherits surrounding this?','Arrow function','Regular method shorthand','Constructor function called with new','Regular function bound with bind'],['What can detaching a method change?','Its this receiver','Its source file automatically','Its spelling','The JavaScript version'],['What does the example print?','2 learned','0 learned','1 learned','undefined']],source:ref('Reference/Functions/Method_definitions')
  },
  {
    title:'Constructors and classes',tagline:'Create objects with a shared structure.',goal:'Create independent instances and understand shared prototype methods.',
    idea:'A constructor function called with new initializes a new instance. Class syntax provides a constructor and methods on the class prototype. Each instance can own its own data while sharing method implementations through that prototype.',
    syntax:'class Student {\n  constructor(name) { this.name = name; }\n  greet() { return this.name; }\n}\nconst student = new Student("Alex");',
    bullets:['Use new to call a class constructor.','Instance properties are commonly assigned through this in the constructor.','A class is not automatically a singleton: each ordinary new call creates another instance.'],
    code:`class Student {
  constructor(name) { this.name = name; }
  greet() { return 'Hi, ' + this.name; }
}
const alex = new Student('Alex');
const mia = new Student('Mia');
console.log(alex.greet());
console.log(alex === mia);
console.log(alex.greet === mia.greet);`,output:'Hi, Alex\nfalse\ntrue',
    steps:['Initialize two objects with different name properties.','Compare the distinct object identities.','Compare the same method inherited from Student.prototype.'],
    warning:'Class methods are not copied into every instance. Do not assume all objects with a matching name are the same instance. Calling a class without new throws a TypeError.',
    check:{question:'Why are the two greet function references equal?',answer:'Both instances inherit the same method from Student.prototype.'},challenge:'Add a year constructor parameter and create students in different years.',
    questions:[['Which keyword creates a class instance?','new','return','typeof','delete'],['Where are ordinary class methods stored?','On the class prototype','In every CSS file','Only in localStorage','As one string'],['Are two ordinary new Student calls the same object?','No','Always','Only if the names differ','Only if const is used'],['Does a class automatically enforce singleton behavior?','No','Yes','Only in modules','Only in a browser'],['What is alex.greet === mia.greet in the example?','true','false','undefined','null']],source:ref('Reference/Classes')
  },
  {
    title:'Built-in objects and wrappers',tagline:'Use JavaScript tools for common work.',goal:'Recognize Array, Date, Math, String, Number, Function, and RegExp objects.',
    idea:'JavaScript provides built-in objects for lists, dates, mathematics, text, numbers, and pattern matching. Functions are callable objects too. Math is a namespace object, so use Math.round directly rather than constructing it.',
    syntax:'new Date("2026-01-01T00:00:00Z");\nMath.round(79.6);\n/^Tech/.test("Techie");',
    bullets:['Date instances represent instants; UTC accessors avoid local-time differences in this example.','String and Number primitives are usually preferable to boxed new String and new Number objects.','RegExp.test returns whether a pattern matches a string.'],
    code:`const date = new Date('2026-01-01T00:00:00Z');
const text = new String('Techie');
const count = new Number(6);
const names = ['Alex'];
function label() { return text.valueOf(); }
console.log(date.getUTCFullYear(), Math.round(79.6));
console.log(text.valueOf(), count.valueOf());
console.log(/^Tech/.test(label()), Array.isArray(names));
console.log(typeof label);`,output:'2026 80\nTechie 6\ntrue true\nfunction',
    steps:['Create a date, wrapper examples, array, and callable function.','Use built-in methods to get a UTC year and rounded number.','Unbox wrappers and test the text pattern.'],
    warning:'new Boolean(false) is still a truthy object. Wrappers are shown for recognition, not as the recommended way to store everyday primitive values. Date display depends on timezone unless you choose UTC explicitly.',
    check:{question:'Should you write new Math()?',answer:'No. Math is not a constructor; call methods such as Math.round directly.'},challenge:'Change the regular expression to test whether the text ends with ie.',
    questions:[['Which creates a Date instance?','new Date()','new Math()','Date.instance','Math.date()'],['How do you round 79.6 to the nearest integer?','Math.round(79.6)','new Math(79.6)','Number.round(79.6)','Date.round(79.6)'],['What does new String("Techie") produce?','A boxed String object','A primitive number','A Date object','A boolean primitive'],['What does RegExp.test return?','A boolean','Always the matched string','A Date','An array length'],['What does typeof label print in the example?','function','string','array','date']],source:ref('Reference/Global_Objects/Date')
  },
  {
    title:'Keys, values, and entries',tagline:'Turn object properties into lists.',goal:'Enumerate own properties and rebuild an object.',
    idea:'Object.keys returns own enumerable string keys. Object.values returns their values. Object.entries returns [key, value] pairs, which can be iterated or transformed. Object.fromEntries builds an object from key-value pairs.',
    syntax:'Object.keys(record);\nObject.values(record);\nObject.entries(record);\nObject.fromEntries(pairs);',
    bullets:['Each entry is a two-item array.','These enumeration methods omit inherited properties and symbol keys.','for...in can include inherited enumerable properties, so use an own-property check when needed.'],
    code:`const grades = { Functions: 80, Arrays: 100 };
console.log(Object.keys(grades).join(', '));
console.log(Object.values(grades).join(', '));
for (const [course, score] of Object.entries(grades)) {
  console.log(course + ': ' + score);
}
const copy = Object.fromEntries(Object.entries(grades));
console.log(copy.Arrays);`,output:'Functions, Arrays\n80, 100\nFunctions: 80\nArrays: 100\n100',
    steps:['Obtain separate key and value lists.','Destructure each entry during iteration.','Rebuild a new object and read its Arrays property.'],
    warning:'Object.entries does not deep-copy nested values. Do not rely on general property enumeration as an alphabetical sort; sort keys explicitly when that display order is needed.',
    check:{question:'What shape does an entry have?',answer:'A two-element array containing the key followed by the value.'},challenge:'Filter entries to keep only grades of at least 90 and rebuild the object.',
    questions:[['What does Object.keys return?','Own enumerable string keys','Only values','Every inherited property','Only symbols'],['What shape does Object.entries return?','An array of key-value pair arrays','A function','A JSON string','A number'],['Which builds an object from pairs?','Object.fromEntries','Array.isArray','Object.keys','Math.round'],['Can for...in include inherited enumerable properties?','Yes','Never','Only for numbers','Only for dates'],['What does copy.Arrays print in the example?','100','80','Arrays','undefined']],source:ref('Reference/Global_Objects/Object/entries')
  },
  {
    title:'References, copying, and merging',tagline:'Understand which changes are shared.',goal:'Distinguish aliases, shallow copies, and nested updates.',
    idea:'Assigning an object to another variable copies its reference, not its contents. Spread and Object.assign copy own enumerable property values into another object. These are shallow operations, so nested references still point to the same objects.',
    syntax:'const alias = original;\nconst copy = { ...original };\nconst merged = Object.assign({}, defaults, overrides);',
    bullets:['Changing an alias changes the same underlying object.','Later properties overwrite earlier ones during a merge.','Copy a nested object separately when updating it independently.'],
    code:`const original = { name: 'Alex', settings: { theme: 'maroon' } };
const alias = original;
const copy = { ...original, name: 'Mia' };
copy.settings.theme = 'red';
console.log(alias === original);
console.log(original.name, copy.name);
console.log(original.settings.theme);
const independent = { ...original, settings: { ...original.settings } };
independent.settings.theme = 'dark';
console.log(original.settings.theme);`,output:'true\nAlex Mia\nred\nred',
    steps:['Create an alias and a shallow copy.','Change the copied top-level name independently.','Observe shared settings, then copy settings separately before another change.'],
    warning:'Object.assign mutates its first argument. Using {} as that argument makes a new target. JSON round-tripping is not a universal deep-copy solution because not all JavaScript values are JSON-compatible.',
    check:{question:'Why does original.settings.theme become red?',answer:'Both original and copy hold a reference to the same settings object.'},challenge:'Change independent.name and verify that original.name remains Alex.',
    questions:[['What does assigning an object to another variable copy?','Its reference','Every nested object','Its source code','Its prototype as text'],['Is object spread a deep copy?','No','Always','Only with const','Only with strings'],['Which argument does Object.assign mutate?','The first argument','Only the last argument','Every argument always','None'],['Which merge value wins for the same key?','The later property value','The first value always','The smaller number','A random value'],['What theme is printed on the last line?','red','dark','maroon','undefined']],source:ref('Reference/Global_Objects/Object/assign')
  },
  {
    title:'JSON and saved records',tagline:'Represent data as portable text.',goal:'Serialize supported data and parse it back safely.',
    idea:'JSON is a text format for structured data. JSON.stringify converts supported JavaScript data to JSON text; JSON.parse reads valid JSON into JavaScript values. Browser storage stores strings, so JSON is useful for simple saved records.',
    syntax:'const text = JSON.stringify(record);\nconst restored = JSON.parse(text);',
    bullets:['JSON supports objects, arrays, strings, numbers, booleans, and null.','Object keys and strings in JSON text use double quotes.','Parsing invalid JSON throws a SyntaxError; handle untrusted or corrupted text.'],
    code:`const record = { name: 'Alex', score: 80, passed: true };
const text = JSON.stringify(record);
const restored = JSON.parse(text);
console.log(typeof text);
console.log(restored.name, restored.score);
console.log(restored === record);
try { JSON.parse('not JSON'); }
catch (error) { console.log(error.name); }`,output:'string\nAlex 80\nfalse\nSyntaxError',
    steps:['Serialize a plain record to a string.','Parse a new object with the saved property values.','Catch a malformed input rather than stopping the program.'],
    warning:'JSON does not preserve methods, prototypes, undefined properties, or Date instances as Dates. BigInt and circular references cause stringify errors by default. A parsed record still needs validation before use.',
    check:{question:'Is restored the same object as record?',answer:'No. Parsing produces a separate object even though its supported data matches.'},challenge:'Add an array of completed chapters and inspect it after parsing.',
    questions:[['What does JSON.stringify usually return for an object?','JSON text','A DOM element','A database connection','The same object'],['What does JSON.parse do?','Reads valid JSON text into values','Runs arbitrary JavaScript functions','Sorts an array','Creates CSS'],['Which is a JSON-supported value?','null','A function','A symbol','A BigInt literal'],['What happens when invalid JSON is parsed?','SyntaxError','It always becomes null','It silently becomes an empty object','It is saved automatically'],['Is restored === record true in the example?','No','Yes','Only when const is used','Only for scores of 80']],source:ref('Reference/Global_Objects/JSON')
  }
];

export function createFoundationLessons(rows, prefix) {
  return rows.map((row, index) => ({
    id:index + 1, title:row.title, tagline:row.tagline, goal:row.goal,
    slides:[
      {title:'Understand', text:row.idea, syntax:row.syntax, bullets:row.bullets},
      {title:'Example', text:'Run this example, compare the output, then try the challenge.', example:row.code, output:row.output, steps:row.steps},
      {title:'Remember', text:row.warning, check:row.check, keyPoint:row.goal}
    ],
    code:row.code, expectedOutput:row.output, challenge:row.challenge, source:row.source,
    references:[{label:'MDN lesson reference',url:row.source}],
    questions:row.questions.map((q, i) => ({id:`${prefix}-${index + 1}-${i}`,prompt:q[0],options:q.slice(1),answer:0,code:row.code,showCode:i===4,source:row.source}))
  }));
}

// Take questions in rounds so every chapter contributes to the course final.
export function createFoundationFinal(lessons, prefix) {
  return Array.from({length:20}, (_, i) => {
    const chapter = lessons[i % lessons.length];
    const question = chapter.questions[Math.floor(i / lessons.length)];
    return {...question, id:`${prefix}-final-${i + 1}`};
  });
}
