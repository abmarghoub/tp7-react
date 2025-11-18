function DataLoader({ render }) {
  const data = ['Abla', 'Kaoutar', 'Aya'];

  return <div>{render(data)}</div>;
}

export default DataLoader;