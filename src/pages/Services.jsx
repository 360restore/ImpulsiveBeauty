import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { services } from '../data/services'
import './Services.css'

function ServiceBlock({ svc, idx }) {
  const sRef = useScrollReveal()
  const isEven = idx % 2 === 0

  return (
    <article id={svc.id} className="svc-block" ref={sRef}>
      <div className={`svc-block__inner ${isEven ? '' : 'svc-block__inner--rev'}`}>
        <div className={`svc-block__image img-zoom ${isEven ? 'reveal-left' : 'reveal-right'}`}>
          <img src={svc.image} alt={svc.name} loading="lazy" />
          <div className="svc-block__tag tag tag-pink">{svc.category}</div>
        </div>
        <div className={`svc-block__content ${isEven ? 'reveal-right' : 'reveal-left'}`}>
          <span className="section-label">{svc.price}</span>
          <h2 className="section-title">{svc.name}</h2>
          <div className="divider" />
          <p className="section-sub">{svc.description}</p>

          <div className="svc-block__meta">
            <div className="svc-meta-item">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z"/>
              </svg>
              <div>
                <strong>Duration</strong>
                <span>{svc.duration}</span>
              </div>
            </div>
            <div className="svc-meta-item">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1-7v2h2v-2h-2zm2-1.645A4.002 4.002 0 0 0 12 6a4.002 4.002 0 0 0-3.355 6.185l1.415-1.415A2 2 0 1 1 14 12c0 .406-.119.784-.324 1.099L12 15h2v-1.645z"/>
              </svg>
              <div>
                <strong>Healing Time</strong>
                <span>{svc.healing}</span>
              </div>
            </div>
          </div>

          <div className="svc-block__actions">
            <Link to={`/booking?service=${svc.id}`} className="btn btn-primary">
              Book This Service
            </Link>
            <Link to="/gallery" className="btn btn-outline-pink">
              View Results
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Services() {
  const location = useLocation()
  const heroRef = useScrollReveal()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
      }
    }
  }, [location])

  return (
    <div className="page-wrap">

      {/* ── Page Hero ── */}
      <section className="page-hero">
        <div
          className="page-hero__bg"
          style={{ backgroundImage: 'url(/images/What_I_Do.jpg)' }}
        />
        <div className="overlay-dark" />
        <div className="container page-hero__content" ref={heroRef}>
          <span className="section-label">Our Services</span>
          <h1 style={{ color: 'var(--white)' }}>
            Eight Ways to<br /><em style={{ color: 'var(--pink-light)' }}>Enhance Your Beauty</em>
          </h1>
        </div>
      </section>

      {/* ── Intro Strip ── */}
      <div className="services-intro">
        <div className="container services-intro__inner">
          <p>
            All treatments include a complimentary consultation, precise facial mapping,
            pigment colour-matching, and a follow-up touch-up session. Results typically
            last <strong>1–3 years</strong> depending on skin type and aftercare.
          </p>
          <Link to="/booking" className="btn btn-primary">Book a Consultation</Link>
        </div>
      </div>

      {/* ── Service Blocks ── */}
      <div className="services-list">
        {services.map((svc, i) => (
          <ServiceBlock key={svc.id} svc={svc} idx={i} />
        ))}
      </div>

      {/* ── Bottom CTA ── */}
      <section className="services-cta">
        <div className="container services-cta__inner">
          <div className="services-cta__text">
            <span className="section-label" style={{ color: 'var(--pink-light)' }}>
              Not Sure Which Service?
            </span>
            <h2 style={{ color: 'var(--white)' }}>
              Book a Free <em style={{ color: 'var(--pink-light)' }}>Consultation</em>
            </h2>
            <p style={{ color: 'rgba(255,255,255,.7)', marginTop: '.6rem', maxWidth: 500 }}>
              Every client is unique. Book a consultation and we'll discuss which treatment
              best suits your features, lifestyle, and goals.
            </p>
          </div>
          <div className="services-cta__actions">
            <Link to="/booking" className="btn btn-primary">Book Consultation</Link>
            <Link to="/gallery" className="btn btn-outline">See Results</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
