import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Training.css'

const COURSES = [
  {
    id: 'brow-fundamentals',
    level: 'Beginner',
    title: 'Brow Fundamentals',
    desc: 'Master the essentials of brow design, symmetry mapping, and the basics of microblading and shading on practice skin. The perfect starting point for aspiring PMU artists.',
    duration: '2 Days',
    price: '$1,200',
    includes: ['Theory & Colour Science', 'Practice on Skin Pads', 'Live Model Included', 'Certificate of Completion'],
  },
  {
    id: 'advanced-brows',
    level: 'Intermediate',
    title: 'Advanced Brow Techniques',
    desc: 'Deep-dive into nano strokes, combination techniques, ombré shading, and correction work. For those who already have foundational PMU knowledge and are ready to level up.',
    duration: '3 Days',
    price: '$1,800',
    includes: ['Nano & Combo Techniques', 'Correction & Cover-Up', '2 Live Models', 'Business Start-Up Guide'],
  },
  {
    id: 'lip-blush-course',
    level: 'Advanced',
    title: 'Lip Blush Mastery',
    desc: 'Learn the art of lip blushing — from colour theory and lip anatomy to machine settings, shading gradients, and healing expectations. One of the most in-demand PMU skills.',
    duration: '2 Days',
    price: '$1,400',
    includes: ['Lip Anatomy & Colour', 'Machine Techniques', '1 Live Model', 'Aftercare Protocol Kit'],
  },
  {
    id: 'full-certification',
    level: 'Complete Package',
    title: 'Full PMU Certification',
    desc: 'The ultimate program covering brows, lips, and eyeliner — everything you need to launch your PMU career with confidence and a full portfolio of results.',
    duration: '7 Days',
    price: '$3,800',
    includes: ['All Techniques Covered', '4 Live Models', 'Business & Marketing', 'Ongoing Mentorship'],
    featured: true,
  },
]

const STUDENTS = [
  '/images/Student1.webp',
  '/images/Student2.webp',
  '/images/Student3.webp',
  '/images/student4.webp',
  '/images/student5.webp',
  '/images/student6.webp',
  '/images/student7.webp',
  '/images/student8.webp',
  '/images/student9.jpg',
]

const WHY_LEARN = [
  { icon: '🎓', title: 'Industry-Certified',  desc: 'Walk away with a recognized certificate and the skills to match.' },
  { icon: '👐', title: 'Hands-On Learning',   desc: 'Real practice on skin pads and live models — not just theory.' },
  { icon: '📚', title: 'Full Curriculum',      desc: 'Colour theory, anatomy, technique, business, and client care.' },
  { icon: '🤝', title: 'Post-Training Support', desc: 'Ongoing mentorship to help you land your first clients with confidence.' },
  { icon: '💼', title: 'Business Ready',       desc: 'Pricing strategy, marketing tips, and client communication templates.' },
  { icon: '⭐', title: 'Small Class Sizes',    desc: 'Personalized attention — max 4 students per class.' },
]

