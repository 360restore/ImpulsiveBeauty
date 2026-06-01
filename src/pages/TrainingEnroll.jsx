import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import './TrainingEnroll.css'

const COURSES = [
  {
    id: 'brow-fundamentals',
    level: 'Beginner',
    title: 'Brow Fundamentals',
    duration: '2 Days',
    price: '$1,200',
    desc: 'Perfect starting point — brow design, symmetry mapping, microblading basics on practice skin.',
  },
  {
    id: 'advanced-brows',
    level: 'Intermediate',
    title: 'Advanced Brow Techniques',
    duration: '3 Days',
    price: '$1,800',
    desc: 'Nano strokes, combo techniques, ombré shading, and correction work.',
  },
  {
    id: 'lip-blush-course',
    level: 'Advanced',
    title: 'Lip Blush Mastery',
    duration: '2 Days',
    price: '$1,400',
    desc: 'Colour theory, lip anatomy, machine settings, and shading gradients.',
  },
  {
    id: 'full-certification',
    level: 'Complete Package',
    title: 'Full PMU Certification',
    duration: '7 Days',
    price: '$3,800',
    desc: 'Brows, lips, and eyeliner — everything to launch your PMU career.',
    featured: true,
  },
]

const EXPERIENCE_LEVELS = [
  { id: 'none',      label: 'Complete Beginner',       sub: 'No PMU experience yet' },
  { id: 'some',      label: 'Some Experience',          sub: 'Practiced on pads or friends' },
  { id: 'working',   label: 'Working Artist',           sub: 'Currently doing PMU services' },
]

const HOW_HEARD = [
  'Instagram', 'Facebook', 'TikTok', 'Google Search',
  'Referral from a friend', 'Existing client', 'Other',
]

const INIT = {
  course:      '',
  experience:  '',
  techniques:  '',
  motivation:  '',
  licensed:    '',
  name:        '',
  email:       '',
  phone:       '',
  instagram:   '',
  city:        '',
  howHeard:    '',
}

/* ───── Step Indicator ───── */
function StepIndicator({ step }) {
  const labels = ['Course', 'Background', 'Contact', 'Confirm']
  return (
    <div className="enroll-step-ind">
      {labels.map((label, i) => {
        const n       = i + 1
        const done    = n < step
        const current = n === step
        return (
          <div key={label} className={`enroll-step-item ${done ? 'done' : ''} ${current ? 'current' : ''}`}>
            <div className="enroll-step-circle">{done ? '✓' : n}</div>
            <span className="enroll-step-label">{label}</span>
            {n < 4 && <div className="enroll-step-line" />}
          </div>
        )
      })}
    </div>
  )
}

