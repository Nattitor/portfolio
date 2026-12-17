// Static 1px cartographic declination arcs for the Astronomical Monograph background.
export function CelestialArc({ variant }: { variant: "hero" | "nocturne" }) {
  if (variant === "hero") {
    return (
      <svg
        viewBox="0 0 640 420"
        aria-hidden="true"
        focusable="false"
        className="celestial-arc celestial-arc-hero"
      >
        <g fill="none" stroke="var(--arc-stroke)" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <circle cx="595" cy="24" r="205" opacity="0.78" />
          <circle cx="595" cy="24" r="320" opacity="0.54" />
          <circle cx="595" cy="24" r="435" opacity="0.32" />
          <circle cx="595" cy="24" r="262" strokeDasharray="3 8" opacity="0.5" />
          <path d="M595 24 L270 296" opacity="0.3" />
          <path d="M595 24 L485 385" opacity="0.28" />
        </g>
        <g stroke="var(--arc-tick)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.62">
          <path d="M521 218h8M525 214v8" />
          <path d="M430 156h8M434 152v8" />
        </g>
        <circle cx="525" cy="218" r="2.2" fill="var(--arc-gold)" opacity="0.78" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 360"
      aria-hidden="true"
      focusable="false"
      className="celestial-arc celestial-arc-nocturne"
    >
      <g fill="none" stroke="var(--arc-nocturne-stroke)" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <circle cx="560" cy="330" r="190" opacity="0.7" />
        <circle cx="560" cy="330" r="300" opacity="0.48" />
        <circle cx="560" cy="330" r="410" opacity="0.28" />
        <circle cx="560" cy="330" r="245" strokeDasharray="3 8" opacity="0.45" />
        <path d="M560 330 L265 110" opacity="0.28" />
      </g>
      <g stroke="var(--arc-nocturne-tick)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.55">
        <path d="M402 212h8M406 208v8" />
      </g>
      <circle cx="406" cy="212" r="2.2" fill="var(--color-gold-plate)" opacity="0.65" />
    </svg>
  );
}
