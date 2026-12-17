import React, { useState } from 'react';

export const SurpriseGift: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto pt-2 pb-6 relative z-20">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close surprise gift box' : 'Open surprise gift box'}
        className={`group flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#DCD6F7] rounded-3xl p-3 transition-transform ${
          !isOpen ? 'gift-closed-wiggle' : ''
        }`}
      >
        {/* Cute Pastel Gift Box SVG with animated lid */}
        <div className="relative w-[108px] h-[104px] flex items-end justify-center">
          {/* Little floating heart peeking out when open */}
          <div
            aria-hidden="true"
            className={`absolute top-2 left-1/2 -translate-x-1/2 transition-all duration-500 ${
              isOpen ? 'opacity-100 -translate-y-4 scale-100' : 'opacity-0 translate-y-2 scale-50'
            }`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#F4A6BC">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <svg viewBox="0 0 110 106" className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(168,139,128,0.22)]">
            {/* Soft shadow */}
            <ellipse cx="55" cy="99" rx="38" ry="6" fill="#A88B80" opacity="0.24" />

            {/* Gift Box Body */}
            <rect
              x="19"
              y="46"
              width="72"
              height="50"
              rx="10"
              fill="#DCD6F7"
              stroke="#5D4942"
              strokeWidth="2.8"
            />
            {/* Vertical ribbon on body */}
            <rect x="48" y="46" width="14" height="50" fill="#FFE8A3" stroke="#5D4942" strokeWidth="2.2" />

            {/* Inner dark pocket rim when lid lifts */}
            <rect
              x="22"
              y="44"
              width="66"
              height="6"
              rx="3"
              fill="#B9B0E3"
              opacity={isOpen ? 0.9 : 0}
            />

            {/* Animated Lid + Bow */}
            <g className={`gift-lid ${isOpen ? 'is-open' : ''}`}>
              {/* Lid base */}
              <rect
                x="14"
                y="32"
                width="82"
                height="18"
                rx="7"
                fill="#F8C8D8"
                stroke="#5D4942"
                strokeWidth="2.8"
              />
              {/* Ribbon on lid */}
              <rect x="47" y="32" width="16" height="18" fill="#FFE8A3" stroke="#5D4942" strokeWidth="2.2" />
              {/* Cute Ribbon Bow */}
              <path
                d="M 55 32 C 42 15, 24 22, 34 32 Z"
                fill="#FFE8A3"
                stroke="#5D4942"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M 55 32 C 68 15, 86 22, 76 32 Z"
                fill="#FFE8A3"
                stroke="#5D4942"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <circle cx="55" cy="31" r="5.5" fill="#FDE08D" stroke="#5D4942" strokeWidth="2.4" />
            </g>
          </svg>
        </div>

        <span className="mt-2 text-xs sm:text-sm font-display font-bold text-[#7F675E] group-hover:text-[#5D4942] transition-colors">
          {isOpen ? 'Tap gift box to tuck away' : 'Tap the little gift box for a bonus surprise ♡'}
        </span>
      </button>

      {/* Hidden Surprise Note */}
      <div
        className={`gift-note-reveal w-full overflow-hidden transition-all duration-500 ${
          isOpen ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0 pointer-events-none'
        }`}
        aria-live="polite"
      >
        <div className="rounded-2xl bg-[#FFF8EF] border-2 border-[#DCD6F7] px-5 py-4 text-center shadow-sm">
          <p className="font-handwriting text-2xl sm:text-[26px] font-bold text-[#5D4942] leading-snug">
            Surprise! You are loved more than you know. ♡
          </p>
          <p className="mt-1 text-xs sm:text-sm font-medium text-[#7F675E]">
            Wishing you extra sweetness, cozy moments, and the brightest year ahead!
          </p>
        </div>
      </div>
    </div>
  );
};
