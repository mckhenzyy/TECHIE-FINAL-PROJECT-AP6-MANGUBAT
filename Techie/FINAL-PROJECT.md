# Techie final-project upgrade

Six courses, 78 chapters, 390 chapter questions, and 120 final-test questions.

## Same midterm instructions

- Last-name/DOB login with the same three fictional students; no registration or admin.
- Course library, dashboard, student profile, and grades.
- Three learning slides, syntax, a worked example, editable code, expected output, a challenge, and five MCQs in each new chapter.
- Twenty questions per course final. All chapters can be opened immediately.
- First submitted score stays official; retakes are recorded as further practice.
- Each course grade is 70% chapter-test average plus 30% final test, pending until all required tests are submitted. Passing is 80%.
- Plain JavaScript, CSS, and HTML; the existing maroon/glass design and larger text stay in use.
- Topics appear in learning materials and working source code; see FINAL-SOURCE-TOPICS.md.

## New courses

### Course 4: JavaScript Basics

1. Variables and values
2. let and block scope
3. const and references
4. var and function scope
5. Data types and typeof
6. Converting values
7. Operators and comparisons
8. Conditions and loops

### Course 5: JavaScript Arrays

1. Creating arrays and array types
2. Indexes, length, and finding values
3. Adding, removing, and slicing
4. Iteration with for...of and forEach
5. Transforming with map and filter
6. Reducing scores
7. Sorting and copying arrays
8. Destructuring and nested data

### Course 6: JavaScript Objects

1. Object literals and properties
2. Dot, bracket, and nested access
3. Methods and this
4. Constructors and classes
5. Built-in objects and wrappers
6. Keys, values, and entries
7. References, copying, and merging
8. JSON and saved records

## Browser storage — no database required

Techie uses localStorage for each student's grades, practice attempts, and chapter progress. The sample accounts and all six courses are defined in the source files. No Supabase account, database setup, or SQL migration is needed.

Records stay after refresh, logout, and reopening the browser. Use the same browser, browser profile, and exact website address (including port). Clearing site data removes these records; another browser or device has separate records. Data saved only in the paused Supabase project cannot be recovered by this local version.

JavaScript in a browser cannot silently rewrite its own source files. Student activity is therefore saved in browser storage rather than written into the code files.

## Run

Run npm start from the extracted Techie folder and open the exact URL printed in the terminal. Keep that terminal open. Refresh with Ctrl+Shift+R after replacing an older copy.

## Sources

Original lesson explanations and examples checked against MDN JavaScript documentation. Each lesson has its own reference link.
