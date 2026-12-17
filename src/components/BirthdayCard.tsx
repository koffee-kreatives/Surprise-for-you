import React, { useState, useEffect } from 'react';
import { Pencil, Check, X, RotateCcw } from 'lucide-react';

export interface BirthdayWishData {
  heroTitle: string;
  recipientName: string;
  cardTitle: string;
  subtitle: string;
  message: string;
  signature: string;
}

export const DEFAULT_WISH_DATA: BirthdayWishData = {
  heroTitle: 'HAPPY BIRTHDAY!',
  recipientName: 'Favorite Human',
  cardTitle: 'Happy Birthday, Favorite Human! ♡',
  subtitle: 'To my favourite human',
  message:
    "Another year older, another level unlocked! May this next chapter bring you big wins, spontaneous trips, and endless reasons to smile. Here’s to glowing up and growing together!\n\nMay your day be filled with happiness, laughter, little surprises and all the things that make you smile. You deserve all the wonderful things in life!",
  signature: 'With lots of love, ♡',
};

interface BirthdayCardProps {
  wishData: BirthdayWishData;
  onSave: (nextData: BirthdayWishData) => void;
  canEdit: boolean;
  isEditing: boolean;
  onOpenEdit: () => void;
  onCloseEdit: () => void;
}

export const BirthdayCard: React.FC<BirthdayCardProps> = ({
  wishData,
  onSave,
  canEdit,
  isEditing,
  onOpenEdit,
  onCloseEdit,
}) => {
  const [draft, setDraft] = useState<BirthdayWishData>(wishData);

  useEffect(() => {
    if (isEditing) {
      setDraft(wishData);
    }
  }, [isEditing, wishData]);

  const handleNameChange = (nextName: string) => {
    setDraft((prev) => {
      const prevExpectedTitle = `Happy Birthday, ${prev.recipientName}! ♡`;
      const shouldSyncTitle =
        prev.cardTitle === prevExpectedTitle || prev.cardTitle.startsWith('Happy Birthday,');
      return {
        ...prev,
        recipientName: nextName,
        cardTitle: shouldSyncTitle
          ? `Happy Birthday, ${nextName.trim() || 'You'}! ♡`
          : prev.cardTitle,
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      heroTitle: draft.heroTitle.trim() || DEFAULT_WISH_DATA.heroTitle,
      recipientName: draft.recipientName.trim() || DEFAULT_WISH_DATA.recipientName,
      cardTitle: draft.cardTitle.trim() || `Happy Birthday, ${draft.recipientName.trim() || 'You'}! ♡`,
      subtitle: draft.subtitle.trim() || DEFAULT_WISH_DATA.subtitle,
      message: draft.message.trim() || DEFAULT_WISH_DATA.message,
      signature: draft.signature.trim() || DEFAULT_WISH_DATA.signature,
    });
    onCloseEdit();
  };

  const handleResetDefault = () => {
    setDraft(DEFAULT_WISH_DATA);
  };

  return (
    <div className="w-full max-w-[660px] mx-auto relative z-20">
      {/* Main Greeting Card */}
      <article
        aria-label="Birthday greeting card"
        className="stationery-bg relative rounded-[28px] border-2 border-[#F4C4D4] px-6 py-8 sm:px-10 sm:py-10 shadow-[0_14px_34px_-12px_rgba(168,139,128,0.28)]"
      >
        {/* Subtle inner stationery stitch border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-dashed border-[#F4A6BC]/45"
        />

        {/* Card Header Row (flex layout ensures nothing overlaps the Edit button) */}
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs sm:text-sm font-display font-bold tracking-wide text-[#A88B80]">
              {wishData.subtitle}
            </p>

            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#5D4942] leading-snug text-balance">
              {wishData.cardTitle}
            </h2>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onOpenEdit}
              aria-label="Edit birthday message"
              title="Edit birthday wishes"
              className="shrink-0 relative z-20 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-display font-bold text-[#7F675E] bg-[#FCE4EC]/90 hover:bg-[#F8C8D8] border border-[#EAB6C8] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6BC]"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit</span>
            </button>
          )}
        </div>

        {/* Card Body */}
        <div className="relative z-10 text-center sm:text-left">
          <div className="my-5 h-px w-full bg-gradient-to-r from-transparent via-[#F4A6BC]/55 to-transparent" />

          <div className="font-handwriting text-2xl sm:text-[27px] leading-[1.48] text-[#5D4942] whitespace-pre-line">
            {wishData.message}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 pt-2">
            {/* Small stationery heart cluster */}
            <div aria-hidden="true" className="flex items-center gap-1.5 text-[#F4A6BC]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#DCD6F7">
                <path d="M12 2l2.35 6.42L21 9.27l-5 4.42 1.46 6.65L12 16.8l-5.46 3.54L8 13.69l-5-4.42 6.65-.85L12 2z" />
              </svg>
            </div>

            <p className="font-handwriting text-2xl sm:text-3xl font-bold text-[#7F675E] text-right">
              {wishData.signature}
            </p>
          </div>
        </div>
      </article>

      {/* Compact, Pretty Editing Panel (only available in creator mode) */}
      {canEdit && isEditing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit birthday card"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5D4942]/30 backdrop-blur-[2px]"
          onClick={onCloseEdit}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[26px] bg-[#FFF8EF] border-2 border-[#F4A6BC] p-5 sm:p-6 shadow-[0_20px_50px_-12px_rgba(93,73,66,0.35)] max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#5D4942]">
                Personalize Birthday Card ♡
              </h3>
              <button
                type="button"
                onClick={onCloseEdit}
                aria-label="Close editor"
                className="p-2 rounded-full text-[#7F675E] hover:bg-[#FCE4EC] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-bold text-[#7F675E] mb-1">
                    Recipient&apos;s Name
                  </span>
                  <input
                    type="text"
                    value={draft.recipientName}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. Alex"
                    className="w-full rounded-xl bg-white border border-[#EBC3D1] px-3 py-2 text-sm font-medium text-[#5D4942] focus:outline-none focus:border-[#F4A6BC] focus:ring-2 focus:ring-[#F8C8D8]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-bold text-[#7F675E] mb-1">
                    Page Banner Title
                  </span>
                  <input
                    type="text"
                    value={draft.heroTitle}
                    onChange={(e) => setDraft({ ...draft, heroTitle: e.target.value })}
                    placeholder="HAPPY BIRTHDAY!"
                    className="w-full rounded-xl bg-white border border-[#EBC3D1] px-3 py-2 text-sm font-medium text-[#5D4942] focus:outline-none focus:border-[#F4A6BC] focus:ring-2 focus:ring-[#F8C8D8]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-bold text-[#7F675E] mb-1">
                    Card Title
                  </span>
                  <input
                    type="text"
                    value={draft.cardTitle}
                    onChange={(e) => setDraft({ ...draft, cardTitle: e.target.value })}
                    placeholder="Happy Birthday! ♡"
                    className="w-full rounded-xl bg-white border border-[#EBC3D1] px-3 py-2 text-sm font-medium text-[#5D4942] focus:outline-none focus:border-[#F4A6BC] focus:ring-2 focus:ring-[#F8C8D8]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-bold text-[#7F675E] mb-1">
                    Subtitle
                  </span>
                  <input
                    type="text"
                    value={draft.subtitle}
                    onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                    placeholder="To my favourite human"
                    className="w-full rounded-xl bg-white border border-[#EBC3D1] px-3 py-2 text-sm font-medium text-[#5D4942] focus:outline-none focus:border-[#F4A6BC] focus:ring-2 focus:ring-[#F8C8D8]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-bold text-[#7F675E] mb-1">
                  Birthday Message
                </span>
                <textarea
                  rows={5}
                  value={draft.message}
                  onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                  className="w-full rounded-xl bg-white border border-[#EBC3D1] px-3 py-2 text-sm font-medium text-[#5D4942] leading-relaxed focus:outline-none focus:border-[#F4A6BC] focus:ring-2 focus:ring-[#F8C8D8] resize-y"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-bold text-[#7F675E] mb-1">
                  Signature
                </span>
                <input
                  type="text"
                  value={draft.signature}
                  onChange={(e) => setDraft({ ...draft, signature: e.target.value })}
                  placeholder="With lots of love, ♡"
                  className="w-full rounded-xl bg-white border border-[#EBC3D1] px-3 py-2 text-sm font-medium text-[#5D4942] focus:outline-none focus:border-[#F4A6BC] focus:ring-2 focus:ring-[#F8C8D8]"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F4C4D4]/60">
              <button
                type="button"
                onClick={handleResetDefault}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A88B80] hover:text-[#5D4942] px-2.5 py-2 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onCloseEdit}
                  className="px-4 py-2.5 min-h-[40px] rounded-full text-sm font-display font-bold text-[#7F675E] bg-[#FCE4EC] hover:bg-[#F8C8D8] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[40px] rounded-full text-sm font-display font-bold text-[#5D4942] bg-[#FFE8A3] hover:bg-[#FDE08D] border border-[#E6C875] shadow-sm transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