export default function TrainingEnroll() {
  const [params]      = useSearchParams()
  const [step, setStep]     = useState(1)
  const [form, setForm]     = useState(INIT)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted]   = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const c = params.get('course')
    if (c) setForm(f => ({ ...f, course: c }))
  }, [params])

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  const validate = (s) => {
    const e = {}
    if (s === 1 && !form.course)      e.course = 'Please select a course.'
    if (s === 2 && !form.experience)  e.experience = 'Please select your experience level.'
    if (s === 3) {
      if (!form.name.trim())  e.name  = 'Full name is required.'
      if (!form.email.trim()) e.email = 'Email is required.'
      else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.'
      if (!form.phone.trim()) e.phone = 'Phone number is required.'
    }
    return e
  }

  const next = () => {
    const e = validate(step)
    if (Object.keys(e).length) { setErrors(e); return }
    setStep(s => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const back = () => { setStep(s => s - 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  const submit = async () => {
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1800))
    setSubmitting(false)
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectedCourse = COURSES.find(c => c.id === form.course)
  const selectedXP     = EXPERIENCE_LEVELS.find(x => x.id === form.experience)

  /* ── Success ── */
  if (submitted) {
    return (
      <div className="page-wrap enroll-page">
        <div className="enroll-success">
          <div className="enroll-success__icon">🎓</div>
          <h2>Application Received!</h2>
          <p className="enroll-success__sub">
            Thank you, <strong>{form.name}</strong>! We'll review your application and reach out
            within 2–3 business days with next steps and deposit details.
          </p>
          <div className="enroll-success__card">
            <div className="e-confirm-row">
              <span>Course</span>
              <strong>{selectedCourse?.title}</strong>
            </div>
            <div className="e-confirm-row">
              <span>Investment</span>
              <strong>{selectedCourse?.price}</strong>
            </div>
            <div className="e-confirm-row">
              <span>Duration</span>
              <strong>{selectedCourse?.duration}</strong>
            </div>
            <div className="e-confirm-row">
              <span>We'll contact you at</span>
              <strong>{form.email}</strong>
            </div>
          </div>
          <p className="enroll-success__note">
            A non-refundable deposit of <strong>$300</strong> is required to secure your spot.
            Payment details will be sent to your email.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/training" className="btn btn-primary">Back to Training</Link>
            <Link to="/"         className="btn btn-outline-pink">Home</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrap enroll-page">

      {/* Banner */}
      <section className="enroll-banner">
        <div className="enroll-banner__bg" style={{ backgroundImage: 'url(/images/teaching2.webp)' }} />
        <div className="overlay-dark" />
        <div className="container enroll-banner__content">
          <span className="section-label" style={{ color: 'var(--pink-light)' }}>
            Training Enrollment
          </span>
          <h1 style={{ color: 'var(--white)' }}>
            Start Your<br />
            <em style={{ color: 'var(--pink-light)' }}>PMU Journey</em>
          </h1>
          <p style={{ color: 'rgba(255,255,255,.75)', marginTop: '1rem', maxWidth: 480, lineHeight: 1.75 }}>
            This form is for aspiring and active PMU artists looking to enroll in one of
            our training programs — not for client bookings.
            <Link to="/booking" style={{ color: 'var(--pink-light)', marginLeft: '.4rem', textDecoration: 'underline' }}>
              Looking to book a service instead?
            </Link>
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="enroll-form-section">
        <div className="enroll-form-wrap container">
          <StepIndicator step={step} />

          <div className="enroll-form-card">

            {/* ══ STEP 1: Course ══ */}
            {step === 1 && (
              <div className="e-step">
                <div className="e-step__hd">
                  <h2>Choose Your <em>Course</em></h2>
                  <p>Select the training program you'd like to enroll in.</p>
                </div>
                {errors.course && <p className="form-error">{errors.course}</p>}
                <div className="course-pick-grid">
                  {COURSES.map(c => (
                    <button
                      key={c.id}
                      className={`course-pick-card ${form.course === c.id ? 'selected' : ''} ${c.featured ? 'featured' : ''}`}
                      onClick={() => set('course', c.id)}
                    >
                      {c.featured && <div className="course-pick-badge">Most Popular</div>}
                      <div className="tag tag-pink" style={{ alignSelf: 'flex-start', marginBottom: '.5rem' }}>{c.level}</div>
                      <h3>{c.title}</h3>
                      <p>{c.desc}</p>
                      <div className="course-pick-meta">
                        <span>{c.duration}</span>
                        <strong>{c.price}</strong>
                      </div>
                      {form.course === c.id && <div className="course-pick-check">✓</div>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ══ STEP 2: Background ══ */}
            {step === 2 && (
              <div className="e-step">
                <div className="e-step__hd">
                  <h2>Your <em>Background</em></h2>
                  <p>Help us understand your starting point so we can prepare the best experience for you.</p>
                </div>

                <div className="e-field">
                  <label className="form-label">Experience Level *</label>
                  {errors.experience && <p className="form-error">{errors.experience}</p>}
                  <div className="xp-grid">
                    {EXPERIENCE_LEVELS.map(x => (
                      <button
                        key={x.id}
                        className={`xp-card ${form.experience === x.id ? 'selected' : ''}`}
                        onClick={() => set('experience', x.id)}
                      >
                        <strong>{x.label}</strong>
                        <span>{x.sub}</span>
                        {form.experience === x.id && <div className="course-pick-check">✓</div>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="e-field">
                  <label className="form-label">Which technique interests you most?</label>
                  <div className="toggle-btns" style={{ flexWrap: 'wrap' }}>
                    {['Microblading', 'Nano Strokes', 'Ombré Shading', 'Lip Blush', 'Eyeliner', 'All of them!'].map(t => (
                      <button
                        key={t}
                        className={`toggle-btn ${form.techniques === t ? 'selected' : ''}`}
                        onClick={() => set('techniques', t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="e-field">
                  <label className="form-label">Do you hold a cosmetology or esthetics license?</label>
                  <div className="toggle-btns">
                    {['Yes', 'No', 'In progress'].map(opt => (
                      <button
                        key={opt}
                        className={`toggle-btn ${form.licensed === opt ? 'selected' : ''}`}
                        onClick={() => set('licensed', opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="e-field">
                  <label className="form-label">Why do you want to become a PMU artist?</label>
                  <textarea
                    className="form-input form-textarea"
                    rows={4}
                    placeholder="Tell us your motivation — what draws you to this career?"
                    value={form.motivation}
                    onChange={e => set('motivation', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* ══ STEP 3: Contact ══ */}
            {step === 3 && (
              <div className="e-step">
                <div className="e-step__hd">
                  <h2>Contact <em>Information</em></h2>
                  <p>We'll use this to send your enrollment confirmation and next steps.</p>
                </div>
                <div className="info-grid">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      className={`form-input ${errors.name ? 'error' : ''}`}
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={e => set('name', e.target.value)}
                    />
                    {errors.name && <p className="form-error">{errors.name}</p>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      placeholder="jane@email.com"
                      value={form.email}
                      onChange={e => set('email', e.target.value)}
                    />
                    {errors.email && <p className="form-error">{errors.email}</p>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      className={`form-input ${errors.phone ? 'error' : ''}`}
                      placeholder="(555) 000-0000"
                      value={form.phone}
                      onChange={e => set('phone', e.target.value)}
                    />
                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Instagram Handle <em style={{ fontStyle: 'italic', fontWeight: 400, opacity: .6 }}>(optional)</em></label>
                    <input
                      className="form-input"
                      placeholder="@yourhandle"
                      value={form.instagram}
                      onChange={e => set('instagram', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">City &amp; State</label>
                    <input
                      className="form-input"
                      placeholder="Minneapolis, MN"
                      value={form.city}
                      onChange={e => set('city', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">How did you hear about us?</label>
                    <select
                      className="form-input"
                      value={form.howHeard}
                      onChange={e => set('howHeard', e.target.value)}
                    >
                      <option value="">Select one…</option>
                      {HOW_HEARD.map(h => <option key={h} value={h}>{h}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* ══ STEP 4: Confirm ══ */}
            {step === 4 && (
              <div className="e-step">
                <div className="e-step__hd">
                  <h2>Review &amp; <em>Submit</em></h2>
                  <p>Please review your application before submitting.</p>
                </div>

                <div className="e-confirm-card">
                  <div className="e-confirm-section">
                    <h4>Course Selected</h4>
                    <div className="e-confirm-row">
                      <span>Course</span>
                      <strong>{selectedCourse?.title}</strong>
                    </div>
                    <div className="e-confirm-row">
                      <span>Level</span>
                      <strong>{selectedCourse?.level}</strong>
                    </div>
                    <div className="e-confirm-row">
                      <span>Duration</span>
                      <strong>{selectedCourse?.duration}</strong>
                    </div>
                    <div className="e-confirm-row">
                      <span>Total Investment</span>
                      <strong style={{ color: 'var(--pink)' }}>{selectedCourse?.price}</strong>
                    </div>
                  </div>
                  <div className="e-confirm-divider" />
                  <div className="e-confirm-section">
                    <h4>Your Background</h4>
                    <div className="e-confirm-row">
                      <span>Experience</span>
                      <strong>{selectedXP?.label}</strong>
                    </div>
                    {form.techniques && (
                      <div className="e-confirm-row">
                        <span>Interested in</span>
                        <strong>{form.techniques}</strong>
                      </div>
                    )}
                    {form.licensed && (
                      <div className="e-confirm-row">
                        <span>Licensed</span>
                        <strong>{form.licensed}</strong>
                      </div>
                    )}
                  </div>
                  <div className="e-confirm-divider" />
                  <div className="e-confirm-section">
                    <h4>Contact Details</h4>
                    <div className="e-confirm-row">
                      <span>Name</span>
                      <strong>{form.name}</strong>
                    </div>
                    <div className="e-confirm-row">
                      <span>Email</span>
                      <strong>{form.email}</strong>
                    </div>
                    <div className="e-confirm-row">
                      <span>Phone</span>
                      <strong>{form.phone}</strong>
                    </div>
                    {form.city && (
                      <div className="e-confirm-row">
                        <span>Location</span>
                        <strong>{form.city}</strong>
                      </div>
                    )}
                  </div>
                </div>

                <div className="e-deposit-notice">
                  <div className="e-deposit-notice__icon">💳</div>
                  <div>
                    <strong>Deposit to Secure Your Spot</strong>
                    <p>A non-refundable deposit of <strong>$300</strong> is required within 48 hours of approval
                    to hold your seat. Payment details will be sent to your email after we review your application.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Nav */}
            <div className="form-nav">
              {step > 1 && (
                <button className="btn btn-outline-pink" onClick={back}>← Back</button>
              )}
              <div style={{ flex: 1 }} />
              {step < 4 ? (
                <button className="btn btn-primary" onClick={next}>Continue →</button>
              ) : (
                <button
                  className={`btn btn-primary ${submitting ? 'loading' : ''}`}
                  onClick={submit}
                  disabled={submitting}
                >
                  {submitting
                    ? <><span className="spinner" /> Submitting…</>
                    : 'Submit Application ✓'}
                </button>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="enroll-sidebar">
            <div className="enroll-sidebar__card">
              <img src="/images/icon.jpg" alt="Impulsive Beauty" className="booking-sidebar__logo" />
              <h3>PMU Training</h3>
              <p>by Impulsive Beauty</p>
            </div>
            <div className="enroll-sidebar__info">
              <div className="e-sidebar-item">
                <span>📍</span>
                <div>
                  <strong>Location</strong>
                  <p>995 University Ave W #108<br />St Paul, MN 55104</p>
                </div>
              </div>
              <div className="e-sidebar-item">
                <span>📞</span>
                <div>
                  <strong>Questions?</strong>
                  <p>(651) 280-5665</p>
                </div>
              </div>
              <div className="e-sidebar-item">
                <span>✉️</span>
                <div>
                  <strong>Email</strong>
                  <p>impulsivebeautymn@gmail.com</p>
                </div>
              </div>
              <div className="e-sidebar-item">
                <span>👥</span>
                <div>
                  <strong>Class Size</strong>
                  <p>Max 4 students per class</p>
                </div>
              </div>
            </div>
            {selectedCourse && (
              <div className="enroll-sidebar__selected">
                <p style={{ fontSize: '.7rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--pink)', marginBottom: '.5rem' }}>
                  Selected Course
                </p>
                <strong style={{ fontSize: '1rem', color: 'var(--text-primary)', display: 'block' }}>{selectedCourse.title}</strong>
                <span style={{ fontSize: '.82rem', color: 'var(--text-muted)' }}>{selectedCourse.price} · {selectedCourse.duration}</span>
              </div>
            )}
            <Link to="/training" className="btn btn-outline-pink" style={{ textAlign: 'center', justifyContent: 'center' }}>
              ← Back to Training Info
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
