import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Play, Pause, FastForward, Check } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import { ASSETS } from '../assets/images';

interface Page03LetterProps {
  onContinue: () => void;
}

export const Page03Letter: React.FC<Page03LetterProps> = ({ onContinue }) => {
  const fullText = [
    ROMANTIC_DATA.loveLetter.salutation,
    "",
    ...ROMANTIC_DATA.loveLetter.paragraphs,
    "",
    ROMANTIC_DATA.loveLetter.closing,
    ROMANTIC_DATA.loveLetter.signature,
    "",
    ROMANTIC_DATA.loveLetter.postscript
  ].join("\n\n");

  const [displayedLength, setDisplayedLength] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [speed, setSpeed] = useState<number>(18); // ms per char

  useEffect(() => {
    if (!isTyping || displayedLength >= fullText.length) return;

    const timer = setTimeout(() => {
      setDisplayedLength(prev => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedLength, isTyping, fullText.length, speed]);

  const handleSkipTyping = () => {
    setDisplayedLength(fullText.length);
    setIsTyping(false);
    romanticAudio.playChime();
  };

  const handleToggleTyping = () => {
    setIsTyping(!isTyping);
  };

  const isCompleted = displayedLength >= fullText.length;
  const currentRenderedText = fullText.slice(0, displayedLength);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 flex flex-col items-center justify-center overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#C8102E]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Header kicker */}
      <div className="text-center max-w-xl mx-auto mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D] border border-[#FF3155]/25 text-xs text-rose-300 mb-2 shadow-lg font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#FF3155]" />
          <span>Chapter 03 · Dil Ki Gehraiyon Se</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-1">
          {ROMANTIC_DATA.loveLetter.salutation}
        </h2>
        <p className="font-handwriting text-2xl sm:text-3xl text-[#FF3155] glow-text-subtle">
          Chhay saal ka safar, meri har dua mein tumhara naam.
        </p>
      </div>

      {/* Typing Control Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 bg-[#17080C]/90 px-4 sm:px-5 py-2.5 rounded-2xl border border-white/10 text-xs text-stone-300 shadow-xl backdrop-blur-md">
        <button
          onClick={handleToggleTyping}
          className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
          disabled={isCompleted}
        >
          {isTyping ? <Pause className="w-3.5 h-3.5 text-[#FF3155]" /> : <Play className="w-3.5 h-3.5 text-[#FF3155]" />}
          <span>{isTyping ? 'Pause' : 'Play'}</span>
        </button>
        <span className="text-stone-600">·</span>
        <button
          onClick={() => setSpeed(s => (s === 18 ? 5 : 18))}
          className="hover:text-white transition-colors cursor-pointer disabled:opacity-40"
          disabled={isCompleted}
        >
          Speed: {speed === 5 ? 'Fast' : 'Slow'}
        </button>
        <span className="text-stone-600">·</span>
        <button
          onClick={handleSkipTyping}
          className="flex items-center gap-1 hover:text-[#FF3155] transition-colors cursor-pointer font-medium"
        >
          <FastForward className="w-3.5 h-3.5" />
          <span>Read All</span>
        </button>
      </div>

      {/* The Romantic Blush Paper Letter & Polaroid Lockup */}
      <div className="relative w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left/Main Column: Deckled Blush Letter Paper */}
        <div className="lg:col-span-8 relative rounded-3xl paper-deckled text-stone-900 p-5 sm:p-10 lg:p-12 border-2 border-rose-300/80 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(255,49,85,0.25)] overflow-hidden">
          {/* Decorative Crimson Satin Ribbon hanging at top left */}
          <div className="absolute top-0 left-5 sm:left-12 w-7 sm:w-8 h-12 sm:h-16 bg-gradient-to-b from-[#C8102E] to-[#800511] shadow-lg z-10 flex flex-col items-center justify-end pb-2 rounded-b-md">
            <Heart className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-white text-white drop-shadow" />
          </div>

          {/* Letter Content */}
          <div className="relative pt-10 sm:pt-8">
            <div className="whitespace-pre-line text-sm sm:text-base text-stone-900 leading-relaxed font-serif">
              {currentRenderedText}
              {!isCompleted && (
                <span className="inline-block w-2.5 h-4 ml-1 bg-[#C8102E] animate-pulse align-middle" />
              )}
            </div>

            {/* Handwritten Signature and Real Wax Seal Stamp Watermark */}
            <div className="mt-10 pt-6 border-t border-rose-300/60 flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="font-handwriting text-3xl sm:text-4xl text-[#9B111E] block">
                  {ROMANTIC_DATA.loveLetter.signature}
                </span>
                <span className="text-[11px] text-stone-500 font-serif uppercase tracking-widest mt-1 block">
                  Written with all my heart · For Miann g ♡
                </span>
              </div>

              {/* Realistic Wax Stamp Badge */}
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-md">
                <img
                  src={ASSETS.luxuryWaxSeal}
                  alt="Wax seal watermark"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Polaroid Couple Photo & Next Chapter CTA */}
        <div className="lg:col-span-4 flex flex-col items-center gap-6">
          {/* Vintage Polaroid Frame with Masking Tape */}
          <div className="w-full max-w-[300px] p-4 pt-5 pb-7 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] rotate-2 hover:rotate-0 transition-all duration-300 border border-stone-200 relative group">
            {/* Washi Masking Tape on top */}
            <div className="w-24 h-6 bg-amber-100/80 -mt-7 mx-auto mb-3 border border-amber-300/50 shadow-sm rotate-[-2deg] flex items-center justify-center">
              <span className="text-[9px] uppercase tracking-wider text-amber-800/70 font-mono">YAADEIN</span>
            </div>

            <div className="w-full h-60 sm:h-68 overflow-hidden rounded-xl bg-stone-100 shadow-inner">
              <img
                src={ASSETS.letterPolaroid}
                alt="Romantic couple moment under fairy lights"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-4 text-center">
              <p className="font-handwriting text-2xl text-stone-900">
                Tum aur main, bas itna hi kaafi hai.
              </p>
              <p className="text-[11px] text-stone-500 uppercase tracking-widest mt-1 font-sans">
                Chhay Saal Ka Be-Misaal Saath ♡
              </p>
            </div>
          </div>

          {/* Quick Continue CTA */}
          <div className="w-full max-w-[300px] text-center">
            <button
              onClick={onContinue}
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white text-sm font-semibold shadow-[0_0_25px_rgba(255,49,85,0.4)] hover:shadow-[0_0_35px_rgba(255,49,85,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer font-serif"
            >
              <span>View Our Memories ♡</span>
              <Check className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
