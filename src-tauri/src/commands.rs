use std::collections::HashMap;

use rusqlite::{params};
use tauri::State;

use crate::{
    db::AppState,
    models::{Asset, Tag},
};

#[tauri::command]
pub fn create_tag(
    name: String,
    state: State<AppState>,
) -> Result<Tag, String> {

    let conn = state.conn.lock().map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT INTO tags (name) VALUES (?1)",
        params![name],
    )
    .map_err(|e| e.to_string())?;

    let generated_id = conn.last_insert_rowid();

    Ok(Tag {
        id: generated_id,
        name,
    })
}

#[tauri::command]
pub fn get_tags(
    state: State<AppState>,
) -> Result<Vec<Tag>, String> {

    let conn = state.conn.lock().unwrap();

    let mut stmt = conn
        .prepare(
            "SELECT id, name
             FROM tags
             ORDER BY name",
        )
        .map_err(|e| e.to_string())?;

    let tags = stmt
        .query_map([], |row| {
            Ok(Tag {
                id: row.get(0)?,
                name: row.get(1)?,
            })
        })
        .map_err(|e| e.to_string())?;

    let mut result = Vec::new();

    for tag in tags {
        result.push(tag.map_err(|e| e.to_string())?);
    }

    Ok(result)
}

#[tauri::command(rename_all = "snake_case")]
pub fn assign_tag(
    asset_id: i64,
    tag_id: i64,
    state: State<AppState>,
) -> Result<(), String> {

    let conn = state.conn.lock().unwrap();

    conn.execute(
        "INSERT OR IGNORE INTO asset_tags(asset_id, tag_id)
         VALUES(?1, ?2)",
        params![asset_id, tag_id],
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command(rename_all = "snake_case")]
pub fn remove_tag(
    asset_id: i64,
    tag_id: i64,
    state: State<AppState>,
) -> Result<(), String> {

    let conn = state.conn.lock().unwrap();

    conn.execute(
        "DELETE FROM asset_tags
         WHERE asset_id=?1
         AND tag_id=?2",
        params![asset_id, tag_id],
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command]
pub fn get_assets(
    state: State<AppState>,
) -> Result<Vec<Asset>, String> {

    let conn = state.conn.lock().unwrap();

    let mut stmt = conn.prepare(
        r#"
        SELECT
            a.id,
            a.name,
            a.color,
            t.id,
            t.name
        FROM assets a

        LEFT JOIN asset_tags at
            ON at.asset_id = a.id

        LEFT JOIN tags t
            ON t.id = at.tag_id

        ORDER BY a.id
        "#,
    ).map_err(|e| e.to_string())?;

    let rows = stmt.query_map([], |row| {
        Ok((
            row.get::<_, i64>(0)?,
            row.get::<_, String>(1)?,
            row.get::<_, String>(2)?,
            row.get::<_, Option<i64>>(3)?,
            row.get::<_, Option<String>>(4)?,
        ))
    }).map_err(|e| e.to_string())?;

    let mut assets: HashMap<i64, Asset> = HashMap::new();

    for row in rows {

        let (
            asset_id,
            asset_name,
            asset_color,
            tag_id,
            tag_name,
        ) = row.map_err(|e| e.to_string())?;

        let asset = assets.entry(asset_id).or_insert(Asset {
            id: asset_id,
            name: asset_name,
            color: asset_color,
            tags: Vec::new(),
        });

        if let (Some(id), Some(name)) = (tag_id, tag_name) {
            asset.tags.push(Tag {
                id,
                name,
            });
        }
    }

    Ok(assets.into_values().collect())
}
