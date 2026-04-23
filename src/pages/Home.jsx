import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const UNSPLASH_FOODS = [
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1600&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1600&q=80',
]

const DISHES = [
  {
    name: 'Suya Tartare',
    desc: 'Hand-cut beef, suya spice dust, yaji vinaigrette, crispy chin-chin',
    price: '₦8,500',
    img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
    tag: 'Signature',
  },
  {
    name: 'Truffle Jollof',
    desc: 'Long grain rice, black truffle, smoked tomato consommé, micro herbs',
    price: '₦12,000',
    img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80',
    tag: 'Chef\'s Pick',
  },
  {
    name: 'Egusi Velouté',
    desc: 'Silken melon seed soup, king prawn, ede cocoyam crisp',
    price: '₦9,800',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80',
    tag: 'New',
  },
  {
    name: 'Boli & Caviar',
    desc: 'Roasted plantain, osetra caviar, coconut cream, pepper jelly',
    price: '₦15,500',
    img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80',
    tag: 'Premium',
  },
]

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref, threshold])
  return inView
}

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef()
  const inView = useInView(ref)
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(30px)',
      transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  )
}

export default function Home() {
  const [heroImg, setHeroImg] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setHeroImg(i => (i + 1) % UNSPLASH_FOODS.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <main>
      {/* HERO */}
      <section style={{ position: 'relative', height: '100svh', overflow: 'hidden' }}>
        {UNSPLASH_FOODS.map((src, i) => (
          <div key={src} style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${src})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: heroImg === i ? 1 : 0,
            transition: 'opacity 1.2s ease',
          }} />
        ))}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(26,16,8,0.45) 0%, rgba(26,16,8,0.2) 50%, rgba(26,16,8,0.7) 100%)',
        }} />
        <div style={{
          position: 'relative', zIndex: 2,
          height: '100%', display: 'flex', flexDirection: 'column',
          justifyContent: 'flex-end', padding: '0 2.5rem 5rem',
          maxWidth: '1200px', margin: '0 auto',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem',
            animation: 'fadeUp 1s ease 0.3s both',
          }}>
            Fine Nigerian Dining · Victoria Island, Lagos
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            fontWeight: 300, lineHeight: 1.0, color: '#F5F0E8',
            marginBottom: '2rem', fontStyle: 'italic',
            animation: 'fadeUp 1s ease 0.5s both',
          }}>
            Where heritage<br />meets luxury.
          </h1>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', animation: 'fadeUp 1s ease 0.7s both' }}>
            <Link to="/menu" style={{
              fontFamily: 'var(--font-body)', fontSize: '0.75rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              background: 'var(--rust)', color: '#fff',
              padding: '14px 32px', transition: 'background 0.3s',
            }}>Explore Menu</Link>
            <Link to="/reservations" style={{
              fontFamily: 'var(--font-body)', fontSize: '0.75rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              border: '1px solid rgba(245,240,232,0.5)', color: '#F5F0E8',
              padding: '14px 32px', transition: 'all 0.3s',
            }}>Reserve a Table</Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '2rem', right: '2.5rem', zIndex: 2,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        }}>
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.5)', writingMode: 'vertical-rl' }}>Scroll</span>
          <div style={{ width: '1px', height: '60px', background: 'rgba(245,240,232,0.3)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, width: '100%', height: '40%', background: 'var(--gold)', animation: 'scrollLine 2s ease-in-out infinite' }} />
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section style={{ background: 'var(--clay)', padding: '5rem 2.5rem', textAlign: 'center' }}>
        <FadeIn>
          <p style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            fontWeight: 300, fontStyle: 'italic', color: 'var(--cream)',
            maxWidth: '700px', margin: '0 auto', lineHeight: 1.6,
          }}>
            "Àdùn — the Yoruba word for sweetness — is our promise. Every dish tells a story of fire, time, and love."
          </p>
          <div style={{ width: '40px', height: '1px', background: 'var(--gold)', margin: '2rem auto 0' }} />
        </FadeIn>
      </section>

      {/* SIGNATURE DISHES */}
      <section style={{ padding: '7rem 2.5rem', maxWidth: '1200px', margin: '0 auto' }}>
        <FadeIn>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--rust)', marginBottom: '0.8rem' }}>The Kitchen</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, fontStyle: 'italic' }}>Signature Dishes</h2>
            </div>
            <Link to="/menu" style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', borderBottom: '1px solid var(--muted)', paddingBottom: '2px' }}>
              Full Menu →
            </Link>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5px', background: 'var(--cream)' }}>
          {DISHES.map((dish, i) => (
            <FadeIn key={dish.name} delay={i * 0.1}>
              <div style={{ background: 'var(--warm-white)', overflow: 'hidden', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.querySelector('img').style.transform = 'scale(1.06)'}
                onMouseLeave={e => e.currentTarget.querySelector('img').style.transform = 'scale(1)'}
              >
                <div style={{ overflow: 'hidden', aspectRatio: '4/3' }}>
                  <img src={dish.img} alt={dish.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }} />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--rust)' }}>{dish.tag}</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--muted)' }}>{dish.price}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 400, marginBottom: '0.5rem' }}>{dish.name}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.7 }}>{dish.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FULL WIDTH IMAGE BREAK */}
      <section style={{ position: 'relative', height: '70vh', overflow: 'hidden' }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
          alt="Restaurant interior"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(26,16,8,0.55)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: '1.5rem', textAlign: 'center', padding: '2rem',
        }}>
          <FadeIn>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>The Experience</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 300, fontStyle: 'italic', color: '#F5F0E8', lineHeight: 1.1 }}>
              Not just a meal.<br />A memory.
            </h2>
            <Link to="/reservations" style={{
              display: 'inline-block', marginTop: '2rem',
              fontFamily: 'var(--font-body)', fontSize: '0.72rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              border: '1px solid rgba(245,240,232,0.6)', color: '#F5F0E8',
              padding: '14px 36px', transition: 'all 0.3s',
            }}>Book Your Table</Link>
          </FadeIn>
        </div>
      </section>

      {/* DRINKS SECTION */}
      <section style={{ padding: '7rem 2.5rem', background: 'var(--cream)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <FadeIn>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--rust)', marginBottom: '0.8rem' }}>Non-Alcoholic</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, fontStyle: 'italic', marginBottom: '3.5rem' }}>
              Bespoke Drinks
            </h2>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[
              { name: 'Zobo Cardinal', note: 'Hibiscus · Ginger · Star Anise', color: '#8B1A1A', img: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80' },
              { name: 'Chapman Royale', note: 'Citrus · Grenadine · Soda', color: '#C44B2F', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80' },
              { name: 'Kunu Blanc', note: 'Millet · Tiger Nut · Vanilla', color: '#D4A853', img: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80' },
              { name: 'Moringa Elevation', note: 'Moringa · Lime · Mint', color: '#3A6B35', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80' },
              { name: 'Tamarind Storm', note: 'Tamarind · Ginger Beer · Pepper', color: '#5B2C6F', img: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=600&q=80' },
            ].map((drink, i) => (
              <FadeIn key={drink.name} delay={i * 0.08}>
                <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', borderRadius: '2px' }}
                  onMouseEnter={e => { e.currentTarget.querySelector('.overlay').style.opacity = 1 }}
                  onMouseLeave={e => { e.currentTarget.querySelector('.overlay').style.opacity = 0 }}
                >
                  <img src={drink.img} alt={drink.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${drink.color}ee 0%, ${drink.color}44 60%, transparent 100%)` }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.2rem' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#fff', fontWeight: 400, marginBottom: '4px' }}>{drink.name}</p>
                    <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.05em' }}>{drink.note}</p>
                  </div>
                  <div className="overlay" style={{ position: 'absolute', inset: 0, background: `${drink.color}cc`, opacity: 0, transition: 'opacity 0.4s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontStyle: 'italic', color: '#fff' }}>₦3,500</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION CTA */}
      <section style={{ padding: '7rem 2.5rem', textAlign: 'center', background: 'var(--warm-white)' }}>
        <FadeIn>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.2rem' }}>Tuesday – Sunday</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, fontStyle: 'italic', marginBottom: '1.5rem' }}>
            Join us for dinner.
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', maxWidth: '440px', margin: '0 auto 2.5rem', lineHeight: 1.8 }}>
            Reserve your table at Àdùn and experience the finest Nigerian cuisine in the heart of Victoria Island.
          </p>
          <Link to="/reservations" style={{
            fontFamily: 'var(--font-body)', fontSize: '0.75rem',
            letterSpacing: '0.18em', textTransform: 'uppercase',
            background: 'var(--clay)', color: 'var(--cream)',
            padding: '16px 40px', display: 'inline-block',
            transition: 'background 0.3s',
          }}>Make a Reservation</Link>
        </FadeIn>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </main>
  )
}
