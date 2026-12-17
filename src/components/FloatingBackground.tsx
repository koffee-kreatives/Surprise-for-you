import React, { useMemo } from 'react';

interface FloatingBackgroundProps {
  confettiWaveId: number;
}

interface AmbientParticle {
  id: number;
  kind: 'heart' | 'star' | 'sparkle' | 'balloon' | 'confetti';
  left: string;
  top?: string;
  size: number;
  color: string;
  dur: string;
  delay: string;
}

const AMBIENT_PARTICLES: AmbientParticle[] = [
  // Hearts drifting up
  { id: 1, kind: 'heart', left: '7%', size: 16, color: '#F4A6BC', dur: '17s', delay: '-2s' },
  { id: 2, kind: 'heart', left: '22%', size: 13, color: '#F8C8D8', dur: '20s', delay: '-9s' },
  { id: 3, kind: 'heart', left: '78%', size: 15, color: '#F4A6BC', dur: '18s', delay: '-5s' },
  { id: 4, kind: 'heart', left: '91%', size: 12, color: '#F8C8D8', dur: '22s', delay: '-14s' },

  // Twinkling yellow stars
  { id: 5, kind: 'star', left: '12%', top: '16%', size: 18, color: '#FFE8A3', dur: '3.4s', delay: '0s' },
  { id: 6, kind: 'star', left: '84%', top: '14%', size: 20, color: '#FDE08D', dur: '4.1s', delay: '-1.2s' },
  { id: 7, kind: 'star', left: '18%', top: '62%', size: 14, color: '#FFE8A3', dur: '3.8s', delay: '-2.1s' },
  { id: 8, kind: 'star', left: '88%', top: '58%', size: 16, color: '#FFE8A3', dur: '3.2s', delay: '-0.8s' },
  { id: 9, kind: 'star', left: '6%', top: '82%', size: 15, color: '#FDE08D', dur: '4.4s', delay: '-1.7s' },

  // Lavender sparkles
  { id: 10, kind: 'sparkle', left: '29%', top: '12%', size: 16, color: '#C8BFE7', dur: '3.6s', delay: '-0.5s' },
  { id: 11, kind: 'sparkle', left: '71%', top: '24%', size: 18, color: '#DCD6F7', dur: '4.0s', delay: '-2.4s' },
  { id: 12, kind: 'sparkle', left: '93%', top: '38%', size: 14, color: '#C8BFE7', dur: '3.3s', delay: '-1.1s' },
  { id: 13, kind: 'sparkle', left: '10%', top: '42%', size: 15, color: '#DCD6F7', dur: '4.2s', delay: '-2.9s' },

  // Tiny pastel balloons
  { id: 14, kind: 'balloon', left: '14%', size: 26, color: '#F8C8D8', dur: '24s', delay: '-4s' },
  { id: 15, kind: 'balloon', left: '86%', size: 24, color: '#DCD6F7', dur: '26s', delay: '-15s' },
  { id: 16, kind: 'balloon', left: '4%', size: 22, color: '#FFE8A3', dur: '28s', delay: '-11s' },

  // Gentle pastel confetti ribbons
  { id: 17, kind: 'confetti', left: '16%', size: 10, color: '#F4A6BC', dur: '14s', delay: '-3s' },
  { id: 18, kind: 'confetti', left: '35%', size: 9, color: '#FFE8A3', dur: '16s', delay: '-8s' },
  { id: 19, kind: 'confetti', left: '54%', size: 10, color: '#DCD6F7', dur: '15s', delay: '-1s' },
  { id: 20, kind: 'confetti', left: '68%', size: 9, color: '#F8C8D8', dur: '17s', delay: '-11s' },
  { id: 21, kind: 'confetti', left: '82%', size: 10, color: '#BFE5D9', dur: '15s', delay: '-6s' },
  { id: 22, kind: 'confetti', left: '94%', size: 9, color: '#FFE8A3', dur: '18s', delay: '-13s' },
];

const WAVE_COLORS = ['#F4A6BC', '#F8C8D8', '#DCD6F7', '#FFE8A3', '#BFE5D9', '#FFD1BA'];

