import { useCallback, useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';

export default function HomePage() {
  const [filters, setFilters] = useState({ search: '', genreId: '', sort: '', page: 1 });

  // Any filter change goes back to page 1.
  const update = useCallback((changes) => {
    setFilters((current) => {
      const changed = Object.entries(changes).some(([k, v]) => current[k] !== v);
      return changed ? { ...current, page: 1, ...changes } : current;
    });
  }, []);
  const handleSearch = useCallback((search) => update({ search }), [update]);

  return (
    <>
      <h1>Library catalog</h1>
      <div className="controls">
        <SearchBar onSearch={handleSearch} />
        <GenreFilter value={filters.genreId} onChange={(genreId) => update({ genreId })} />
        <label>
          Sort by
          <select value={filters.sort} onChange={(e) => update({ sort: e.target.value })}>
            <option value="">Date added</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
        </label>
      </div>
      <BookGrid {...filters} onPageChange={(page) => update({ page })} />
    </>
  );
}
