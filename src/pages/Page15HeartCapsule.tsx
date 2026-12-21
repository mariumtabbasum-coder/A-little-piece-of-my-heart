import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Lock, Unlock, ArrowRight, Clock } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface Page15HeartCapsuleProps {
  onContinue: () => void;
}

export const Page15HeartCapsule: React.FC<Page15HeartCapsuleProps> = ({ onContinue }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const waxSealRef = useRef<HTMLButtonElement | null>(null);
  const letterRef = useRef<HTMLDivElement | null>(null);

  const { heartCapsule } = ROMANTIC_DATA;

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.capsule-fade-in',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleUnlockSeal = () => {
    if (isUnlocked) return;
    romanticAudio.playWaxSealCrack();

    if (waxSealRef.current) {
      gsap.timeline()
        .to(waxSealRef.current, { scale: 1.25, rotate: 12, duration: 0.25, ease: 'back.out(2)' })
        .to(waxSealRef.current, { scale: 0, opacity: 0, duration: 0.35, ease: 'power2.in' })
        .call(() => {
          setIsUnlocked(true);
          romanticAudio.playChime();

          confetti({
            particleCount: 110,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#D4AF37', '#FF3155', '#C8102E', '#FCE8E9'],
          });

          if (letterRef.current) {
            gsap.fromTo(
              letterRef.current,
              { opacity: 0, scaleY: 0.2, y: 30 },
              { opacity: 1, scaleY: 1, y: 0, duration: 0.7, ease: 'power3.out' }
            );
          }
        });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] pt-24 sm:pt-28 pb-32 px-4 sm:px-6 flex flex-col justify-center items-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-[#C8102E]/20 via-[#21080E]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full mx-auto text-center">
        <div className="capsule-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17080C] border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
          <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="tracking-widest uppercase">Chapter 14 · Digital Time Capsule</span>
        </div>

        <h2 className="capsule-fade-in text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
          {heartCapsule.heading}
        </h2>
        <p className="capsule-fade-in text-sm sm:text-base text-rose-200/80 max-w-lg mx-auto font-serif mb-10">
          {heartCapsule.subheading}
        </p>

        {/* Time Capsule Envelope / Unsealed Letter Container */}
        <div className="capsule-fade-in relative max-w-2xl mx-auto">
          {!isUnlocked ? (
            <div className="relative p-6 sm:p-12 rounded-[32px] bg-gradient-to-b from-[#21080E] to-[#120408] border-2 border-[#D4AF37]/50 shadow-[0_20px_60px_rgba(200,16,46,0.5)] overflow-hidden flex flex-col items-center justify-between min-h-[360px]">
              <div className="w-full flex items-center justify-between gap-2 text-[10px] sm:text-xs font-serif text-[#D4AF37]/80 tracking-wider border-b border-dashed border-[#D4AF37]/30 pb-3 mb-6">
                <span className="truncate">CONFIDENTIAL · FOR MIANN G</span>
                <span className="shrink-0">JANUARY 2</span>
              </div>

              <div className="relative z-10 space-y-4 my-auto py-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-[#090607]/80 border-2 border-[#D4AF37] flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                  <Lock className="w-8 h-8 text-[#D4AF37] animate-pulse" />
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  Sealed Birthday Time Capsule
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 max-w-md mx-auto font-serif">
                  Dil ki gehraiyon se band kiya gaya ek khaas paigham jo sirf Shehzadyyy ke lams ka muntazir hai.
                </p>

                <div className="pt-4">
                  <button
                    ref={waxSealRef}
                    onClick={handleUnlockSeal}
                    className="group relative px-7 py-3.5 rounded-full bg-gradient-to-r from-[#800A1D] via-[#C8102E] to-[#800A1D] border-2 border-[#D4AF37] text-white font-serif font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(255,49,85,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 mx-auto cursor-pointer"
                  >
                    <Unlock className="w-4 h-4 text-[#D4AF37] group-hover:rotate-12 transition-transform" />
                    <span>{heartCapsule.sealText}</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              ref={letterRef}
              className="relative p-8 sm:p-12 rounded-[28px] bg-gradient-to-b from-[#FFFDF9] to-[#FCE8E9] text-stone-900 border-2 border-[#D4AF37] shadow-[0_20px_60px_rgba(212,175,55,0.4)] text-left"
            >
              <div className="flex items-center justify-between border-b border-stone-300/80 pb-4 mb-6">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#C8102E] font-bold block">
                    Khula Huwa Paigham · Dil Ki Awaaz
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
                    Mere Hamesha Ke Sab Se Pyare Insaan Ke Naam
                  </h4>
                </div>
                <div className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center bg-rose-50/80">
                  <Heart className="w-6 h-6 text-[#C8102E] fill-[#C8102E]" />
                </div>
              </div>

              <div className="font-serif text-base sm:text-lg text-stone-800 leading-relaxed space-y-4 whitespace-pre-line italic">
                {heartCapsule.body}
              </div>

              <div className="mt-8 pt-4 border-t border-stone-300/80 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-500 font-serif block">Bepanah mohabbat se,</span>
                  <span className="font-handwriting text-3xl text-[#C8102E]">{heartCapsule.signoff}</span>
                </div>
                <div className="text-right text-[11px] font-mono text-stone-400">
                  <span>RISHTA: 6 YEARS</span>
                  <br />
                  <span>EXPIRY: KABHI NAHI</span>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-stone-200 flex justify-end">
                <button
                  onClick={onContinue}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white font-serif font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <span>Go to Photo Booth</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
