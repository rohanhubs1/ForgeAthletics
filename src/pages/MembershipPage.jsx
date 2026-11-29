import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEMBERSHIP_DATA } from '../data/membership';
import { PageTransition } from '../components/PageTransition';
import { SplitLetters } from '../components/SplitLetters';
import { MagneticButton } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

function AnimatedRupeePrice({ amount }) {
  const [display, setDisplay] = useState(amount);
  const prevRef = useRef(amount);

  useEffect(() => {
    const obj = { val: prevRef.current };
    const tween = gsap.to(obj, {
      val: amount,
      duration: 0.55,
      ease: 'power2.out',
      onUpdate: () => setDisplay(Math.round(obj.val)),
      onComplete: () => {
        prevRef.current = amount;
      },
    });
    return () => tween.kill();
  }, [amount]);

  return <span>₹{display.toLocaleString('en-IN')}</span>;
}

export function MembershipPage() {
  const navigate = useNavigate();
  const [billing, setBilling] = useState('yearly');
  const [openFaq, setOpenFaq] = useState(0);
  const panelsRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !panelsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(panelsRef.current.querySelectorAll('.tier-panel'), {
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: panelsRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, panelsRef);

    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <section className="page-hero">
        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            {MEMBERSHIP_DATA.eyebrow}
          </div>
          <h1 className="page-hero-title">
            <SplitLetters text={MEMBERSHIP_DATA.title} />
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '40ch' }}>
          {MEMBERSHIP_DATA.intro}
        </p>
      </section>

      <div className="billing-toggle-bar">
        <span className="mono-label">
          BILLING CYCLE · {billing === 'yearly' ? 'ANNUAL (SAVE ~15%)' : 'MONTH-TO-MONTH'}
        </span>

        <div className="billing-switch" role="group" aria-label="Billing interval">
          <button
            type="button"
            className={`billing-option ${billing === 'monthly' ? 'is-active' : ''}`}
            onClick={() => setBilling('monthly')}
          >
            MONTHLY
          </button>
          <button
            type="button"
            className={`billing-option ${billing === 'yearly' ? 'is-active' : ''}`}
            onClick={() => setBilling('yearly')}
          >
            YEARLY
          </button>
        </div>
      </div>

      <section ref={panelsRef} className="tiers-panels">
        {MEMBERSHIP_DATA.tiers.map((tier) => {
          const price = billing === 'yearly' ? tier.yearlyPrice : tier.monthlyPrice;
          return (
            <article className="tier-panel" key={tier.id}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-label">{tier.num}</span>
                  {tier.highlight && (
                    <span
                      className="mono-label"
                      style={{
                        border: '1px solid var(--text-primary)',
                        color: 'var(--text-primary)',
                        padding: '0.2rem 0.55rem',
                        fontSize: '0.65rem',
                      }}
                    >
                      MOST CHOSEN
                    </span>
                  )}
                </div>

                <h2
                  className="display-font"
                  style={{ fontSize: 'clamp(3rem, 5vw, 4.6rem)', marginTop: '1.25rem' }}
                >
                  {tier.name}
                </h2>
                <div className="mono-label" style={{ marginTop: '0.35rem' }}>
                  {tier.subtitle}
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                  <div className="tier-price">
                    <AnimatedRupeePrice amount={price} />
                  </div>
                  <span className="mono-label">/ MO</span>
                </div>

                <ul
                  style={{
                    marginTop: '2.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    borderTop: '1px solid var(--border-grid)',
                    paddingTop: '1.5rem',
                  }}
                >
                  {tier.features.map((feat, idx) => (
                    <motion.li
                      key={feat}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', gap: '0.75rem' }}
                    >
                      <span className="mono-label">0{idx + 1}</span>
                      <span>{feat}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <MagneticButton
                className={`editorial-btn ${tier.highlight ? 'editorial-btn--solid' : ''}`}
                onClick={() => navigate('/contact')}
              >
                <span>{tier.cta}</span>
                <span>→</span>
              </MagneticButton>
            </article>
          );
        })}
      </section>

      <section className="faq-section">
        <div className="mono-label" style={{ marginBottom: '0.75rem' }}>
          QUESTIONS
        </div>
        <h2 className="display-font" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', marginBottom: '2rem' }}>
          BEFORE YOUR FIRST SESSION
        </h2>

        <div>
          {MEMBERSHIP_DATA.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div className="faq-item" key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1.4rem 0',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)', fontWeight: 500 }}>
                    {faq.q}
                  </span>
                  <span className="mono-label">{isOpen ? '−' : '+'}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{ color: '#3F3F46', paddingBottom: '1.5rem', maxWidth: '64ch' }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
