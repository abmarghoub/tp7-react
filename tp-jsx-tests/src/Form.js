import { useState } from 'react';

function Form() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) {
      setError('Le champ est obligatoire');
    } else {
      setError('');
      alert(`Bonjour, ${name}`);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Nom :</label>
      <input
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Envoyer</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default Form;
