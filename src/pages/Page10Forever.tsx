import React from 'react';
import { Heart, Sparkles, RotateCcw, Laugh } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import { ASSETS } from '../assets/images';
import confetti from 'canvas-confetti';

interface Page10ForeverProps {
  onRestart: () => void;
  onOpenQuiz: () => void;
  onExploreMore?: () => void;
}

export const Page10Forever: React.FC<Page10ForeverProps> = ({ onRestart, onOpenQuiz, onExploreMore }) => {
  const triggerConfetti = () => {
    romanticAudio.playChime();
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#FF3155', '#C8102E', '#FCE8E9', '#FFFFFF', '#D4AF37'],
    });
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 text-center overflow-hidden">
      {/* Background Cinematic Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSETS.coupleMoonlightOcean}
          alt="Cinematic romantic night scenery of couple silhouette under the moonlight overlooking dark ocean with crimson roses"
          className="w-full h-full object-cover object-center filter brightness-[0.48] contrast-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090607] via-[#090607]/65 to-[#090607]/80" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        {/* Badge with Gold Sparkles */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D]/90 border border-[#D4AF37]/40 text-xs sm:text-sm text-rose-200 mb-6 backdrop-blur-md shadow-2xl font-serif">
          <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
          <span>Chapter 09 · Forever & Always</span>
          <span className="text-[#D4AF37]">✨</span>
        </div>

        {/* Poetic Lines Container in Roman Urdu */}
        <div className="p-6 sm:p-12 md:p-14 rounded-3xl bg-[#090607]/85 border-2 border-[#D4AF37]/50 backdrop-blur-xl shadow-[0_0_80px_rgba(200,16,46,0.4)] mb-8 space-y-5 max-w-2xl w-full">
          <div className="space-y-2 font-serif text-lg sm:text-2xl text-stone-200 leading-relaxed">
            <p>Tum meri aaj bhi ho,</p>
            <p className="text-[#FCE8E9] italic font-medium">meri aane wali har kal ki dua bhi.</p>
            <p>Tumhare saath zindagi ka har safar khoobsurat lagta hai.</p>
          </div>

          <div className="py-2">
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white glow-text leading-tight">
            Happy Birthday, Mere Shehzadyyy!
          </h2>

          <h3 className="font-handwriting text-4xl sm:text-5xl md:text-6xl text-[#FF3155] glow-text pt-2 leading-tight">
            Main tumse beinteha mohabbat karti hoon. ❤️
          </h3>

          {/* Final Forever Promise */}
          <div className="mt-4 p-4 rounded-2xl bg-black/40 border border-[#D4AF37]/30 text-left">
            <span className="text-[11px] font-serif uppercase tracking-widest text-[#D4AF37] block font-semibold mb-1">
              {ROMANTIC_DATA.foreverPromise.vowTitle}
            </span>
            <p className="text-xs sm:text-sm text-stone-200 font-serif italic leading-relaxed">
              "{ROMANTIC_DATA.foreverPromise.vowText}"
            </p>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-stone-400 font-serif">
            <span className="text-[#D4AF37]">Miann g ♡</span>
            <span>Hamesha Tumhari Miann ♡</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-2xl">
          {/* Restart Experience */}
          <button
            onClick={() => {
              romanticAudio.playChime();
              onRestart();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-[#C8102E] via-[#FF3155] to-[#C8102E] text-white font-semibold text-sm sm:text-base shadow-[0_0_30px_rgba(255,49,85,0.45)] hover:shadow-[0_0_50px_rgba(255,49,85,0.7)] hover:scale-105 active:scale-95 transition-all cursor-pointer font-serif"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{ROMANTIC_DATA.finale.restartButton}</span>
          </button>

          {/* Fireworks Celebration */}
          <button
            onClick={triggerConfetti}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-2xl bg-[#17080C]/90 hover:bg-[#21080E] text-rose-200 border border-[#D4AF37]/50 text-sm font-semibold transition-all shadow-lg hover:scale-105 cursor-pointer font-serif"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Celebration 🎉</span>
          </button>

          {onExploreMore && (
            <button
              onClick={() => {
                romanticAudio.playChime();
                onExploreMore();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-amber-500 text-stone-950 text-sm font-serif font-bold transition-all shadow-lg hover:scale-105 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-stone-950" />
              <span>Explore More Surprises ♡</span>
            </button>
          )}

          <button
            onClick={onOpenQuiz}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-2xl bg-[#17080C]/90 hover:bg-[#21080E] text-rose-200 border border-[#FF3155]/40 text-sm font-medium transition-all shadow-lg hover:scale-105 cursor-pointer font-serif"
          >
            <Laugh className="w-4 h-4 text-[#FF3155]" />
            <span>Love Test 😂</span>
          </button>
        </div>
      </div>
    </section>
  );
};
