# D2 – Sync Design

The app would sync the `tags` and `asset_tags` tables between the local SQLite database and a hosted Supabase Postgres database. Changes would be uploaded whenever the user creates, updates, or deletes a tag, and the app would also fetch the latest changes during startup and periodically in the background. To handle conflicts where the same tag is modified both locally and remotely, I would use a `last_modified` timestamp and let the most recently updated version win (last-write-wins), while logging conflicts for future improvements if needed. To support offline usage, local changes would be stored in a queue and synchronized once the device reconnects to the internet. One important failure mode to guard against is partial synchronization due to network interruptions, so each sync operation should be transactional or retryable to avoid leaving the local and remote databases in inconsistent states.

## E1 – Async End-of-Day Update

Today I completed the asset tagging feature UI and implemented local persistence using SQLite through Tauri Rust commands. I created the database schema for assets, tags, and asset-tag relationships, added commands to create and assign tags, and connected the React frontend to the backend using Tauri's `invoke` API. The database is initialized and seeded automatically on startup so the application is usable immediately. The rough edges are around error handling and some UI polish, and I would also like to improve validation for duplicate tags and add better user feedback for failed operations. One judgement call I made was switching from `tauri-plugin-sql` to `rusqlite` after realizing the assessment specifically required Rust commands for database access, which better matched the project requirements.

## E2 – AI Workflow Reflection

**Prompt 1:** *"Generate the Rust backend for a Tauri application using rusqlite with commands for creating tags, assigning tags, and retrieving assets."*

The generated code provided a good starting point, but I reorganized it into separate modules (`db.rs`, `schema.rs`, `commands.rs`, and `models.rs`) and verified the SQL queries and database schema before using them.

**Prompt 2:** *"How should I structure a React + Tauri application with reusable components and a Rust backend?"*

I adopted the suggested project structure but adjusted it to match the assessment requirements. In particular, I rejected the initial suggestion of using `tauri-plugin-sql` after confirming that Track 1 explicitly required Rust `#[tauri::command]` functions for SQLite access.

**Prompt 3:** *"Why does my Tauri backend restart whenever the SQLite database changes?"*

The explanation helped identify that the database file was being created inside the watched project directory. I verified the cause and updated the application to use a more appropriate database location instead of accepting the initial development setup.

