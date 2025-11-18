import React from 'react';

function FilterList({ items, render }) {
  const [filter, setFilter] = React.useState('');

  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Filtrer..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      {render(filteredItems)}
    </div>
  );
}

export default FilterList;
