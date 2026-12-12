import useApi from '../useApi';

export default function GenreFilter({ value, onChange }) {
  const { data: genres = [], error, retry } = useApi('/genres');

  return (
    <label>
      Genre
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All genres</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>{g.name}</option>
        ))}
      </select>
      {error && <button type="button" onClick={retry}>Reload genres</button>}
    </label>
  );
}
