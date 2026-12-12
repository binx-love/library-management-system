import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { saveToken } from '../auth';

export default function AuthForm({ title, endpoint, minLength }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        const message = res.status === 429 ? 'Too many attempts. Wait a minute and try again.' : data.message;
        setError([].concat(message).join('. '));
        return;
      }
      saveToken(data.access_token);
      navigate(location.state?.from ?? '/', { replace: true });
    } catch {
      setError('Couldn’t reach the server. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h1>{title}</h1>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required value={form.email} onChange={change} />
      </label>
      <label>
        Password
        <input type="password" name="password" required minLength={minLength}
          autoComplete={minLength ? 'new-password' : 'current-password'}
          value={form.password} onChange={change} />
      </label>
      {error && <p role="alert">{error}</p>}
      <button disabled={busy}>{title}</button>
    </form>
  );
}
