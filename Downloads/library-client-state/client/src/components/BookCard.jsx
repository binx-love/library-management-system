import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className={`cover cloth-${book.genreId % 4}`}>
      <h2>{book.title}</h2>
      <p>{book.author}</p>
    </Link>
  );
}
