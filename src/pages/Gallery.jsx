import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Gallery.css'

const GALLERY_ITEMS = [
  { src: '/images/beforeafter1.webp',  label: 'Ombré Shading',  category: 'brows' },
  { src: '/images/beforeafter2.webp',  label: 'Nano Stroke',    category: 'brows' },
  { src: '/images/beforeafter3.webp',  label: 'Micro Shading',  category: 'brows' },
  { src: '/images/beforeafter4.webp',  label: 'Micro Blading',  category: 'brows' },
  { src: '/images/beforeafter5.webp',  label: 'Nano Shading',   category: 'brows' },
  { src: '/images/beforeafter6.webp',  label: 'Ombré Shading',  category: 'brows' },
  { src: '/images/beforeafter7.webp',  label: 'Micro Blading',  category: 'brows' },
  { src: '/images/beforeafter8.webp',  label: 'Nano Stroke',    category: 'brows' },
  { src: '/images/beforeafter9.webp',  label: 'Lip Blush',      category: 'lips'  },
  { src: '/images/beforeafter10.webp', label: 'Lip Blush',      category: 'lips'  },
  { src: '/images/beforeafter11.webp', label: 'Eye Liner',      category: 'liner' },
  { src: '/images/beforeafter12.webp', label: 'Eye Liner',      category: 'liner' },
  { src: '/images/Customer1.webp',     label: 'Lash Extensions', category: 'lashes' },
  { src: '/images/customer2.webp',     label: 'Lash Extensions', category: 'lashes' },
]

const FILTERS = [
  { key: 'all',    label: 'All Work' },
  { key: 'brows',  label: 'Brows'   },
  { key: 'lips',   label: 'Lips'    },
  { key: 'liner',  label: 'Liner'   },
  { key: 'lashes', label: 'Lashes'  },
]

function LightBox({ item, onClose, onPrev, onNext }) {
  if (!item) return null
  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox__close" onClick={onClose}>✕</button>
      <button className="lightbox__prev" onClick={(e) => { e.stopPropagation(); onPrev() }}>‹</button>
      <div className="lightbox__media" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.label} />
        <div className="lightbox__caption">
          <span className="tag tag-pink">{item.category}</span>
          <p>{item.label}</p>
          <Link to="/booking" className="btn btn-primary" style={{ marginTop: '.75rem', fontSize: '.75rem', padding: '.6rem 1.5rem' }}>
            Book This Service
          </Link>
        </div>
      </div>
      <button className="lightbox__next" onClick={(e) => { e.stopPropagation(); onNext() }}>›</button>
    </div>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)
  const s1 = useScrollReveal()
  const s2 = useScrollReveal()

  const filtered = filter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === filter)

  const openLightbox = (idx) => setLightbox(idx)
  const closeLightbox = () => setLightbox(null)
  const prev = () => setLightbox(i => (i - 1 + filtered.length) % filtered.length)
  const next = () => setLightbox(i => (i + 1) % filtered.length)

  // Close on Escape key
  if (typeof window !== 'undefined') {
    window.onkeydown = (e) => {
      if (lightbox !== null) {
        if (e.key === 'Escape') closeLightbox()
        if (e.key === 'ArrowLeft') prev()
        if (e.key === 'ArrowRight') next()
      }
    }
  }

  return (
    <div className="page-wrap">

      {/* ── Hero ── */}
      <section className="page-hero">
        <div
          className="page-hero__bg"
          style={{ backgroundImage: 'url(/images/beforeafter6.webp)' }}
        />
        <div className="overlay-dark" />
        <div className="container page-hero__content" ref={s1}>
          <span className="section-label">Portfolio</span>
          <h1 style={{ color: 'var(--white)' }}>
            Results That<br /><em style={{ color: 'var(--pink-light)' }}>Inspire</em>
          </h1>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className="section gallery-sec" ref={s2}>
        <div className="container">
          <div className="section-header center">
            <span className="section-label reveal d1">Before &amp; After</span>
            <h2 className="section-title reveal d2">Real <em>Transformations</em></h2>
            <div className="divider center reveal d3" />
            <p className="section-sub reveal d4">
              Every image is a real client — no filters, no heavy editing.
              Just the artistry of permanent makeup done right.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="gallery-filters reveal">
            {FILTERS.map(f => (
              <button
                key={f.key}
                className={`gallery-filter-btn ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="gallery-grid">
            {filtered.map((item, i) => (
              <div
                key={`${item.src}-${i}`}
                className={`gallery-item img-zoom reveal d${(i % 6) + 1}`}
                onClick={() => openLightbox(i)}
              >
                <img src={item.src} alt={item.label} loading="lazy" />
                <div className="gallery-item__hover">
                  <span className="tag tag-pink">{item.category}</span>
                  <p>{item.label}</p>
                  <span className="gallery-item__zoom">⤢ View</span>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '4rem 0' }}>
              No results for this filter.
            </p>
          )}
        </div>
      </section>

      {/* ── Book CTA ── */}
      <section className="gallery-cta">
        <div className="container gallery-cta__inner">
          <div>
            <span className="section-label" style={{ color: 'var(--pink-light)' }}>
              Love What You See?
            </span>
            <h2 style={{ color: 'var(--white)' }}>
              Your Transformation<br /><em style={{ color: 'var(--pink-light)' }}>Awaits</em>
            </h2>
          </div>
          <div>
            <p style={{ color: 'rgba(255,255,255,.7)', marginBottom: '1.5rem', maxWidth: 420 }}>
              Book your appointment today and become the next beautiful transformation
              in our gallery.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/booking" className="btn btn-primary">Book Now</Link>
              <Link to="/services" className="btn btn-outline">View Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <LightBox
        item={lightbox !== null ? filtered[lightbox] : null}
        onClose={closeLightbox}
        onPrev={prev}
        onNext={next}
      />

    </div>
  )
}
