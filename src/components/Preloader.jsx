import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SITE_DATA } from '../data/site';
import { DumbbellLifter } from './DumbbellLifter';
import logoIcon from '../assets/logos/forge-logo-icon.svg';

export function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const rootRef = useRef(null);
  const topPanelRef = useRef(null);
  const bottomPanelRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(100);
      setDone(true);
      onComplete?.();
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 1.55,
      ease: 'power3.inOut',
      onUpdate: () => setCount(Math.round(counter.val)),
    })
      .to(
        contentRef.current,
        {
          opacity: 0,
          duration: 0.28,
          ease: 'power2.out',
        },
        '>0.1'
      )
      .to(
        topPanelRef.current,
        {
          yPercent: -100,
          duration: 0.78,
          ease: 'expo.inOut',
        },
        '<0.05'
      )
      .to(
        bottomPanelRef.current,
        {
          yPercent: 100,
          duration: 0.78,
          ease: 'expo.inOut',
        },
        '<'
      );

    return () => tl.kill();
  }, [onComplete]);

  if (done) return null;

  return (
    <div ref={rootRef} className="preloader" aria-label="Loading site">
      <div ref={topPanelRef} className="preloader-panel preloader-panel--top" />
      <div ref={bottomPanelRef} className="preloader-panel preloader-panel--bottom" />

      <div ref={contentRef} className="preloader-content">
        <div className="preloader-top">
          <img src={logoIcon} alt="" style={{ width: '34px', height: '34px' }} />
          <span className="mono-label">{SITE_DATA.established}</span>
        </div>

        <div className="preloader-center">
          <div className="preloader-count">{String(count).padStart(3, '0')}</div>
          <div className="preloader-plate-wrap">
            <DumbbellLifter compact />
            <div className="preloader-bar-track">
              <div
                className="preloader-bar-fill"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </div>
        </div>

        <div className="preloader-bottom">
          <span className="mono-label">PREPARING TRAINING FLOOR</span>
          <span className="mono-label">{count}%</span>
        </div>
      </div>
    </div>
  );
}
