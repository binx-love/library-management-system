import { createContext, useContext, useEffect, useReducer } from 'react';
import { useToken, userIdFrom } from '../auth';

const GUEST = 'readingList:guest';
const ReadingListContext = createContext(null);

function read(key) {
  try {
    const books = JSON.parse(localStorage.getItem(key));
    return Array.isArray(books) ? books : [];
  } catch {
    return [];
  }
}

// Loading an account's list also moves any guest books into it.
function load(key) {
  if (key === GUEST) return read(GUEST);
  const merged = new Map([...read(key), ...read(GUEST)].map((b) => [b.id, b]));
  const books = [...merged.values()];
  localStorage.setItem(key, JSON.stringify(books));
  localStorage.removeItem(GUEST);
  return books;
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      return state.books.some((b) => b.id === action.book.id)
        ? state
        : { ...state, books: [...state.books, action.book] };
    case 'REMOVE_BOOK':
      return { ...state, books: state.books.filter((b) => b.id !== action.id) };
    case 'CLEAR_LIST':
      return { ...state, books: [] };
    case 'LOAD':
      return { key: action.key, books: action.books };
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const token = useToken();
  const key = token ? `readingList:${userIdFrom(token)}` : GUEST;
  const [state, dispatch] = useReducer(reducer, key, (k) => ({ key: k, books: load(k) }));

  useEffect(() => {
    if (state.key !== key) dispatch({ type: 'LOAD', key, books: load(key) });
  }, [key, state.key]);

  useEffect(() => {
    localStorage.setItem(state.key, JSON.stringify(state.books));
  }, [state]);

  const value = {
    books: state.books,
    addBook: ({ id, title, author }) => dispatch({ type: 'ADD_BOOK', book: { id, title, author } }),
    removeBook: (id) => dispatch({ type: 'REMOVE_BOOK', id }),
    clearList: () => dispatch({ type: 'CLEAR_LIST' }),
  };

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>;
}

export const useReadingList = () => useContext(ReadingListContext);
