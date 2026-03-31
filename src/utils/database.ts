import { invoke } from '@tauri-apps/api/tauri';
import { Person, BPRecord, SugarRecord } from '../types';

export const initializeDatabase = async (): Promise<void> => {
  await invoke('initialize_db');
};

export const fetchPeople = async (): Promise<Person[]> => {
  return await invoke('fetch_people');
};

export const fetchBPRecords = async (personId: number): Promise<BPRecord[]> => {
  return await invoke('fetch_bp_records', { personId });
};

export const fetchSugarRecords = async (personId: number): Promise<SugarRecord[]> => {
  return await invoke('fetch_sugar_records', { personId });
};

export const createBPRecord = async (record: BPRecord): Promise<number> => {
  return await invoke('create_bp_record', { record });
};

export const createSugarRecord = async (record: SugarRecord): Promise<number> => {
  return await invoke('create_sugar_record', { record });
};

export const updateBPRecord = async (record: BPRecord): Promise<void> => {
  await invoke('modify_bp_record', { record });
};

export const updateSugarRecord = async (record: SugarRecord): Promise<void> => {
  await invoke('modify_sugar_record', { record });
};

export const deleteBPRecord = async (id: number): Promise<void> => {
  await invoke('remove_bp_record', { id });
};

export const deleteSugarRecord = async (id: number): Promise<void> => {
  await invoke('remove_sugar_record', { id });
};
