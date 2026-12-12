import { useState } from 'react';

// Placeholder spaces: the API has no spaces endpoint yet.
const SPACES = ['Study room A', 'Study room B', 'Meeting room', 'Quiet pod'];
const EMPTY = { space: '', date: '', startTime: '', endTime: '' };

export default function SpaceBookingPage() {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const today = new Date().toLocaleDateString('en-CA'); // local YYYY-MM-DD

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage('');
  };

  function submit(e) {
    e.preventDefault();
    if (form.endTime <= form.startTime) return setMessage('End time must be after start time.');
    if (new Date(`${form.date}T${form.startTime}`) <= new Date()) {
      return setMessage('Choose a start time in the future.');
    }
    setMessage('These details are valid, but nothing has been booked: online booking isn’t connected yet.');
  }

  return (
    <form className="form" onSubmit={submit}>
      <h1>Book a space</h1>
      <label>
        Space
        <select name="space" required value={form.space} onChange={change}>
          <option value="">Choose a space</option>
          {SPACES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Date<input type="date" name="date" required min={today} value={form.date} onChange={change} /></label>
      <label>Start time<input type="time" name="startTime" required value={form.startTime} onChange={change} /></label>
      <label>End time<input type="time" name="endTime" required value={form.endTime} onChange={change} /></label>
      {message && <p role="status">{message}</p>}
      <button>Check booking</button>
    </form>
  );
}
