## Browser storage — no database required

Techie uses localStorage for each student's grades, practice attempts, and chapter progress. The sample accounts and all six courses are defined in the source files. No Supabase account, database setup, or SQL migration is needed.

Records stay after refresh, logout, and reopening the browser. Use the same browser, browser profile, and exact website address (including port). Clearing site data removes these records; another browser or device has separate records. Data saved only in the paused Supabase project cannot be recovered by this local version.

JavaScript in a browser cannot silently rewrite its own source files. Student activity is therefore saved in browser storage rather than written into the code files.
