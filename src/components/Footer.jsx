import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_DATA } from '../data/site';
import logoStacked from '../assets/logos/forge-logo-stacked.svg';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const wrapRef = useRef(null);
  const fillRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const wrap = wrapRef.current;
    const fill = fillRef.current;
    if (!wrap || !fill) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fill.style.clipPath = 'inset(0% 0 0 0)';
      return;
    }

    let ctx;
    // Wait until AnimatePresence route swap settles so trigger positions are accurate
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          fill,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 96%',
              end: 'bottom 94%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }, wrap);
      ScrollTrigger.refresh();
    }, 480);

    return () => {
      clearTimeout(timer);
      ctx?.revert();
    };
  }, [pathname]);

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <img
            src={logoStacked}
            alt={SITE_DATA.gymName}
            style={{ height: '72px', width: 'auto', marginBottom: '1rem' }}
          />
          <p style={{ maxWidth: '34ch', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            {SITE_DATA.footer.statement}
          </p>
        </div>

        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            NAVIGATION
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {SITE_DATA.navLinks.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            FLOOR ADDRESS
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
            {SITE_DATA.footer.address}
          </p>
          <p className="mono-label" style={{ fontSize: '0.7rem' }}>
            {SITE_DATA.footer.hours}
          </p>
        </div>

        <div>
          <div className="mono-label" style={{ marginBottom: '0.9rem' }}>
            DIRECT LINE
          </div>
          <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', marginBottom: '0.35rem' }}>
            {SITE_DATA.footer.phone}
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {SITE_DATA.footer.email}
          </p>
        </div>
      </div>

      <div ref={wrapRef} className="footer-wordmark-wrap" aria-label={SITE_DATA.gymName}>
        <div className="footer-wordmark-base">{SITE_DATA.gymName}</div>
        <div ref={fillRef} className="footer-wordmark-fill" aria-hidden="true">
          {SITE_DATA.gymName}
        </div>
      </div>

      <div className="footer-bottom-bar">
        <span className="mono-label">{SITE_DATA.footer.copyright}</span>
        <span className="mono-label">{SITE_DATA.established}</span>
      </div>
    </footer>
  );
}
