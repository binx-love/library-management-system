import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => onSearch(value.trim()), 300);
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <label className="search">
      Search by title or author
      <input type="search" value={value} onChange={(e) => setValue(e.target.value)} />
    </label>
  );
}
