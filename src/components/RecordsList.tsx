import { useState } from 'react';
import { DataType, BPRecord, SugarRecord } from '../types';
import { updateBPRecord, updateSugarRecord, deleteBPRecord, deleteSugarRecord } from '../utils/database';
import './RecordsList.css';

interface RecordsListProps {
  dataType: DataType;
  personName: string;
  bpRecords: BPRecord[];
  sugarRecords: SugarRecord[];
  onRecordUpdated: () => void;
  onRecordDeleted: () => void;
}

function RecordsList({ dataType, personName, bpRecords, sugarRecords, onRecordUpdated, onRecordDeleted }: RecordsListProps) {
  const [editingId, setEditingId] = useState<number | null>(null);

  const handlePrint = () => {
    window.print();
  };

  if (dataType === 'bp') {
    return (
      <BPRecordsList
        personName={personName}
        records={bpRecords}
        editingId={editingId}
        setEditingId={setEditingId}
        onRecordUpdated={onRecordUpdated}
        onRecordDeleted={onRecordDeleted}
        onPrint={handlePrint}
      />
    );
  } else {
    return (
      <SugarRecordsList
        personName={personName}
        records={sugarRecords}
        editingId={editingId}
        setEditingId={setEditingId}
        onRecordUpdated={onRecordUpdated}
        onRecordDeleted={onRecordDeleted}
        onPrint={handlePrint}
      />
    );
  }
}

interface BPRecordsListProps {
  personName: string;
  records: BPRecord[];
  editingId: number | null;
  setEditingId: (id: number | null) => void;
  onRecordUpdated: () => void;
  onRecordDeleted: () => void;
  onPrint: () => void;
}

