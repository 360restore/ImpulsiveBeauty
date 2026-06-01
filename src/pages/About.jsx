import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './About.css'

const VALUES = [
  {
    icon: '✦',
    title: 'Precision',
    desc: 'Every stroke is intentional. I measure, map, and perfect before touching skin.',
  },
  {
    icon: '♡',
    title: 'Care',
    desc: 'Your comfort and safety are paramount — I use only premium, safe pigments.',
  },
  {
    icon: '◈',
    title: 'Natural Results',
    desc: 'My philosophy: enhance what you have, never overpower it.',
  },
  {
    icon: '✿',
    title: 'Education',
    desc: 'I believe in continuous learning — for myself and for the students I mentor.',
  },
]

export default function About() {
  const s1 = useScrollReveal()
  const s2 = useScrollReveal()
  const s3 = useScrollReveal()
  const s4 = useScrollReveal()
  const s5 = useScrollReveal()

  return (
    <div className="page-wrap">

      {/* ── Page Hero ── */}
      <section className="about-hero">
        <div className="about-hero__bg" />
        <div className="about-hero__overlay" />
        <div className="about-hero__content container">
          <span className="section-label" style={{ color: 'var(--pink-light)' }}>About</span>
          <h1 style={{ color: 'var(--white)' }}>The Artist<br /><em style={{ color: 'var(--pink-light)' }}>Behind the Art</em></h1>
        </div>
      </section>

      {/* ── Bio Section ── */}
      <section className="section about-bio" ref={s1}>
        <div className="about-bio__inner container">
          <div className="about-bio__image reveal-left">
            <div className="about-bio__frame">
              <img src="/images/me.webp" alt="Impulsive Beauty Artist" />
            </div>
            <div className="about-bio__social-badge">
              <a
                href="https://www.facebook.com/Impulsivebeauty"
                target="_blank"
                rel="noreferrer"
                className="about-social-link"
              >
                <svg viewBox="0 0 24 24" fill="#1877F2" width="22" height="22">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span style={{ color: '#1877F2', fontWeight: 600 }}>Impulsive Beauty</span>
                <em>Follow on Facebook</em>
              </a>
            </div>
          </div>
          <div className="about-bio__text reveal-right">
            <span className="section-label">My Story</span>
            <h2 className="section-title">
              Passion-Driven,<br /><em>Detail-Obsessed</em>
            </h2>
            <div className="divider" />
            <p className="section-sub">
              My journey into permanent makeup began with a simple belief: every person
              deserves to wake up feeling beautiful, confident, and ready to take on the world —
              without spending hours in front of the mirror.
            </p>
            <p className="section-sub" style={{ marginTop: '1rem' }}>
              As a certified PMU artist, I have dedicated years to mastering the art and
              science of permanent cosmetics. I specialize in brow techniques including
              microblading, nano strokes, ombré shading, and micro shading, as well as
              lip blush, permanent eyeliner, and lash extensions.
            </p>
            <p className="section-sub" style={{ marginTop: '1rem' }}>
              Every client who walks through my studio doors receives a personalized
              consultation, precision mapping, and a treatment plan tailored specifically
              to their features, skin type, and lifestyle.
            </p>
            <div className="about-bio__credentials">
              <div className="credential">
                <strong>500+</strong>
                <span>Clients Served</span>
              </div>
              <div className="credential">
                <strong>5+ yrs</strong>
                <span>Experience</span>
              </div>
              <div className="credential">
                <strong>50+</strong>
                <span>Students Trained</span>
              </div>
            </div>
            <Link to="/booking" className="btn btn-primary" style={{ marginTop: '2rem' }}>
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* ── What I Do ── */}
      <section className="section what-i-do" ref={s2}>
        <div className="container">
          <div className="section-header center">
            <span className="section-label reveal d1">Expertise</span>
            <h2 className="section-title reveal d2">What <em>I Do</em></h2>
            <div className="divider center reveal d3" />
            <p className="section-sub reveal d4">
              A full suite of luxury permanent makeup and lash services — each one
              mastered through years of training and thousands of hours of practice.
            </p>
          </div>
          <div className="what-i-do__image reveal">
            <img src="/images/What_I_Do.jpg" alt="Impulsive Beauty services overview" />
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section values-sec" ref={s3}>
        <div className="container">
          <div className="section-header center">
            <span className="section-label reveal d1">Philosophy</span>
            <h2 className="section-title reveal d2">What <em>Guides</em> Me</h2>
            <div className="divider center reveal d3" />
          </div>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div key={v.title} className={`value-card reveal d${i + 1}`}>
                <div className="value-card__icon">{v.icon}</div>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Studio Tour ── */}
      <section className="section studio-tour" ref={s4}>
        <div className="container">
          <div className="section-header">
            <span className="section-label reveal d1">The Space</span>
            <h2 className="section-title reveal d2">Our <em>Studio</em></h2>
            <div className="divider reveal d3" />
            <p className="section-sub reveal d4">
              A serene, beautifully appointed studio designed to put you at ease from the
              moment you walk in. Hygiene, comfort, and luxury — in every detail.
            </p>
          </div>
          <div className="studio-tour__grid">
            <div className="studio-tour__main img-zoom reveal-left">
              <img src="/images/room_with_chairs.webp" alt="Treatment suite" loading="lazy" />
            </div>
            <div className="studio-tour__side">
              <div className="img-zoom reveal d2">
                <img src="/images/room_waiting.webp" alt="Waiting lounge" loading="lazy" />
              </div>
              <div className="img-zoom reveal d3">
                <img src="/images/room_sink.webp" alt="Prep station" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta" ref={s5}>
        <div className="container about-cta__inner reveal">
          <div>
            <span className="section-label" style={{ color: 'var(--pink-light)' }}>Ready?</span>
            <h2 style={{ color: 'var(--white)' }}>
              Let's Create Something <em style={{ color: 'var(--pink-light)' }}>Beautiful</em>
            </h2>
            <p style={{ color: 'rgba(255,255,255,.7)', marginTop: '.5rem' }}>
              Book a consultation or browse the services to find your perfect treatment.
            </p>
          </div>
          <div className="about-cta__btns">
            <Link to="/booking" className="btn btn-primary">Book Now</Link>
            <Link to="/services" className="btn btn-outline">View Services</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
