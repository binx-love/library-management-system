import { Link, useParams } from 'react-router-dom';
import useApi from '../useApi';

export default function BookDetail() {
  const { id } = useParams();
  const { data: book, loading, error, retry } = useApi(`/books/${encodeURIComponent(id)}`);
  const missing = error?.status === 404 || error?.status === 400;

  return (
    <>
      <p><Link to="/">Back to catalog</Link></p>
      {loading && (
        <div className="detail" role="status" aria-label="Loading book">
          <div className="cover skeleton" />
          <div className="skeleton lines" />
        </div>
      )}
      {missing && <p role="alert">That book isn’t in the catalog.</p>}
      {error && !missing && (
        <div role="alert">
          <p>Couldn’t load this book.</p>
          <button onClick={retry}>Try again</button>
        </div>
      )}
      {book && (
        <article className="detail">
          <div className={`cover cloth-${book.genreId % 4}`} aria-hidden="true">
            <h2>{book.title}</h2>
            <p>{book.author}</p>
          </div>
          <div>
            <h1>{book.title}</h1>
            <dl>
              <dt>Author</dt><dd>{book.author}</dd>
              <dt>Genre</dt><dd>{book.genre?.name ?? 'Not listed'}</dd>
              <dt>ISBN</dt><dd>{book.isbn}</dd>
              <dt>Copies owned</dt><dd>{book.totalCopies}</dd>
            </dl>
          </div>
        </article>
      )}
    </>
  );
}
