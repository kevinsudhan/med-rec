use rusqlite::{Connection, Result, params};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct Person {
    pub id: i64,
    pub name: String,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct BPRecord {
    pub id: Option<i64>,
    pub person_id: i64,
    pub date: String,
    pub time: String,
    pub systolic: i32,
    pub diastolic: i32,
    pub pulse: i32,
    pub position: String,
    pub notes: String,
    pub created_at: Option<String>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct SugarRecord {
    pub id: Option<i64>,
    pub person_id: i64,
    pub date: String,
    pub time: String,
    pub reading: f64,
    pub record_type: String,
    pub medication: String,
    pub notes: String,
    pub created_at: Option<String>,
}

fn get_db_path() -> PathBuf {
    let mut path = dirs::data_local_dir().unwrap_or_else(|| PathBuf::from("."));
    path.push("medical-records");
    std::fs::create_dir_all(&path).ok();
    path.push("medical.db");
    path
}

fn get_connection() -> Result<Connection> {
    Connection::open(get_db_path())
}

pub fn init_database() -> Result<()> {
    let conn = get_connection()?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS people (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS bp_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            person_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            systolic INTEGER NOT NULL,
            diastolic INTEGER NOT NULL,
            pulse INTEGER NOT NULL,
            position TEXT NOT NULL,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (person_id) REFERENCES people(id)
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS sugar_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            person_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            reading REAL NOT NULL,
            record_type TEXT NOT NULL,
            medication TEXT,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (person_id) REFERENCES people(id)
        )",
        [],
    )?;

    let count: i64 = conn.query_row("SELECT COUNT(*) FROM people", [], |row| row.get(0))?;
    
    if count == 0 {
        conn.execute("INSERT INTO people (name) VALUES (?1)", params!["Maria Joseph"])?;
        conn.execute("INSERT INTO people (name) VALUES (?1)", params!["Jothy Maria Joseph"])?;
    }

    Ok(())
}

pub fn get_people() -> Result<Vec<Person>> {
    let conn = get_connection()?;
    let mut stmt = conn.prepare("SELECT id, name FROM people ORDER BY id")?;
    let people = stmt.query_map([], |row| {
        Ok(Person {
            id: row.get(0)?,
            name: row.get(1)?,
        })
    })?;

    people.collect()
}

pub fn get_bp_records(person_id: i64) -> Result<Vec<BPRecord>> {
    let conn = get_connection()?;
    let mut stmt = conn.prepare(
        "SELECT id, person_id, date, time, systolic, diastolic, pulse, position, notes, created_at 
         FROM bp_records WHERE person_id = ?1 ORDER BY date DESC, time DESC"
    )?;
    
    let records = stmt.query_map(params![person_id], |row| {
        Ok(BPRecord {
            id: Some(row.get(0)?),
            person_id: row.get(1)?,
            date: row.get(2)?,
            time: row.get(3)?,
            systolic: row.get(4)?,
            diastolic: row.get(5)?,
            pulse: row.get(6)?,
            position: row.get(7)?,
            notes: row.get(8)?,
            created_at: Some(row.get(9)?),
        })
    })?;

    records.collect()
}

pub fn get_sugar_records(person_id: i64) -> Result<Vec<SugarRecord>> {
    let conn = get_connection()?;
    let mut stmt = conn.prepare(
        "SELECT id, person_id, date, time, reading, record_type, medication, notes, created_at 
         FROM sugar_records WHERE person_id = ?1 ORDER BY date DESC, time DESC"
    )?;
    
    let records = stmt.query_map(params![person_id], |row| {
        Ok(SugarRecord {
            id: Some(row.get(0)?),
            person_id: row.get(1)?,
            date: row.get(2)?,
            time: row.get(3)?,
            reading: row.get(4)?,
            record_type: row.get(5)?,
            medication: row.get(6)?,
            notes: row.get(7)?,
            created_at: Some(row.get(8)?),
        })
    })?;

    records.collect()
}

pub fn add_bp_record(record: BPRecord) -> Result<i64> {
    let conn = get_connection()?;
    conn.execute(
        "INSERT INTO bp_records (person_id, date, time, systolic, diastolic, pulse, position, notes)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
        params![
            record.person_id,
            record.date,
            record.time,
            record.systolic,
            record.diastolic,
            record.pulse,
            record.position,
            record.notes,
        ],
    )?;
    Ok(conn.last_insert_rowid())
}

pub fn add_sugar_record(record: SugarRecord) -> Result<i64> {
    let conn = get_connection()?;
    conn.execute(
        "INSERT INTO sugar_records (person_id, date, time, reading, record_type, medication, notes)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        params![
            record.person_id,
            record.date,
            record.time,
            record.reading,
            record.record_type,
            record.medication,
            record.notes,
        ],
    )?;
    Ok(conn.last_insert_rowid())
}

pub fn update_bp_record(record: BPRecord) -> Result<()> {
    let conn = get_connection()?;
    conn.execute(
        "UPDATE bp_records SET date = ?1, time = ?2, systolic = ?3, diastolic = ?4, 
         pulse = ?5, position = ?6, notes = ?7 WHERE id = ?8",
        params![
            record.date,
            record.time,
            record.systolic,
            record.diastolic,
            record.pulse,
            record.position,
            record.notes,
            record.id,
        ],
    )?;
    Ok(())
}

pub fn update_sugar_record(record: SugarRecord) -> Result<()> {
    let conn = get_connection()?;
    conn.execute(
        "UPDATE sugar_records SET date = ?1, time = ?2, reading = ?3, record_type = ?4, 
         medication = ?5, notes = ?6 WHERE id = ?7",
        params![
            record.date,
            record.time,
            record.reading,
            record.record_type,
            record.medication,
            record.notes,
            record.id,
        ],
    )?;
    Ok(())
}

pub fn delete_bp_record(id: i64) -> Result<()> {
    let conn = get_connection()?;
    conn.execute("DELETE FROM bp_records WHERE id = ?1", params![id])?;
    Ok(())
}

pub fn delete_sugar_record(id: i64) -> Result<()> {
    let conn = get_connection()?;
    conn.execute("DELETE FROM sugar_records WHERE id = ?1", params![id])?;
    Ok(())
}
