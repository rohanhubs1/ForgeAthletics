import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function FloatingJoinButton() {
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const onMove = (e) => {
      const btn = btnRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

      if (dist < 140) {
        const pull = (1 - dist / 140) * 0.42;
        const dx = (e.clientX - cx) * pull;
        const dy = (e.clientY - cy) * pull;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.06)`;
      } else {
        btn.style.transform = 'translate3d(0, 0, 0) scale(1)';
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (location.pathname === '/membership') return null;

  return (
    <div ref={wrapRef} className="floating-join-wrap">
      <button
        ref={btnRef}
        type="button"
        className="floating-join-btn"
        onClick={() => navigate('/membership')}
        aria-label="Join Forge Athletics"
        style={{ transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease, color 0.25s ease' }}
      >
        <span>JOIN</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.55rem', letterSpacing: '0.14em' }}>
          DAY 1
        </span>
      </button>
    </div>
  );
}
