import { useState } from 'react';
import { motion } from 'framer-motion';
import { CONTACT_DATA } from '../data/contact';
import { PageTransition } from '../components/PageTransition';
import { SplitLetters } from '../components/SplitLetters';
import { MagneticButton } from '../components/MagneticButton';
import { RealisticMap } from '../components/RealisticMap';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    goal: CONTACT_DATA.goals[0],
    preferredTime: CONTACT_DATA.preferredTimes[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <section className="page-hero">
        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            {CONTACT_DATA.eyebrow}
          </div>
          <h1 className="page-hero-title">
            <SplitLetters text={CONTACT_DATA.title} />
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '40ch' }}>
          {CONTACT_DATA.intro}
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-form-col">
          <div className="mono-label" style={{ marginBottom: '0.75rem' }}>
            DAY 1 INTAKE
          </div>
          <h2 className="display-font" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', marginBottom: '2rem' }}>
            {CONTACT_DATA.ctaHeadline}
          </h2>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                border: '1px solid #0A0A0C',
                borderRadius: 'var(--radius-glass)',
                padding: '2.5rem',
                background: '#0E0E10',
                color: '#F2F2F4',
              }}
            >
              <div className="mono-label" style={{ marginBottom: '0.75rem', color: '#A8A8B0' }}>
                BOOKING CONFIRMED
              </div>
              <h3 className="display-font" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}>
                SEE YOU ON THE FLOOR, {form.name.toUpperCase()}.
              </h3>
              <p style={{ color: '#A8A8B0', marginTop: '1rem', maxWidth: '44ch' }}>
                Our coaching desk has logged your {form.goal} trial request for {form.preferredTime}.
                Bring flat shoes, water, and zero ego.
              </p>
              <button
                type="button"
                className="editorial-btn editorial-btn--solid"
                style={{ marginTop: '2rem' }}
                onClick={() => setSubmitted(false)}
              >
                SUBMIT ANOTHER REQUEST
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="field-group">
                <label className="mono-label" htmlFor="contact-name">
                  01 / FULL NAME *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="field-input"
                />
                <div className="field-focus-bar" />
              </div>

              <div className="field-group">
                <label className="mono-label" htmlFor="contact-phone">
                  02 / PHONE OR WHATSAPP *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="field-input"
                />
                <div className="field-focus-bar" />
              </div>

              <div className="field-group">
                <label className="mono-label" htmlFor="contact-goal">
                  03 / PRIMARY GOAL
                </label>
                <select
                  id="contact-goal"
                  value={form.goal}
                  onChange={(e) => setForm({ ...form, goal: e.target.value })}
                  className="field-input"
                >
                  {CONTACT_DATA.goals.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <div className="field-focus-bar" />
              </div>

              <div className="field-group">
                <label className="mono-label" htmlFor="contact-time">
                  04 / PREFERRED TIME WINDOW
                </label>
                <select
                  id="contact-time"
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="field-input"
                >
                  {CONTACT_DATA.preferredTimes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <div className="field-focus-bar" />
              </div>

              <div className="field-group">
                <label className="mono-label" htmlFor="contact-msg">
                  05 / NOTES OR INJURIES (OPTIONAL)
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  placeholder="Anything your Day-1 coach should know..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="field-input"
                  style={{ resize: 'vertical' }}
                />
                <div className="field-focus-bar" />
              </div>

              <div style={{ marginTop: '2.25rem' }}>
                <MagneticButton type="submit" className="editorial-btn editorial-btn--dark-solid">
                  <span>BOOK A FREE TRIAL</span>
                  <span>→</span>
                </MagneticButton>
              </div>
            </form>
          )}
        </div>

        <div className="contact-info-col">
          <RealisticMap districtLabel={CONTACT_DATA.location.district} />

          <div style={{ borderTop: '1px solid rgba(10, 10, 12, 0.14)', paddingTop: '1.5rem' }}>
            <div className="mono-label" style={{ marginBottom: '0.45rem' }}>
              ADDRESS (PLACEHOLDER)
            </div>
            <p style={{ color: '#3F3F46' }}>{CONTACT_DATA.location.address}</p>
          </div>

          <div style={{ borderTop: '1px solid rgba(10, 10, 12, 0.14)', paddingTop: '1.5rem' }}>
            <div className="mono-label" style={{ marginBottom: '0.45rem' }}>
              HOURS
            </div>
            <p style={{ color: '#3F3F46' }}>{CONTACT_DATA.location.hours}</p>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(10, 10, 12, 0.14)',
              paddingTop: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
            }}
          >
            <div className="mono-label">DIRECT CHANNELS (REPLACE WITH YOUR LINKS)</div>
            <button
              type="button"
              onClick={() => document.getElementById('contact-name')?.focus()}
              className="editorial-btn editorial-btn--dark"
              style={{ justifyContent: 'space-between' }}
            >
              <span>{CONTACT_DATA.location.whatsappLabel}</span>
              <span>↗</span>
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('contact-name')?.focus()}
              className="editorial-btn editorial-btn--dark"
              style={{ justifyContent: 'space-between' }}
            >
              <span>INSTAGRAM · {CONTACT_DATA.location.instagramLabel}</span>
              <span>↗</span>
            </button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
