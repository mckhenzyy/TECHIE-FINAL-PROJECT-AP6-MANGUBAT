# Techie — local student learning portal

Plain HTML, CSS, and JavaScript. Six courses, 78 chapters, editable code examples, five questions per chapter, and a 20-question final per course.

## Run

1. Extract the ZIP and open the Techie folder containing package.json in VS Code.
2. Open Terminal → New Terminal and run: npm start
3. Open the exact URL printed after "Techie is ready" and keep the terminal open.
4. Use Ctrl+Shift+R after updating an older copy.

No npm install or database configuration is required. The server starts at port 5173 and tries another port if occupied. Prefer the same port each time to access the same browser records.

## Sample accounts

| Last name | Date of birth | Student |
|---|---|---|
| Reyes | 2005-04-15 | Alex Reyes |
| Santos | 2005-08-22 | Mia Santos |
| Cruz | 2004-12-03 | Liam Cruz |

You can also select a demo student on the login page.

## Browser storage — no database required

Techie uses localStorage for each student's grades, practice attempts, and chapter progress. The sample accounts and all six courses are defined in the source files. No Supabase account, database setup, or SQL migration is needed.

Records stay after refresh, logout, and reopening the browser. Use the same browser, browser profile, and exact website address (including port). Clearing site data removes these records; another browser or device has separate records. Data saved only in the paused Supabase project cannot be recovered by this local version.

JavaScript in a browser cannot silently rewrite its own source files. Student activity is therefore saved in browser storage rather than written into the code files.

## Grading

The first submitted attempt stays the official grade. Retakes are saved as further practice. Each course uses 70% chapter-test average and 30% final test, with an 80% passing mark. All chapters are unlocked.

## Source guide

- dist/core.js: fictional students, data types, arrays, and grade calculations.
- dist/store.js: browser login, session, progress, and attempt persistence.
- dist/library.js: six-course catalog, course factory, and singleton.
- FINAL-SOURCE-TOPICS.md: topic comments with file and line references.
- FINAL-PROJECT.md: complete course and behavior details.

This classroom demonstration stores records under the student's control and is intended for fictional data.

## Verification

Requires Node.js 20 or later. Run npm test to check lesson examples, quiz structure, first-attempt grading, student/course isolation, course factories, and singleton behavior. The app has no runtime npm dependencies.

To demonstrate saved records, sign out and back in using the same browser and exact URL. This classroom app is not a secure examination or real school authentication system: users control their local data and the answer keys are visible in the source.

## Submission scope

The repository contains the runnable project and source documentation. Personal recording scripts, historical Supabase setup files, and hosting-tool metadata are omitted from the submission ZIP. README.md is the setup guide; FINAL-SOURCE-TOPICS.md gives the current code references. A GitHub repository stores the source; running it locally uses npm start.