export const FloatingBackground: React.FC<FloatingBackgroundProps> = ({ confettiWaveId }) => {
  const wavePieces = useMemo(() => {
    if (confettiWaveId === 0) return [];
    return Array.from({ length: 42 }, (_, idx) => {
      const seed = idx * 37 + confettiWaveId * 13;
      const left = ((seed * 17) % 96) + 2;
      const driftX = ((seed % 90) - 45) + 'px';
      const spinDeg = (360 + (seed % 540)) + 'deg';
      const dur = (2.6 + (idx % 7) * 0.25).toFixed(2) + 's';
      const delay = ((idx % 10) * 0.08).toFixed(2) + 's';
      const color = WAVE_COLORS[idx % WAVE_COLORS.length];
      const isCircle = idx % 4 === 0;
      const isHeart = idx % 7 === 0;
      return { id: `${confettiWaveId}-${idx}`, left: `${left}%`, driftX, spinDeg, dur, delay, color, isCircle, isHeart };
    });
  }, [confettiWaveId]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {/* Ambient floating shapes */}
      {AMBIENT_PARTICLES.map((p) => {
        if (p.kind === 'heart') {
          return (
            <div
              key={p.id}
              className="particle-float-up absolute"
              style={{
                left: p.left,
                '--dur': p.dur,
                '--delay': p.delay,
              } as React.CSSProperties}
            >
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          );
        }

        if (p.kind === 'star') {
          return (
            <div
              key={p.id}
              className="particle-twinkle absolute"
              style={{
                left: p.left,
                top: p.top,
                '--dur': p.dur,
                '--delay': p.delay,
              } as React.CSSProperties}
            >
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 2l2.35 6.42L21 9.27l-5 4.42 1.46 6.65L12 16.8l-5.46 3.54L8 13.69l-5-4.42 6.65-.85L12 2z" />
              </svg>
            </div>
          );
        }

        if (p.kind === 'sparkle') {
          return (
            <div
              key={p.id}
              className="particle-twinkle absolute"
              style={{
                left: p.left,
                top: p.top,
                '--dur': p.dur,
                '--delay': p.delay,
              } as React.CSSProperties}
            >
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 1C12.8 7.5 16.5 11.2 23 12C16.5 12.8 12.8 16.5 12 23C11.2 16.5 7.5 12.8 1 12C7.5 11.2 11.2 7.5 12 1Z" />
              </svg>
            </div>
          );
        }

        if (p.kind === 'balloon') {
          return (
            <div
              key={p.id}
              className="particle-float-up absolute opacity-75"
              style={{
                left: p.left,
                '--dur': p.dur,
                '--delay': p.delay,
              } as React.CSSProperties}
            >
              <svg width={p.size} height={p.size * 1.6} viewBox="0 0 32 52" fill="none">
                <ellipse cx="16" cy="17" rx="13" ry="15" fill={p.color} stroke="#A88B80" strokeWidth="1.2" strokeOpacity="0.45" />
                <ellipse cx="11.5" cy="11.5" rx="3" ry="5" transform="rotate(-20 11.5 11.5)" fill="#FFF8EF" fillOpacity="0.65" />
                <path d="M14 32L18 32L16 35Z" fill={p.color} />
                <path d="M16 35C14 40 18 44 15 50" stroke="#A88B80" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
              </svg>
            </div>
          );
        }

        return (
          <div
            key={p.id}
            className="particle-drift-down absolute rounded-sm"
            style={{
              left: p.left,
              width: p.size,
              height: p.size * 0.55,
              backgroundColor: p.color,
              '--dur': p.dur,
              '--delay': p.delay,
            } as React.CSSProperties}
          />
        );
      })}

      {/* Celebratory confetti wave on Make a Wish */}
      {wavePieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-wave-piece absolute top-0"
          style={{
            left: piece.left,
            '--drift-x': piece.driftX,
            '--spin-deg': piece.spinDeg,
            '--dur': piece.dur,
            '--delay': piece.delay,
          } as React.CSSProperties}
        >
          {piece.isHeart ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill={piece.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <div
              style={{
                width: piece.isCircle ? '9px' : '11px',
                height: piece.isCircle ? '9px' : '6px',
                borderRadius: piece.isCircle ? '999px' : '2px',
                backgroundColor: piece.color,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};
