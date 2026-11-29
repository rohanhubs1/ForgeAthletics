import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRAINERS_DATA } from '../data/trainers';
import { PageTransition } from '../components/PageTransition';
import { SplitLetters } from '../components/SplitLetters';
import { SmartImage } from '../components/SmartMedia';

gsap.registerPlugin(ScrollTrigger);

function TrainerCard({ trainer, onSelect }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <article
      ref={cardRef}
      className="trainer-card"
      onClick={() => onSelect(trainer)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(trainer);
        }
      }}
      style={{ transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="mono-label">{trainer.num}</span>
        <span className="mono-label">{trainer.experience}</span>
      </div>

      <div className="trainer-portrait-wrap">
        <SmartImage
          src={trainer.image}
          alt={trainer.name}
          colorOnHover
          cursorLabel="VIEW"
          label={trainer.name}
        />
      </div>

      <div>
        <div className="trainer-name-slide">
          <h2 className="trainer-name-text">{trainer.name}</h2>
        </div>
        <div className="mono-label" style={{ marginTop: '0.4rem' }}>
          {trainer.role}
        </div>
      </div>
    </article>
  );
}

export function TrainersPage() {
  const gridRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current.querySelectorAll('.trainer-card'), {
        clipPath: 'inset(18% 0 0 0)',
        opacity: 0,
        y: 32,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <PageTransition>
      <section className="page-hero">
        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            {TRAINERS_DATA.eyebrow}
          </div>
          <h1 className="page-hero-title">
            <SplitLetters text={TRAINERS_DATA.title} />
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '40ch' }}>
          {TRAINERS_DATA.intro}
        </p>
      </section>

      <section ref={gridRef} className="trainers-grid">
        {TRAINERS_DATA.items.map((trainer) => (
          <TrainerCard key={trainer.id} trainer={trainer} onSelect={setSelected} />
        ))}
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="trainer-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} profile`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ minHeight: '45vh', borderRight: '1px solid var(--border-grid)' }}>
              <SmartImage
                src={selected.image}
                alt={selected.name}
                cursorLabel=""
                label={selected.name}
              />
            </div>

            <div
              style={{
                padding: 'clamp(2rem, 5vw, 4.5rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '2rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono-label">
                  COACH PROFILE · {selected.experience}
                </span>
                <button
                  type="button"
                  className="menu-trigger"
                  onClick={() => setSelected(null)}
                >
                  CLOSE ×
                </button>
              </div>

              <div>
                <h2 className="display-font" style={{ fontSize: 'clamp(3rem, 7vw, 6.2rem)' }}>
                  {selected.name}
                </h2>
                <div className="mono-label" style={{ marginTop: '0.5rem' }}>
                  {selected.role}
                </div>

                <blockquote
                  style={{
                    marginTop: '2rem',
                    paddingLeft: '1.25rem',
                    borderLeft: '2px solid var(--text-primary)',
                    fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)',
                  }}
                >
                  “{selected.quote}”
                </blockquote>

                <p style={{ color: 'var(--text-secondary)', marginTop: '1.5rem', maxWidth: '52ch' }}>
                  {selected.bio}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1.5rem', borderTop: '1px solid var(--border-grid)', paddingTop: '1.5rem' }}>
                <div>
                  <div className="mono-label" style={{ marginBottom: '0.6rem' }}>
                    SPECIALTIES
                  </div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', color: 'var(--text-secondary)' }}>
                    {selected.specialties.map((s) => (
                      <li key={s}>— {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="mono-label" style={{ marginBottom: '0.6rem' }}>
                    CERTIFICATIONS
                  </div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', color: 'var(--text-secondary)' }}>
                    {selected.certifications.map((c) => (
                      <li key={c}>— {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
