import React, { useState } from 'react';
import { Sparkles, Heart, Shield, HeartHandshake, Flame, Smile, Gem, Infinity as InfinityIcon, RotateCw } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import confetti from 'canvas-confetti';

interface Page06ReasonsProps {
  onContinue: () => void;
}

export const Page06Reasons: React.FC<Page06ReasonsProps> = ({ onContinue }) => {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const handleCardClick = (id: number) => {
    romanticAudio.playCardFlip();
    setFlippedCards(prev => {
      const isAlreadyFlipped = prev.includes(id);
      const updated = isAlreadyFlipped ? prev.filter(cId => cId !== id) : [...prev, id];

      if (updated.length === 8 && prev.length < 8) {
        romanticAudio.playChime();
        confetti({
          particleCount: 85,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#FF3155', '#C8102E', '#FCE8E9', '#D4AF37'],
        });
      }

      return updated;
    });
  };

  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className="w-5 h-5 text-[#FF3155]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#FF3155]" />;
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5 text-[#FF3155]" />;
      case 'Flame': return <Flame className="w-5 h-5 text-[#FF3155]" />;
      case 'Smile': return <Smile className="w-5 h-5 text-[#FF3155]" />;
      case 'Gem': return <Gem className="w-5 h-5 text-[#FF3155]" />;
      case 'Infinity': return <InfinityIcon className="w-5 h-5 text-[#FF3155]" />;
      default: return <Heart className="w-5 h-5 text-[#FF3155]" />;
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 flex flex-col items-center overflow-hidden">
      {/* Central Large Glowing Heart Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] sm:w-[580px] h-[420px] sm:h-[580px] pointer-events-none opacity-25 filter blur-3xl animate-pulse">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-[#FF3155]">
          <path d="M50 88.9L16.7 55.6C7.2 46.1 7.2 30.7 16.7 21.2s24.9-9.5 33.3 0c8.5-9.5 23.8-9.5 33.3 0s9.5 24.9 0 34.4L50 88.9z" />
        </svg>
      </div>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D] border border-[#FF3155]/25 text-xs text-rose-300 mb-2 shadow-lg font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#FF3155]" />
          <span>Chapter 06 · Dil Ki Aath Baatein</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-1">
          Reasons I Love You ❤️
        </h2>
        <p className="font-handwriting text-2xl sm:text-4xl text-[#FF3155] glow-text-subtle">
          Hazaaron wajoohaat mein se aath pyari baatein jo mere dil ke kareeb hain.
        </p>

        {/* Revealed Counter */}
        <div className="mt-4 inline-flex items-center gap-2.5 text-xs text-stone-200 bg-[#17080C] px-4 py-2 rounded-full border border-white/10 shadow-lg font-serif">
          <Heart className="w-4 h-4 fill-[#FF3155] text-[#FF3155] animate-pulse" />
          <span className="font-medium">{flippedCards.length} of {ROMANTIC_DATA.reasons.length} cards revealed</span>
          <span className="text-stone-500">· Card palatne ke liye click karo</span>
        </div>
      </div>

      {/* 8 Cards Grid */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {ROMANTIC_DATA.reasons.map((reason) => {
          const isFlipped = flippedCards.includes(reason.id);

          return (
            <div
              key={reason.id}
              onClick={() => handleCardClick(reason.id)}
              className="h-64 sm:h-72 cursor-pointer perspective-1000 select-none group"
            >
              <div
                className={`relative w-full h-full transform-style-3d transition-transform duration-600 rounded-3xl ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT FACE */}
                <div className="absolute inset-0 backface-hidden rounded-3xl bg-[#17080C] border border-[#FF3155]/30 group-hover:border-[#D4AF37]/80 p-5 sm:p-6 flex flex-col justify-between shadow-2xl transition-all duration-300 group-hover:shadow-[0_15px_40px_rgba(200,16,46,0.35)]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-serif font-bold tracking-widest text-[#D4AF37]">
                      NO. {reason.number}
                    </span>
                    <div className="p-2.5 rounded-xl bg-[#21080E] border border-white/10 shadow-inner">
                      {getCardIcon(reason.iconName)}
                    </div>
                  </div>

                  <div className="text-left my-auto pt-2">
                    <h3 className="text-base sm:text-lg lg:text-xl font-serif font-bold text-white leading-snug group-hover:text-rose-100">
                      {reason.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-stone-400 font-serif">
                    <span className="flex items-center gap-1.5 group-hover:text-rose-200">
                      <RotateCw className="w-3.5 h-3.5 text-[#FF3155]" /> Tap to flip
                    </span>
                    <Heart className="w-3.5 h-3.5 text-stone-600 group-hover:text-[#FF3155] transition-colors" />
                  </div>
                </div>

                {/* BACK FACE */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-[#260910] via-[#1A080D] to-[#0A0305] border-2 border-[#D4AF37]/70 p-5 sm:p-6 flex flex-col justify-between shadow-[0_0_35px_rgba(255,49,85,0.3)] overflow-y-auto">
                  <div className="flex items-center justify-between text-xs text-[#D4AF37] font-serif shrink-0">
                    <span className="font-bold">REASON {reason.number}</span>
                    <span className="text-[10px] uppercase tracking-wider text-rose-300 font-mono">For Miann g ♡</span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-serif italic text-left my-auto py-2">
                    "{reason.message}"
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#FF3155]/30 text-[11px] text-stone-400 font-serif shrink-0">
                    <span className="text-[#D4AF37]">Always & Forever</span>
                    <span className="text-rose-300 text-[10px]">Tap to flip back</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
