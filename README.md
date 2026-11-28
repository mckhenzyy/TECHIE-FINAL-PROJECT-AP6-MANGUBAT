# Techie — Student Learning Portal

**Learn JavaScript. Run examples. Track your progress.**

Techie is a student learning portal built with **HTML, CSS, and vanilla JavaScript** for the AP6 final project. It teaches six JavaScript topics through short lessons, editable coding examples, chapter quizzes, and course assessments. The same concepts also appear in the application's working source code.

**Student:** Khezy Gwen Mangubat  
**Project:** AP6 Final Project  
**Storage:** Browser localStorage — no database setup required

---

## Project overview

| Item | Included |
|---|---|
| Courses | 6 |
| Chapters | 78 |
| Learning slides | 234 — three per chapter |
| Chapter questions | 390 — five per chapter |
| Final-test questions | 120 — twenty per course |
| Sample student accounts | 3 fictional students |
| Interface | Responsive maroon theme with gradients and glass effects |
| Technologies | HTML, CSS, JavaScript, and a small Node.js development server |

## Courses

| Course | Chapters | Main coverage |
|---|---:|---|
| JavaScript Functions | 14 | Declarations, expressions, arrows, callbacks, higher-order functions, default/rest parameters, IIFEs, generators, async functions, methods, constructors, and recursion |
| Factory Patterns | 20 | Object creation techniques, Factory Method, Abstract Factory, registration, configuration, dependency injection, and related patterns |
| Singleton Patterns | 20 | Class, closure, module, lazy/eager, and shared-service singleton examples |
| JavaScript Basics | 8 | Variables, scope, data types, conversion, operators, conditions, and loops |
| JavaScript Arrays | 8 | Array shapes, indexing, mutation, iteration, transformation, reduction, sorting, and nested data |
| JavaScript Objects | 8 | Literals, properties, methods, constructors, built-ins, enumeration, copying, and JSON |

Some factory and singleton chapter names describe overlapping techniques or application roles. The lessons explain these distinctions rather than treating every title as a separate formal design pattern.

## What students can do

- Sign in using a fictional student's last name and date of birth.
- Explore all six courses and open chapters in any order.
- Read lessons and mark slides as learned.
- Edit and run JavaScript examples in the code playground.
- Take chapter quizzes and twenty-question course finals.
- Review answers, course grades, and practice history.
- Return to saved progress in the same browser and website address.

The application has no registration, teacher, or administrator account. Student accounts and course materials are predefined in the source.

## Run locally

**Requirement:** Node.js 20 or later.

Clone this repository and enter the application folder:

```bash
git clone https://github.com/mckhenzyy/TECHIE-FINAL-PROJECT-AP6-MANGUBAT.git
cd TECHIE-FINAL-PROJECT-AP6-MANGUBAT/Techie
npm start
```

Open the exact URL printed after **Techie is ready**, then keep the terminal open. The server starts at `http://127.0.0.1:5173` and tries another port if that port is occupied.

There are no runtime npm dependencies to install and no database credentials to configure. Use the local server instead of double-clicking `index.html`, because the application uses JavaScript modules.

### Demo accounts

| Student | Last name | Date of birth |
|---|---|---|
| Alex Reyes | Reyes | 2005-04-15 |
| Mia Santos | Santos | 2005-08-22 |
| Liam Cruz | Cruz | 2004-12-03 |

The login page also provides demo-account buttons.

## Academic requirements in the source

| Requirement | Where to inspect | Application or learning use |
|---|---|---|
| `let`, `const`, `var` | `Techie/dist/app.js`, `Techie/dist/core.js` | Mutable interface state, stable references, and a function-scoped `var` reference example |
| String, Number, BigInt, Boolean, Undefined, Null | `Techie/dist/core.js` | Student values, scores, official-attempt flags, pending values, and type-reference examples |
| Arrays and objects | `Techie/dist/core.js`, `Techie/dist/library.js`, `Techie/dist/store.js` | Students, courses, lessons, quiz answers, attempts, and saved records |
| Object literal, Array, Date, Math, String Object, Number Object, Function, RegExp | `Techie/dist/core.js`, `Techie/dist/app.js` | Structured records, timestamps, calculations, callbacks, text escaping, and boxed-value reference examples |
| Number, string, mixed, nested/2D, and object arrays | `Techie/dist/core.js`, `Techie/dist/app.js`, `Techie/dist/foundations.js` | Score lists, navigation, profile rows, student records, and runnable lessons |
| Reusable functions and the fourteen assigned function forms | `Techie/dist/core.js`, `Techie/dist/app.js`, `Techie/dist/content.js` | Grade calculations, quiz recording, rendering, event handling, initialization, slide labels, and lessons |
| Factory | `Techie/dist/library.js`, `Techie/dist/factories.js` | `createCourse()` builds the course objects; the factory course contains twenty runnable examples |
| Singleton | `Techie/dist/library.js`, `Techie/dist/singletons.js` | `CourseCatalog` maintains one shared catalog per module/runtime; the singleton course contains twenty runnable examples |

