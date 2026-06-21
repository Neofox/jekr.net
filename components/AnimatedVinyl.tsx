"use client";

export default function AnimatedVinyl() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-20 flex items-end justify-center overflow-hidden">
      <svg
        viewBox="0 0 400 400"
        aria-hidden
        className="h-[70vh] w-[70vh] max-w-none translate-y-[35%] opacity-40 animate-spin-slow"
      >
        <defs>
          <radialGradient id="vinylGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="70%" stopColor="#09090b" />
            <stop offset="95%" stopColor="#050505" />
            <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.6" />
          </radialGradient>
          <radialGradient id="labelGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00f0ff" />
            <stop offset="100%" stopColor="#06b6d4" />
          </radialGradient>
        </defs>

        {/* Main disc */}
        <circle cx="200" cy="200" r="198" fill="url(#vinylGradient)" />

        {/* Grooves */}
        {[140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((r) => (
          <circle
            key={r}
            cx="200"
            cy="200"
            r={r}
            fill="none"
            stroke="#27272a"
            strokeWidth="1.5"
            opacity="0.7"
          />
        ))}

        {/* Label */}
        <circle cx="200" cy="200" r="75" fill="url(#labelGradient)" />
        <text
          x="200"
          y="208"
          textAnchor="middle"
          fill="#050505"
          fontSize="42"
          fontWeight="900"
          fontFamily="Arial, Helvetica, sans-serif"
          letterSpacing="-1"
        >
          JΞKR
        </text>

        {/* Spindle hole */}
        <circle cx="200" cy="200" r="8" fill="#050505" />

        {/* Highlight sheen */}
        <path
          d="M 120 120 Q 200 60 280 120"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.08"
        />
      </svg>
    </div>
  );
}
