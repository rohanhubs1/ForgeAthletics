import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_DATA } from '../data/site';
import { SmartImage } from './SmartMedia';
import logoHorizontal from '../assets/logos/forge-logo-horizontal.svg';

export function Navigation() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentMatch =
    SITE_DATA.navLinks.find((item) => item.path === location.pathname) || SITE_DATA.navLinks[0];
  const [hoveredItem, setHoveredItem] = useState(currentMatch);

  useEffect(() => {
    setOpen(false);
    setHoveredItem(
      SITE_DATA.navLinks.find((item) => item.path === location.pathname) || SITE_DATA.navLinks[0]
    );
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavigate = (path) => {
    setOpen(false);
    if (path !== location.pathname) {
      navigate(path);
    }
  };

  return (
    <>
      <header className="topbar">
        <Link to="/" className="topbar-brand" aria-label={`${SITE_DATA.gymName} Home`}>
          <img
            src={logoHorizontal}
            alt={SITE_DATA.gymName}
            style={{ height: '38px', width: 'auto', display: 'block' }}
          />
        </Link>

        <div className="topbar-meta">
          <span className="mono-label">{SITE_DATA.locationShort}</span>
        </div>

        <button
          type="button"
          className="menu-trigger"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span>{open ? 'CLOSE' : 'MENU'}</span>
          <span style={{ opacity: 0.7 }}>{open ? '×' : '≡'}</span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="menu-overlay"
            aria-label="Primary Navigation"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="menu-links">
              {SITE_DATA.navLinks.map((item, idx) => {
                const isActive = location.pathname === item.path;
                return (
                  <div className="menu-link-row" key={item.path}>
                    <motion.button
                      type="button"
                      className={`menu-link-btn ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setHoveredItem(item)}
                      onFocus={() => setHoveredItem(item)}
                      onClick={() => handleNavigate(item.path)}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.08 + idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <span className="menu-link-title">{item.label}</span>
                      <span className="mono-label menu-link-note">
                        {item.index} · {item.note}
                      </span>
                    </motion.button>
                  </div>
                );
              })}
            </div>

            <div className="menu-preview-col">
              <div className="mono-label">{hoveredItem.label}</div>
              <div className="menu-preview-frame">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hoveredItem.path}
                    style={{ width: '100%', height: '100%' }}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SmartImage
                      src={hoveredItem.previewImage}
                      alt={hoveredItem.label}
                      cursorLabel="OPEN"
                      label={hoveredItem.label}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mono-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{SITE_DATA.established}</span>
                <span>{SITE_DATA.footer.phone}</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
