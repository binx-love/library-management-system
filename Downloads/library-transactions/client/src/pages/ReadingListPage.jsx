import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useToken } from '../auth';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { books, removeBook, clearList } = useReadingList();
  const token = useToken();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function borrow() {
    if (!token) return navigate('/login', { state: { from: '/reading-list' } });
    setBusy(true);
    try {
      await api('/borrow-requests', 'POST', { bookIds: books.map((b) => b.id) });
      clearList();
      setMessage('Request sent. A librarian will review it.');
    } catch (e) {
      setMessage(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1>Reading list</h1>
      {message && <p role="status">{message}</p>}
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
          <button onClick={borrow} disabled={busy}>Request to borrow</button>{' '}
          <button onClick={clearList}>Clear list</button>
        </>
      )}
    </>
  );
}
