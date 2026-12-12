import useApi from '../useApi';
import BookCard from './BookCard';

const LIMIT = 12;

export default function BookGrid({ search, genreId, sort, page, onPageChange }) {
  const params = new URLSearchParams({ page, limit: LIMIT });
  if (search) params.set('search', search);
  if (genreId) params.set('genreId', genreId);
  if (sort) params.set('sort', sort);
  const { data: books, loading, error, retry } = useApi(`/books?${params}`);

  if (loading) {
    return (
      <div className="grid" role="status" aria-label="Loading books">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className="cover skeleton" />)}
      </div>
    );
  }
  if (error) {
    return (
      <div role="alert">
        <p>Couldn’t load the catalog. Check your connection and try again.</p>
        <button onClick={retry}>Try again</button>
      </div>
    );
  }

  return (
    <>
      {books.length === 0 ? (
        <p>{page > 1 ? 'No more books.' : 'No books match. Try another search or genre.'}</p>
      ) : (
        <div className="grid">
          {books.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      )}
      {(page > 1 || books.length === LIMIT) && (
        <nav className="pager" aria-label="Pages">
          <button disabled={page === 1} onClick={() => onPageChange(page - 1)}>Previous</button>
          <span>Page {page}</span>
          <button disabled={books.length < LIMIT} onClick={() => onPageChange(page + 1)}>Next</button>
        </nav>
      )}
    </>
  );
}
