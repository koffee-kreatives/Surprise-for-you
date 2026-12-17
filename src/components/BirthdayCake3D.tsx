import React, { useState, useMemo } from 'react';
import { Flame, Sparkles, Pause, Play } from 'lucide-react';
import { PusheenCat } from './PusheenCat';

interface BirthdayCake3DProps {
  onWishMade: () => void;
}

const SEGMENTS = 24;
const ANGLE_STEP = 360 / SEGMENTS;

const PLATE_RADIUS = 148;
const PLATE_FACET_W = 41;
const PLATE_HEIGHT = 16;

const TIER1_RADIUS = 114;
const TIER1_FACET_W = 32;
const TIER1_HEIGHT = 82;

const TIER2_RADIUS = 78;
const TIER2_FACET_W = 22.8;
const TIER2_HEIGHT = 64;

const DRIP_LENGTHS = [24, 16, 28, 18, 22, 15, 27, 19, 25, 17, 29, 16];
const SPRINKLE_COLORS = ['#FFE8A3', '#DCD6F7', '#BFE5D9', '#F4A6BC', '#FFF8EF'];

const CANDLE_SPECS = [
  { angle: 30, body: '#F8C8D8', stripe: '#FFF8EF' },
  { angle: 102, body: '#FFE8A3', stripe: '#F4A6BC' },
  { angle: 174, body: '#DCD6F7', stripe: '#FFF8EF' },
  { angle: 246, body: '#BFE5D9', stripe: '#FFF8EF' },
  { angle: 318, body: '#F4A6BC', stripe: '#FFE8A3' },
];

const TIER1_DECORATIONS = Array.from({ length: 10 }, (_, idx) => ({
  angle: idx * 36 + 18,
  type: idx % 2 === 0 ? ('strawberry' as const) : ('star' as const),
}));

const BURST_SPARKLES = [
  { id: 1, tx: '-115px', ty: '-85px', color: '#FFE8A3', size: 18 },
  { id: 2, tx: '-75px', ty: '-125px', color: '#F4A6BC', size: 16 },
  { id: 3, tx: '0px', ty: '-140px', color: '#DCD6F7', size: 20 },
  { id: 4, tx: '80px', ty: '-122px', color: '#FFE8A3', size: 17 },
  { id: 5, tx: '120px', ty: '-78px', color: '#F4A6BC', size: 18 },
  { id: 6, tx: '-130px', ty: '-25px', color: '#DCD6F7', size: 15 },
  { id: 7, tx: '132px', ty: '-20px', color: '#FFE8A3', size: 16 },
  { id: 8, tx: '-50px', ty: '-95px', color: '#BFE5D9', size: 14 },
  { id: 9, tx: '55px', ty: '-98px', color: '#F8C8D8', size: 15 },
];

