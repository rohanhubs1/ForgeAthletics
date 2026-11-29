import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Kinetic Dumbbell Working & Lifting Animation
 * Depicts two calibrated dumbbells executing alternating curl/press cycles
 * with dynamic floor reflection and plate sheen.
 */
export function DumbbellLifter({ compact = false }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const leftBell = root.querySelector('.db-left');
      const rightBell = root.querySelector('.db-right');
      const leftShadow = root.querySelector('.db-shadow-left');
      const rightShadow = root.querySelector('.db-shadow-right');

      const tlLeft = gsap.timeline({ repeat: -1, yoyo: true });
      tlLeft
        .to(leftBell, {
          y: -16,
          rotation: -8,
          transformOrigin: '50% 50%',
          duration: 1.05,
          ease: 'power2.inOut',
        })
        .to(
          leftShadow,
          { scaleX: 0.72, opacity: 0.25, transformOrigin: '50% 50%', duration: 1.05, ease: 'power2.inOut' },
          '<'
        );

      const tlRight = gsap.timeline({ repeat: -1, yoyo: true, delay: 0.95 });
      tlRight
        .to(rightBell, {
          y: -16,
          rotation: 8,
          transformOrigin: '50% 50%',
          duration: 1.05,
          ease: 'power2.inOut',
        })
        .to(
          rightShadow,
          { scaleX: 0.72, opacity: 0.25, transformOrigin: '50% 50%', duration: 1.05, ease: 'power2.inOut' },
          '<'
        );
    }, root);

    return () => ctx.revert();
  }, []);

  const w = compact ? 120 : 196;
  const h = compact ? 52 : 76;

  return (
    <div ref={rootRef} className="dumbbell-lifter" aria-hidden="true">
      <svg width={w} height={h} viewBox="0 0 196 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="steelPlate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EDEDED" />
            <stop offset="55%" stopColor="#7C7C7C" />
            <stop offset="100%" stopColor="#262626" />
          </linearGradient>
          <linearGradient id="handleGrip" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5A5A5A" />
            <stop offset="50%" stopColor="#D4D4D4" />
            <stop offset="100%" stopColor="#5A5A5A" />
          </linearGradient>
        </defs>

        {/* Floor Shadows */}
        <ellipse className="db-shadow-left" cx="50" cy="68" rx="34" ry="4" fill="rgba(255,255,255,0.16)" />
        <ellipse className="db-shadow-right" cx="146" cy="68" rx="34" ry="4" fill="rgba(255,255,255,0.16)" />

        {/* Left Dumbbell */}
        <g className="db-left">
          <rect x="14" y="30" width="7" height="22" rx="1.5" fill="url(#steelPlate)" />
          <rect x="23" y="23" width="10" height="36" rx="2" fill="url(#steelPlate)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
          <rect x="33" y="37" width="34" height="8" rx="1.5" fill="url(#handleGrip)" />
          <rect x="67" y="23" width="10" height="36" rx="2" fill="url(#steelPlate)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
          <rect x="79" y="30" width="7" height="22" rx="1.5" fill="url(#steelPlate)" />
        </g>

        {/* Right Dumbbell */}
        <g className="db-right">
          <rect x="110" y="30" width="7" height="22" rx="1.5" fill="url(#steelPlate)" />
          <rect x="119" y="23" width="10" height="36" rx="2" fill="url(#steelPlate)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
          <rect x="129" y="37" width="34" height="8" rx="1.5" fill="url(#handleGrip)" />
          <rect x="163" y="23" width="10" height="36" rx="2" fill="url(#steelPlate)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
          <rect x="175" y="30" width="7" height="22" rx="1.5" fill="url(#steelPlate)" />
        </g>
      </svg>
    </div>
  );
}
