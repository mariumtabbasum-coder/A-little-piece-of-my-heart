import React, { useState } from 'react';
import { Sparkles, Ticket, Mail, Check, X, ArrowRight, Award } from 'lucide-react';
import { ROMANTIC_DATA, GiftItem } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import confetti from 'canvas-confetti';

interface Page07GiftsProps {
  onContinue: () => void;
}

export const Page07Gifts: React.FC<Page07GiftsProps> = ({ onContinue }) => {
  const [openedGifts, setOpenedGifts] = useState<string[]>([]);
  const [activeGiftModal, setActiveGiftModal] = useState<GiftItem | null>(null);

  const handleOpenGift = (gift: GiftItem) => {
    romanticAudio.playWaxSealCrack();
    if (!openedGifts.includes(gift.id)) {
      setOpenedGifts(prev => [...prev, gift.id]);
    }

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF3155', '#C8102E', '#FCE8E9', '#D4AF37'],
    });

    setActiveGiftModal(gift);
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 flex flex-col items-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#C8102E]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D] border border-[#FF3155]/25 text-xs text-rose-300 mb-2 shadow-lg font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#FF3155]" />
          <span>Chapter 07 · Birthday Surprises</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-1">
          Tumhare Liye Tohfe 🎁
        </h2>
        <p className="font-handwriting text-2xl sm:text-4xl text-[#FF3155] glow-text-subtle px-2">
          Do pyare se tohfe jo sirf mere Shehzadyyy ke liye chune hain.
        </p>
        <p className="text-xs text-stone-400 mt-2 font-serif">
          Kholne ke liye kisi bhi box par click karo.
        </p>
      </div>

      {/* 2 Interactive Gift Cards Grid */}
      <div className="w-full max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {ROMANTIC_DATA.gifts.map((gift) => {
          const isOpened = openedGifts.includes(gift.id);

          return (
            <div
              key={gift.id}
              onClick={() => handleOpenGift(gift)}
              className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#1C070E] to-[#0A0305] border-2 border-[#FF3155]/30 hover:border-[#D4AF37] shadow-2xl hover:shadow-[0_20px_50px_rgba(255,49,85,0.35)] transition-all duration-300 hover:scale-[1.03] cursor-pointer flex flex-col justify-between group overflow-hidden select-none"
            >
              <div className="absolute top-0 right-10 w-7 h-full bg-[#C8102E]/25 pointer-events-none" />
              <div className="absolute top-10 left-0 w-full h-7 bg-[#C8102E]/25 pointer-events-none" />

              {/* Top tag */}
              <div className="flex items-center justify-between z-10">
                <span className="text-xs font-serif font-bold uppercase tracking-wider text-[#D4AF37]">
                  {gift.number}
                </span>
                {isOpened && (
                  <span className="text-[10px] bg-[#C8102E]/30 text-rose-200 px-2.5 py-0.5 rounded-full border border-[#FF3155]/40 flex items-center gap-1 font-serif">
                    <Check className="w-3 h-3 text-[#FF3155]" /> Opened
                  </span>
                )}
              </div>

              {/* Gift Visual Feature */}
              <div className="my-6 flex flex-col items-center justify-center z-10">
                {gift.type === 'gift' ? (
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#21080E] to-[#0D0306] border-2 border-[#D4AF37] flex flex-col items-center justify-center shadow-xl group-hover:scale-105 transition-transform p-3">
                    <Ticket className="w-10 h-10 text-[#D4AF37] mb-1" />
                    <span className="text-[9px] uppercase tracking-widest text-amber-200 font-mono">VIP PASS</span>
                  </div>
                ) : (
                  <div className="w-28 h-28 rounded-2xl bg-[#17080C] border-2 border-[#FF3155]/50 flex flex-col items-center justify-center shadow-xl group-hover:scale-105 transition-transform p-3">
                    <Mail className="w-10 h-10 text-[#FF3155] mb-1" />
                    <span className="text-[9px] uppercase tracking-widest text-rose-300 font-mono">SECRETS</span>
                  </div>
                )}
              </div>

              {/* Title & Tagline */}
              <div className="text-center z-10">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white group-hover:text-rose-100 transition-colors">
                  {gift.title}
                </h3>
                <p className="text-xs text-stone-400 mt-1.5 font-serif">
                  {gift.tagline}
                </p>
                <div className="mt-5 pt-3.5 border-t border-white/10 text-xs font-semibold text-[#FF3155] group-hover:underline flex items-center justify-center gap-1 font-sans">
                  <span>{isOpened ? 'Open Again' : 'Tap to Open ♡'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Continue CTA */}
      <div className="mt-10 text-center">
        <button
          onClick={onContinue}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-stone-950 font-serif font-bold text-sm sm:text-base hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer"
        >
          <span>Continue to Next Chapter</span>
          <ArrowRight className="w-4 h-4 text-stone-950" />
        </button>
      </div>

      {/* Gift Modal Popup */}
      {activeGiftModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn overflow-y-auto">
          <div className="relative w-full max-w-lg bg-[#17080C] border-2 border-[#D4AF37]/60 rounded-3xl p-5 sm:p-8 shadow-2xl text-center my-auto">
            <button
              onClick={() => setActiveGiftModal(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-full bg-black/40 hover:bg-stone-800 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] font-serif">
              {activeGiftModal.number} · {activeGiftModal.title}
            </span>

            <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1 mb-5">
              {activeGiftModal.content.heading}
            </h4>

            {activeGiftModal.type === 'message' ? (
              <div className="p-5 sm:p-8 rounded-2xl paper-deckled text-stone-900 border border-rose-300 shadow-xl text-left font-serif leading-relaxed text-sm sm:text-base">
                <p className="italic">
                  "{activeGiftModal.content.body}"
                </p>
                <div className="mt-5 pt-3 border-t border-rose-300/50 flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs text-stone-500 font-sans">{activeGiftModal.content.extraNote}</span>
                  <span className="font-handwriting text-2xl text-[#9B111E]">
                    Tumhari Miann ♡
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-5 sm:p-8 rounded-2xl bg-gradient-to-r from-[#260910] via-[#1A080D] to-[#260910] border-2 border-dashed border-[#D4AF37] text-left space-y-4 shadow-xl">
                <div className="flex items-center justify-between text-xs text-[#D4AF37] font-mono border-b border-[#D4AF37]/30 pb-2">
                  <span>COUPON: MIANN-VIP-PASS</span>
                  <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" /> LIFETIME</span>
                </div>
                <p className="text-sm sm:text-base text-stone-100 font-serif leading-relaxed">
                  {activeGiftModal.content.body}
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] text-[#D4AF37] font-serif">
                  <span>Sirf mere Shehzadyyy ke liye khaas!</span>
                  <span>100% Guaranteed</span>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <button
                onClick={() => setActiveGiftModal(null)}
                className="px-6 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium cursor-pointer font-sans"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
