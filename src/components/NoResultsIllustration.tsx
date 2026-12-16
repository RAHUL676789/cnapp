/** Two widget cards behind a magnifying glass. Decorative only. */
export function NoResultsIllustration() {
  return (
    <svg viewBox="0 0 240 170" aria-hidden className="mx-auto w-56">
      <ellipse cx="120" cy="156" rx="84" ry="8" fill="#dbe4ef" />

      <g transform="rotate(-7 80 80)">
        <rect x="28" y="30" width="100" height="94" rx="10" fill="#fff" stroke="#cbd5e1" />
        <rect x="40" y="43" width="46" height="6" rx="3" fill="#cbd5e1" />
        <g fill="none" strokeWidth="10">
          <circle cx="78" cy="86" r="20" stroke="#dfe8ff" />
          <path d="M78 66a20 20 0 0 1 20 20" stroke="#5578ff" />
        </g>
      </g>

      <g transform="rotate(6 160 80)">
        <rect x="112" y="24" width="100" height="94" rx="10" fill="#fff" stroke="#cbd5e1" />
        <rect x="124" y="37" width="54" height="6" rx="3" fill="#cbd5e1" />
        <rect x="126" y="80" width="12" height="24" rx="3" fill="#dfe8ff" />
        <rect x="146" y="66" width="12" height="38" rx="3" fill="#5578ff" />
        <rect x="166" y="74" width="12" height="30" rx="3" fill="#dfe8ff" />
        <rect x="186" y="58" width="12" height="46" rx="3" fill="#dfe8ff" />
      </g>

      <path d="m143 117 24 24" stroke="#14147d" strokeWidth="11" strokeLinecap="round" />
      <circle cx="120" cy="94" r="31" fill="#eff4f9" stroke="#14147d" strokeWidth="7" />
      <path d="m110 84 20 20m0-20-20 20" stroke="#14147d" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