function BPRecordsList({ personName, records, editingId, setEditingId, onRecordUpdated, onRecordDeleted, onPrint }: BPRecordsListProps) {
  const [editData, setEditData] = useState<BPRecord | null>(null);

  const handleEdit = (record: BPRecord) => {
    setEditingId(record.id!);
    setEditData({ ...record });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData(null);
  };

  const handleSaveEdit = async () => {
    if (!editData) return;
    
    try {
      await updateBPRecord(editData);
      setEditingId(null);
      setEditData(null);
      onRecordUpdated();
    } catch (error) {
      console.error('Failed to update record:', error);
      alert('Failed to update record. Please try again.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    
    try {
      await deleteBPRecord(id);
      onRecordDeleted();
    } catch (error) {
      console.error('Failed to delete record:', error);
      alert('Failed to delete record. Please try again.');
    }
  };

  if (records.length === 0) {
    return (
      <div className="records-section clay-card">
        <h2 className="section-title">Previous Records</h2>
        <p className="empty-state">No blood pressure records yet.</p>
      </div>
    );
  }

  return (
    <>
      <div className="records-section clay-card no-print">
        <div className="records-header">
          <h2 className="section-title">Previous Records ({records.length})</h2>
          <button className="clay-button" onClick={onPrint}>
            Print Records
          </button>
        </div>

        <div className="records-table-container">
          <table className="records-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Systolic</th>
                <th>Diastolic</th>
                <th>Pulse</th>
                <th>Position</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  {editingId === record.id ? (
                    <>
                      <td><input type="date" className="edit-input" value={editData?.date} onChange={(e) => setEditData({ ...editData!, date: e.target.value })} /></td>
                      <td><input type="time" className="edit-input" value={editData?.time} onChange={(e) => setEditData({ ...editData!, time: e.target.value })} /></td>
                      <td><input type="number" className="edit-input" value={editData?.systolic} onChange={(e) => setEditData({ ...editData!, systolic: parseInt(e.target.value) })} /></td>
                      <td><input type="number" className="edit-input" value={editData?.diastolic} onChange={(e) => setEditData({ ...editData!, diastolic: parseInt(e.target.value) })} /></td>
                      <td><input type="number" className="edit-input" value={editData?.pulse} onChange={(e) => setEditData({ ...editData!, pulse: parseInt(e.target.value) })} /></td>
                      <td>
                        <select className="edit-input" value={editData?.position} onChange={(e) => setEditData({ ...editData!, position: e.target.value })}>
                          <option value="Sitting">Sitting</option>
                          <option value="Standing">Standing</option>
                          <option value="Lying Down">Lying Down</option>
                        </select>
                      </td>
                      <td><input type="text" className="edit-input" value={editData?.notes} onChange={(e) => setEditData({ ...editData!, notes: e.target.value })} /></td>
                      <td>
                        <div className="action-buttons">
                          <button className="save-btn" onClick={handleSaveEdit}>Save</button>
                          <button className="cancel-btn" onClick={handleCancelEdit}>Cancel</button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{record.date}</td>
                      <td>{record.time}</td>
                      <td>{record.systolic}</td>
                      <td>{record.diastolic}</td>
                      <td>{record.pulse}</td>
                      <td>{record.position}</td>
                      <td>{record.notes || '-'}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="edit-btn" onClick={() => handleEdit(record)}>Edit</button>
                          <button className="delete-btn" onClick={() => handleDelete(record.id!)}>Delete</button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="print-only">
        <div className="print-header">
          <h1>Medical Records - Blood Pressure</h1>
          <p><strong>Patient:</strong> {personName}</p>
          <p><strong>Report Date:</strong> {new Date().toLocaleDateString()}</p>
          <p><strong>Total Records:</strong> {records.length}</p>
        </div>

        <table className="print-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Systolic</th>
              <th>Diastolic</th>
              <th>Pulse</th>
              <th>Position</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>{record.time}</td>
                <td>{record.systolic}</td>
                <td>{record.diastolic}</td>
                <td>{record.pulse}</td>
                <td>{record.position}</td>
                <td>{record.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

interface SugarRecordsListProps {
  personName: string;
  records: SugarRecord[];
  editingId: number | null;
  setEditingId: (id: number | null) => void;
  onRecordUpdated: () => void;
  onRecordDeleted: () => void;
  onPrint: () => void;
}

function SugarRecordsList({ personName, records, editingId, setEditingId, onRecordUpdated, onRecordDeleted, onPrint }: SugarRecordsListProps) {
  const [editData, setEditData] = useState<SugarRecord | null>(null);

  const handleEdit = (record: SugarRecord) => {
    setEditingId(record.id!);
    setEditData({ ...record });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData(null);
  };

  const handleSaveEdit = async () => {
    if (!editData) return;
    
    try {
      await updateSugarRecord(editData);
      setEditingId(null);
      setEditData(null);
      onRecordUpdated();
    } catch (error) {
      console.error('Failed to update record:', error);
      alert('Failed to update record. Please try again.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    
    try {
      await deleteSugarRecord(id);
      onRecordDeleted();
    } catch (error) {
      console.error('Failed to delete record:', error);
      alert('Failed to delete record. Please try again.');
    }
  };

  if (records.length === 0) {
    return (
      <div className="records-section clay-card">
        <h2 className="section-title">Previous Records</h2>
        <p className="empty-state">No blood sugar records yet.</p>
      </div>
    );
  }

  return (
    <>
      <div className="records-section clay-card no-print">
        <div className="records-header">
          <h2 className="section-title">Previous Records ({records.length})</h2>
          <button className="clay-button" onClick={onPrint}>
            Print Records
          </button>
        </div>

        <div className="records-table-container">
          <table className="records-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Reading</th>
                <th>Type</th>
                <th>Medication</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  {editingId === record.id ? (
                    <>
                      <td><input type="date" className="edit-input" value={editData?.date} onChange={(e) => setEditData({ ...editData!, date: e.target.value })} /></td>
                      <td><input type="time" className="edit-input" value={editData?.time} onChange={(e) => setEditData({ ...editData!, time: e.target.value })} /></td>
                      <td><input type="number" className="edit-input" value={editData?.reading} onChange={(e) => setEditData({ ...editData!, reading: parseFloat(e.target.value) })} /></td>
                      <td>
                        <select className="edit-input" value={editData?.record_type} onChange={(e) => setEditData({ ...editData!, record_type: e.target.value })}>
                          <option value="Fasting">Fasting</option>
                          <option value="Post-meal">Post-meal</option>
                          <option value="Random">Random</option>
                        </select>
                      </td>
                      <td><input type="text" className="edit-input" value={editData?.medication} onChange={(e) => setEditData({ ...editData!, medication: e.target.value })} /></td>
                      <td><input type="text" className="edit-input" value={editData?.notes} onChange={(e) => setEditData({ ...editData!, notes: e.target.value })} /></td>
                      <td>
                        <div className="action-buttons">
                          <button className="save-btn" onClick={handleSaveEdit}>Save</button>
                          <button className="cancel-btn" onClick={handleCancelEdit}>Cancel</button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{record.date}</td>
                      <td>{record.time}</td>
                      <td>{record.reading}</td>
                      <td>{record.record_type}</td>
                      <td>{record.medication || '-'}</td>
                      <td>{record.notes || '-'}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="edit-btn" onClick={() => handleEdit(record)}>Edit</button>
                          <button className="delete-btn" onClick={() => handleDelete(record.id!)}>Delete</button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="print-only">
        <div className="print-header">
          <h1>Medical Records - Blood Sugar</h1>
          <p><strong>Patient:</strong> {personName}</p>
          <p><strong>Report Date:</strong> {new Date().toLocaleDateString()}</p>
          <p><strong>Total Records:</strong> {records.length}</p>
        </div>

        <table className="print-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Reading (mg/dL)</th>
              <th>Type</th>
              <th>Medication</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>{record.time}</td>
                <td>{record.reading}</td>
                <td>{record.record_type}</td>
                <td>{record.medication || '-'}</td>
                <td>{record.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default RecordsList;
