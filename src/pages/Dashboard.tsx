import { useState, useEffect } from 'react';
import { Person, DataType, BPRecord, SugarRecord } from '../types';
import { fetchBPRecords, fetchSugarRecords } from '../utils/database';
import BPForm from '../components/BPForm';
import SugarForm from '../components/SugarForm';
import RecordsList from '../components/RecordsList';
import InsightsPanel from '../components/InsightsPanel';
import '../styles/Dashboard.css';

interface DashboardProps {
  person: Person;
  onBack: () => void;
}

function Dashboard({ person, onBack }: DashboardProps) {
  const [dataType, setDataType] = useState<DataType>('bp');
  const [bpRecords, setBpRecords] = useState<BPRecord[]>([]);
  const [sugarRecords, setSugarRecords] = useState<SugarRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const loadRecords = async () => {
    setLoading(true);
    try {
      const [bp, sugar] = await Promise.all([
        fetchBPRecords(person.id),
        fetchSugarRecords(person.id)
      ]);
      setBpRecords(bp);
      setSugarRecords(sugar);
    } catch (error) {
      console.error('Failed to load records:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, [person.id]);

  const handleRecordAdded = () => {
    loadRecords();
  };

  const handleRecordUpdated = () => {
    loadRecords();
  };

  const handleRecordDeleted = () => {
    loadRecords();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header no-print">
        <div className="header-content">
          <button className="back-button clay-button-secondary" onClick={onBack}>
            ← Back
          </button>
          <h1 className="dashboard-title">{person.name}</h1>
          <div className="header-spacer"></div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="tab-toggle no-print">
          <button
            className={`tab-button ${dataType === 'bp' ? 'active' : ''}`}
            onClick={() => setDataType('bp')}
          >
            Blood Pressure
          </button>
          <button
            className={`tab-button ${dataType === 'sugar' ? 'active' : ''}`}
            onClick={() => setDataType('sugar')}
          >
            Blood Sugar
          </button>
        </div>

        {loading ? (
          <div className="loading-message">Loading records...</div>
        ) : (
          <>
            <div className="form-section no-print clay-card">
              <h2 className="section-title">
                Add New {dataType === 'bp' ? 'Blood Pressure' : 'Blood Sugar'} Record
              </h2>
              {dataType === 'bp' ? (
                <BPForm personId={person.id} onRecordAdded={handleRecordAdded} />
              ) : (
                <SugarForm personId={person.id} onRecordAdded={handleRecordAdded} />
              )}
            </div>

            <InsightsPanel
              dataType={dataType}
              bpRecords={bpRecords}
              sugarRecords={sugarRecords}
            />

            <RecordsList
              dataType={dataType}
              personName={person.name}
              bpRecords={bpRecords}
              sugarRecords={sugarRecords}
              onRecordUpdated={handleRecordUpdated}
              onRecordDeleted={handleRecordDeleted}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
