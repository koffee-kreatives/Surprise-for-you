import React, { useState, useRef } from 'react';
import { PusheenCat } from './PusheenCat';

interface EnvelopeIntroProps {
  onComplete: () => void;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ onComplete }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const lockedRef = useRef(false);

  const handleOpen = () => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setIsOpening(true);

    // Begin smooth cross-fade into Screen Two around 1.05s, finish ~1.5s
    window.setTimeout(() => {
      setIsFadingOut(true);
    }, 1020);

    window.setTimeout(() => {
      onComplete();
    }, 1520);
  };

  return (
    <section
      aria-label="Birthday envelope invitation"
      className={`relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-5 py-10 transition-all duration-500 ease-out ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Top heading */}
      <div className="text-center mb-10 sm:mb-12">
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#5D4942] text-balance">
          You&apos;ve got a little surprise!
        </h1>
      </div>

      {/* Floating Envelope + Peeking Pusheen */}
      <div className="animate-envelope-float relative flex flex-col items-center mt-8 sm:mt-10">
        {/* Cute Pusheen peeking out from behind the envelope */}
        <div
          className={`relative z-0 -mb-11 sm:-mb-13 w-36 sm:w-44 transition-transform duration-500 ${
            isOpening ? '-translate-y-4 scale-105' : ''
          }`}
        >
          <PusheenCat variant="peek" />
        </div>

        {/* Interactive Envelope */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Open birthday envelope"
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
          className={`envelope-perspective relative z-10 w-[290px] h-[196px] sm:w-[348px] sm:h-[232px] select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6BC]/60 rounded-[28px] ${
            isOpening ? 'cursor-default' : 'cursor-pointer group'
          }`}
        >
          {/* Envelope back base (warm blush/cream clay-soft look) */}
          <div
            className="absolute inset-0 rounded-[28px] border-2 border-[#E9C4D0]"
            style={{
              background: 'linear-gradient(165deg, #FFF5EC 0%, #FCE4EC 55%, #F8C8D8 100%)',
              boxShadow:
                '0 18px 38px -12px rgba(168, 139, 128, 0.34), inset 0 -6px 14px rgba(244, 166, 188, 0.28)',
            }}
          />

          {/* Inner pocket shadow */}
          <div
            className="absolute inset-x-3 top-3 bottom-4 rounded-[20px] opacity-60"
            style={{
              background: 'linear-gradient(180deg, #F3D1DC 0%, #FCEAEF 60%)',
            }}
          />

          {/* Sliding Birthday Letter Card */}
          <div
            className={`envelope-letter absolute left-4 right-4 top-4 bottom-4 z-10 rounded-[18px] bg-[#FFF8EF] border border-[#F4C6D5] px-5 py-4 flex flex-col items-center justify-center text-center shadow-md ${
              isOpening ? 'is-open' : 'opacity-90'
            }`}
          >
            <div className="flex items-center gap-1.5 text-[#F4A6BC] mb-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#A88B80]">
                Special Delivery
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <p className="font-handwriting text-2xl sm:text-3xl font-bold text-[#5D4942] leading-tight">
              Happy Birthday!
            </p>
            <p className="text-xs sm:text-sm text-[#7F675E] mt-1 font-medium">
              A sweet wish is waiting inside...
            </p>
          </div>

          {/* Front lower pocket folds (SVG for crisp soft curved V-fold seams) */}
          <svg
            viewBox="0 0 348 232"
            className="absolute inset-0 w-full h-full z-20 pointer-events-none rounded-[28px] overflow-hidden"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF5EC" />
                <stop offset="100%" stopColor="#FCE1EA" />
              </linearGradient>
              <linearGradient id="envRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF4EB" />
                <stop offset="100%" stopColor="#FADCE6" />
              </linearGradient>
              <linearGradient id="envBottom" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#F8C8D8" />
                <stop offset="100%" stopColor="#FCE4EC" />
              </linearGradient>
            </defs>

            {/* Left triangle flap */}
            <path d="M 0 18 L 174 128 L 0 218 Z" fill="url(#envLeft)" stroke="#EBC3D1" strokeWidth="1.5" />
            {/* Right triangle flap */}
            <path d="M 348 18 L 174 128 L 348 218 Z" fill="url(#envRight)" stroke="#EBC3D1" strokeWidth="1.5" />
            {/* Bottom rounded flap */}
            <path
              d="M 0 216 Q 10 232 28 232 L 320 232 Q 338 232 348 216 L 194 116 Q 174 104 154 116 Z"
              fill="url(#envBottom)"
              stroke="#E5B7C7"
              strokeWidth="1.6"
            />
          </svg>

          {/* Outer border frame so rounded corners stay crisp */}
          <div className="absolute inset-0 rounded-[28px] border-2 border-[#E7BDCB] pointer-events-none z-20" />

          {/* Top Flap (rotates open on X-axis) */}
          <div className={`envelope-flap absolute inset-x-0 top-0 h-[140px] sm:h-[164px] z-30 ${isOpening ? 'is-open' : ''}`}>
            <svg viewBox="0 0 348 164" className="w-full h-full drop-shadow-[0_4px_8px_rgba(168,139,128,0.18)]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="topFlapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF7F0" />
                  <stop offset="100%" stopColor="#FCE4EC" />
                </linearGradient>
              </defs>
              <path
                d="M 2 22 Q 2 2 28 2 L 320 2 Q 346 2 346 22 L 195 138 Q 174 154 153 138 Z"
                fill="url(#topFlapGrad)"
                stroke="#E5B7C7"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Puffy Pastel Pink Heart Wax Seal */}
          <div
            className={`envelope-seal absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none ${
              isOpening ? 'is-open' : ''
            }`}
          >
            <div className="animate-seal-pulse">
              <svg width="64" height="58" viewBox="0 0 64 58" className="overflow-visible">
                <defs>
                  <radialGradient id="heartWax" cx="38%" cy="32%" r="68%">
                    <stop offset="0%" stopColor="#FFD2DF" />
                    <stop offset="55%" stopColor="#F4A6BC" />
                    <stop offset="100%" stopColor="#E488A3" />
                  </radialGradient>
                </defs>
                <path
                  d="M32 53 C32 53 7 37 7 19.5 C7 10.5 14 4.5 22 4.5 C27 4.5 30.5 7.2 32 10.2 C33.5 7.2 37 4.5 42 4.5 C50 4.5 57 10.5 57 19.5 C57 37 32 53 32 53 Z"
                  fill="url(#heartWax)"
                  stroke="#D97C98"
                  strokeWidth="1.5"
                />
                {/* Soft plush highlight */}
                <ellipse
                  cx="20"
                  cy="16"
                  rx="5.5"
                  ry="3"
                  transform="rotate(-28 20 16)"
                  fill="#FFF8EF"
                  opacity="0.55"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Subtitle below envelope */}
      <p className="mt-7 sm:mt-8 text-base sm:text-lg font-semibold text-[#7F675E] text-center">
        A special delivery, just for you ♡
      </p>

      {/* Primary CTA Button */}
      <button
        type="button"
        disabled={isOpening}
        onClick={handleOpen}
        className="mt-5 px-7 py-3.5 min-h-[46px] rounded-full font-display font-bold text-base sm:text-lg text-[#5D4942] bg-[#F8C8D8] hover:bg-[#F4A6BC] active:scale-[0.98] border-2 border-[#E7A2B7] shadow-[0_8px_20px_-6px_rgba(244,166,188,0.65)] transition-all duration-200 cursor-pointer disabled:opacity-70 disabled:cursor-default focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6BC]/60 whitespace-nowrap"
      >
        {isOpening ? 'Opening your surprise...' : 'Open your birthday surprise'}
      </button>
    </section>
  );
};
