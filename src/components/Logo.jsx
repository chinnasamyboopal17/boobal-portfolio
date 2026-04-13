export default function Logo({ size = 32 }) {
  const s = size / 32;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hexagon outer */}
      <polygon
        points="32,4 58,18 58,46 32,60 6,46 6,18"
        fill="none"
        stroke="#63b3ed"
        strokeWidth="2"
      />
      {/* Hexagon inner fill */}
      <polygon
        points="32,10 54,22 54,42 32,54 10,42 10,22"
        fill="#63b3ed"
        opacity="0.08"
      />
      {/* C letter */}
      <path
        d="M18,22 Q12,22 12,28 L12,36 Q12,42 18,42 L24,42"
        stroke="#63b3ed"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* B vertical stem */}
      <line
        x1="30" y1="22" x2="30" y2="42"
        stroke="#63b3ed"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* B top bump */}
      <path
        d="M30,22 Q42,22 42,28 Q42,32 30,32"
        stroke="#63b3ed"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* B bottom bump */}
      <path
        d="M30,32 Q44,32 44,37 Q44,42 30,42"
        stroke="#63b3ed"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Accent dots */}
      <circle cx="52" cy="14" r="3" fill="#63b3ed" opacity="0.7" />
      <circle cx="12" cy="50" r="3" fill="#63b3ed" opacity="0.4" />
    </svg>
  );
}

