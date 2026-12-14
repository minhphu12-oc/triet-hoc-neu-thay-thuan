import React, { useMemo } from 'react';

export const SnowfallOverlay: React.FC<{ enabled?: boolean }> = ({ enabled = true }) => {
  const flakes = useMemo(() => {
    const glyphs = ['❄', '❅', '•', '❄', '•', '❆'];
    return Array.from({ length: 28 }, (_, i) => {
      const left = ((i * 37 + 11) % 96) + 2;
      const size = i % 3 === 0 ? 15 : i % 2 === 0 ? 11 : 8;
      const duration = 8 + (i % 7) * 1.6;
      const delay = -((i * 1.37) % 12);
      const drift = (i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 6);
      const opacity = 0.45 + (i % 4) * 0.14;
      const glyph = glyphs[i % glyphs.length];
      return { id: i, left, size, duration, delay, drift, opacity, glyph };
    });
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="animate-snowfall absolute top-0 text-white drop-shadow-[0_1px_3px_rgba(32,29,17,0.35)]"
          style={
            {
              left: `${f.left}%`,
              fontSize: `${f.size}px`,
              '--snow-duration': `${f.duration}s`,
              '--snow-delay': `${f.delay}s`,
              '--snow-drift': `${f.drift}px`,
              '--snow-opacity': `${f.opacity}`,
            } as React.CSSProperties
          }
        >
          {f.glyph}
        </span>
      ))}
    </div>
  );
};

export const SwayingChristmasTree: React.FC<{ className?: string }> = ({
  className = 'w-16 h-20',
}) => (
  <svg
    viewBox="0 0 80 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`animate-tree-sway ${className}`}
    aria-hidden="true"
  >
    {/* Warm Trunk */}
    <rect x="34" y="80" width="12" height="14" rx="2" fill="#B28459" />
    <ellipse cx="40" cy="95" rx="18" ry="3.5" fill="#DFCEB9" fillOpacity="0.65" />

    {/* Pine Tiers (#535033 + deeper shade) */}
    <path d="M40 16 L66 82 H14 Z" fill="#535033" />
    <path d="M40 14 L60 63 H20 Z" fill="#5F5B3A" />
    <path d="M40 12 L54 44 H26 Z" fill="#6B6743" />

    {/* Subtle Cream Garland */}
    <path
      d="M27 42 Q40 49 53 42"
      stroke="#DFCEB9"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M22 61 Q40 69 58 61"
      stroke="#DFCEB9"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M17 78 Q40 85 63 78"
      stroke="#DFCEB9"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />

    {/* Noel Crimson Ornaments (#B91C16) */}
    <circle cx="34" cy="36" r="3.4" fill="#B91C16" />
    <circle cx="48" cy="52" r="3.8" fill="#B91C16" />
    <circle cx="29" cy="68" r="3.8" fill="#B91C16" />
    <circle cx="52" cy="72" r="3.5" fill="#B91C16" />

    {/* Twinkling Gold Fairy Lights (#B28459 / #DFCEB9) */}
    <circle cx="44" cy="34" r="2.2" fill="#F8E7B9" className="animate-twinkle" />
    <circle
      cx="33"
      cy="54"
      r="2.4"
      fill="#F8E7B9"
      className="animate-twinkle"
      style={{ animationDelay: '0.6s' }}
    />
    <circle
      cx="42"
      cy="69"
      r="2.4"
      fill="#F8E7B9"
      className="animate-twinkle"
      style={{ animationDelay: '1.1s' }}
    />
    <circle
      cx="24"
      cy="75"
      r="2"
      fill="#DFCEB9"
      className="animate-twinkle"
      style={{ animationDelay: '1.5s' }}
    />

    {/* Golden Top Star */}
    <path
      d="M40 2 L42.4 8.2 L49 8.6 L43.8 12.6 L45.5 19 L40 15.2 L34.5 19 L36.2 12.6 L31 8.6 L37.6 8.2 Z"
      fill="#E8B95B"
      stroke="#B28459"
      strokeWidth="0.8"
      className="animate-twinkle"
    />
  </svg>
);

export const HangingOrnament: React.FC<{ className?: string; delay?: string }> = ({
  className = 'w-6 h-10',
  delay = '0s',
}) => (
  <svg
    viewBox="0 0 28 46"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`animate-bell-swing ${className}`}
    style={{ animationDelay: delay }}
    aria-hidden="true"
  >
    <line x1="14" y1="0" x2="14" y2="16" stroke="#B28459" strokeWidth="1.6" />
    <rect x="10.5" y="15" width="7" height="4" rx="1.5" fill="#B28459" />
    <circle cx="14" cy="30" r="11" fill="#B91C16" />
    <path
      d="M7 29 Q14 34 21 29"
      stroke="#DFCEB9"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="10.5" cy="25" r="2" fill="#DFCEB9" fillOpacity="0.65" />
  </svg>
);
