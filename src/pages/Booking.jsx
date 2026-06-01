import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { services, timeSlots } from '../data/services'
import './Booking.css'

/* ───────────── Mini Calendar ───────────── */
function Calendar({ selected, onSelect }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [view, setView] = useState(() => {
    const d = new Date()
    d.setDate(1)
    return d
  })

  const year  = view.getFullYear()
  const month = view.getMonth()

  const monthName = view.toLocaleString('default', { month: 'long', year: 'numeric' })

  const firstDay    = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const isDisabled = (d) => {
    if (!d) return true
    const dt = new Date(year, month, d)
    return dt < today || dt.getDay() === 0 // past or Sunday
  }

  const isSelected = (d) => {
    if (!d || !selected) return false
    const [sy, sm, sd] = selected.split('-').map(Number)
    return sy === year && sm - 1 === month && sd === d
  }

  const isSunday = (d) => {
    if (!d) return false
    return new Date(year, month, d).getDay() === 0
  }

  const prevMonth = () => setView(new Date(year, month - 1, 1))
  const nextMonth = () => {
    const limit = new Date(today.getFullYear(), today.getMonth() + 3, 1)
    if (new Date(year, month + 1, 1) < limit) setView(new Date(year, month + 1, 1))
  }

  const select = (d) => {
    if (isDisabled(d)) return
    const mm = String(month + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    onSelect(`${year}-${mm}-${dd}`)
  }

  return (
    <div className="cal">
      <div className="cal__nav">
        <button onClick={prevMonth} aria-label="Previous month">‹</button>
        <span>{monthName}</span>
        <button onClick={nextMonth} aria-label="Next month">›</button>
      </div>
      <div className="cal__grid">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
          <div key={d} className="cal__day-hd">{d}</div>
        ))}
        {cells.map((d, i) => (
          <button
            key={i}
            disabled={isDisabled(d)}
            className={[
              'cal__cell',
              !d         ? 'cal__cell--empty'    : '',
              isSunday(d) ? 'cal__cell--sunday'   : '',
              isDisabled(d) && d ? 'cal__cell--disabled' : '',
              isSelected(d) ? 'cal__cell--selected' : '',
            ].join(' ')}
            onClick={() => select(d)}
          >
            {d || ''}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ───────────── Step Indicator ───────────── */
function StepIndicator({ step, total }) {
  const labels = ['Service', 'Date & Time', 'Your Info', 'Confirm']
  return (
    <div className="step-ind">
      {labels.map((label, i) => {
        const n = i + 1
        const done    = n < step
        const current = n === step
        return (
          <div key={label} className={`step-ind__item ${done ? 'done' : ''} ${current ? 'current' : ''}`}>
            <div className="step-ind__circle">
              {done ? '✓' : n}
            </div>
            <span className="step-ind__label">{label}</span>
            {n < total && <div className="step-ind__line" />}
          </div>
        )
      })}
    </div>
  )
}

/* ───────────── Main Booking Page ───────────── */
const INIT = {
  service: '',
  date: '',
  time: '',
  name: '',
  email: '',
  phone: '',
  skinType: '',
  hadPMU: '',
  notes: '',
}

const SKIN_TYPES = ['Normal', 'Oily', 'Dry', 'Sensitive', 'Combination']

export default function Booking() {
  const [params] = useSearchParams()
  const [step, setStep]     = useState(1)
  const [form, setForm]     = useState(INIT)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Pre-select service from URL param
  useEffect(() => {
    const svc = params.get('service')
    if (svc) setForm(f => ({ ...f, service: svc }))
  }, [params])

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  /* ── Validation ── */
  const validate = (s) => {
    const e = {}
    if (s === 1 && !form.service) e.service = 'Please select a service.'
    if (s === 2) {
      if (!form.date) e.date = 'Please choose a date.'
      if (!form.time) e.time = 'Please choose a time slot.'
    }
    if (s === 3) {
      if (!form.name.trim())  e.name  = 'Name is required.'
      if (!form.email.trim()) e.email = 'Email is required.'
      else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.'
      if (!form.phone.trim()) e.phone = 'Phone is required.'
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
    await new Promise(r => setTimeout(r, 1800)) // simulated delay
    setSubmitting(false)
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectedService = services.find(s => s.id === form.service)

  const formatDate = (d) => {
    if (!d) return ''
    const [y, m, day] = d.split('-')
    return new Date(y, m - 1, day).toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
    })
  }

  /* ── Success Screen ── */
  if (submitted) {
    return (
      <div className="page-wrap booking-page">
        <div className="booking-success">
          <div className="booking-success__icon">✓</div>
          <h2>Booking Request Sent!</h2>
          <p className="booking-success__sub">
            Thank you, <strong>{form.name}</strong>. We'll confirm your appointment within 24 hours.
          </p>
          <div className="booking-success__card">
            <div className="confirm-row">
              <span>Service</span>
              <strong>{selectedService?.name}</strong>
            </div>
            <div className="confirm-row">
              <span>Date</span>
              <strong>{formatDate(form.date)}</strong>
            </div>
            <div className="confirm-row">
              <span>Time</span>
              <strong>{form.time}</strong>
            </div>
            <div className="confirm-row">
              <span>Confirmation sent to</span>
              <strong>{form.email}</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">Back to Home</Link>
            <Link to="/services" className="btn btn-outline-pink">Browse Services</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrap booking-page">

      {/* ── Banner ── */}
      <section className="booking-banner">
        <div
          className="booking-banner__bg"
          style={{ backgroundImage: 'url(/images/room_with_chairs.webp)' }}
        />
        <div className="overlay-dark" />
        <div className="container booking-banner__content">
          <span className="section-label" style={{ color: 'var(--pink-light)' }}>Book Online</span>
          <h1 style={{ color: 'var(--white)' }}>
            Reserve Your <em style={{ color: 'var(--pink-light)' }}>Appointment</em>
          </h1>
        </div>
      </section>

      {/* ── Form Container ── */}
      <section className="booking-form-section">
        <div className="booking-form-wrap container">
          <StepIndicator step={step} total={4} />

          <div className="booking-form-card">

            {/* ══ STEP 1: Service ══ */}
            {step === 1 && (
              <div className="form-step">
                <div className="form-step__header">
                  <h2>Choose Your <em>Service</em></h2>
                  <p>Select the treatment you'd like to book.</p>
                </div>
                {errors.service && <p className="form-error">{errors.service}</p>}
                <div className="service-pick-grid">
                  {services.map(svc => (
                    <button
                      key={svc.id}
                      className={`svc-pick-card ${form.service === svc.id ? 'selected' : ''}`}
                      onClick={() => set('service', svc.id)}
                    >
                      <div className="svc-pick-img img-zoom">
                        <img src={svc.image} alt={svc.name} loading="lazy" />
                      </div>
                      <div className="svc-pick-body">
                        <strong>{svc.name}</strong>
                        <span>{svc.price}</span>
                        <em>{svc.duration}</em>
                      </div>
                      {form.service === svc.id && (
                        <div className="svc-pick-check">✓</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ══ STEP 2: Date & Time ══ */}
            {step === 2 && (
              <div className="form-step">
                <div className="form-step__header">
                  <h2>Pick a <em>Date & Time</em></h2>
                  <p>We're open Monday–Saturday, 10am–5pm. Sundays are reserved for self-care.</p>
                </div>

                <div className="datetime-layout">
                  <div>
                    <label className="form-label">Select a Date</label>
                    {errors.date && <p className="form-error">{errors.date}</p>}
                    <Calendar selected={form.date} onSelect={(d) => set('date', d)} />
                    {form.date && (
                      <p className="selected-date-display">
                        Selected: <strong>{formatDate(form.date)}</strong>
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="form-label">Available Time Slots</label>
                    {errors.time && <p className="form-error">{errors.time}</p>}
                    {!form.date ? (
                      <p className="time-placeholder">Choose a date first to see available times.</p>
                    ) : (
                      <div className="time-slots">
                        {timeSlots.map(t => (
                          <button
                            key={t}
                            className={`time-slot ${form.time === t ? 'selected' : ''}`}
                            onClick={() => set('time', t)}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ══ STEP 3: Info ══ */}
            {step === 3 && (
              <div className="form-step">
                <div className="form-step__header">
                  <h2>Your <em>Information</em></h2>
                  <p>Tell us a bit about yourself so we can prepare your appointment.</p>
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
                    <label className="form-label">Skin Type</label>
                    <select
                      className="form-input"
                      value={form.skinType}
                      onChange={e => set('skinType', e.target.value)}
                    >
                      <option value="">Select skin type…</option>
                      {SKIN_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  <div className="form-group form-group--full">
                    <label className="form-label">Have you had permanent makeup before?</label>
                    <div className="toggle-btns">
                      {['Yes', 'No', 'Not sure'].map(opt => (
                        <button
                          key={opt}
                          className={`toggle-btn ${form.hadPMU === opt ? 'selected' : ''}`}
                          onClick={() => set('hadPMU', opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group form-group--full">
                    <label className="form-label">Special Requests or Notes</label>
                    <textarea
                      className="form-input form-textarea"
                      placeholder="Anything we should know before your appointment? Allergies, concerns, preferences…"
                      value={form.notes}
                      onChange={e => set('notes', e.target.value)}
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ══ STEP 4: Confirm ══ */}
            {step === 4 && (
              <div className="form-step">
                <div className="form-step__header">
                  <h2>Review &amp; <em>Confirm</em></h2>
                  <p>Double-check your details before submitting your request.</p>
                </div>
                <div className="confirm-card">
                  <div className="confirm-section">
                    <h4>Appointment Details</h4>
                    <div className="confirm-row">
                      <span>Service</span>
                      <strong>{selectedService?.name}</strong>
                    </div>
                    <div className="confirm-row">
                      <span>Price Range</span>
                      <strong>{selectedService?.price}</strong>
                    </div>
                    <div className="confirm-row">
                      <span>Duration</span>
                      <strong>{selectedService?.duration}</strong>
                    </div>
                    <div className="confirm-row">
                      <span>Date</span>
                      <strong>{formatDate(form.date)}</strong>
                    </div>
                    <div className="confirm-row">
                      <span>Time</span>
                      <strong>{form.time}</strong>
                    </div>
                  </div>
                  <div className="confirm-divider" />
                  <div className="confirm-section">
                    <h4>Your Information</h4>
                    <div className="confirm-row">
                      <span>Name</span>
                      <strong>{form.name}</strong>
                    </div>
                    <div className="confirm-row">
                      <span>Email</span>
                      <strong>{form.email}</strong>
                    </div>
                    <div className="confirm-row">
                      <span>Phone</span>
                      <strong>{form.phone}</strong>
                    </div>
                    {form.skinType && (
                      <div className="confirm-row">
                        <span>Skin Type</span>
                        <strong>{form.skinType}</strong>
                      </div>
                    )}
                    {form.hadPMU && (
                      <div className="confirm-row">
                        <span>Prior PMU</span>
                        <strong>{form.hadPMU}</strong>
                      </div>
                    )}
                    {form.notes && (
                      <div className="confirm-row confirm-row--notes">
                        <span>Notes</span>
                        <strong>{form.notes}</strong>
                      </div>
                    )}
                  </div>
                </div>
                <p className="confirm-disclaimer">
                  By confirming, you agree that this is a booking request.
                  We'll reach out within 24 hours to finalize your appointment.
                  A deposit may be required to hold your spot.
                </p>
              </div>
            )}

            {/* ── Navigation Buttons ── */}
            <div className="form-nav">
              {step > 1 && (
                <button className="btn btn-outline-pink" onClick={back}>
                  ← Back
                </button>
              )}
              <div style={{ flex: 1 }} />
              {step < 4 ? (
                <button className="btn btn-primary" onClick={next}>
                  Continue →
                </button>
              ) : (
                <button
                  className={`btn btn-primary ${submitting ? 'loading' : ''}`}
                  onClick={submit}
                  disabled={submitting}
                >
                  {submitting ? (
                    <><span className="spinner" /> Submitting…</>
                  ) : (
                    'Confirm Booking ✓'
                  )}
                </button>
              )}
            </div>
          </div>

          {/* ── Side Info ── */}
          <div className="booking-sidebar">
            <div className="booking-sidebar__card">
              <img src="/images/icon.jpg" alt="Impulsive Beauty" className="booking-sidebar__logo" />
              <h3>Impulsive Beauty</h3>
              <p>Luxury Permanent Makeup Studio</p>
            </div>
            <div className="booking-sidebar__info">
              <div className="sidebar-info-item">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z"/>
                </svg>
                <div>
                  <strong>Hours</strong>
                  <span>Mon–Sat: 10am–8pm · Sun: 11am–6pm</span>
                </div>
              </div>
              <div className="sidebar-info-item">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <div>
                  <strong>Phone</strong>
                  <span>(651) 280-5665</span>
                </div>
              </div>
              <div className="sidebar-info-item">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <div>
                  <strong>Email</strong>
                  <span>impulsivebeautymn@gmail.com</span>
                </div>
              </div>
            </div>
            {selectedService && (
              <div className="booking-sidebar__selected">
                <p className="selected-label">Selected Service</p>
                <div className="selected-svc-img img-zoom">
                  <img src={selectedService.image} alt={selectedService.name} />
                </div>
                <strong>{selectedService.name}</strong>
                <span>{selectedService.price} · {selectedService.duration}</span>
              </div>
            )}
          </div>
        </div>
      </section>

    </div>
  )
}
