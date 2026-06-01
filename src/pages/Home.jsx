import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { services } from '../data/services'
import './Home.css'

const BEFORE_AFTERS = [
  '/images/beforeafter1.webp',
  '/images/beforeafter3.webp',
  '/images/beforeafter7.webp',
  '/images/beforeafter9.webp',
]

export default function Home() {
  const s1 = useScrollReveal()
  const s2 = useScrollReveal()
  const s3 = useScrollReveal()
  const s4 = useScrollReveal()
  const s5 = useScrollReveal()
  const s6 = useScrollReveal()

  return (
    <div className="home">

      {/* ──────────── HERO ──────────── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__overlay" />
        <div className="hero__particles">
          {[...Array(6)].map((_, i) => <span key={i} className={`hero__particle p${i + 1}`} />)}
        </div>
        <div className="hero__content container">
          <p className="hero__eyebrow">Luxury Permanent Makeup Studio</p>
          <h1 className="hero__title">
            Where Beauty<br />
            <em>Becomes Art</em>
          </h1>
          <p className="hero__desc">
            Wake up flawless. Expert permanent makeup crafted with precision,
            care, and an eye for natural beauty.
          </p>
          <div className="hero__actions">
            <Link to="/booking" className="btn btn-primary">Book Your Appointment</Link>
            <Link to="/services" className="btn btn-outline">Explore Services</Link>
          </div>
        </div>
        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <strong>500+</strong>
            <span>Happy Clients</span>
          </div>
          <div className="hero__stat-sep" />
          <div className="hero__stat">
            <strong>8+</strong>
            <span>Services</span>
          </div>
          <div className="hero__stat-sep" />
          <div className="hero__stat">
            <strong>5★</strong>
            <span>Rated Studio</span>
          </div>
        </div>
      </section>

      {/* ──────────── SERVICES ──────────── */}
      <section className="section services-sec dots-bg" ref={s1}>
        <div className="container">
          <div className="section-header center">
            <span className="section-label reveal d1">Our Artistry</span>
            <h2 className="section-title reveal d2">
              Signature <em>Services</em>
            </h2>
            <div className="divider center reveal d3" />
            <p className="section-sub reveal d4">
              Every treatment is tailored to your unique features — delivering
              results that look natural, last beautifully, and feel like you.
            </p>
          </div>

          {/* What_I_Do image with 4×2 clickable overlay per service square */}
          <div className="wid-wrap reveal">
            <img
              src="/images/What_I_Do.jpg"
              alt="Impulsive Beauty — all services"
              className="wid-img"
            />
            <div className="wid-grid">
              {services.map((svc) => (
                <Link
                  key={svc.id}
                  to={`/services#${svc.id}`}
                  className="wid-cell"
                  aria-label={svc.name}
                >
                  <span className="wid-btn">
                    {svc.name} →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="center-cta reveal">
            <Link to="/services" className="btn btn-outline-pink">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ──────────── BEFORE / AFTER ──────────── */}
      <section className="section ba-sec" ref={s2}>
        <div className="ba-sec__inner">
          <div className="ba-sec__content reveal-left">
            <span className="section-label">Results That Speak</span>
            <h2 className="section-title">
              Real Results,<br /><em>Real People</em>
            </h2>
            <div className="divider" />
            <p className="section-sub">
              Every client's transformation is unique. Browse our before &amp; after
              gallery to see the artistry and attention to detail that goes into
              every appointment.
            </p>
            <Link to="/gallery" className="btn btn-outline-pink" style={{ marginTop: '2rem' }}>
              View Full Gallery
            </Link>
          </div>
          <div className="ba-sec__grid reveal-right">
            {BEFORE_AFTERS.map((src, i) => (
              <div key={i} className={`ba-img img-zoom d${i + 1}`}>
                <img src={src} alt={`Before and after ${i + 1}`} loading="lazy" />
                <div className="ba-img__label">Before &amp; After</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── ARTIST TEASER ──────────── */}
      <section className="section artist-sec" ref={s3}>
        <div className="artist-sec__inner container">
          <div className="artist-sec__image reveal-left">
            <div className="artist-sec__frame">
              <img src="/images/me.webp" alt="Impulsive Beauty Artist" />
            </div>
            <div className="artist-sec__badge">
              <span>✦</span>
              <p>Certified PMU Artist</p>
            </div>
          </div>
          <div className="artist-sec__content reveal-right">
            <span className="section-label">Meet Your Artist</span>
            <h2 className="section-title">
              Passion,<br /><em>Precision</em> &amp; Beauty
            </h2>
            <div className="divider" />
            <p className="section-sub">
              I'm a certified permanent makeup artist with a passion for enhancing
              natural beauty. Every stroke, every shade, every session is crafted
              with intention — because you deserve results you'll wake up loving
              every single day.
            </p>
            <p className="section-sub" style={{ marginTop: '1rem' }}>
              My studio is a sanctuary where artistry meets science, and where
              your comfort and confidence always come first.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <Link to="/about" className="btn btn-outline-pink">About Me</Link>
              <Link to="/booking" className="btn btn-primary">Book a Session</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────── STUDIO SHOWCASE ──────────── */}
      <section className="studio-sec" ref={s4}>
        <div className="studio-sec__header container">
          <span className="section-label reveal">Our Space</span>
          <h2 className="section-title reveal d2">Step Into <em>Our Studio</em></h2>
          <div className="divider reveal d3" />
        </div>
        <div className="studio-sec__grid">
          <div className="studio-img studio-img--main img-zoom reveal-left">
            <img src="/images/room_with_chairs.webp" alt="Treatment chairs" loading="lazy" />
            <div className="studio-img__label">Treatment Suite</div>
          </div>
          <div className="studio-img img-zoom reveal d2">
            <img src="/images/room_waiting.webp" alt="Waiting area" loading="lazy" />
            <div className="studio-img__label">Lounge Area</div>
          </div>
          <div className="studio-img img-zoom reveal d3">
            <img src="/images/room_sink.webp" alt="Prep station" loading="lazy" />
            <div className="studio-img__label">Prep Station</div>
          </div>
        </div>
      </section>

      {/* ──────────── TRAINING CTA ──────────── */}
      <section className="training-cta" ref={s5}>
        <div
          className="training-cta__bg"
          style={{ backgroundImage: 'url(/images/teaching1.webp)' }}
        />
        <div className="training-cta__overlay" />
        <div className="training-cta__content container reveal">
          <span className="section-label" style={{ color: 'var(--pink-light)' }}>Education</span>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>
            Become a <em>Certified Artist</em>
          </h2>
          <div className="divider" />
          <p style={{ color: 'rgba(255,255,255,.8)', maxWidth: 540, lineHeight: 1.8 }}>
            Ready to turn your passion for beauty into a career? Join our
            hands-on training programs and learn directly from a certified expert.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2.5rem' }}>
            <Link to="/training" className="btn btn-primary">Explore Training</Link>
            <Link to="/enroll" className="btn btn-outline">Enroll Now</Link>
          </div>
        </div>
        <div className="training-cta__students">
          <div className="training-cta__student-imgs">
            {['/images/Student1.webp', '/images/Student2.webp', '/images/Student3.webp'].map((src, i) => (
              <img key={i} src={src} alt={`Student ${i + 1}`} loading="lazy" />
            ))}
          </div>
          <p>Join <strong>50+ certified graduates</strong></p>
        </div>
      </section>

      {/* ──────────── TESTIMONIAL STRIP ──────────── */}
      <section className="section quote-sec" ref={s6}>
        <div className="container">
          <div className="quote-strip reveal">
            <div className="quote-strip__mark">"</div>
            <p className="quote-strip__text">
              I've been coming to Impulsive Beauty for years. The results are
              always flawless — I wake up every day feeling confident and beautiful.
              Best investment I've ever made in myself.
            </p>
            <div className="quote-strip__author">
              <img src="/images/Customer1.webp" alt="Happy client" />
              <div>
                <strong>Satisfied Client</strong>
                <span>Ombré Shading</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────── BOOK CTA ──────────── */}
      <section className="book-cta">
        <div className="container book-cta__inner">
          <div>
            <h2>Ready to <em>Transform?</em></h2>
            <p>Claim your spot — appointments fill fast.</p>
          </div>
          <Link to="/booking" className="btn btn-primary">Book Your Appointment</Link>
        </div>
      </section>

    </div>
  )
}
