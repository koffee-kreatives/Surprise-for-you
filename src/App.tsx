import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, MailOpen, Pencil } from 'lucide-react';
import { FloatingBackground } from './components/FloatingBackground';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { BirthdayCake3D } from './components/BirthdayCake3D';
import { BirthdayCard, BirthdayWishData, DEFAULT_WISH_DATA } from './components/BirthdayCard';
import { SurpriseGift } from './components/SurpriseGift';
import { musicBox } from './utils/musicBox';

const STORAGE_KEY = 'pusheen_birthday_wish_v1';

function loadSavedWish(): BirthdayWishData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_WISH_DATA;
    const parsed = JSON.parse(raw) as Partial<BirthdayWishData>;
    return {
      heroTitle: parsed.heroTitle || DEFAULT_WISH_DATA.heroTitle,
      recipientName: parsed.recipientName || DEFAULT_WISH_DATA.recipientName,
      cardTitle: parsed.cardTitle || DEFAULT_WISH_DATA.cardTitle,
      subtitle: parsed.subtitle || DEFAULT_WISH_DATA.subtitle,
      message: parsed.message || DEFAULT_WISH_DATA.message,
      signature: parsed.signature || DEFAULT_WISH_DATA.signature,
    };
  } catch {
    return DEFAULT_WISH_DATA;
  }
}

function checkCreatorMode(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  const params = new URLSearchParams(window.location.search);
  return (
    import.meta.env.DEV ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.startsWith('ais-dev-') ||
    params.get('edit') === '1'
  );
}

export default function App() {
  const canEdit = checkCreatorMode();
  const [screen, setScreen] = useState<'envelope' | 'celebration'>('envelope');
  const [celebrationVisible, setCelebrationVisible] = useState(false);
  const [confettiWaveId, setConfettiWaveId] = useState(0);
  const [wishData, setWishData] = useState<BirthdayWishData>(() =>
    canEdit ? loadSavedWish() : DEFAULT_WISH_DATA
  );
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const handleEnvelopeOpened = () => {
    setScreen('celebration');
    // Trigger initial gentle confetti burst when celebration enters
    setConfettiWaveId((id) => id + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setCelebrationVisible(true);
      });
    });
  };

  const handleReplayEnvelope = () => {
    setCelebrationVisible(false);
    setScreen('envelope');
  };

  const handleSaveWish = (nextData: BirthdayWishData) => {
    setWishData(nextData);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleToggleMusic = () => {
    const playing = musicBox.toggle();
    setIsMusicPlaying(playing);
  };

  const handleWishMade = () => {
    setConfettiWaveId((id) => id + 1);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Pointer-events-none floating pastel background & confetti wave layer */}
      <FloatingBackground confettiWaveId={confettiWaveId} />

      {/* Top right / corner quiet utility bar */}
      <div className="fixed top-3 right-3 sm:top-5 sm:right-5 z-40 flex items-center gap-2">
        {screen === 'celebration' && (
          <button
            type="button"
            onClick={handleReplayEnvelope}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-display font-bold text-[#7F675E] bg-[#FFF8EF]/90 hover:bg-[#FCE4EC] border border-[#EBC3D1] shadow-sm transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6BC]"
            title="Replay envelope opening"
          >
            <MailOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Envelope</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={isMusicPlaying ? 'Pause birthday music' : 'Play birthday music'}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-display font-bold border shadow-sm transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6BC] ${
            isMusicPlaying
              ? 'bg-[#F8C8D8] text-[#5D4942] border-[#E49BB2]'
              : 'bg-[#FFF8EF]/90 text-[#7F675E] hover:bg-[#FCE4EC] border-[#EBC3D1]'
          }`}
        >
          {isMusicPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>{isMusicPlaying ? 'Music On' : 'Music Off'}</span>
        </button>
      </div>

      {/* SCREEN ONE: ANIMATED ENVELOPE LOADING PAGE */}
      {screen === 'envelope' && <EnvelopeIntro onComplete={handleEnvelopeOpened} />}

      {/* SCREEN TWO: MAIN BIRTHDAY CELEBRATION */}
      {screen === 'celebration' && (
        <main
          className={`relative z-10 w-full max-w-[960px] mx-auto px-4 sm:px-6 pt-16 sm:pt-14 pb-16 flex flex-col items-center gap-8 sm:gap-10 transition-all duration-700 ease-out ${
            celebrationVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {/* Top Celebration Heading */}
          <header className="text-center max-w-2xl mx-auto">
            <p className="font-display text-sm sm:text-base font-bold text-[#A88B80] tracking-wide">
              A little something for you...
            </p>

            <div className="mt-2 inline-flex items-center justify-center gap-2 group">
              <h1
                onClick={canEdit ? () => setIsEditingCard(true) : undefined}
                title={canEdit ? 'Click to edit birthday title' : undefined}
                className={`font-display font-bold text-4xl sm:text-5xl md:text-[56px] leading-[1.08] tracking-tight text-[#5D4942] text-balance drop-shadow-[0_2px_0_rgba(255,248,239,0.9)] ${
                  canEdit ? 'cursor-pointer' : ''
                }`}
              >
                {wishData.heroTitle}
              </h1>
              {canEdit && (
                <button
                  type="button"
                  onClick={() => setIsEditingCard(true)}
                  aria-label="Edit birthday title"
                  className="p-2 rounded-full text-[#A88B80] hover:text-[#5D4942] hover:bg-[#FCE4EC] transition-colors cursor-pointer opacity-75 group-hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6BC]"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="mt-2 font-display text-base sm:text-lg font-bold text-[#7F675E]">
              Today is all about YOU ♡
            </p>
          </header>

          {/* Centerpiece: 3D Rotating Two-Tier Strawberry Cake + Pusheen Cat */}
          <section aria-label="3D rotating birthday cake" className="w-full flex flex-col items-center">
            <BirthdayCake3D onWishMade={handleWishMade} />
          </section>

          {/* Editable Birthday Greeting Card */}
          <section aria-label="Birthday wishes" className="w-full">
            <BirthdayCard
              wishData={wishData}
              onSave={handleSaveWish}
              canEdit={canEdit}
              isEditing={isEditingCard}
              onOpenEdit={() => setIsEditingCard(true)}
              onCloseEdit={() => setIsEditingCard(false)}
            />
          </section>

          {/* Optional Surprise Gift Box */}
          <section aria-label="Surprise gift box" className="w-full">
            <SurpriseGift />
          </section>
        </main>
      )}
    </div>
  );
}
