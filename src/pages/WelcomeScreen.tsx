import { Person } from '../types';
import '../styles/WelcomeScreen.css';

interface WelcomeScreenProps {
  people: Person[];
  onSelectPerson: (person: Person) => void;
}

function WelcomeScreen({ people, onSelectPerson }: WelcomeScreenProps) {
  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome</h1>
        <p className="welcome-subtitle">Select a person to view their medical records</p>
        
        <div className="person-cards">
          {people.map((person) => (
            <button
              key={person.id}
              className="person-card clay-card"
              onClick={() => onSelectPerson(person)}
            >
              <div className="person-avatar">
                {person.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h2 className="person-name">{person.name}</h2>
              <p className="person-subtitle">View Records</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;
