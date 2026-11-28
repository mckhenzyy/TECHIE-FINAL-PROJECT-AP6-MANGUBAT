# Course library

Every chapter has three learning slides, an editable runnable example, a coding challenge, and five quiz questions. Each course ends with a 20-question final. Its first submitted chapter scores contribute 70%; its first submitted final contributes 30%. Retakes remain further practice.

## Course 1 — Activity 1: JavaScript Functions

14 chapters, in the previously agreed order. Existing records are preserved.

## Course 2 — Activity 2: Factory Patterns

1. Simple Factory
2. Factory Method
3. Abstract Factory
4. Static Factory
5. Function Factory
6. Class-Based Factory
7. Constructor Factory
8. Factory Function with switch
9. Factory Function with if/else
10. Factory with Object Mapping
11. Factory with Dictionary/Lookup Table
12. Factory with Registration
13. Factory with Dependency Injection
14. Factory with Configuration
15. Factory with Prototype
16. Factory with Builder Pattern
17. Factory with Singleton
18. Factory with Strategy Pattern
19. Factory with Dependency Injection Container
20. Factory with Plugin Architecture

## Course 3 — Activity 3: Singleton Patterns

1. Class Singleton
2. Static Property Singleton
3. Private Constructor-style Singleton
4. Static Method Singleton
5. Closure Singleton
6. Module Singleton
7. IIFE Singleton
8. Object Literal Singleton
9. Factory Singleton
10. Lazy Singleton
11. Eager Singleton
12. Database Singleton
13. Logger Singleton
14. Configuration Singleton
15. Cache Singleton
16. Authentication Singleton
17. Session Singleton
18. API Client Singleton
19. Event Manager Singleton
20. State Manager Singleton

These chapter titles include overlapping techniques and application roles. The lessons explain their limits. Database and API demonstrations use fake collaborators; local authentication examples demonstrate state, not real identity verification. Module sharing is demonstrated with an executable data-URL module so the single-file playground can run it.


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
