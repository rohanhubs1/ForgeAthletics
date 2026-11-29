import { motion } from 'framer-motion';
import { SITE_DATA } from '../data/site';

export function PageTransition({ children }) {
  return (
    <>
      {/* Dark editorial wipe panel on route change */}
      <motion.div
        className="route-wipe"
        initial={{ scaleY: 1, transformOrigin: 'top center' }}
        animate={{ scaleY: 0, transformOrigin: 'top center' }}
        exit={{ scaleY: 1, transformOrigin: 'bottom center' }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        aria-hidden="true"
      >
        <span className="mono-label">{SITE_DATA.gymName}</span>
      </motion.div>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
    </>
  );
}
