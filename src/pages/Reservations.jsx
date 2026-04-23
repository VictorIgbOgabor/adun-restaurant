import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Reservations() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const times = ['12:00', '12:30', '13:00', '13:30', '14:00', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.date || !form.time) {
      alert('Please fill in all required fields.')
      return
    }
    setStatus('loading')
    try {
      await addDoc(collection(db, 'reservations'), { ...form, createdAt: serverTimestamp() })
      setStatus('success')
      setForm({ name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' })
    } catch (e) {
      console.error(e)
      setStatus('error')
    }
  }

  const inputStyle = {
    width: '100%', padding: '14px 0', background: 'transparent',
    border: 'none', borderBottom: '0.5px solid rgba(138,117,96,0.4)',
    fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--clay)',
    outline: 'none', transition: 'border-color 0.3s',
  }

  const labelStyle = {
    fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase',
    color: 'var(--muted)', display: 'block', marginBottom: '0.3rem',
  }

  return (
    <main style={{ paddingTop: '80px' }}>
      {/* Hero */}
      <section style={{ position: 'relative', height: '45vh', overflow: 'hidden' }}>
        <img src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1600&q=80" alt="Reservations" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,16,8,0.65)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>Book a Table</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 300, fontStyle: 'italic', color: '#F5F0E8' }}>
            Reservations
          </h1>
        </div>
      </section>

      {/* Form */}
      <section style={{ maxWidth: '760px', margin: '0 auto', padding: '6rem 2.5rem' }}>
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', fontSize: '1.5rem' }}>✓</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontStyle: 'italic', fontWeight: 300, marginBottom: '1rem' }}>
              We look forward to seeing you.
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              Your reservation has been received. We'll confirm via email within 2 hours.
            </p>
            <button onClick={() => setStatus('idle')} style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--rust)', borderBottom: '1px solid var(--rust)', paddingBottom: '2px', background: 'none', border: 'none', borderBottom: '1px solid var(--rust)', cursor: 'pointer' }}>
              Make Another Reservation
            </button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontStyle: 'italic', fontWeight: 300, marginBottom: '0.8rem' }}>
                Reserve Your Table
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.8 }}>
                For parties of 8 or more, please call us directly on +234 801 234 5678.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 3rem' }}>
              <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" style={inputStyle} />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" style={inputStyle} />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Phone Number</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="+234 ..." style={inputStyle} />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Number of Guests *</label>
                <select name="guests" value={form.guests} onChange={handleChange} style={{ ...inputStyle, cursor: 'pointer' }}>
                  {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Date *</label>
                <input name="date" type="date" value={form.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} style={inputStyle} />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={labelStyle}>Preferred Time *</label>
                <select name="time" value={form.time} onChange={handleChange} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="">Select a time</option>
                  {times.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '3rem' }}>
              <label style={labelStyle}>Special Requests</label>
              <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Dietary requirements, special occasions, seating preferences..." rows={3} style={{ ...inputStyle, resize: 'vertical', borderBottom: 'none', border: '0.5px solid rgba(138,117,96,0.4)', padding: '14px' }} />
            </div>

            <button
              onClick={handleSubmit}
              disabled={status === 'loading'}
              style={{
                fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.18em',
                textTransform: 'uppercase', background: status === 'loading' ? 'var(--muted)' : 'var(--clay)',
                color: 'var(--cream)', padding: '16px 48px', border: 'none',
                cursor: status === 'loading' ? 'wait' : 'pointer', transition: 'background 0.3s',
              }}
            >
              {status === 'loading' ? 'Sending...' : 'Confirm Reservation'}
            </button>

            {status === 'error' && (
              <p style={{ color: 'var(--rust)', fontSize: '0.82rem', marginTop: '1rem' }}>
                Something went wrong. Please try again or call us directly.
              </p>
            )}
          </>
        )}
      </section>

      {/* Info strip */}
      <section style={{ background: 'var(--clay)', padding: '4rem 2.5rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
          {[
            { title: 'Location', lines: ['14 Victoria Island Blvd', 'Lagos, Nigeria'] },
            { title: 'Opening Hours', lines: ['Tue–Fri: 12:00–22:00', 'Sat: 12:00–23:00', 'Sun: 12:00–18:00'] },
            { title: 'Contact', lines: ['+234 801 234 5678', 'hello@adunrestaurant.com'] },
          ].map(info => (
            <div key={info.title}>
              <p style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>{info.title}</p>
              {info.lines.map(l => <p key={l} style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.65)', lineHeight: 2 }}>{l}</p>)}
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
