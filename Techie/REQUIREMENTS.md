# Activity 1 source checklist

| Requirement | Source usage |
|---|---|
| let | Mutable screen state in app.js; loop counters in core.js |
| const | DOM binding, functions and immutable references across modules |
| var | languageReference() legacyLabel in core.js; presented in study reference data |
| String, Number, BigInt, Boolean, Undefined, Null | languageReference() in core.js; grades and pending values |
| Array and Object | Chapter arrays, student objects and stored records |
| Object Literal | course object in core.js; quiz and configuration records |
| Array object | map, reduce, filter and Array.from throughout |
| Date | Submission timestamps and dashboard date |
| Math | Quiz shuffle, progress rounding, grade presentation |
| String Object | new String in languageReference() |
| Number Object | new Number in languageReference() |
| Function object | Functions passed as values in withStudent and map callbacks |
| RegExp | escape() character matching in app.js |
| Number Array | Quiz answers and calculated percentage lists; numberArray reference |
| String Array | Navigation entries and stringArray reference |
| Mixed-Type Array | Profile key/value rows and mixed reference |
| Nested / 2D Array | Curriculum rows, profile key/value lists, nested reference |
| Array of Objects | chapters, students and attempts |
| Function Declaration | grade(), recordAttempt(), render() |
| Function Expression | normalize assigned to const |
| Arrow Function | sum and average in core.js |
| Anonymous Function | document click callback in app.js |
| Callback Function | map/reduce and UI event listeners |
| Higher-Order Function | withStudent receives and returns a function |
| Default Parameter Function | normalize(value = '') |
| Rest Parameter Function | sum(...numbers), wrapper (...args) |
| IIFE | Async initialization IIFE at end of app.js |
| Generator Function | sequence() generates slide labels |
| Async Function | login(), load(), submit(), submitQuiz() |
| Object Method | label() on course objects in library.js; Date, Array, and storage methods are also called throughout the portal |
| Constructor Function | Student(), invoked three times with new |
| Recursive Function | countLessons() walks a potentially nested course outline |

The boxed String and Number examples intentionally satisfy the assignment; ordinary primitive strings/numbers are used for application logic. JavaScript arrays and functions are objects; Array is not an additional primitive data type. Math is a built-in namespace object.

## Activities 2 and 3

`dist/factories.js` contains the 20 executable factory examples and their lessons. `dist/singletons.js` contains the 20 executable singleton examples and their lessons. `dist/library.js` constructs chapter records through `makeChapters`, selects each course's final questions, and keeps records isolated by course.

Every example is editable and runs in the playground. Explain the distinction between a formal design pattern and a related implementation technique: object mapping and lookup tables overlap; static storage and lazy/eager creation describe different aspects of a singleton's implementation.


## Final-project topics: both lessons and working source

| Topic | Learning course | Application source |
|---|---|---|
| Variables / basics | JavaScript Basics: 8 chapters | app.js screen state, core.js counters and reference values |
| Arrays | JavaScript Arrays: 8 chapters | students, courses, lessons, answers, attempts, map/filter/reduce |
| Objects | JavaScript Objects: 8 chapters | student profiles, course definitions, quiz records, and browser storage |
| Functions | JavaScript Functions: 14 chapters | grade, recordAttempt, render, and storage functions |
| Factory | Factory Patterns: 20 chapters | createCourse in library.js creates all six course objects |
| Singleton | Singleton Patterns: 20 chapters | CourseCatalog in library.js keeps one shared catalog per module/runtime |

var, BigInt, and boxed String/Number objects are explicit teaching/reference examples. They are not all necessary for normal portal operation. The browser uses localStorage, not a database, and first-score immutability is application behavior rather than tamper-proof enforcement.
