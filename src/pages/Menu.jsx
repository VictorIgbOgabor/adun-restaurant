import { useState, useRef, useEffect } from 'react'

const MENU = {
  starters: [
    { name: 'Suya Tartare', desc: 'Hand-cut beef, suya spice dust, yaji vinaigrette, crispy chin-chin', price: '₦8,500', tag: 'Signature' },
    { name: 'Moi Moi Royale', desc: 'Steamed bean custard, smoked prawn, tomato coulis, micro cress', price: '₦6,200', tag: '' },
    { name: 'Boli & Caviar', desc: 'Roasted plantain, osetra caviar, coconut cream, pepper jelly', price: '₦15,500', tag: 'Premium' },
    { name: 'Akara Cloud', desc: 'Airy bean fritter, scotch bonnet aioli, garden herbs', price: '₦5,800', tag: '' },
  ],
  mains: [
    { name: 'Truffle Jollof', desc: 'Long grain rice, black truffle, smoked tomato consommé, micro herbs', price: '₦12,000', tag: "Chef's Pick" },
    { name: 'Egusi Velouté', desc: 'Silken melon seed soup, king prawn, ede cocoyam crisp', price: '₦9,800', tag: 'New' },
    { name: 'Oha Bisque', desc: 'Velvet oha leaf soup, goat meat confit, cocoyam thickener', price: '₦11,200', tag: '' },
    { name: 'Ofada Risotto', desc: 'Heritage ofada rice, ayamase sauce, assorted offal, crispy shallots', price: '₦10,500', tag: 'Signature' },
    { name: 'Catfish en Croûte', desc: 'Whole catfish wrapped in ogiri pastry, pepper sauce, ugba slaw', price: '₦13,800', tag: '' },
    { name: 'Isi Ewu Terrine', desc: 'Goat head terrine, utazi gel, palm wine reduction', price: '₦14,500', tag: 'Premium' },
  ],
  desserts: [
    { name: 'Puff-Puff Soufflé', desc: 'Warm fried dough soufflé, coconut ice cream, caramel palm oil', price: '₦5,500', tag: '' },
    { name: 'Chin-Chin Mille-Feuille', desc: 'Layered pastry, groundnut cream, baobab curd', price: '₦6,000', tag: 'Signature' },
    { name: 'Zobo Panna Cotta', desc: 'Hibiscus cream, ginger gel, tamarind caramel', price: '₦5,200', tag: '' },
  ],
  drinks: [
    { name: 'Zobo Cardinal', desc: 'Hibiscus, ginger, star anise, cardamom', price: '₦3,500', tag: '' },
    { name: 'Chapman Royale', desc: 'Citrus blend, grenadine, artisanal soda', price: '₦3,200', tag: '' },
    { name: 'Kunu Blanc', desc: 'Fermented millet, tiger nut, vanilla, nutmeg', price: '₦3,000', tag: '' },
    { name: 'Moringa Elevation', desc: 'Cold-pressed moringa, fresh lime, garden mint', price: '₦3,500', tag: 'Healthy' },
    { name: 'Tamarind Storm', desc: 'Tamarind concentrate, ginger beer, Cameroon pepper', price: '₦3,800', tag: '' },
  ],
}

const TABS = [
  { key: 'starters', label: 'Starters' },
  { key: 'mains', label: 'Mains' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'drinks', label: 'Drinks' },
]

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return inView
}

function MenuItem({ item, i }) {
  const ref = useRef()
  const inView = useInView(ref)
  return (
    <div ref={ref} style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      padding: '1.8rem 0', borderBottom: '0.5px solid rgba(138,117,96,0.2)',
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.6s ease ${i * 0.08}s`, gap: '2rem',
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.4rem' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400 }}>{item.name}</h3>
          {item.tag && (
            <span style={{ fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--rust)', border: '0.5px solid var(--rust)', padding: '2px 8px' }}>
              {item.tag}
            </span>
          )}
        </div>
        <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.7 }}>{item.desc}</p>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--clay)', flexShrink: 0 }}>{item.price}</div>
    </div>
  )
}

export default function Menu() {
  const [active, setActive] = useState('starters')

  return (
    <main style={{ paddingTop: '80px' }}>
      {/* Hero */}
      <section style={{ position: 'relative', height: '55vh', overflow: 'hidden' }}>
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80"
          alt="Menu"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,16,8,0.6)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>Àdùn Kitchen</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 300, fontStyle: 'italic', color: '#F5F0E8' }}>
            Our Menu
          </h1>
        </div>
      </section>

      {/* Menu note */}
      <div style={{ background: 'var(--clay)', padding: '2rem', textAlign: 'center' }}>
        <p style={{ fontSize: '0.82rem', color: 'rgba(245,240,232,0.6)', fontStyle: 'italic', fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
          All dishes are crafted fresh daily. Menu changes seasonally.
        </p>
      </div>

      {/* Tabs */}
      <div style={{ position: 'sticky', top: '64px', zIndex: 50, background: 'var(--warm-white)', borderBottom: '0.5px solid rgba(138,117,96,0.2)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', padding: '0 2.5rem' }}>
          {TABS.map(tab => (
            <button key={tab.key} onClick={() => setActive(tab.key)} style={{
              fontFamily: 'var(--font-body)', fontSize: '0.72rem', letterSpacing: '0.18em',
              textTransform: 'uppercase', padding: '1.2rem 1.5rem',
              color: active === tab.key ? 'var(--rust)' : 'var(--muted)',
              borderBottom: active === tab.key ? '2px solid var(--rust)' : '2px solid transparent',
              transition: 'all 0.3s', background: 'none', border: 'none', borderBottom: active === tab.key ? '2px solid var(--rust)' : '2px solid transparent',
              cursor: 'pointer',
            }}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Items */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2.5rem 6rem' }}>
        <div key={active}>
          {MENU[active].map((item, i) => (
            <MenuItem key={item.name} item={item} i={i} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ background: 'var(--cream)', padding: '5rem 2.5rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontStyle: 'italic', fontWeight: 300, marginBottom: '1rem' }}>
          Ready to dine?
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '2rem' }}>Secure your table for an unforgettable evening.</p>
        <a href="/reservations" style={{
          fontFamily: 'var(--font-body)', fontSize: '0.72rem', letterSpacing: '0.18em',
          textTransform: 'uppercase', background: 'var(--rust)', color: '#fff',
          padding: '14px 36px', display: 'inline-block',
        }}>Reserve a Table</a>
      </section>
    </main>
  )
}
