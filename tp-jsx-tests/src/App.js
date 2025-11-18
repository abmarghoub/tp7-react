import JSXDemo from './JSXDemo';
import ButtonWithLogging from './ButtonWithLogging';
import DataLoader from './DataLoader';
import ButtonWithTimestamp from './ButtonWithTimestamp';
import FilterList from './FilterList';
import Form from './Form';
import './App.css'; 
function App() {

  const names = ['Abla', 'Kaoutar', 'Oumaima', 'Aya'];

  return (
    <div>
      <h1>TP JSX et Composition</h1>
      <ButtonWithLogging label="Cliquer ici" />
      <JSXDemo />
      <DataLoader
        render={(data) => (
          <ul>
            {data.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      />
      <ButtonWithTimestamp label="Cliquez ici" />
      <FilterList
        items={names}
        render={(filtered) => (
          <ul>
            {filtered.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      />
      <Form />

    </div>
  );
}

export default App;