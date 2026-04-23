import { useRef, useEffect, useState } from 'react'

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return inView
}

function FadeIn({ children, delay = 0 }) {
  const ref = useRef()
  const inView = useInView(ref)
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(24px)', transition: `all 0.8s ease ${delay}s` }}>
      {children}
    </div>
  )
}

export default function About() {
  return (
    <main style={{ paddingTop: '80px' }}>
      {/* Hero */}
      <section style={{ position: 'relative', height: '65vh', overflow: 'hidden' }}>
        <img src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=80" alt="About Àdùn" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,16,8,0.55)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>Our Story</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 300, fontStyle: 'italic', color: '#F5F0E8', lineHeight: 1 }}>
            Born from heritage,<br />built for today.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '7rem 2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <FadeIn>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--rust)', marginBottom: '1.2rem' }}>The Beginning</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 300, fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: 1.3 }}>
              A grandmother's kitchen. A chef's obsession.
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.9, marginBottom: '1.2rem' }}>
              Àdùn was born from the memory of grandmother Mama Titi's kitchen in Ibadan — where the smell of freshly ground egusi and palm oil filled the air before sunrise, where jollof rice was an art form passed down in gestures, never words.
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.9 }}>
              Chef Adebayo Okafor trained in Paris, Lyon, and Copenhagen before returning home with a singular mission: to give Nigerian cuisine the fine dining stage it has always deserved.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80" alt="Chef" style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover' }} />
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: 'var(--clay)', padding: '7rem 2.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <FadeIn>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem', textAlign: 'center' }}>What We Believe</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, fontStyle: 'italic', color: 'var(--cream)', textAlign: 'center', marginBottom: '4rem' }}>
              Our Philosophy
            </h2>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem' }}>
            {[
              { title: 'Provenance', body: 'Every ingredient is sourced from Nigerian farmers and producers we know by name. From Plateau State tomatoes to Ondo State palm oil.', icon: '◎' },
              { title: 'Craft', body: 'We blend centuries-old techniques with modern culinary science — respecting tradition while pushing boundaries.', icon: '◈' },
              { title: 'Heritage', body: 'Nigerian cuisine is one of the world\'s great culinary traditions. We are its custodians, its students, and its evangelists.', icon: '◇' },
              { title: 'Experience', body: 'Dining at Àdùn is not just a meal. It is a journey through culture, memory, and flavour — curated from your first sip to your last bite.', icon: '◉' },
            ].map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)', marginBottom: '1rem' }}>{v.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400, color: 'var(--cream)', marginBottom: '0.8rem' }}>{v.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(245,240,232,0.6)', lineHeight: 1.9 }}>{v.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '7rem 2.5rem', maxWidth: '1100px', margin: '0 auto' }}>
        <FadeIn>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--rust)', marginBottom: '0.8rem' }}>The People</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, fontStyle: 'italic', marginBottom: '3.5rem' }}>Meet the Team</h2>
        </FadeIn>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {[
            { name: 'Chef Adebayo Okafor', role: 'Executive Chef & Founder', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80' },
            { name: 'Chidinma Eze', role: 'Head Pastry Chef', img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf0?w=600&q=80' },
            { name: 'Emeka Fashola', role: 'Sommelier & Drinks Director', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80' },
          ].map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.15}>
              <div>
                <img src={p.img} alt={p.name} style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', objectPosition: 'top', marginBottom: '1.2rem' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 400, marginBottom: '0.3rem' }}>{p.name}</h3>
                <p style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>{p.role}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  )
}
