"use client";

export default function WellOrb({ onTap }: { onTap?: () => void }) {
  return (
    <div className="relative w-[60vw] max-w-[560px] min-w-[260px]">
      <div
        className="organic mx-auto w-full aspect-square flex items-center justify-center select-none cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label="The Well"
        onPointerDown={() => onTap?.()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onTap?.();
        }}
      >
        <svg
          viewBox="0 0 1000 1000"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="orbFill" cx="50%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.25" />
              <stop offset="35%" stopColor="#0ea5e9" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.05" />
            </radialGradient>
            <linearGradient id="orbStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#93c5fd" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.35" />
            </linearGradient>

            <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Breathing glass ring */}
          <g style={{ animation: "wellBreath 14s cubic-bezier(0.45, 0, 0.55, 1) infinite" }}>
            <circle
              cx="500"
              cy="500"
              r="450"
              fill="url(#orbFill)"
              opacity="1"
            />
            <circle
              cx="500"
              cy="500"
              r="455"
              fill="none"
              stroke="url(#orbStroke)"
              strokeWidth="3"
              filter="url(#softGlow)"
            />
            <circle
              cx="500"
              cy="500"
              r="390"
              fill="none"
              stroke="#93c5fd"
              strokeOpacity="0.12"
              strokeWidth="2"
            />
            {/* subtle highlight */}
            <path
              d="M640 270C520 230 420 320 390 410C360 510 430 630 520 670C620 720 760 640 780 520C800 400 740 310 640 270Z"
              fill="#67e8f9"
              opacity="0.09"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

