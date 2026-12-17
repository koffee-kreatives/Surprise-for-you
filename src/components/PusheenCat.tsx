import React, { useState } from 'react';

interface PusheenCatProps {
  variant?: 'cake' | 'peek';
  className?: string;
}

interface FloatingHeart {
  id: number;
  x: number;
  delay: number;
  size: number;
  color: string;
}

export const PusheenCat: React.FC<PusheenCatProps> = ({ variant = 'cake', className = '' }) => {
  const [isJumping, setIsJumping] = useState(false);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  const handleClick = (e: React.MouseEvent | React.KeyboardEvent) => {
    if (variant !== 'cake') return;
    e.stopPropagation();

    setIsJumping(false);
    requestAnimationFrame(() => {
      setIsJumping(true);
    });

    const batchId = Date.now();
    const newHearts: FloatingHeart[] = [
      { id: batchId + 1, x: -28, delay: 0, size: 16, color: '#F4A6BC' },
      { id: batchId + 2, x: -6, delay: 70, size: 20, color: '#FF8FAB' },
      { id: batchId + 3, x: 18, delay: 30, size: 15, color: '#F8C8D8' },
      { id: batchId + 4, x: 34, delay: 110, size: 14, color: '#F4A6BC' },
    ];
    setHearts((prev) => [...prev.slice(-8), ...newHearts]);

    window.setTimeout(() => {
      setIsJumping(false);
    }, 660);

    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.some((nh) => nh.id === h.id)));
    }, 1250);
  };

  if (variant === 'peek') {
    return (
      <div className={`animate-peek-bounce select-none ${className}`} aria-hidden="true">
        <svg viewBox="0 0 180 125" className="w-full h-full drop-shadow-sm overflow-visible">
          {/* Tiny pastel pink party hat */}
          <g transform="translate(88, 6) rotate(7)">
            <path
              d="M -16 32 L 0 -4 L 16 32 Z"
              fill="#F8C8D8"
              stroke="#5D4942"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M -11 22 L 10 15" stroke="#FFF8EF" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M -6 11 L 5 7" stroke="#FFE8A3" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="-6" r="6" fill="#FFE8A3" stroke="#5D4942" strokeWidth="2.8" />
          </g>

          {/* Chubby peeking head & ears */}
          <g className="pusheen-head-tilt">
            <path
              d="M 28 118 C 26 70, 38 42, 50 28 C 53 24, 59 24, 62 31 L 67 42 C 77 39, 103 39, 113 42 L 118 31 C 121 24, 127 24, 130 28 C 142 42, 154 70, 152 118 Z"
              fill="#B3A7A1"
              stroke="#5D4942"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Forehead tabby stripes */}
            <path d="M 82 40 L 82 51" stroke="#6E605A" strokeWidth="4" strokeLinecap="round" />
            <path d="M 90 39 L 90 52" stroke="#6E605A" strokeWidth="4" strokeLinecap="round" />
            <path d="M 98 40 L 98 51" stroke="#6E605A" strokeWidth="4" strokeLinecap="round" />

            {/* Eyes */}
            <circle cx="67" cy="70" r="4.5" fill="#4B3B35" className="pusheen-eye" />
            <circle cx="113" cy="70" r="4.5" fill="#4B3B35" className="pusheen-eye" />
            {/* Tiny eye sparkles */}
            <circle cx="65.5" cy="68.3" r="1.3" fill="#FFF8EF" />
            <circle cx="111.5" cy="68.3" r="1.3" fill="#FFF8EF" />

            {/* Cheek blushes */}
            <ellipse cx="55" cy="79" rx="7" ry="4" fill="#F4A6BC" opacity="0.88" />
            <ellipse cx="125" cy="79" rx="7" ry="4" fill="#F4A6BC" opacity="0.88" />

            {/* Pink nose + :3 mouth */}
            <ellipse cx="90" cy="72" rx="3.3" ry="2.2" fill="#F4A6BC" />
            <path
              d="M 81 78 Q 85.5 84 90 76 Q 94.5 84 99 78"
              fill="none"
              stroke="#5D4942"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Whiskers */}
            <path d="M 35 66 L 20 63 M 34 76 L 19 78" stroke="#5D4942" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 145 66 L 160 63 M 146 76 L 161 78" stroke="#5D4942" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Little paws resting on envelope edge */}
          <ellipse cx="55" cy="112" rx="11" ry="8" fill="#B3A7A1" stroke="#5D4942" strokeWidth="3.6" />
          <ellipse cx="125" cy="112" rx="11" ry="8" fill="#B3A7A1" stroke="#5D4942" strokeWidth="3.6" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative inline-block select-none ${className}`}>
      {/* Floating hearts popped on click */}
      <div className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="animate-heart-pop absolute"
            style={{
              left: `${heart.x}px`,
              animationDelay: `${heart.delay}ms`,
            }}
          >
            <svg width={heart.size} height={heart.size} viewBox="0 0 24 24" fill={heart.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleClick}
        aria-label="Pet the Pusheen birthday cat for hearts"
        title="Tap me for birthday hearts ♡"
        className={`group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6BC] rounded-full transition-transform ${
          isJumping ? 'pusheen-jump' : 'pusheen-idle'
        }`}
      >
        <svg viewBox="0 0 190 165" className="w-full h-full overflow-visible drop-shadow-[0_4px_6px_rgba(93,73,66,0.18)]">
          {/* Soft contact shadow on cake */}
          <ellipse cx="95" cy="150" rx="54" ry="9" fill="#5D4942" opacity="0.14" />

          {/* Striped curling tail beside body */}
          <g className="pusheen-tail">
            <path
              d="M 140 130 C 168 128, 178 104, 165 92 C 155 83, 146 95, 142 104"
              fill="#B3A7A1"
              stroke="#5D4942"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Tail stripes */}
            <path d="M 157 119 L 166 121" stroke="#6E605A" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 162 105 L 171 103" stroke="#6E605A" strokeWidth="4.5" strokeLinecap="round" />
          </g>

          {/* Chubby sitting cat body */}
          <g className="pusheen-head-tilt">
            <path
              d="M 40 116 C 35 76, 44 45, 55 29 C 58 24, 64 25, 67 32 L 72 42 C 83 39, 107 39, 118 42 L 123 32 C 126 25, 132 24, 135 29 C 146 45, 155 76, 150 116 C 148 139, 135 151, 95 151 C 55 151, 42 139, 40 116 Z"
              fill="#B3A7A1"
              stroke="#5D4942"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Soft belly shading */}
            <ellipse cx="95" cy="126" rx="34" ry="18" fill="#C4B9B3" opacity="0.55" />

            {/* Side tabby stripes */}
            <path d="M 43 96 Q 53 95 57 99" stroke="#6E605A" strokeWidth="4.2" strokeLinecap="round" fill="none" />
            <path d="M 42 110 Q 51 109 54 113" stroke="#6E605A" strokeWidth="4.2" strokeLinecap="round" fill="none" />

            {/* Forehead tabby stripes */}
            <path d="M 86 41 L 86 52" stroke="#6E605A" strokeWidth="4" strokeLinecap="round" />
            <path d="M 95 40 L 95 53" stroke="#6E605A" strokeWidth="4" strokeLinecap="round" />
            <path d="M 104 41 L 104 52" stroke="#6E605A" strokeWidth="4" strokeLinecap="round" />

            {/* Tiny pastel pink birthday party hat */}
            <g transform="translate(95, 4) rotate(8)">
              <path
                d="M -16 33 L 0 -3 L 16 33 Z"
                fill="#F8C8D8"
                stroke="#5D4942"
                strokeWidth="3.3"
                strokeLinejoin="round"
              />
              <path d="M -11 23 L 11 16" stroke="#FFF8EF" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M -7 12 L 6 8" stroke="#FFE8A3" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="0" cy="-6" r="6" fill="#FFE8A3" stroke="#5D4942" strokeWidth="2.8" />
            </g>

            {/* Small black eyes */}
            <circle cx="71" cy="70" r="4.8" fill="#463732" className="pusheen-eye" />
            <circle cx="119" cy="70" r="4.8" fill="#463732" className="pusheen-eye" />
            <circle cx="69.5" cy="68.3" r="1.4" fill="#FFF8EF" />
            <circle cx="117.5" cy="68.3" r="1.4" fill="#FFF8EF" />

            {/* Pink cheek blush */}
            <ellipse cx="59" cy="80" rx="7.5" ry="4.3" fill="#F4A6BC" opacity="0.9" />
            <ellipse cx="131" cy="80" rx="7.5" ry="4.3" fill="#F4A6BC" opacity="0.9" />

            {/* Tiny pink nose */}
            <ellipse cx="95" cy="72" rx="3.4" ry="2.4" fill="#F4A6BC" />

            {/* Happy :3 cat expression */}
            <path
              d="M 85 78 Q 90 85 95 76 Q 100 85 105 78"
              fill="none"
              stroke="#5D4942"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Short whiskers */}
            <path d="M 38 66 L 21 63 M 37 76 L 20 79" stroke="#5D4942" strokeWidth="3" strokeLinecap="round" />
            <path d="M 152 66 L 169 63 M 153 76 L 170 79" stroke="#5D4942" strokeWidth="3" strokeLinecap="round" />

            {/* Cute little front paws */}
            <path
              d="M 72 103 C 67 109, 68 117, 74 117 C 80 117, 81 109, 78 103"
              fill="#B3A7A1"
              stroke="#5D4942"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M 118 103 C 123 109, 122 117, 116 117 C 110 117, 109 109, 112 103"
              fill="#B3A7A1"
              stroke="#5D4942"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Bottom feet */}
            <ellipse cx="70" cy="148" rx="10" ry="6" fill="#B3A7A1" stroke="#5D4942" strokeWidth="3.2" />
            <ellipse cx="120" cy="148" rx="10" ry="6" fill="#B3A7A1" stroke="#5D4942" strokeWidth="3.2" />
          </g>
        </svg>
      </button>
    </div>
  );
};