**Scope of the examples:** `var`, BigInt, and boxed String/Number objects are deliberate teaching/reference examples. They are not all necessary for ordinary portal operation. Arrays and functions are objects in JavaScript; Array is not an additional primitive data type.

For individual code comments with **topic, file path, line, purpose, and applied-at information**, see [the source topic guide](Techie/FINAL-SOURCE-TOPICS.md). See [the requirements checklist](Techie/REQUIREMENTS.md) for the function-by-function mapping. Paths inside these guides are relative to the `Techie` application folder.

## Grading rules

The **first submitted attempt** for each chapter test and final test becomes its official score. Later attempts are saved as **further practice** and do not replace that score through the normal application flow.

```text
Course grade = (chapter-test average × 70%) + (final-test score × 30%)
```

- The chapter average uses the first submitted percentage for every chapter in that course.
- The final course grade remains pending until all chapter tests and the final test are submitted.
- The passing mark is 80%.
- Each student's course records are kept separately.

## Data storage and limitations

Students and lesson content are stored in the JavaScript source. Progress and assessment records are serialized as JSON in **localStorage**. The active login session uses **sessionStorage**. There is no active Supabase connection.

Saved records belong to the same browser profile and website origin, including its port. Clearing browser site data removes them; another browser, port, or device has separate records. Records stored in an earlier Supabase version are not automatically imported.

This is a classroom learning demonstration. The fictional login is not secure real-school authentication, users can modify their own browser storage, and quiz answer keys are visible in the source. The code playground runs examples in a Web Worker with a three-second execution limit; it is not a security boundary for untrusted code.

## Source structure

```text
Techie/
├── dist/
│   ├── index.html             # Application entry page
│   ├── app.js                 # Screens, navigation, quizzes, and playground
│   ├── core.js                # Student objects, grading, and language examples
│   ├── library.js             # Six-course catalog, factory, and singleton
│   ├── content.js             # Functions examples and quiz data
│   ├── function-lessons.js    # Functions lesson discussions
│   ├── foundations.js         # Basics, Arrays, and Objects materials
│   ├── factories.js           # Factory course materials
│   ├── singletons.js          # Singleton course materials
│   ├── lesson-view.js         # Structured lesson rendering
│   ├── store.js               # Browser sessions and record persistence
│   └── *.css                  # Layout, theme, and responsive typography
├── server.js                  # Local development server
├── tests.mjs                  # Automated project checks
├── package.json               # Start and test commands
├── REQUIREMENTS.md            # Academic requirement mapping
└── FINAL-SOURCE-TOPICS.md      # Source comments and line references
```

## Verification

From the `Techie` application folder, run:

```bash
npm test
```

The bundled checks cover runnable examples, question counts and structure, first-attempt grading, practice attempts, student/course isolation, course-key compatibility, factory construction, singleton identity, and expected output for the new foundation lessons.

For a manual demonstration, sign in as Alex, confirm six course cards, run a lesson example, submit a quiz, retake it, and compare the official score with the practice history. Refresh the page and sign in again to confirm saved progress. Sign in as Mia to check separate student records.

## Learning references

Lesson explanations and examples are written for this project, with reference links included in the lessons. Main references include:

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [W3Schools JavaScript Functions](https://www.w3schools.com/js/js_functions.asp)
- [Patterns.dev Factory Pattern](https://www.patterns.dev/vanilla/factory-pattern/)

## Development note

AI assistance was used during development and documentation. The source, requirement mappings, reference links, and runnable checks are provided so the implementation can be inspected and evaluated directly.
