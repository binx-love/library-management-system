import { NavLink } from 'react-router-dom';
import { logout, roleFrom, useToken } from '../auth';
import { useReadingList } from '../context/ReadingListContext';

export default function Navbar() {
  const token = useToken();
  const { books } = useReadingList();

  return (
    <nav className="navbar">
      <NavLink to="/" end>Catalog</NavLink>
      <NavLink to="/reading-list">Reading list ({books.length})</NavLink>
      <NavLink to="/book-space">Book a space</NavLink>
      {roleFrom(token) === 'LIBRARIAN' && <NavLink to="/admin">Admin</NavLink>}
      {token ? (
        <button onClick={logout}>Log out</button>
      ) : (
        <>
          <NavLink to="/login">Log in</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}
    </nav>
  );
}
