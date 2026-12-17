// Discreet astronomical engraving of Lyra: α Lyrae reticle and ε Lyrae twin pair.
export function LyraMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="38 36 122 116"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="var(--border-strong)" strokeWidth="3.2" opacity="0.95" fill="none">
        <path d="M62 50 L92 66 M62 50 L52 84 M52 84 L92 66 M92 66 L146 92 L134 140 L104 118 Z" />
      </g>
      <g>
        <path
          d="M62 39v5.5M62 55.5V61M51 50h5.5M67.5 50H73"
          stroke="var(--accent-gold)"
          strokeWidth="2.6"
          strokeLinecap="square"
        />
        <circle cx="62" cy="50" r="3.6" fill="var(--accent-gold)" />
      </g>
      <g data-star="epsilon-pair">
        <circle cx="50.2" cy="82.2" r="2.2" fill="var(--accent-link)" />
        <circle cx="54.2" cy="86.2" r="2.2" fill="var(--accent-gold)" />
      </g>
      <g fill="var(--accent-link)">
        <circle cx="92" cy="66" r="2.7" />
        <circle cx="146" cy="92" r="2.5" />
        <circle cx="134" cy="140" r="3.0" />
        <circle cx="104" cy="118" r="2.4" />
      </g>
    </svg>
  );
}
