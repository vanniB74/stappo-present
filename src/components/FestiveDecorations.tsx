interface FestiveDecorationsProps {
  variant?: 'carousel' | 'detail' | 'contacts';
}

export function FestiveDecorations({ variant = 'carousel' }: FestiveDecorationsProps) {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Top-right swaying pine & berries sprig on frame edge */}
      {variant === 'contacts' ? (
        <svg
          className="absolute -top-1 -right-2 w-28 h-20 pine-sway origin-top-right opacity-90"
          viewBox="0 0 112 80"
          fill="none"
        >
          <path
            d="M110 2C88 18 68 28 38 36"
            stroke="#1B2907"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M92 14L82 4M86 17L70 10M74 23L62 14M64 28L50 22M52 32L38 28"
            stroke="#303F1A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M90 16L94 30M78 21L82 35M66 26L68 40M54 31L54 44"
            stroke="#1B2907"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="80" cy="18" r="3.5" fill="#500311" />
          <circle cx="74" cy="22" r="3" fill="#6E1B24" />
          <circle cx="56" cy="30" r="3.2" fill="#500311" />
          <circle cx="62" cy="24" r="2.2" fill="#C59B43" />
        </svg>
      ) : (
        <svg
          className="absolute -top-1 -right-1 w-24 h-24 pine-sway opacity-95"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M104 10 C80 18, 62 32, 46 52"
            stroke="#303F1A"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M90 14 L96 30 M82 18 L90 36 M72 24 L80 42 M62 32 L68 48"
            stroke="#4D5D35"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="78" cy="22" r="3.8" fill="#6E1B24" />
          <circle cx="70" cy="27" r="3.2" fill="#BA1A1A" />
          <circle cx="58" cy="38" r="3.2" fill="#C59B43" />
        </svg>
      )}

      {/* Drifting Snowflakes */}
      <span className="material-symbols-outlined snow-mote-1 absolute top-0 left-3 text-headline-md text-champagne-gold">
        ac_unit
      </span>
      <span className="material-symbols-outlined snow-mote-2 absolute top-0 left-24 text-title-lg text-light-primary/55">
        ac_unit
      </span>
      <span className="material-symbols-outlined snow-mote-3 absolute top-0 left-48 text-headline-md text-light-secondary">
        ac_unit
      </span>
      <span className="material-symbols-outlined snow-mote-4 absolute top-0 right-24 text-title-lg text-champagne-gold">
        ac_unit
      </span>
      <span className="material-symbols-outlined snow-mote-5 absolute top-0 right-10 text-headline-md text-light-primary/50">
        ac_unit
      </span>
      {variant === 'carousel' && (
        <span className="material-symbols-outlined snow-mote-6 absolute top-0 right-3 text-title-lg text-champagne-gold">
          ac_unit
        </span>
      )}

      {/* Twinkling Champagne Gold Stars */}
      <svg
        className="absolute bottom-24 left-2 w-6 h-6 star-twinkle-1"
        viewBox="0 0 24 24"
        fill="none"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill="#C59B43"
        />
      </svg>
      <svg
        className="absolute bottom-20 right-2 w-7 h-7 star-twinkle-2"
        viewBox="0 0 24 24"
        fill="none"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <path
          d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          fill="#FDCE70"
        />
      </svg>
    </div>
  );
}
