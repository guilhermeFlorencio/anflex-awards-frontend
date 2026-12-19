// Ilustração em estilo de datasheet: unidade flutuante, riser em lazy-wave e o leito marinho.
export function RiserArt({ className = '' }: { className?: string }) {
  return (
    <svg className={`riser-art ${className}`} viewBox="0 0 520 200" aria-hidden="true">
      <defs>
        <linearGradient id="riser-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#36c9ff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#36c9ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        className="ra-sea"
        d="M0 40 Q 32.5 32 65 40 T 130 40 T 195 40 T 260 40 T 325 40 T 390 40 T 455 40 T 520 40 V200 H0 Z"
      />
      <path
        className="ra-wave"
        d="M0 40 Q 32.5 32 65 40 T 130 40 T 195 40 T 260 40 T 325 40 T 390 40 T 455 40 T 520 40"
      />
      <g className="ra-unit">
        <rect x="62" y="30" width="76" height="14" rx="2" />
        <rect x="74" y="16" width="20" height="14" />
        <path d="M108 30 V8 M102 14 H114" />
      </g>
      <path className="ra-riser" d="M100 44 C 120 110, 170 120, 220 92 S 300 60, 340 110 S 400 176, 470 176" />
      {[214, 232, 250, 268, 286].map((x, i) => (
        <ellipse key={x} className="ra-buoy" cx={x} cy={[95, 88, 83, 81, 82][i]} rx="6" ry="9" />
      ))}
      <path className="ra-seabed" d="M0 180 H520" />
      <path
        className="ra-hatch"
        d="M10 180 l-8 10 M40 180 l-8 10 M70 180 l-8 10 M100 180 l-8 10 M130 180 l-8 10 M160 180 l-8 10 M190 180 l-8 10 M220 180 l-8 10 M250 180 l-8 10 M280 180 l-8 10 M310 180 l-8 10 M340 180 l-8 10 M370 180 l-8 10 M400 180 l-8 10 M430 180 l-8 10 M460 180 l-8 10 M490 180 l-8 10 M520 180 l-8 10"
      />
      <g className="ra-dim">
        <path d="M500 40 V180 M494 40 H506 M494 180 H506" />
        <text x="490" y="114" textAnchor="end">
          LDA
        </text>
      </g>
      <text className="ra-label" x="300" y="62">
        LAZY-WAVE
      </text>
      <circle className="ra-tdp" cx="470" cy="176" r="3" />
      <text className="ra-label" x="452" y="168" textAnchor="end">
        TDP
      </text>
    </svg>
  )
}
