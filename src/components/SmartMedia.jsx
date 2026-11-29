import { useRef, useState } from 'react';
import { resolveImageAsset, resolveVideoAsset } from '../data/assets';

function BarbellWatermark() {
  return (
    <svg
      width="180"
      height="64"
      viewBox="0 0 180 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="6" y="18" width="10" height="28" stroke="#EDEDED" strokeWidth="1.5" />
      <rect x="20" y="10" width="14" height="44" stroke="#EDEDED" strokeWidth="1.5" />
      <rect x="38" y="24" width="6" height="16" stroke="#EDEDED" strokeWidth="1.5" />
      <line x1="44" y1="32" x2="136" y2="32" stroke="#EDEDED" strokeWidth="2" />
      <rect x="136" y="24" width="6" height="16" stroke="#EDEDED" strokeWidth="1.5" />
      <rect x="146" y="10" width="14" height="44" stroke="#EDEDED" strokeWidth="1.5" />
      <rect x="164" y="18" width="10" height="28" stroke="#EDEDED" strokeWidth="1.5" />
    </svg>
  );
}

export function SmartImage({
  src,
  alt,
  className = '',
  colorOnHover = false,
  fullColor = false,
  forceGrayscale = false,
  eager = false,
  cursorLabel = 'VIEW',
  label = 'STILL FRAME',
}) {
  const resolved = resolveImageAsset(src);

  return (
    <div
      className={`smart-media-wrap ${colorOnHover ? 'is-color-hover' : ''} ${fullColor ? 'is-full-color' : ''} ${forceGrayscale ? 'is-forced-bw' : ''} ${className}`}
      data-cursor={cursorLabel || undefined}
    >
      {resolved ? (
        <img
          src={resolved}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          draggable={false}
          className="smart-media-img"
        />
      ) : (
        <div className="media-placeholder" role="img" aria-label={alt}>
          <div className="media-placeholder-meta">
            <span>{label}</span>
            <span>FORGE ATHLETICS</span>
          </div>
          <div className="media-placeholder-barbell">
            <BarbellWatermark />
          </div>
          <div className="media-placeholder-file">{alt}</div>
        </div>
      )}
    </div>
  );
}

export function SmartVideo({
  src,
  poster,
  alt,
  autoPlay = false,
  hoverPlay = false,
  loop = true,
  fullColor = false,
  forceGrayscale = false,
  eager = false,
  className = '',
  cursorLabel = 'PLAY',
  label = 'MOTION REEL',
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const resolvedVideo = resolveVideoAsset(src);
  const resolvedPoster = poster ? resolveImageAsset(poster) : null;

  const handleMouseEnter = () => {
    if (!hoverPlay || !videoRef.current) return;
    videoRef.current.play().catch(() => {});
    setIsPlaying(true);
  };

  const handleMouseLeave = () => {
    if (!hoverPlay || !videoRef.current) return;
    videoRef.current.pause();
    setIsPlaying(false);
  };

  return (
    <div
      className={`smart-media-wrap ${fullColor ? 'is-full-color' : ''} ${forceGrayscale ? 'is-forced-bw' : ''} ${className}`}
      data-cursor={cursorLabel || undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {resolvedVideo ? (
        <video
          ref={videoRef}
          src={resolvedVideo}
          poster={resolvedPoster || undefined}
          autoPlay={autoPlay}
          muted
          playsInline
          loop={loop}
          preload={eager || autoPlay ? 'auto' : 'none'}
          aria-label={alt}
          className="smart-media-video"
        />
      ) : resolvedPoster ? (
        <img
          src={resolvedPoster}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="smart-media-img"
        />
      ) : (
        <div className="media-placeholder" role="img" aria-label={alt}>
          <div className="media-placeholder-meta">
            <span>{label}</span>
            <span>{hoverPlay ? (isPlaying ? 'ACTIVE' : 'HOVER TO PLAY') : 'FLOOR FILM'}</span>
          </div>
          <div className="media-placeholder-barbell">
            <BarbellWatermark />
          </div>
          <div className="media-placeholder-file">{alt}</div>
        </div>
      )}
    </div>
  );
}
