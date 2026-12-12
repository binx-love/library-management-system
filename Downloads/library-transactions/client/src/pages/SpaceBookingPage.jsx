import { useState } from 'react';
import { api } from '../api';
import useApi from '../useApi';

const EMPTY = { space: '', date: '', startTime: '', endTime: '' };

export default function SpaceBookingPage() {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const spaces = useApi('/spaces');
  const today = new Date().toLocaleDateString('en-CA'); // local YYYY-MM-DD

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage('');
  };

  async function submit(e) {
    e.preventDefault();
    if (form.endTime <= form.startTime) return setMessage('End time must be after start time.');
    if (new Date(`${form.date}T${form.startTime}`) <= new Date()) {
      return setMessage('Choose a start time in the future.');
    }
    setBusy(true);
    try {
      await api('/bookings', 'POST', {
        spaceId: Number(form.space),
        startTime: new Date(`${form.date}T${form.startTime}`).toISOString(),
        endTime: new Date(`${form.date}T${form.endTime}`).toISOString(),
      });
      setForm(EMPTY);
      setMessage('Space booked.');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h1>Book a space</h1>
      <label>
        Space
        <select name="space" required value={form.space} onChange={change}>
          <option value="">Choose a space</option>
          {spaces.data?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <label>Date<input type="date" name="date" required min={today} value={form.date} onChange={change} /></label>
      <label>Start time<input type="time" name="startTime" required value={form.startTime} onChange={change} /></label>
      <label>End time<input type="time" name="endTime" required value={form.endTime} onChange={change} /></label>
      {spaces.error && <p role="alert">Couldn’t load spaces. <button type="button" onClick={spaces.retry}>Try again</button></p>}
      {message && <p role="status">{message}</p>}
      <button disabled={busy}>Book space</button>
    </form>
  );
}
