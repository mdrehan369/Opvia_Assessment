mod commands;
mod db;
mod models;
mod schema;
mod seed;

use db::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // Initialize database
    use tauri::{Manager, path::BaseDirectory};

    tauri::Builder::default()
        .setup(|app| {
            let app_data = app
                .path()
                .resolve("", BaseDirectory::AppData)
                .expect("Failed to resolve app data directory");

            std::fs::create_dir_all(&app_data)?;

            let db_path = app_data.join("design_library.db");

            let state = AppState::new(db_path.to_str().unwrap())
                .expect("Failed to initialize database");

            {
                let conn = state.conn.lock().unwrap();

                schema::initialize_database(&conn)?;
                seed::seed_database(&conn)?;
            }

            app.manage(state);

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::create_tag,
            commands::get_tags,
            commands::get_assets,
            commands::assign_tag,
            commands::remove_tag,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
