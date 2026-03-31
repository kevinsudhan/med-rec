import { useState } from 'react';
import { BPRecord } from '../types';
import { createBPRecord } from '../utils/database';
import './Forms.css';

interface BPFormProps {
  personId: number;
  onRecordAdded: () => void;
}

function BPForm({ personId, onRecordAdded }: BPFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    systolic: '',
    diastolic: '',
    pulse: '',
    position: 'Sitting',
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
    
    if (!formData.systolic || !formData.diastolic) {
      alert('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      const record: BPRecord = {
        person_id: personId,
        date: formData.date,
        time: formData.time,
        systolic: parseInt(formData.systolic),
        diastolic: parseInt(formData.diastolic),
        pulse: formData.pulse ? parseInt(formData.pulse) : 0,
        position: formData.position,
        notes: formData.notes
      };

      await createBPRecord(record);
      
      setFormData({
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5),
        systolic: '',
        diastolic: '',
        pulse: '',
        position: 'Sitting',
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
      systolic: '',
      diastolic: '',
      pulse: '',
      position: 'Sitting',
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
          <label htmlFor="systolic">Systolic (mmHg) *</label>
          <input
            type="number"
            id="systolic"
            name="systolic"
            className="clay-input"
            placeholder="e.g., 120"
            value={formData.systolic}
            onChange={handleChange}
            title={formData.systolic && (parseInt(formData.systolic) < 70 || parseInt(formData.systolic) > 200) ? '⚠️ Unusual value - please verify' : ''}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="diastolic">Diastolic (mmHg) *</label>
          <input
            type="number"
            id="diastolic"
            name="diastolic"
            className="clay-input"
            placeholder="e.g., 80"
            value={formData.diastolic}
            onChange={handleChange}
            title={formData.diastolic && (parseInt(formData.diastolic) < 40 || parseInt(formData.diastolic) > 130) ? '⚠️ Unusual value - please verify' : ''}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="pulse">Pulse (bpm)</label>
          <input
            type="number"
            id="pulse"
            name="pulse"
            className="clay-input"
            placeholder="e.g., 72 (optional)"
            value={formData.pulse}
            onChange={handleChange}
            title={formData.pulse && (parseInt(formData.pulse) < 40 || parseInt(formData.pulse) > 180) ? '⚠️ Unusual value - please verify' : ''}
          />
        </div>

        <div className="form-group">
          <label htmlFor="position">Position *</label>
          <select
            id="position"
            name="position"
            className="clay-input"
            value={formData.position}
            onChange={handleChange}
            required
          >
            <option value="Sitting">Sitting</option>
            <option value="Standing">Standing</option>
            <option value="Lying Down">Lying Down</option>
          </select>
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

export default BPForm;
