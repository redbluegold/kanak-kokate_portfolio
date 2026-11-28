export function WireframeGlobe({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="32" cy="32" rx="13" ry="28" stroke="currentColor" strokeWidth="1.75" />
      <line x1="4" y1="32" x2="60" y2="32" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8 20C16 23 48 23 56 20" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 44C16 41 48 41 56 44" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SparkleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
    </svg>
  );
}

export function BoldArrow({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CheckerStrip({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-2.5 w-full shrink-0 ${className}`}
      style={{
        backgroundImage:
          'conic-gradient(#000000 90deg, transparent 90deg 180deg, #000000 180deg 270deg, transparent 270deg)',
        backgroundSize: '10px 10px',
      }}
    />
  );
}
