import { useSyncExternalStore } from 'react';

const KEY = 'token';
const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn());

export function userIdFrom(token) {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const { sub, exp } = JSON.parse(atob(part));
    return exp * 1000 > Date.now() ? sub : null;
  } catch {
    return null;
  }
}

// Only used to show or hide UI; the API enforces the role.
export function roleFrom(token) {
  try {
    return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role;
  } catch {
    return null;
  }
}

// An expired or malformed token counts as logged out.
function getToken() {
  const token = localStorage.getItem(KEY);
  return token && userIdFrom(token) !== null ? token : null;
}

export function saveToken(token) {
  localStorage.setItem(KEY, token);
  notify();
}

export function logout() {
  localStorage.removeItem(KEY);
  notify();
}

function subscribe(fn) {
  listeners.add(fn);
  window.addEventListener('storage', fn); // changes from other tabs
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', fn);
  };
}

export const useToken = () => useSyncExternalStore(subscribe, getToken);
