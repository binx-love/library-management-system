import { useState } from 'react';
import { api } from '../api';
import { roleFrom, useToken } from '../auth';
import useApi from '../useApi';

const when = (d) => (d ? new Date(d).toLocaleString() : '-');

function Section({ title, result, headings, row }) {
  const { data, loading, error, retry } = result;
  return (
    <section>
      <h2>{title}</h2>
      {loading && <p role="status">Loading…</p>}
      {error && <p role="alert">{error.message} <button onClick={retry}>Try again</button></p>}
      {data?.length === 0 && <p>Nothing here yet.</p>}
      {data?.length > 0 && (
        <div className="scroll">
          <table>
            <thead><tr>{headings.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{data.map(row)}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Admin() {
  const requests = useApi('/borrow-requests');
  const bookings = useApi('/bookings');
  const [error, setError] = useState('');

  async function setStatus(id, status) {
    setError('');
    try {
      await api(`/borrow-requests/${id}`, 'PATCH', { status });
      requests.retry();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <h1>Library admin</h1>
      {error && <p role="alert">{error}</p>}
      <Section title="Borrow requests" result={requests}
        headings={['Book', 'Member', 'Status', 'Due', 'Fine', 'Actions']}
        row={(r) => (
          <tr key={r.id}>
            <td>{r.book.title}</td><td>{r.user.email}</td><td>{r.status}</td>
            <td>{when(r.dueDate)}</td><td>{Number(r.fineAmount)}</td>
            <td>
              {r.status === 'PENDING' && (
                <>
                  <button onClick={() => setStatus(r.id, 'APPROVED')}>Approve</button>{' '}
                  <button onClick={() => setStatus(r.id, 'REJECTED')}>Reject</button>
                </>
              )}
              {r.status === 'APPROVED' && <button onClick={() => setStatus(r.id, 'RETURNED')}>Mark returned</button>}
            </td>
          </tr>
        )} />
      <Section title="Bookings" result={bookings}
        headings={['Space', 'Member', 'Starts', 'Ends', 'Status']}
        row={(b) => (
          <tr key={b.id}>
            <td>{b.space.name}</td><td>{b.user.email}</td>
            <td>{when(b.startTime)}</td><td>{when(b.endTime)}</td><td>{b.status}</td>
          </tr>
        )} />
    </>
  );
}

export default function AdminPage() {
  const token = useToken();
  return roleFrom(token) === 'LIBRARIAN' ? <Admin /> : <p>This page is for librarians.</p>;
}
