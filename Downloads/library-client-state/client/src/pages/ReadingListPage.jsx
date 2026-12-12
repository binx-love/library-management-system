import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { books, removeBook, clearList } = useReadingList();

  return (
    <>
      <h1>Reading list</h1>
      {books.length === 0 ? (
        <p>Your list is empty. <Link to="/">Find a book to add.</Link></p>
      ) : (
        <>
          <ul>
            {books.map((book) => (
              <li key={book.id}>
                <Link to={`/books/${book.id}`}>{book.title}</Link> by {book.author}{' '}
                <button onClick={() => removeBook(book.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <button onClick={clearList}>Clear list</button>
        </>
      )}
    </>
  );
}
