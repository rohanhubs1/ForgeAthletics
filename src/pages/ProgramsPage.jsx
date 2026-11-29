import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROGRAMS_DATA } from '../data/programs';
import { PageTransition } from '../components/PageTransition';
import { SplitLetters } from '../components/SplitLetters';
import { SmartImage } from '../components/SmartMedia';
import { MagneticButton } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function ProgramsPage() {
  const navigate = useNavigate();
  const listRef = useRef(null);
  const floatRef = useRef(null);
  const [activeId, setActiveId] = useState('beginner-foundations');
  const [hoveredItem, setHoveredItem] = useState(null);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setCanHover(fine);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !listRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(listRef.current.querySelectorAll('.program-row'), {
        x: -36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: listRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!canHover || !floatRef.current) return;
    const x = e.clientX + 28;
    const y = e.clientY - 160;
    floatRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <PageTransition>
      <section className="page-hero">
        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            {PROGRAMS_DATA.eyebrow}
          </div>
          <h1 className="page-hero-title">
            <SplitLetters text={PROGRAMS_DATA.title} />
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '40ch' }}>
          {PROGRAMS_DATA.intro}
        </p>
      </section>

      <div className="program-highlight-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span
            className="mono-label"
            style={{
              border: '1px solid var(--text-primary)',
              color: 'var(--text-primary)',
              padding: '0.3rem 0.65rem',
            }}
          >
            {PROGRAMS_DATA.featuredCallout.badge}
          </span>
          <strong style={{ fontSize: '1.1rem', letterSpacing: '0.02em' }}>
            {PROGRAMS_DATA.featuredCallout.line}
          </strong>
        </div>
        <button
          type="button"
          className="mono-label"
          style={{ textDecoration: 'underline', cursor: 'pointer' }}
          onClick={() => {
            setActiveId(PROGRAMS_DATA.featuredCallout.programId);
            document.getElementById('prog-beginner-foundations')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          JUMP TO BEGINNER FOUNDATIONS ↓
        </button>
      </div>

      <section
        ref={listRef}
        className="programs-list"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredItem(null)}
      >
        {PROGRAMS_DATA.items.map((item) => {
          const isOpen = activeId === item.id;
          return (
            <div
              key={item.id}
              id={`prog-${item.id}`}
              className={`program-row ${item.featured ? 'is-featured' : ''}`}
              onMouseEnter={() => setHoveredItem(item)}
            >
              <button
                type="button"
                className="program-row-trigger"
                aria-expanded={isOpen}
                onClick={() => setActiveId(isOpen ? null : item.id)}
              >
                <span className="mono-label">{item.num}</span>
                <div>
                  <div className="program-row-name">{item.name}</div>
                  <div className="mono-label" style={{ marginTop: '0.4rem' }}>
                    {item.tagline}
                  </div>
                </div>
                <span className="mono-label" style={{ fontSize: '0.9rem' }}>
                  {isOpen ? '− CLOSE' : '+ EXPAND'}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="program-row-details">
                      <div>
                        <p style={{ color: '#3F3F46', marginBottom: '1.25rem' }}>
                          {item.description}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                          {item.outcomes.map((out) => (
                            <span
                              key={out}
                              className="mono-label"
                              style={{
                                border: '1px solid rgba(10, 10, 12, 0.2)',
                                color: '#0A0A0C',
                                padding: '0.35rem 0.65rem',
                                fontSize: '0.68rem',
                              }}
                            >
                              {out}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', color: '#0A0A0C' }}>
                        <div>
                          <div className="mono-label">DURATION</div>
                          <div>{item.duration}</div>
                        </div>
                        <div>
                          <div className="mono-label">LEVEL</div>
                          <div>{item.level}</div>
                        </div>
                        <div>
                          <div className="mono-label">SCHEDULE</div>
                          <div>{item.schedule}</div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
                        <div style={{ aspectRatio: '16 / 10', border: '1px solid rgba(10, 10, 12, 0.16)' }}>
                          <SmartImage
                            src={item.image}
                            alt={item.name}
                            fullColor
                            cursorLabel="VIEW"
                            label={item.name}
                          />
                        </div>
                        <MagneticButton
                          className="editorial-btn editorial-btn--dark-solid"
                          onClick={() => navigate('/contact')}
                        >
                          <span>BOOK TRIAL IN {item.name}</span>
                          <span>→</span>
                        </MagneticButton>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Floating cursor-following preview image (desktop hover) */}
        {canHover && hoveredItem && (
          <div
            ref={floatRef}
            className="floating-program-preview"
            aria-hidden="true"
          >
            <SmartImage
              src={hoveredItem.image}
              alt={hoveredItem.name}
              fullColor
              cursorLabel=""
              label={hoveredItem.name}
            />
          </div>
        )}
      </section>
    </PageTransition>
  );
}
