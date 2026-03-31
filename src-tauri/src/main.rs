// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod database;

use database::{
    init_database, get_people, get_bp_records, get_sugar_records,
    add_bp_record, add_sugar_record, update_bp_record, update_sugar_record,
    delete_bp_record, delete_sugar_record, BPRecord, SugarRecord, Person
};

#[tauri::command]
fn initialize_db() -> Result<(), String> {
    init_database().map_err(|e| e.to_string())
}

#[tauri::command]
fn fetch_people() -> Result<Vec<Person>, String> {
    get_people().map_err(|e| e.to_string())
}

#[tauri::command]
fn fetch_bp_records(person_id: i64) -> Result<Vec<BPRecord>, String> {
    get_bp_records(person_id).map_err(|e| e.to_string())
}

#[tauri::command]
fn fetch_sugar_records(person_id: i64) -> Result<Vec<SugarRecord>, String> {
    get_sugar_records(person_id).map_err(|e| e.to_string())
}

#[tauri::command]
fn create_bp_record(record: BPRecord) -> Result<i64, String> {
    add_bp_record(record).map_err(|e| e.to_string())
}

#[tauri::command]
fn create_sugar_record(record: SugarRecord) -> Result<i64, String> {
    add_sugar_record(record).map_err(|e| e.to_string())
}

#[tauri::command]
fn modify_bp_record(record: BPRecord) -> Result<(), String> {
    update_bp_record(record).map_err(|e| e.to_string())
}

#[tauri::command]
fn modify_sugar_record(record: SugarRecord) -> Result<(), String> {
    update_sugar_record(record).map_err(|e| e.to_string())
}

#[tauri::command]
fn remove_bp_record(id: i64) -> Result<(), String> {
    delete_bp_record(id).map_err(|e| e.to_string())
}

#[tauri::command]
fn remove_sugar_record(id: i64) -> Result<(), String> {
    delete_sugar_record(id).map_err(|e| e.to_string())
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            initialize_db,
            fetch_people,
            fetch_bp_records,
            fetch_sugar_records,
            create_bp_record,
            create_sugar_record,
            modify_bp_record,
            modify_sugar_record,
            remove_bp_record,
            remove_sugar_record
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
