export interface Person {
  id: number;
  name: string;
}

export interface BPRecord {
  id?: number;
  person_id: number;
  date: string;
  time: string;
  systolic: number;
  diastolic: number;
  pulse: number;
  position: string;
  notes: string;
  created_at?: string;
}

export interface SugarRecord {
  id?: number;
  person_id: number;
  date: string;
  time: string;
  reading: number;
  record_type: string;
  medication: string;
  notes: string;
  created_at?: string;
}

export type DataType = 'bp' | 'sugar';
