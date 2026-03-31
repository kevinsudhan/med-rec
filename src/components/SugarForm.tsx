import { useState } from 'react';
import { SugarRecord } from '../types';
import { createSugarRecord } from '../utils/database';
import './Forms.css';

interface SugarFormProps {
  personId: number;
  onRecordAdded: () => void;
}

function SugarForm({ personId, onRecordAdded }: SugarFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    reading: '',
    record_type: 'Fasting',
    medication: '',
    notes: ''
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.reading) {
      alert('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      const record: SugarRecord = {
        person_id: personId,
        date: formData.date,
        time: formData.time,
        reading: parseFloat(formData.reading),
        record_type: formData.record_type,
        medication: formData.medication,
        notes: formData.notes
      };

      await createSugarRecord(record);
      
      setFormData({
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5),
        reading: '',
        record_type: 'Fasting',
        medication: '',
        notes: ''
      });

      onRecordAdded();
    } catch (error) {
      console.error('Failed to save record:', error);
      alert('Failed to save record. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      reading: '',
      record_type: 'Fasting',
      medication: '',
      notes: ''
    });
  };

  return (
    <form className="data-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            className="clay-input"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="time">Time *</label>
          <input
            type="time"
            id="time"
            name="time"
            className="clay-input"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reading">Reading (mg/dL) *</label>
          <input
            type="number"
            id="reading"
            name="reading"
            className="clay-input"
            placeholder="e.g., 110"
            value={formData.reading}
            onChange={handleChange}
            step="0.1"
            title={formData.reading && (parseFloat(formData.reading) < 50 || parseFloat(formData.reading) > 400) ? '⚠️ Unusual value - please verify' : ''}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="record_type">Type *</label>
          <select
            id="record_type"
            name="record_type"
            className="clay-input"
            value={formData.record_type}
            onChange={handleChange}
            required
          >
            <option value="Fasting">Fasting</option>
            <option value="Post-meal">Post-meal</option>
            <option value="Random">Random</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="medication">Medication (Optional)</label>
          <input
            type="text"
            id="medication"
            name="medication"
            className="clay-input"
            placeholder="e.g., Metformin 500mg (optional)"
            value={formData.medication}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group full-width">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          className="clay-input"
          placeholder="Any additional notes..."
          value={formData.notes}
          onChange={handleChange}
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="clay-button" disabled={saving}>
          {saving ? 'Saving...' : 'Save Record'}
        </button>
        <button type="button" className="clay-button clay-button-secondary" onClick={handleClear}>
          Clear Form
        </button>
      </div>
    </form>
  );
}

export default SugarForm;