export default function Training() {
  const s1 = useScrollReveal()
  const s2 = useScrollReveal()
  const s3 = useScrollReveal()
  const s4 = useScrollReveal()
  const s5 = useScrollReveal()

  return (
    <div className="page-wrap">

      {/* ── Hero ── */}
      <section className="training-hero">
        <div
          className="training-hero__bg"
          style={{ backgroundImage: 'url(/images/teaching2.webp)' }}
        />
        <div className="overlay-dark" />
        <div className="container training-hero__content" ref={s1}>
          <span className="section-label" style={{ color: 'var(--pink-light)' }}>Education</span>
          <h1 style={{ color: 'var(--white)' }}>
            Turn Your Passion<br />
            <em style={{ color: 'var(--pink-light)' }}>Into a Career</em>
          </h1>
          <p style={{ color: 'rgba(255,255,255,.75)', maxWidth: 520, marginTop: '1.25rem', fontSize: '1.05rem', lineHeight: 1.75 }}>
            Learn directly from a certified PMU artist in an intimate, hands-on environment.
            Small classes. Real clients. Lifelong skills.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2.5rem' }}>
            <Link to="/enroll" className="btn btn-primary">Enroll Now</Link>
            <a href="#courses" className="btn btn-outline">View Courses</a>
          </div>
        </div>
      </section>

      {/* ── Why Learn With Us ── */}
      <section className="section why-learn" ref={s2}>
        <div className="container">
          <div className="section-header center">
            <span className="section-label reveal d1">Why Choose Us</span>
            <h2 className="section-title reveal d2">
              Learn from the <em>Best</em>
            </h2>
            <div className="divider center reveal d3" />
            <p className="section-sub reveal d4">
              Our training programs are designed to give you everything you need —
              from technique to business — so you can start earning on day one after graduation.
            </p>
          </div>
          <div className="why-grid">
            {WHY_LEARN.map((w, i) => (
              <div key={w.title} className={`why-card reveal d${i + 1}`}>
                <div className="why-card__icon">{w.icon}</div>
                <h4 className="why-card__title">{w.title}</h4>
                <p className="why-card__desc">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Teaching Photo ── */}
      <section className="teaching-photo" ref={s3}>
        <div className="teaching-photo__two container">
          <div className="img-zoom reveal-left">
            <img src="/images/teaching2.webp" alt="Student training" loading="lazy" />
          </div>
          <div className="img-zoom reveal-right">
            <img src="/images/teaching3.webp" alt="Hands-on practice" loading="lazy" />
          </div>
        </div>
      </section>

      {/* ── Courses ── */}
      <section id="courses" className="section courses-sec" ref={s4}>
        <div className="container">
          <div className="section-header center">
            <span className="section-label reveal d1">Programs</span>
            <h2 className="section-title reveal d2">
              Choose Your <em>Path</em>
            </h2>
            <div className="divider center reveal d3" />
          </div>
          <div className="courses-grid">
            {COURSES.map((course, i) => (
              <div
                key={course.id}
                className={`course-card reveal d${i + 1} ${course.featured ? 'course-card--featured' : ''}`}
              >
                {course.featured && (
                  <div className="course-card__badge">Most Popular</div>
                )}
                <div className="course-card__level tag tag-pink">{course.level}</div>
                <h3 className="course-card__title">{course.title}</h3>
                <p className="course-card__desc">{course.desc}</p>
                <div className="course-card__meta">
                  <div>
                    <span>Duration</span>
                    <strong>{course.duration}</strong>
                  </div>
                  <div>
                    <span>Investment</span>
                    <strong className="course-card__price">{course.price}</strong>
                  </div>
                </div>
                <ul className="course-card__includes">
                  {course.includes.map(item => (
                    <li key={item}>
                      <span className="check">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/enroll?course=${course.id}`}
                  className={`btn ${course.featured ? 'btn-primary' : 'btn-outline-pink'}`}
                  style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
                >
                  Enroll in This Course
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Student Gallery ── */}
      <section className="section student-gallery-sec" ref={s5}>
        <div className="container">
          <div className="section-header center">
            <span className="section-label reveal d1">Graduates</span>
            <h2 className="section-title reveal d2">Our <em>Alumni</em></h2>
            <div className="divider center reveal d3" />
            <p className="section-sub reveal d4">
              Our students go on to build thriving PMU careers. Join a community of
              talented, passionate artists.
            </p>
          </div>
          <div className="student-gallery-grid">
            {STUDENTS.map((src, i) => (
              <div key={i} className={`student-img img-zoom reveal d${(i % 5) + 1}`}>
                <img src={src} alt={`Graduate student ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Training CTA ── */}
      <section className="training-enroll-cta">
        <div className="container training-enroll-cta__inner">
          <div>
            <span className="section-label" style={{ color: 'var(--pink-light)' }}>Ready to Begin?</span>
            <h2 style={{ color: 'var(--white)' }}>
              Spots Are <em style={{ color: 'var(--pink-light)' }}>Limited</em>
            </h2>
            <p style={{ color: 'rgba(255,255,255,.7)', marginTop: '.6rem', maxWidth: 460 }}>
              Classes fill fast. Secure your place in the next cohort and start building
              the career you've always dreamed of.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', flexShrink: 0 }}>
            <Link to="/enroll" className="btn btn-primary">Reserve My Spot</Link>
            <a href="mailto:hello@impulsivebeauty.com" className="btn btn-outline">Ask a Question</a>
          </div>
        </div>
      </section>

    </div>
  )
}
