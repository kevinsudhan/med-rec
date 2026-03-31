import { DataType, BPRecord, SugarRecord } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './InsightsPanel.css';

interface InsightsPanelProps {
  dataType: DataType;
  bpRecords: BPRecord[];
  sugarRecords: SugarRecord[];
}

function InsightsPanel({ dataType, bpRecords, sugarRecords }: InsightsPanelProps) {
  if (dataType === 'bp') {
    return <BPInsights records={bpRecords} />;
  } else {
    return <SugarInsights records={sugarRecords} />;
  }
}

function BPInsights({ records }: { records: BPRecord[] }) {
  if (records.length === 0) {
    return (
      <div className="insights-panel clay-card">
        <h2 className="section-title">Insights</h2>
        <p className="empty-state">No blood pressure records yet. Add your first record to see insights.</p>
      </div>
    );
  }

  const chartData = records
    .slice()
    .reverse()
    .slice(-10)
    .map(r => ({
      date: r.date,
      systolic: r.systolic,
      diastolic: r.diastolic,
      pulse: r.pulse
    }));

  const avgSystolic = Math.round(records.reduce((sum, r) => sum + r.systolic, 0) / records.length);
  const avgDiastolic = Math.round(records.reduce((sum, r) => sum + r.diastolic, 0) / records.length);
  const avgPulse = Math.round(records.reduce((sum, r) => sum + r.pulse, 0) / records.length);
  const maxSystolic = Math.max(...records.map(r => r.systolic));
  const minSystolic = Math.min(...records.map(r => r.systolic));
  const latest = records[0];

  return (
    <div className="insights-panel clay-card no-print">
      <h2 className="section-title">Insights & Trends</h2>
      
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-label">Latest Reading</div>
          <div className="insight-value">{latest.systolic}/{latest.diastolic}</div>
          <div className="insight-subtitle">mmHg</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Average Systolic</div>
          <div className="insight-value">{avgSystolic}</div>
          <div className="insight-subtitle">mmHg</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Average Diastolic</div>
          <div className="insight-value">{avgDiastolic}</div>
          <div className="insight-subtitle">mmHg</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Average Pulse</div>
          <div className="insight-value">{avgPulse}</div>
          <div className="insight-subtitle">bpm</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Highest Systolic</div>
          <div className="insight-value">{maxSystolic}</div>
          <div className="insight-subtitle">mmHg</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Lowest Systolic</div>
          <div className="insight-value">{minSystolic}</div>
          <div className="insight-subtitle">mmHg</div>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">Blood Pressure Trend (Last 10 Readings)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E1E8ED" />
            <XAxis dataKey="date" stroke="#7F8C8D" />
            <YAxis stroke="#7F8C8D" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="systolic" stroke="#E74C3C" strokeWidth={2} name="Systolic" />
            <Line type="monotone" dataKey="diastolic" stroke="#4A90E2" strokeWidth={2} name="Diastolic" />
            <Line type="monotone" dataKey="pulse" stroke="#27AE60" strokeWidth={2} name="Pulse" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function SugarInsights({ records }: { records: SugarRecord[] }) {
  if (records.length === 0) {
    return (
      <div className="insights-panel clay-card">
        <h2 className="section-title">Insights</h2>
        <p className="empty-state">No blood sugar records yet. Add your first record to see insights.</p>
      </div>
    );
  }

  const chartData = records
    .slice()
    .reverse()
    .slice(-10)
    .map(r => ({
      date: r.date,
      reading: r.reading
    }));

  const avgReading = Math.round(records.reduce((sum, r) => sum + r.reading, 0) / records.length);
  const maxReading = Math.max(...records.map(r => r.reading));
  const minReading = Math.min(...records.map(r => r.reading));
  const latest = records[0];

  const typeCounts = records.reduce((acc, r) => {
    acc[r.record_type] = (acc[r.record_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="insights-panel clay-card no-print">
      <h2 className="section-title">Insights & Trends</h2>
      
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-label">Latest Reading</div>
          <div className="insight-value">{latest.reading}</div>
          <div className="insight-subtitle">mg/dL</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Average Reading</div>
          <div className="insight-value">{avgReading}</div>
          <div className="insight-subtitle">mg/dL</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Highest Reading</div>
          <div className="insight-value">{maxReading}</div>
          <div className="insight-subtitle">mg/dL</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Lowest Reading</div>
          <div className="insight-value">{minReading}</div>
          <div className="insight-subtitle">mg/dL</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Fasting Tests</div>
          <div className="insight-value">{typeCounts['Fasting'] || 0}</div>
          <div className="insight-subtitle">records</div>
        </div>
        
        <div className="insight-card">
          <div className="insight-label">Post-meal Tests</div>
          <div className="insight-value">{typeCounts['Post-meal'] || 0}</div>
          <div className="insight-subtitle">records</div>
        </div>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">Blood Sugar Trend (Last 10 Readings)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E1E8ED" />
            <XAxis dataKey="date" stroke="#7F8C8D" />
            <YAxis stroke="#7F8C8D" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="reading" stroke="#F39C12" strokeWidth={2} name="Blood Sugar" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default InsightsPanel;
