use rusqlite::{Connection, Result};
use std::sync::Mutex;

pub struct AppState {
    pub conn: Mutex<Connection>,
}

impl AppState {
    pub fn new(db_path: &str) -> Result<Self> {
        let conn = Connection::open(db_path)?;

        conn.execute("PRAGMA foreign_keys = ON;", [])?;

        Ok(Self {
            conn: Mutex::new(conn),
        })
    }
}
