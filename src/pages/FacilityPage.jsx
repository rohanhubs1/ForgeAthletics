import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FACILITY_DATA } from '../data/facility';
import { PageTransition } from '../components/PageTransition';
import { SplitLetters } from '../components/SplitLetters';
import { SmartImage, SmartVideo } from '../components/SmartMedia';

gsap.registerPlugin(ScrollTrigger);

export function FacilityPage() {
  const galleryRef = useRef(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !galleryRef.current) return;

    const ctx = gsap.context(() => {
      const items = galleryRef.current.querySelectorAll('.masonry-item');
      gsap.from(items, {
        scale: 0.94,
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: galleryRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      items.forEach((item, idx) => {
        const media = item.querySelector('.smart-media-wrap');
        if (!media) return;
        gsap.fromTo(
          media,
          { yPercent: idx % 2 === 0 ? -4 : 4 },
          {
            yPercent: idx % 2 === 0 ? 4 : -4,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, galleryRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <PageTransition>
      <section className="page-hero">
        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            {FACILITY_DATA.eyebrow}
          </div>
          <h1 className="page-hero-title">
            <SplitLetters text={FACILITY_DATA.title} />
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '40ch' }}>
          {FACILITY_DATA.intro}
        </p>
      </section>

      <section className="facility-video-band">
        <SmartVideo
          src={FACILITY_DATA.tourVideo.video}
          poster={FACILITY_DATA.tourVideo.poster}
          alt="Facility floor walkthrough"
          autoPlay
          cursorLabel="PLAY"
          label={FACILITY_DATA.tourVideo.label}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '1.25rem',
            left: 'var(--gutter)',
            zIndex: 2,
            background: 'rgba(10,10,10,0.82)',
            border: '1px solid var(--border-grid)',
            padding: '0.45rem 0.75rem',
          }}
        >
          <span className="mono-label">{FACILITY_DATA.tourVideo.label}</span>
        </div>
      </section>

      <section ref={galleryRef} className="masonry-gallery">
        {FACILITY_DATA.gallery.map((item) => (
          <article
            key={item.id}
            className="masonry-item"
            onClick={() => setLightboxItem(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxItem(item);
              }
            }}
          >
            <div style={{ aspectRatio: item.aspect }}>
              <SmartImage
                src={item.image}
                alt={item.title}
                fullColor
                cursorLabel="VIEW"
                label={item.zone}
              />
            </div>
            <div
              style={{
                padding: '1rem 1.15rem',
                borderTop: '1px solid var(--border-grid)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span className="display-font" style={{ fontSize: '1.45rem' }}>
                {item.title}
              </span>
              <span className="mono-label" style={{ fontSize: '0.68rem' }}>
                {item.zone}
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="editorial-table-section">
        <div>
          <div className="mono-label" style={{ marginBottom: '0.75rem' }}>
            INVENTORY SPECIFICATION
          </div>
          <h2 className="display-font" style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', marginBottom: '1.5rem' }}>
            CALIBRATED HARDWARE
          </h2>

          <div style={{ borderTop: '1px solid rgba(10, 10, 12, 0.14)' }}>
            {FACILITY_DATA.equipment.map((eq) => (
              <div className="spec-row" key={eq.code}>
                <span className="mono-label">{eq.code}</span>
                <span>{eq.item}</span>
                <span className="mono-label" style={{ color: '#0A0A0C', fontWeight: 700 }}>
                  {eq.qty}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mono-label" style={{ marginBottom: '0.75rem' }}>
            OPERATING HOURS
          </div>
          <h2 className="display-font" style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', marginBottom: '1.5rem' }}>
            FLOOR SCHEDULE
          </h2>

          <div style={{ borderTop: '1px solid rgba(10, 10, 12, 0.14)' }}>
            {FACILITY_DATA.hours.map((row) => (
              <div
                key={row.day}
                style={{ padding: '1.1rem 0', borderBottom: '1px solid rgba(10, 10, 12, 0.14)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span className="mono-label" style={{ color: '#0A0A0C', fontWeight: 700 }}>
                    {row.day}
                  </span>
                  <span className="mono-label">{row.time}</span>
                </div>
                <p style={{ color: '#3F3F46', fontSize: '0.9rem' }}>{row.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className="lightbox-modal"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono-label">
                {lightboxItem.zone} · {lightboxItem.title}
              </span>
              <button type="button" className="menu-trigger" onClick={() => setLightboxItem(null)}>
                CLOSE ×
              </button>
            </div>

            <div style={{ flex: 1, marginBlock: '1.25rem', border: '1px solid var(--border-grid)', overflow: 'hidden' }}>
              <SmartImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                cursorLabel=""
                label={lightboxItem.title}
              />
            </div>

            <div className="mono-label">PRESS ESC OR CLICK CLOSE TO RETURN</div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
