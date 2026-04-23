import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--clay)',
      color: 'var(--cream)',
      padding: '5rem 2.5rem 3rem',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '3rem', paddingBottom: '3rem',
        borderBottom: '0.5px solid rgba(201,168,76,0.25)',
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 400, marginBottom: '1rem', color: 'var(--gold)' }}>
            Àdùn
          </div>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.8, color: 'rgba(245,240,232,0.6)', maxWidth: '260px' }}>
            A celebration of Nigerian culinary heritage, elevated to fine dining.
          </p>
        </div>

        <div>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem' }}>Navigate</p>
          {[['/', 'Home'], ['/menu', 'Menu'], ['/about', 'Our Story'], ['/reservations', 'Reservations']].map(([path, label]) => (
            <div key={path} style={{ marginBottom: '0.7rem' }}>
              <Link to={path} style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.6)', transition: 'color 0.3s' }}>{label}</Link>
            </div>
          ))}
        </div>

        <div>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem' }}>Hours</p>
          {[['Tuesday – Friday', '12:00 – 15:00 · 18:00 – 22:00'], ['Saturday', '12:00 – 23:00'], ['Sunday', '12:00 – 18:00'], ['Monday', 'Closed']].map(([day, time]) => (
            <div key={day} style={{ marginBottom: '0.8rem' }}>
              <p style={{ fontSize: '0.78rem', color: 'rgba(245,240,232,0.9)', marginBottom: '2px' }}>{day}</p>
              <p style={{ fontSize: '0.75rem', color: 'rgba(245,240,232,0.5)' }}>{time}</p>
            </div>
          ))}
        </div>

        <div>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem' }}>Visit</p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.6)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            14 Victoria Island Boulevard<br />Lagos, Nigeria
          </p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.6)' }}>+234 801 234 5678</p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.6)' }}>hello@adunrestaurant.com</p>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px', margin: '2rem auto 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
      }}>
        <p style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.3)', letterSpacing: '0.1em' }}>
          © 2026 Àdùn Restaurant. All rights reserved.
        </p>
        <p style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.3)', fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>
          Sweetness in every bite.
        </p>
      </div>
    </footer>
  )
}
