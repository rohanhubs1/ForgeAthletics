import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOME_DATA } from '../data/home';
import { SITE_DATA } from '../data/site';
import { PageTransition } from '../components/PageTransition';
import { SplitLetters } from '../components/SplitLetters';
import { MarqueeBand } from '../components/MarqueeBand';
import { MagneticButton } from '../components/MagneticButton';
import { SmartImage, SmartVideo } from '../components/SmartMedia';
import { DumbbellLifter } from '../components/DumbbellLifter';
import { BMICalculator } from '../components/BMICalculator';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const introRef = useRef(null);
  const servicesRef = useRef(null);
  const manifestoRef = useRef(null);
  const statsRef = useRef(null);
  const horizWrapRef = useRef(null);
  const horizTrackRef = useRef(null);
  const equipmentRef = useRef(null);
  const reelsRef = useRef(null);
  const transformRef = useRef(null);
  const ctaRef = useRef(null);
  const sliderBoxRef = useRef(null);

  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const [repTick, setRepTick] = useState(1);
  const [selectedBayIdx, setSelectedBayIdx] = useState(null);

  useEffect(() => {
    if (selectedBayIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedBayIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedBayIdx((i) => (i + 1) % HOME_DATA.equipmentShowcase.featured.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedBayIdx((i) =>
          (i - 1 + HOME_DATA.equipmentShowcase.featured.length) %
          HOME_DATA.equipmentShowcase.featured.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedBayIdx]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRepTick((prev) => (prev >= 12 ? 1 : prev + 1));
    }, 1100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      manifestoRef.current?.querySelectorAll('.manifesto-word').forEach((w) => {
        w.style.color = '#EDEDED';
      });
      return;
    }

    const ctx = gsap.context(() => {
      // 0. HERO HEADLINE: Scrubbed opposite horizontal split + subtle scale on scroll
      const heroLines = rootRef.current?.querySelectorAll('.hero-headline-line');
      if (heroLines?.length === 2) {
        gsap.to(heroLines[0], {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to(heroLines[1], {
          xPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 1. INTRODUCING LINE: Mask reveal + glassy card slide
      if (introRef.current) {
        gsap.from(introRef.current.querySelector('.intro-card'), {
          x: -44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }

      // 2. SERVICES OFFERED: Staggered rise-in
      const serviceCards = servicesRef.current?.querySelectorAll('.service-card');
      if (serviceCards?.length) {
        gsap.from(serviceCards, {
          y: 42,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }

      // 3. MANIFESTO: Pinned word-by-word reveal on scroll
      const words = manifestoRef.current?.querySelectorAll('.manifesto-word');
      if (words?.length) {
        gsap.to(words, {
          color: '#EDEDED',
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: manifestoRef.current,
            start: 'top top',
            end: '+=135%',
            pin: true,
            scrub: 0.6,
          },
        });
      }

      // 4. STATS STRIP: Scale-in + number count-up
      const statEls = statsRef.current?.querySelectorAll('[data-stat-target]');
      if (statEls?.length) {
        gsap.from(statsRef.current.querySelectorAll('.stat-cell'), {
          scale: 0.92,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        statEls.forEach((el) => {
          const target = Number(el.getAttribute('data-stat-target')) || 0;
          const suffix = el.getAttribute('data-stat-suffix') || '';
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 82%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val).toLocaleString('en-IN')}${suffix}`;
            },
          });
        });
      }

      // 5. TRAINING STYLES: Horizontal Pinned Scroll with initial hold on Card 1 (desktop)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 960px)', () => {
        const track = horizTrackRef.current;
        const wrap = horizWrapRef.current;
        if (!track || !wrap) return;

        const scrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

        const horizTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: 'top top+=74',
            end: () => `+=${scrollDistance() + 560}`,
            pin: true,
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        });

        // Hold briefly so Card 1 is 100% visible before horizontal scroll begins
        horizTl
          .to({}, { duration: 0.22 })
          .to(track, {
            x: () => -scrollDistance(),
            ease: 'none',
            duration: 1,
          })
          .to({}, { duration: 0.12 });

        track.querySelectorAll('.style-panel-media').forEach((mediaEl, idx) => {
          if (idx === 0) {
            gsap.set(mediaEl, { clipPath: 'inset(0% 0% 0% 0%)' });
            return;
          }
          gsap.fromTo(
            mediaEl,
            { clipPath: 'inset(12% 8% 12% 8%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: mediaEl,
                containerAnimation: horizTl,
                start: 'left 92%',
                end: 'left 55%',
                scrub: true,
              },
            }
          );
        });
      });

      // 6. MACHINES & EQUIPMENT: Clip-path reveal + subtle alternating parallax
      const eqCards = equipmentRef.current?.querySelectorAll('.equipment-card');
      if (eqCards?.length) {
        gsap.from(eqCards, {
          clipPath: 'inset(16% 0 0 0)',
          opacity: 0,
          y: 30,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: equipmentRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }

      // 7. VIDEO REELS: Skew-Y staggered entrance
      const reelCards = reelsRef.current?.querySelectorAll('.reel-card');
      if (reelCards?.length) {
        gsap.from(reelCards, {
          y: 64,
          skewY: 4,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: reelsRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }

      // 8. TRANSFORMATION: Horizontal mask slide + scrubbed image parallax
      if (transformRef.current) {
        const box = transformRef.current.querySelector('.ba-slider-box');
        gsap.fromTo(
          box,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.05,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: transformRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          box.querySelectorAll('.smart-media-wrap'),
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: transformRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // 9. FINAL CTA: Vertical clip-path curtain reveal
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current.querySelector('.day1-cta-title'),
          { clipPath: 'inset(100% 0 0 0)', y: 40 },
          {
            clipPath: 'inset(0% 0 0 0)',
            y: 0,
            duration: 0.9,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const updateSliderFromEvent = (clientX) => {
    const box = sliderBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  const manifestoWords = HOME_DATA.manifesto.statement.split(' ');

  return (
    <PageTransition>
      <div ref={rootRef}>
        {/* 1. HERO (REMOTION 10S VIDEO WITH BATTLE ROPES & CURVY DISPLAY HEADLINE) */}
        <section className="hero-section">
          <div className="hero-bg-media">
            <div className="hero-ken-burns">
              <SmartVideo
                src={HOME_DATA.hero.video}
                poster={HOME_DATA.hero.poster}
                alt="Forge Athletics battle rope and strength training"
                autoPlay
                eager
                fullColor
                cursorLabel=""
                label="HERO FILM"
              />
            </div>
          </div>
          <div className="hero-scrim" aria-hidden="true" />

          <div className="hero-content">
            <div className="hero-top-meta">
              <span className="mono-label">{HOME_DATA.hero.eyebrowLeft}</span>
              <span className="mono-label">{HOME_DATA.hero.eyebrowRight}</span>
            </div>

            <h1 className="hero-headline">
              <span className="hero-headline-line hero-headline-line--serif">
                <SplitLetters text={HOME_DATA.hero.line1} delay={0.14} />
              </span>
              <span className="hero-headline-line">
                <SplitLetters text={HOME_DATA.hero.line2} delay={0.42} />
              </span>
            </h1>

            <motion.div
              className="hero-headline-accent-bar"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />

            <div className="hero-bottom-row">
              <p className="hero-subcopy">{HOME_DATA.hero.subcopy}</p>
              <div className="scroll-cue">
                <span className="mono-label">{HOME_DATA.hero.scrollCue}</span>
                <span className="scroll-cue-line" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE BAND */}
        <MarqueeBand text={SITE_DATA.marqueeText} />

        {/* 2. INTRODUCING LINE SECTION */}
        <section ref={introRef} className="intro-section">
          <div className="intro-bg-wrap">
            <SmartImage
              src={HOME_DATA.intro.image}
              alt="Obsidian gym floor with calibrated dumbbells and barbell"
              eager
              cursorLabel=""
              label="FORGE FLOOR"
            />
          </div>
          <div className="intro-bg-scrim" aria-hidden="true" />

          <div className="intro-card glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="mono-label">{HOME_DATA.intro.eyebrow}</span>
              <DumbbellLifter compact />
            </div>

            <h2 className="display-font" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.8rem)' }}>
              {HOME_DATA.intro.headline}
            </h2>

            <p style={{ color: 'var(--text-secondary)', marginTop: '1.15rem', fontSize: '1.02rem' }}>
              {HOME_DATA.intro.body}
            </p>

            <ul className="intro-highlights">
              {HOME_DATA.intro.highlights.map((pt, i) => (
                <li key={pt} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <span className="mono-label">0{i + 1}</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{pt}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: '1.75rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <MagneticButton
                className="editorial-btn editorial-btn--solid"
                onClick={() => navigate('/contact')}
              >
                <span>BOOK FREE TRIAL</span>
                <span>→</span>
              </MagneticButton>
              <MagneticButton
                className="editorial-btn"
                onClick={() => navigate('/programs')}
              >
                <span>EXPLORE PROGRAMS</span>
              </MagneticButton>
            </div>
          </div>
        </section>

        {/* 3. WHAT SERVICES WE OFFER (LIGHT GALLERY SECTION WITH FULL-COLOR IMAGES) */}
        <section ref={servicesRef} className="services-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="mono-label">{HOME_DATA.services.sectionLabel}</span>
              <h2 className="display-font" style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.6rem)', marginTop: '0.45rem' }}>
                {HOME_DATA.services.heading}
              </h2>
            </div>
            <p style={{ color: '#3F3F46', maxWidth: '38ch' }}>
              {HOME_DATA.services.intro}
            </p>
          </div>

          <div className="services-grid">
            {HOME_DATA.services.items.map((svc) => (
              <article
                key={svc.num}
                className="service-card"
                onClick={() => navigate(svc.path)}
                style={{ cursor: 'pointer' }}
              >
                <div className="service-card-media">
                  <SmartImage
                    src={svc.image}
                    alt={svc.title}
                    fullColor
                    cursorLabel="VIEW"
                    label={svc.title}
                  />
                </div>
                <div className="service-card-body">
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                      <span className="mono-label">{svc.num}</span>
                      <span className="mono-label" style={{ fontSize: '0.65rem' }}>{svc.meta}</span>
                    </div>
                    <h3 className="display-font" style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)' }}>
                      {svc.title}
                    </h3>
                    <p style={{ color: '#3F3F46', fontSize: '0.94rem', marginTop: '0.55rem' }}>
                      {svc.description}
                    </p>
                  </div>

                  <div className="mono-label" style={{ borderTop: '1px solid rgba(10, 10, 12, 0.12)', paddingTop: '0.85rem', display: 'flex', justifyContent: 'space-between', color: '#0A0A0C' }}>
                    <span>VIEW TRACK</span>
                    <span>→</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. MANIFESTO / PHILOSOPHY (PINNED WORD-BY-WORD) */}
        <section ref={manifestoRef} className="manifesto-section">
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.34,
              pointerEvents: 'none',
            }}
          >
            <SmartImage
              src={HOME_DATA.manifesto.bgImage}
              alt="Macro training detail"
              fullColor
              cursorLabel=""
              label=""
            />
          </div>
          <div className="manifesto-header" style={{ position: 'relative', zIndex: 2 }}>
            <span className="mono-label">{HOME_DATA.manifesto.index}</span>
            <span className="mono-label">{HOME_DATA.manifesto.tag}</span>
          </div>

          <h2 className="manifesto-quote" style={{ position: 'relative', zIndex: 2 }}>
            {manifestoWords.map((word, idx) => (
              <span className="manifesto-word" key={`${word}-${idx}`}>
                {word}
              </span>
            ))}
          </h2>

          <div className="manifesto-footer" style={{ position: 'relative', zIndex: 2 }}>
            <p className="manifesto-subline">{HOME_DATA.manifesto.subline}</p>

            <div className="day-one-ticker" aria-label="Dumbbell lift training indicator">
              <DumbbellLifter compact />
              <div>
                <div className="mono-label" style={{ fontSize: '0.62rem' }}>
                  {HOME_DATA.manifesto.tickerLabel} · REP {String(repTick).padStart(2, '0')}
                </div>
                <div
                  className="display-font"
                  style={{ fontSize: '1.6rem', letterSpacing: '0.04em' }}
                >
                  DAY 1
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. STATS STRIP */}
        <section ref={statsRef} className="stats-strip" aria-label="Gym metrics">
          {HOME_DATA.stats.map((stat) => (
            <div className="stat-cell" key={stat.index}>
              <span className="mono-label">{stat.index}</span>
              <div>
                <div
                  className="stat-number"
                  data-stat-target={stat.value}
                  data-stat-suffix={stat.suffix}
                >
                  {stat.value.toLocaleString('en-IN')}
                  {stat.suffix}
                </div>
                <div className="mono-label" style={{ marginTop: '0.6rem' }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 6. TRAINING STYLES (HORIZONTAL PINNED SCROLL) */}
        <section ref={horizWrapRef} className="horizontal-pin-section">
          <div className="horizontal-header-bar">
            <div>
              <div className="mono-label">{HOME_DATA.trainingStyles.sectionLabel}</div>
              <h2
                className="display-font"
                style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)', marginTop: '0.4rem' }}
              >
                {HOME_DATA.trainingStyles.heading}
              </h2>
            </div>
            <span className="mono-label">01 — 04</span>
          </div>

          <div ref={horizTrackRef} className="horizontal-track">
            {HOME_DATA.trainingStyles.items.map((item) => (
              <article
                className="style-panel"
                key={item.num}
                onClick={() => navigate(item.path)}
                style={{ cursor: 'pointer' }}
              >
                <div className="style-panel-media">
                  <span className="style-panel-overlay-num">{item.num}</span>
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    forceGrayscale
                    cursorLabel="VIEW"
                    label={item.title}
                  />
                </div>
                <div className="style-panel-info">
                  <div>
                    <h3 className="style-panel-title">{item.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="mono-label" style={{ fontSize: '0.68rem' }}>
                    {item.metric}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 7. MACHINES & EQUIPMENT PHOTO SHOWCASE */}
        <section ref={equipmentRef} className="equipment-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="mono-label">{HOME_DATA.equipmentShowcase.sectionLabel}</span>
              <h2 className="display-font" style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.6rem)', marginTop: '0.45rem' }}>
                {HOME_DATA.equipmentShowcase.heading}
              </h2>
            </div>
            <MagneticButton className="editorial-btn" onClick={() => navigate('/facility')}>
              <span>FULL FACILITY & SPECS</span>
              <span>→</span>
            </MagneticButton>
          </div>

          <div className="equipment-grid">
            {HOME_DATA.equipmentShowcase.featured.map((item, idx) => (
              <article
                key={item.code}
                className="equipment-card glass-panel"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedBayIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedBayIdx(idx);
                  }
                }}
              >
                <div className="equipment-card-media">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    fullColor
                    cursorLabel="VIEW"
                    label={item.code}
                  />
                </div>
                <div className="equipment-card-info">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="mono-label">{item.code}</span>
                    <span className="mono-label" style={{ fontSize: '0.62rem' }}>
                      INSPECT →
                    </span>
                  </div>
                  <h3 className="display-font" style={{ fontSize: '1.45rem', lineHeight: 0.95 }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{item.spec}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 8. VIDEO REEL GALLERY */}
        <section ref={reelsRef} className="reel-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="mono-label">{HOME_DATA.reelGallery.sectionLabel}</div>
              <h2
                className="display-font"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', marginTop: '0.4rem' }}
              >
                {HOME_DATA.reelGallery.heading}
              </h2>
            </div>
            <span className="mono-label">HOVER CLIP TO PLAY</span>
          </div>

          <div className="reel-grid">
            {HOME_DATA.reelGallery.clips.map((clip) => (
              <div className="reel-card" key={clip.num}>
                <SmartVideo
                  src={clip.video}
                  poster={clip.poster}
                  alt={clip.title}
                  hoverPlay
                  forceGrayscale
                  cursorLabel="PLAY"
                  label={clip.title}
                />
                <div className="reel-card-caption">
                  <div>
                    <div className="mono-label" style={{ fontSize: '0.64rem' }}>
                      {clip.num}
                    </div>
                    <div className="display-font" style={{ fontSize: '1.65rem' }}>
                      {clip.title}
                    </div>
                  </div>
                  <span className="mono-label">{clip.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. TRANSFORMATION SLIDER (CONCRETE LIGHT SECTION + DRAGGABLE COMPARISON) */}
        <section ref={transformRef} className="transform-section">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <span className="mono-label">{HOME_DATA.transformation.sectionLabel}</span>
            <h2 className="display-font" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)' }}>
              {HOME_DATA.transformation.heading}
            </h2>
            <p style={{ color: '#3F3F46', maxWidth: '40ch' }}>
              {HOME_DATA.transformation.copy}
            </p>

            <div style={{ borderTop: '1px solid rgba(10, 10, 12, 0.16)', marginTop: '0.75rem' }}>
              {HOME_DATA.transformation.metrics.map((m) => (
                <div
                  key={m.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.9rem 0',
                    borderBottom: '1px solid rgba(10, 10, 12, 0.16)',
                  }}
                >
                  <span className="mono-label">{m.label}</span>
                  <span style={{ fontWeight: 600, color: '#0A0A0C' }}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            ref={sliderBoxRef}
            className={`ba-slider-box ${dragging ? 'is-dragging' : ''}`}
            data-cursor="DRAG"
            onPointerDown={(e) => {
              e.preventDefault();
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // ignore if unsupported
              }
              isDraggingRef.current = true;
              setDragging(true);
              updateSliderFromEvent(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDraggingRef.current) return;
              updateSliderFromEvent(e.clientX);
            }}
            onPointerUp={(e) => {
              try {
                e.currentTarget.releasePointerCapture(e.pointerId);
              } catch {
                // ignore
              }
              isDraggingRef.current = false;
              setDragging(false);
            }}
            onPointerCancel={() => {
              isDraggingRef.current = false;
              setDragging(false);
            }}
            role="slider"
            aria-label="Before and after transformation comparison"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(4, p - 4));
              if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(96, p + 4));
            }}
          >
            <div className="ba-layer ba-layer--after">
              <SmartImage
                src={HOME_DATA.transformation.afterImage}
                alt="After 16 weeks at Forge Athletics"
                cursorLabel="DRAG"
                label={HOME_DATA.transformation.afterLabel}
              />
            </div>

            <div
              className="ba-layer"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <SmartImage
                src={HOME_DATA.transformation.beforeImage}
                alt="Day 1 baseline"
                cursorLabel="DRAG"
                label={HOME_DATA.transformation.beforeLabel}
              />
            </div>

            <div className="ba-divider-line" style={{ left: `${sliderPos}%` }} />
            <div className="ba-handle" style={{ left: `${sliderPos}%` }}>
              ◄ ►
            </div>

            <span
              className="mono-label"
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                zIndex: 7,
                background: 'rgba(10,10,10,0.8)',
                padding: '0.3rem 0.55rem',
                border: '1px solid var(--border-grid)',
              }}
            >
              {HOME_DATA.transformation.beforeLabel}
            </span>
            <span
              className="mono-label"
              style={{
                position: 'absolute',
                bottom: '1rem',
                right: '1rem',
                zIndex: 7,
                background: 'rgba(10,10,10,0.8)',
                padding: '0.3rem 0.55rem',
                border: '1px solid var(--border-grid)',
              }}
            >
              {HOME_DATA.transformation.afterLabel}
            </span>
          </div>
        </section>

        {/* 10. BMI & TRAINING CALCULATOR (CRISP WHITE EDITORIAL SECTION) */}
        <BMICalculator />

        {/* 11. FINAL CTA */}
        <section ref={ctaRef} className="day1-cta-section">
          <span className="mono-label">{HOME_DATA.finalCta.eyebrow}</span>
          <h2 className="day1-cta-title">{HOME_DATA.finalCta.headline}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '38ch', fontSize: '1.1rem' }}>
            {HOME_DATA.finalCta.subcopy}
          </p>
          <MagneticButton
            className="editorial-btn editorial-btn--solid"
            onClick={() => navigate('/membership')}
          >
            <span>{HOME_DATA.finalCta.buttonText}</span>
            <span>→</span>
          </MagneticButton>
        </section>

        {/* EQUIPMENT BAY DETAIL MODAL */}
        <AnimatePresence>
          {selectedBayIdx !== null && (() => {
            const bay = HOME_DATA.equipmentShowcase.featured[selectedBayIdx];
            const total = HOME_DATA.equipmentShowcase.featured.length;
            return (
              <motion.div
                className="equipment-modal-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={bay.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedBayIdx(null)}
              >
                <motion.div
                  className="equipment-modal-card glass-panel"
                  initial={{ y: 24, scale: 0.97, opacity: 0 }}
                  animate={{ y: 0, scale: 1, opacity: 1 }}
                  exit={{ y: 20, scale: 0.97, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div style={{ minHeight: '280px', borderRight: '1px solid var(--glass-border)' }}>
                    <SmartImage
                      src={bay.image}
                      alt={bay.title}
                      fullColor
                      cursorLabel=""
                      label={bay.code}
                    />
                  </div>

                  <div
                    style={{
                      padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1.5rem',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="mono-label">{bay.code}</span>
                        <button
                          type="button"
                          className="menu-trigger"
                          onClick={() => setSelectedBayIdx(null)}
                        >
                          CLOSE ×
                        </button>
                      </div>

                      <h3
                        className="display-font"
                        style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)', marginTop: '1.25rem', lineHeight: 0.95 }}
                      >
                        {bay.title}
                      </h3>

                      <p className="mono-label" style={{ marginTop: '0.65rem', color: 'var(--text-primary)' }}>
                        {bay.spec}
                      </p>

                      <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '0.96rem' }}>
                        {bay.details}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                        <button
                          type="button"
                          className="menu-trigger"
                          onClick={() => setSelectedBayIdx((selectedBayIdx - 1 + total) % total)}
                        >
                          ← PREV BAY
                        </button>
                        <button
                          type="button"
                          className="menu-trigger"
                          onClick={() => setSelectedBayIdx((selectedBayIdx + 1) % total)}
                        >
                          NEXT BAY →
                        </button>
                      </div>

                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <MagneticButton
                          className="editorial-btn editorial-btn--solid"
                          onClick={() => {
                            setSelectedBayIdx(null);
                            navigate('/facility');
                          }}
                        >
                          <span>FULL FACILITY</span>
                          <span>→</span>
                        </MagneticButton>
                        <MagneticButton
                          className="editorial-btn"
                          onClick={() => {
                            setSelectedBayIdx(null);
                            navigate('/contact');
                          }}
                        >
                          <span>BOOK TRIAL</span>
                        </MagneticButton>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
