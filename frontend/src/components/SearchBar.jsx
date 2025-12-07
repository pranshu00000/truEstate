import React, { useState, useEffect } from 'react';

export default function SearchBar({ initial = '', onSearch }) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    setValue(initial);
  }, [initial]);

  function submit(e) {
    e.preventDefault();
    onSearch(value);
  }

  return (
    <div className="search-bar">
      <form onSubmit={submit}>
        <input 
          value={value} 
          onChange={e => setValue(e.target.value)} 
          placeholder="Search by Name or Phone" 
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}
