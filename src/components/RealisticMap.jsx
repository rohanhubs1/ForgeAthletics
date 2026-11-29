import { useState } from 'react';
import logoIcon from '../assets/logos/forge-logo-icon.svg';

/**
 * Realistic interactive fictional street map UI (clearly placeholder district,
 * zero real-world gym coordinates or addresses).
 */
export function RealisticMap({ districtLabel = 'DISTRICT 07 · METRO SECTOR' }) {
  const [zoom, setZoom] = useState(1);
  const [nightMode, setNightMode] = useState(false);

  const bg = nightMode ? '#14171D' : '#ECEAE4';
  const blockFill = nightMode ? '#1D2129' : '#F6F5F1';
  const parkFill = nightMode ? '#192620' : '#DCE5DA';
  const waterFill = nightMode ? '#14212B' : '#D4E2EC';
  const roadMajor = nightMode ? '#2B313D' : '#FFFFFF';
  const roadMinor = nightMode ? '#222731' : '#F4F3EE';
  const roadStroke = nightMode ? '#0D1014' : '#D4D0C7';
  const labelColor = nightMode ? '#9CA3AF' : '#57534E';

  return (
    <div
      className="realistic-map-frame"
      style={{
        position: 'relative',
        aspectRatio: '16 / 10',
        borderRadius: 'var(--radius-glass)',
        border: '1px solid rgba(10, 10, 12, 0.16)',
        overflow: 'hidden',
        background: bg,
        boxShadow: '0 20px 44px rgba(10, 10, 12, 0.12)',
        transition: 'background-color 0.35s ease',
      }}
      aria-label="Fictional illustrative neighborhood map"
    >
      <svg
        viewBox="0 0 800 500"
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          transform: `scale(${zoom})`,
          transformOrigin: '50% 50%',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <rect width="800" height="500" fill={bg} />

        {/* Fictional District City Blocks */}
        <g fill={blockFill} stroke={roadStroke} strokeWidth="0.6">
          <rect x="40" y="30" width="140" height="95" rx="6" />
          <rect x="210" y="30" width="160" height="95" rx="6" />
          <rect x="410" y="30" width="150" height="95" rx="6" />
          <rect x="600" y="30" width="160" height="95" rx="6" />

          <rect x="40" y="160" width="140" height="125" rx="6" />
          <rect x="210" y="160" width="160" height="125" rx="6" />
          <rect x="410" y="160" width="150" height="125" rx="6" />
          <rect x="600" y="160" width="160" height="125" rx="6" />

          <rect x="40" y="320" width="140" height="140" rx="6" />
          <rect x="210" y="320" width="160" height="140" rx="6" />
          <rect x="410" y="320" width="150" height="140" rx="6" />
        </g>

        {/* Green Park & Waterway */}
        <rect x="600" y="320" width="160" height="140" rx="10" fill={parkFill} />
        <path
          d="M -20 440 Q 220 390, 440 445 T 830 430 L 830 510 L -20 510 Z"
          fill={waterFill}
          opacity="0.85"
        />

        {/* Secondary Streets */}
        <g stroke={roadMinor} strokeWidth="8" fill="none">
          <line x1="0" y1="142" x2="800" y2="142" />
          <line x1="195" y1="0" x2="195" y2="500" />
          <line x1="580" y1="0" x2="580" y2="500" />
        </g>

        {/* Major Arterial Avenues */}
        <g stroke={roadStroke} strokeWidth="18" fill="none">
          <line x1="0" y1="302" x2="800" y2="302" />
          <line x1="390" y1="0" x2="390" y2="500" />
        </g>
        <g stroke={roadMajor} strokeWidth="14" fill="none">
          <line x1="0" y1="302" x2="800" y2="302" />
          <line x1="390" y1="0" x2="390" y2="500" />
        </g>

        {/* Roundabout */}
        <circle cx="390" cy="302" r="26" fill={roadMajor} stroke={roadStroke} strokeWidth="2.5" />
        <circle cx="390" cy="302" r="11" fill={parkFill} />

        {/* Transit Badge */}
        <g transform="translate(215, 290)">
          <rect width="84" height="22" rx="4" fill="#18181B" />
          <text
            x="42"
            y="14.5"
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="9.5"
            fontFamily="Space Mono, monospace"
          >
            M · METRO
          </text>
        </g>

        {/* Street Labels */}
        <text
          x="45"
          y="296"
          fill={labelColor}
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="Inter Tight, sans-serif"
        >
          WEST RING AVENUE
        </text>
        <text
          x="404"
          y="78"
          fill={labelColor}
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="Inter Tight, sans-serif"
          transform="rotate(90 404 78)"
        >
          CENTRAL BOULEVARD
        </text>
        <text
          x="680"
          y="395"
          textAnchor="middle"
          fill={labelColor}
          fontSize="9.5"
          fontFamily="Space Mono, monospace"
        >
          NORTH PARK
        </text>
      </svg>

      {/* Pulsing Forge Location Pin */}
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '48.75%',
          transform: 'translate(-50%, -100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            background: '#0A0A0C',
            color: '#FFFFFF',
            padding: '0.35rem 0.65rem',
            borderRadius: '999px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(255,255,255,0.2)',
            marginBottom: '6px',
          }}
        >
          <img src={logoIcon} alt="" style={{ width: '16px', height: '16px' }} />
          <span className="mono-label" style={{ color: '#FFFFFF', fontSize: '0.62rem' }}>
            FORGE ATHLETICS
          </span>
        </div>
        <div
          style={{
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            background: '#0A0A0C',
            border: '3px solid #FFFFFF',
            boxShadow: '0 0 0 8px rgba(10, 10, 12, 0.18)',
          }}
        />
      </div>

      {/* Top Overlay Label */}
      <div
        style={{
          position: 'absolute',
          top: '0.85rem',
          left: '0.85rem',
          background: nightMode ? 'rgba(14,14,17,0.88)' : 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(10,10,12,0.12)',
          borderRadius: '8px',
          padding: '0.38rem 0.65rem',
        }}
      >
        <span
          className="mono-label"
          style={{ color: nightMode ? '#F4F4F5' : '#0A0A0C', fontSize: '0.64rem' }}
        >
          {districtLabel}
        </span>
      </div>

      {/* Interactive Zoom & Map Style Controls */}
      <div
        style={{
          position: 'absolute',
          right: '0.85rem',
          bottom: '0.85rem',
          display: 'flex',
          gap: '0.35rem',
        }}
      >
        <button
          type="button"
          onClick={() => setNightMode((n) => !n)}
          style={{
            padding: '0.4rem 0.65rem',
            borderRadius: '6px',
            background: nightMode ? '#F4F4F5' : '#0A0A0C',
            color: nightMode ? '#0A0A0C' : '#F4F4F5',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            letterSpacing: '0.08em',
          }}
        >
          {nightMode ? 'LIGHT' : 'DARK'}
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
          aria-label="Zoom in map"
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '6px',
            background: 'rgba(255,255,255,0.92)',
            color: '#0A0A0C',
            border: '1px solid rgba(10,10,12,0.16)',
            fontWeight: 700,
          }}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.95, +(z - 0.15).toFixed(2)))}
          aria-label="Zoom out map"
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '6px',
            background: 'rgba(255,255,255,0.92)',
            color: '#0A0A0C',
            border: '1px solid rgba(10,10,12,0.16)',
            fontWeight: 700,
          }}
        >
          −
        </button>
      </div>

      {/* Bottom Scale Bar */}
      <div
        style={{
          position: 'absolute',
          left: '0.85rem',
          bottom: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
          background: nightMode ? 'rgba(14,14,17,0.86)' : 'rgba(255,255,255,0.88)',
          padding: '0.28rem 0.55rem',
          borderRadius: '6px',
        }}
      >
        <div
          style={{
            width: '44px',
            height: '2px',
            background: nightMode ? '#F4F4F5' : '#0A0A0C',
          }}
        />
        <span
          className="mono-label"
          style={{ fontSize: '0.6rem', color: nightMode ? '#F4F4F5' : '#0A0A0C' }}
        >
          200 M · SAMPLE MAP
        </span>
      </div>
    </div>
  );
}
