use rusqlite::{Connection, Result};

const SCHEMA: &str = include_str!("../../data/schema.sql");

pub fn initialize_database(conn: &Connection) -> Result<()> {
    conn.execute_batch(SCHEMA)?;
    Ok(())
}
