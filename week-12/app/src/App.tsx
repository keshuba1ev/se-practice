import { useState } from 'react';
import { checkCampusAvailability, CONTRACT_BOOKINGS, ROOM_LABEL, type AvailabilityOutput } from './campusAvailability';
import './campus.css';

export default function App() {
  const [start, setStart] = useState('11:30');
  const [duration, setDuration] = useState('60');
  const [blocked, setBlocked] = useState('no');
  const [now, setNow] = useState('09:00');
  const [result, setResult] = useState<AvailabilityOutput | null>(null);
  function change(update: () => void) { update(); setResult(null); }
  return <main className="campus">
    <header><p className="eyebrow">SMART CAMPUS · CONTRACT 12</p><h1>Check a room.<br />Keep your plans clear.</h1><p>One fictional room. A deterministic decision. No booking is created.</p></header>
    <section className="room-panel" aria-label="Room and bookings"><div><span className="pill">FICTIONAL DATA</span><h2>{ROOM_LABEL}</h2><p>Existing bookings stay unchanged.</p></div><ul data-testid="bookings">{CONTRACT_BOOKINGS.map(b => <li key={b.id}><strong>{b.id}</strong><span>{clock(b.start)} — {clock(b.end)}</span></li>)}</ul></section>
    <div className="workspace"><form onSubmit={e => { e.preventDefault(); setResult(checkCampusAvailability({ start, durationMinutes: duration, roomBlocked: blocked, now })); }} noValidate>
      <h2>Your interval</h2><p className="muted">Times use a single day, in HH:MM format.</p>
      <div className="fields"><label htmlFor="start">Start time<input id="start" value={start} maxLength={80} placeholder="11:30" onChange={e => change(() => setStart(e.target.value))} /></label>
      <label htmlFor="duration">Duration (minutes)<input id="duration" value={duration} inputMode="numeric" maxLength={80} onChange={e => change(() => setDuration(e.target.value))} /></label>
      <label htmlFor="now">Current time<input id="now" value={now} maxLength={80} onChange={e => change(() => setNow(e.target.value))} /></label>
      <label htmlFor="blocked">Room blocked<select aria-label="Room blocked" id="blocked" value={blocked} onChange={e => change(() => setBlocked(e.target.value))}><option value="no">no</option><option value="yes">yes</option></select></label></div>
      <button type="submit">Check availability <span aria-hidden="true">→</span></button>
      <p className="muted">Maximum 120 minutes. Touching an endpoint is allowed.</p>
    </form>
    <section className={'decision '+(result ? (result.isAvailable ? 'available' : 'unavailable') : '')} aria-live="polite" aria-atomic="true"><p className="eyebrow">DETERMINISTIC RESULT</p><h2>{result ? (result.isAvailable ? 'Available' : 'Unavailable') : 'Ready when you are'}</h2>{result ? <><dl><dt>isAvailable</dt><dd data-testid="isAvailable">{String(result.isAvailable)}</dd><dt>reasonCode</dt><dd data-testid="reasonCode">{result.reasonCode}</dd></dl><p data-testid="message">{result.message}</p></> : <p>Enter an interval and check the room. The rules decide; no model or remote service is called.</p>}</section></div>
    <footer>Local checker · no login, writes or external connectors · same contract as the spreadsheet build</footer>
  </main>;
}
function clock(minutes: number) { return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`; }
