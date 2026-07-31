use rusqlite::{Connection, Result};

const SEED_SQL: &str = include_str!("../../data/seed.sql");

pub fn seed_database(conn: &Connection) -> Result<()> {
    conn.execute_batch(SEED_SQL)?;
    Ok(())
}
