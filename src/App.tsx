import { useState, useEffect } from 'react';
import WelcomeScreen from './pages/WelcomeScreen';
import Dashboard from './pages/Dashboard';
import { Person } from './types';
import { initializeDatabase, fetchPeople } from './utils/database';

function App() {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        await initializeDatabase();
        const peopleData = await fetchPeople();
        setPeople(peopleData);
      } catch (error) {
        console.error('Failed to initialize database:', error);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const handleSelectPerson = (person: Person) => {
    setSelectedPerson(person);
  };

  const handleBackToWelcome = () => {
    setSelectedPerson(null);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '20px',
        color: 'var(--text-secondary)'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div>
      {!selectedPerson ? (
        <WelcomeScreen people={people} onSelectPerson={handleSelectPerson} />
      ) : (
        <Dashboard person={selectedPerson} onBack={handleBackToWelcome} />
      )}
    </div>
  );
}

export default App;