export const BirthdayCake3D: React.FC<BirthdayCake3DProps> = ({ onWishMade }) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);
  const [wishTextVisible, setWishTextVisible] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [isSpinPaused, setIsSpinPaused] = useState(false);

  const segmentAngles = useMemo(
    () => Array.from({ length: SEGMENTS }, (_, i) => i * ANGLE_STEP),
    []
  );

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setShowSmoke(true);
    setWishTextVisible(true);
    setBurstKey((prev) => prev + 1);
    onWishMade();

    window.setTimeout(() => {
      setShowSmoke(false);
    }, 1700);
  };

  const handleRelight = () => {
    setShowSmoke(false);
    setCandlesLit(true);
    setWishTextVisible(false);
  };

  return (
    <div className="relative flex flex-col items-center w-full">
      {/* 3D Cake Viewport */}
      <div className="relative w-full flex items-center justify-center h-[310px] sm:h-[365px] md:h-[390px]">
        {/* Celebratory Sparkle Burst around cake when candles blown out */}
        {burstKey > 0 && (
          <div
            key={burstKey}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-30"
          >
            {BURST_SPARKLES.map((sp) => (
              <div
                key={sp.id}
                className="sparkle-burst-item absolute"
                style={
                  {
                    '--tx': sp.tx,
                    '--ty': sp.ty,
                  } as React.CSSProperties
                }
              >
                <svg width={sp.size} height={sp.size} viewBox="0 0 24 24" fill={sp.color}>
                  <path d="M12 1C12.8 7.5 16.5 11.2 23 12C16.5 12.8 12.8 16.5 12 23C11.2 16.5 7.5 12.8 1 12C7.5 11.2 11.2 7.5 12 1Z" />
                </svg>
              </div>
            ))}
          </div>
        )}

        {/* Responsive Scale Wrapper */}
        <div className="cake-viewport scale-[0.76] sm:scale-[0.9] md:scale-100 origin-center">
          {/* Soft elliptical ground shadow */}
          <div
            aria-hidden="true"
            className="cake-shadow absolute left-1/2 top-[242px] -translate-x-1/2 w-[270px] h-[54px] rounded-full bg-[#A88B80]/30 blur-md"
          />

          <div className="cake-float-wrapper relative w-[320px] h-[300px] flex items-center justify-center">
            <div className="cake-tilt-rig relative w-0 h-0">
              {/* Continuous 360-degree rotating turntable */}
              <div className={`cake-turntable relative w-0 h-0 ${isSpinPaused ? 'is-paused' : ''}`}>
                {/* =============================
                    1. CAKE PLATE / STAND
                   ============================= */}
                {segmentAngles.map((deg, idx) => {
                  const shade = 0.94 + 0.06 * Math.cos((deg * Math.PI) / 180);
                  return (
                    <div
                      key={`plate-${idx}`}
                      className="absolute"
                      style={{
                        width: `${PLATE_FACET_W}px`,
                        height: `${PLATE_HEIGHT}px`,
                        left: `${-PLATE_FACET_W / 2}px`,
                        top: `${96 - PLATE_HEIGHT / 2}px`,
                        transform: `rotateY(${deg}deg) translateZ(${PLATE_RADIUS}px)`,
                        background: 'linear-gradient(180deg, #FCE4EC 0%, #F4A6BC 100%)',
                        filter: `brightness(${shade.toFixed(3)})`,
                        backfaceVisibility: 'hidden',
                      }}
                    />
                  );
                })}
                {/* Plate Top Surface */}
                <div
                  className="absolute rounded-full border-4 border-[#F4A6BC]"
                  style={{
                    width: `${PLATE_RADIUS * 2}px`,
                    height: `${PLATE_RADIUS * 2}px`,
                    left: `${-PLATE_RADIUS}px`,
                    top: `${88 - PLATE_RADIUS}px`,
                    transform: 'rotateX(90deg)',
                    background: 'radial-gradient(circle at 45% 40%, #FFF8EF 0%, #FCE4EC 72%, #F8C8D8 100%)',
                    boxShadow: 'inset 0 0 18px rgba(244, 166, 188, 0.3)',
                  }}
                />
                {/* Plate Bottom Cap */}
                <div
                  className="absolute rounded-full"
                  style={{
                    width: `${PLATE_RADIUS * 2}px`,
                    height: `${PLATE_RADIUS * 2}px`,
                    left: `${-PLATE_RADIUS}px`,
                    top: `${104 - PLATE_RADIUS}px`,
                    transform: 'rotateX(-90deg)',
                    background: '#E7A6BA',
                  }}
                />

                {/* =============================
                    2. BOTTOM CAKE TIER (R = 114)
                   ============================= */}
                {segmentAngles.map((deg, idx) => {
                  const shade = 0.93 + 0.07 * Math.cos(((deg - 25) * Math.PI) / 180);
                  const dripH = DRIP_LENGTHS[idx % DRIP_LENGTHS.length];
                  const sprinkleColor1 = SPRINKLE_COLORS[idx % SPRINKLE_COLORS.length];
                  const sprinkleColor2 = SPRINKLE_COLORS[(idx + 2) % SPRINKLE_COLORS.length];

                  return (
                    <div
                      key={`t1-${idx}`}
                      className="absolute overflow-hidden"
                      style={{
                        width: `${TIER1_FACET_W}px`,
                        height: `${TIER1_HEIGHT}px`,
                        left: `${-TIER1_FACET_W / 2}px`,
                        top: `${47 - TIER1_HEIGHT / 2}px`,
                        transform: `rotateY(${deg}deg) translateZ(${TIER1_RADIUS}px)`,
                        background:
                          'linear-gradient(180deg, #F8C8D8 0%, #F4A6BC 41%, #FFF8EF 42%, #FFF8EF 51%, #F8C8D8 52%, #F29FB7 100%)',
                        filter: `brightness(${shade.toFixed(3)})`,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      {/* White cream icing drip over top edge */}
                      <div
                        className="w-full bg-[#FFF8EF]"
                        style={{
                          height: `${dripH}px`,
                          borderBottomLeftRadius: '14px',
                          borderBottomRightRadius: '14px',
                          boxShadow: 'inset 0 -2px 0 rgba(244, 166, 188, 0.25)',
                        }}
                      />
                      {/* Tiny pastel sprinkles */}
                      <span
                        className="absolute rounded-full"
                        style={{
                          width: '6px',
                          height: '3px',
                          backgroundColor: sprinkleColor1,
                          top: '28px',
                          left: '7px',
                          transform: `rotate(${(idx * 25) % 60 - 30}deg)`,
                        }}
                      />
                      <span
                        className="absolute rounded-full"
                        style={{
                          width: '6px',
                          height: '3px',
                          backgroundColor: sprinkleColor2,
                          top: '56px',
                          right: '6px',
                          transform: `rotate(${(idx * 35) % 60 - 25}deg)`,
                        }}
                      />
                    </div>
                  );
                })}
                {/* Bottom Tier Top Cream Cap */}
                <div
                  className="absolute rounded-full border-2 border-[#FCE4EC]"
                  style={{
                    width: `${TIER1_RADIUS * 2}px`,
                    height: `${TIER1_RADIUS * 2}px`,
                    left: `${-TIER1_RADIUS}px`,
                    top: `${6 - TIER1_RADIUS}px`,
                    transform: 'rotateX(90deg)',
                    background: 'radial-gradient(circle at 42% 38%, #FFFDF9 0%, #FFF5E8 70%, #FCE4EC 100%)',
                  }}
                />

                {/* =============================
                    3. TOP CAKE TIER (R = 78)
                   ============================= */}
                {segmentAngles.map((deg, idx) => {
                  const shade = 0.93 + 0.07 * Math.cos(((deg - 25) * Math.PI) / 180);
                  const dripH = DRIP_LENGTHS[(idx + 3) % DRIP_LENGTHS.length] - 2;
                  const sprinkleColor = SPRINKLE_COLORS[(idx + 1) % SPRINKLE_COLORS.length];

                  return (
                    <div
                      key={`t2-${idx}`}
                      className="absolute overflow-hidden"
                      style={{
                        width: `${TIER2_FACET_W}px`,
                        height: `${TIER2_HEIGHT}px`,
                        left: `${-TIER2_FACET_W / 2}px`,
                        top: `${-26 - TIER2_HEIGHT / 2}px`,
                        transform: `rotateY(${deg}deg) translateZ(${TIER2_RADIUS}px)`,
                        background:
                          'linear-gradient(180deg, #FCE4EC 0%, #F8C8D8 41%, #FFF8EF 42%, #FFF8EF 50%, #F8C8D8 51%, #F4A6BC 100%)',
                        filter: `brightness(${shade.toFixed(3)})`,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      {/* White cream icing drip */}
                      <div
                        className="w-full bg-[#FFF8EF]"
                        style={{
                          height: `${dripH}px`,
                          borderBottomLeftRadius: '11px',
                          borderBottomRightRadius: '11px',
                          boxShadow: 'inset 0 -2px 0 rgba(244, 166, 188, 0.25)',
                        }}
                      />
                      {/* Tiny sprinkle */}
                      <span
                        className="absolute rounded-full"
                        style={{
                          width: '5px',
                          height: '2.5px',
                          backgroundColor: sprinkleColor,
                          top: '42px',
                          left: '8px',
                          transform: `rotate(${(idx * 29) % 50 - 25}deg)`,
                        }}
                      />
                    </div>
                  );
                })}
                {/* Top Tier Top Cream Cap */}
                <div
                  className="absolute rounded-full border-2 border-[#FCE4EC]"
                  style={{
                    width: `${TIER2_RADIUS * 2}px`,
                    height: `${TIER2_RADIUS * 2}px`,
                    left: `${-TIER2_RADIUS}px`,
                    top: `${-58 - TIER2_RADIUS}px`,
                    transform: 'rotateX(90deg)',
                    background: 'radial-gradient(circle at 42% 38%, #FFFDF9 0%, #FFF6EB 72%, #FCE4EC 100%)',
                  }}
                >
                  {/* Top surface sprinkles */}
                  <span className="absolute top-6 left-10 w-2 h-1 rounded-full bg-[#F4A6BC] rotate-12" />
                  <span className="absolute top-9 right-9 w-2 h-1 rounded-full bg-[#FFE8A3] -rotate-24" />
                  <span className="absolute bottom-8 left-12 w-2 h-1 rounded-full bg-[#DCD6F7] rotate-45" />
                  <span className="absolute bottom-7 right-11 w-2 h-1 rounded-full bg-[#BFE5D9] -rotate-12" />
                </div>

                {/* =============================
                    4. STRAWBERRIES & STARS ON BOTTOM SHELF
                   ============================= */}
                {TIER1_DECORATIONS.map((item, idx) => (
                  <div
                    key={`deco-${idx}`}
                    className="absolute"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `translateY(2px) rotateY(${item.angle}deg) translateZ(97px) rotateY(${-item.angle}deg)`,
                    }}
                  >
                    <div className="cake-billboard-spin">
                      {item.type === 'strawberry' ? (
                        <svg
                          width="26"
                          height="28"
                          viewBox="0 0 28 30"
                          className="-translate-x-1/2 -translate-y-full drop-shadow-sm"
                        >
                          {/* Whipped cream base */}
                          <ellipse cx="14" cy="26" rx="9" ry="3.5" fill="#FFF8EF" stroke="#E5B7C7" strokeWidth="1" />
                          {/* Plump strawberry */}
                          <path
                            d="M14 27 C7 27 4 19 6 12 C7 8 10.5 7 14 7 C17.5 7 21 8 22 12 C24 19 21 27 14 27 Z"
                            fill="#FF85A2"
                            stroke="#5D4942"
                            strokeWidth="1.6"
                          />
                          {/* Strawberry leaves */}
                          <path
                            d="M9 8 Q14 3 19 8 L14 10 Z"
                            fill="#9ED9B6"
                            stroke="#5D4942"
                            strokeWidth="1.3"
                            strokeLinejoin="round"
                          />
                          {/* Seeds */}
                          <circle cx="11" cy="14" r="0.9" fill="#FFE8A3" />
                          <circle cx="16.5" cy="15" r="0.9" fill="#FFE8A3" />
                          <circle cx="13.5" cy="20" r="0.9" fill="#FFE8A3" />
                          <circle cx="10" cy="21" r="0.9" fill="#FFE8A3" />
                          <circle cx="17.5" cy="21" r="0.9" fill="#FFE8A3" />
                        </svg>
                      ) : (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          className="-translate-x-1/2 -translate-y-full drop-shadow-sm"
                        >
                          <path
                            d="M12 2l2.4 6.1L21 8.8l-5 4.3 1.5 6.4L12 16l-5.5 3.5L8 13.1 3 8.8l6.6-.7L12 2z"
                            fill="#FFE8A3"
                            stroke="#A88B80"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                ))}

                {/* =============================
                    5. INTERACTIVE BIRTHDAY CANDLES (ON TOP TIER)
                   ============================= */}
                {CANDLE_SPECS.map((candle, idx) => (
                  <div
                    key={`candle-${idx}`}
                    className="absolute"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `translateY(-58px) rotateY(${candle.angle}deg) translateZ(56px) rotateY(${-candle.angle}deg)`,
                    }}
                  >
                    <div className="cake-billboard-spin">
                      <div className="-translate-x-1/2 -translate-y-full flex flex-col items-center relative">
                        {/* Flame or Extinguished + Smoke */}
                        <div className="relative h-7 w-6 flex items-end justify-center mb-0.5">
                          {/* Warm glow halo when lit */}
                          {candlesLit && (
                            <div
                              className="absolute bottom-0 w-7 h-7 rounded-full blur-[5px]"
                              style={{
                                background: 'radial-gradient(circle, rgba(255,232,163,0.9) 0%, rgba(255,179,71,0) 75%)',
                              }}
                            />
                          )}

                          {/* Teardrop flame */}
                          <svg
                            width="14"
                            height="20"
                            viewBox="0 0 14 20"
                            className={candlesLit ? 'candle-flame-lit' : 'candle-flame-out'}
                          >
                            <path
                              d="M7 1 C11 7 13 11 12.5 14.5 C12 18 9.5 19.5 7 19.5 C4.5 19.5 2 18 1.5 14.5 C1 11 3 7 7 1 Z"
                              fill="#FFB347"
                            />
                            <path
                              d="M7 6.5 C9.2 10 10.2 12.5 9.8 14.8 C9.5 17 8.3 18 7 18 C5.7 18 4.5 17 4.2 14.8 C3.8 12.5 4.8 10 7 6.5 Z"
                              fill="#FFF4B8"
                            />
                          </svg>

                          {/* Smoke puffs when blown out */}
                          {showSmoke && (
                            <>
                              <span className="candle-smoke absolute bottom-1 w-2.5 h-2.5 rounded-full bg-[#D9D0CE]/80" />
                              <span
                                className="candle-smoke absolute bottom-2 left-2 w-2 h-2 rounded-full bg-[#E6DFDD]/75"
                                style={{ animationDelay: '0.18s' }}
                              />
                            </>
                          )}
                        </div>

                        {/* Wick */}
                        <div className="w-[2px] h-[5px] bg-[#5D4942] rounded-full" />

                        {/* Pastel Striped Candle Body */}
                        <div
                          className="w-[10px] h-[34px] rounded-t-[4px] rounded-b-[2px] border border-[#5D4942]/70 relative overflow-hidden shadow-sm"
                          style={{ backgroundColor: candle.body }}
                        >
                          <div
                            className="absolute inset-x-0 top-2 h-1.5 -rotate-12 scale-x-125"
                            style={{ backgroundColor: candle.stripe }}
                          />
                          <div
                            className="absolute inset-x-0 top-5 h-1.5 -rotate-12 scale-x-125"
                            style={{ backgroundColor: candle.stripe }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* =============================
                    6. PUSHEEN BIRTHDAY CAT ON TOP
                   ============================= */}
                <div
                  className="absolute"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: 'translateY(-57px) translateZ(2px)',
                  }}
                >
                  <div className="cake-billboard-spin">
                    <div className="-translate-x-1/2 -translate-y-[88%] w-[114px] h-[100px]">
                      <PusheenCat variant="cake" className="w-full h-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle hint + interactive controls below cake */}
      <div className="mt-1 sm:mt-2 flex flex-col items-center gap-3 z-20">
        <p className="text-xs sm:text-sm font-medium text-[#7F675E]">
          Tap Pusheen on the cake for extra hearts ♡
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {candlesLit ? (
            <button
              type="button"
              onClick={handleMakeWish}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full font-display font-bold text-base text-[#5D4942] bg-[#FFE8A3] hover:bg-[#FDE08D] active:scale-[0.98] border-2 border-[#E6C875] shadow-[0_8px_20px_-6px_rgba(230,200,117,0.7)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFE8A3]"
            >
              <Sparkles className="w-4 h-4 text-[#A88B80]" />
              <span>Make a Wish</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRelight}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full font-display font-bold text-base text-[#5D4942] bg-[#F8C8D8] hover:bg-[#F4A6BC] active:scale-[0.98] border-2 border-[#E49BB2] shadow-[0_8px_20px_-6px_rgba(244,166,188,0.65)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6BC]/60"
            >
              <Flame className="w-4 h-4 text-[#5D4942]" />
              <span>Light the candles again</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsSpinPaused((p) => !p)}
            aria-label={isSpinPaused ? 'Resume cake rotation' : 'Pause cake rotation'}
            className="inline-flex items-center gap-1.5 px-4 py-3 min-h-[44px] rounded-full font-display font-semibold text-sm text-[#7F675E] bg-[#FFF8EF]/90 hover:bg-[#FCE4EC] border border-[#E7C6D2] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6BC]"
          >
            {isSpinPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isSpinPaused ? 'Spin Cake' : 'Pause Spin'}</span>
          </button>
        </div>

        {/* Wish confirmation message */}
        <div
          className={`transition-all duration-500 ${
            wishTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none h-0 overflow-hidden'
          }`}
          aria-live="polite"
        >
          <p className="font-display font-bold text-base sm:text-lg text-[#5D4942] bg-[#FFF8EF]/85 border border-[#F8C8D8] px-5 py-2 rounded-full shadow-sm">
            Your wish is on its way! ✨
          </p>
        </div>
      </div>
    </div>
  );
};
