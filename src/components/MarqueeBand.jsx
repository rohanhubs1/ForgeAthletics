import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function MarqueeBand({ text = 'NO SHORTCUTS · NO EXCUSES · DAY 1 · EVERY DAY ·' }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let xPercent = 0;
    let direction = -1;
    let velocityBoost = 1;

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const vel = self.getVelocity();
        if (Math.abs(vel) > 30) {
          direction = vel > 0 ? -1 : 1;
          velocityBoost = Math.min(4.5, 1 + Math.abs(vel) / 450);
        }
      },
    });

    const tick = () => {
      velocityBoost += (1 - velocityBoost) * 0.06;
      xPercent += direction * 0.045 * velocityBoost;
      if (xPercent <= -50) xPercent = 0;
      if (xPercent > 0) xPercent = -50;
      track.style.transform = `translate3d(${xPercent}%, 0, 0)`;
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
    };
  }, []);

  const chunks = [0, 1, 2, 3];

  return (
    <div className="marquee-band" aria-hidden="true">
      <div ref={trackRef} className="marquee-track">
        {chunks.map((idx) => (
          <div className="marquee-chunk" key={idx}>
            <span>{text}</span>
            <span className="is-outline">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
