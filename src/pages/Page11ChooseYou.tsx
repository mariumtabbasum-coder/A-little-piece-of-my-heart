import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface Page11ChooseYouProps {
  onContinue: () => void;
}

export const Page11ChooseYou: React.FC<Page11ChooseYouProps> = ({ onContinue }) => {
  const [hasChosenYes, setHasChosenYes] = useState(false);
  const [dodgeAttempts, setDodgeAttempts] = useState(0);
  const [funnyWarning, setFunnyWarning] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dodgeBtnRef = useRef<HTMLButtonElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const celebrationRef = useRef<HTMLDivElement | null>(null);

  const { chooseYou } = ROMANTIC_DATA;

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.choose-element',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleDodge = () => {
    const nextAttempts = dodgeAttempts + 1;
    setDodgeAttempts(nextAttempts);
    romanticAudio.playWaxSealCrack();

    const msgIndex = (nextAttempts - 1) % chooseYou.funnyThinkMessages.length;
    setFunnyWarning(chooseYou.funnyThinkMessages[msgIndex]);

    if (!dodgeBtnRef.current || !containerRef.current) return;

    const maxX = Math.max(30, Math.min(180, (window.innerWidth - 220) / 2));
    const maxY = 55;

    const targetX = (Math.random() * 2 - 1) * maxX;
    const targetY = (Math.random() * 2 - 1) * maxY;

    gsap.to(dodgeBtnRef.current, {
      x: targetX,
      y: targetY,
      duration: 0.28,
      ease: 'power3.out',
    });
  };

  const handleMouseMoveArea = (e: React.MouseEvent) => {
    if (hasChosenYes || !dodgeBtnRef.current) return;

    const rect = dodgeBtnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const dist = Math.sqrt(distX * distX + distY * distY);

    if (dist < 85) {
      handleDodge();
    }
  };

  const handleYes = () => {
    setHasChosenYes(true);
    romanticAudio.playChime();

    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#FF3155', '#C8102E', '#D4AF37', '#FCE8E9', '#FFFFFF'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 90,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.5 },
        colors: ['#FF3155', '#D4AF37'],
      });
      confetti({
        particleCount: 90,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.5 },
        colors: ['#FF3155', '#D4AF37'],
      });
    }, 300);

    if (celebrationRef.current) {
      gsap.fromTo(
        celebrationRef.current,
        { opacity: 0, scale: 0.85, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' }
      );
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMoveArea}
      className="relative min-h-[92vh] flex items-center justify-center pt-24 sm:pt-28 pb-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-radial from-[#C8102E]/20 via-[#21080E]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full mx-auto text-center">
        {/* Chapter pill badge */}
        <div className="choose-element inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17080C] border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-6 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="tracking-widest uppercase">Chapter 10 · Hamara Hamesha Ka Wada</span>
        </div>

        {/* Main Heading */}
        <h2 className="choose-element text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight tracking-tight">
          Chhay Saal Baad Bhi... <br />
          <span className="font-handwriting text-4xl sm:text-6xl lg:text-7xl text-gradient-crimson block mt-2">
            Main Tumhein Hi Chunoongi ❤️
          </span>
        </h2>

        {/* Supporting Message */}
        <p className="choose-element text-base sm:text-xl text-rose-100/90 font-serif italic max-w-2xl mx-auto mb-8 leading-relaxed">
          "{chooseYou.message}"
        </p>

        {/* Romantic Promise Question Card */}
        <div className="choose-element relative p-8 sm:p-10 rounded-[28px] bg-gradient-to-b from-[#17080C] to-[#0D0407] border-2 border-[#D4AF37]/30 shadow-[0_0_50px_rgba(200,16,46,0.3)] mb-10 overflow-hidden">
          <div className="absolute top-3 left-3 text-[#D4AF37]/40 text-sm font-serif select-none">✦</div>
          <div className="absolute top-3 right-3 text-[#D4AF37]/40 text-sm font-serif select-none">✦</div>
          <div className="absolute bottom-3 left-3 text-[#D4AF37]/40 text-sm font-serif select-none">✦</div>
          <div className="absolute bottom-3 right-3 text-[#D4AF37]/40 text-sm font-serif select-none">✦</div>

          <p className="text-xl sm:text-2xl font-serif text-white font-semibold mb-6">
            "{chooseYou.question}"
          </p>

          {!hasChosenYes ? (
            <div className="relative min-h-[160px] flex flex-col items-center justify-center">
              {/* Interactive Buttons Container */}
              <div className="flex items-center justify-center gap-6 flex-wrap relative z-10">
                {/* YES Button */}
                <button
                  ref={yesBtnRef}
                  onClick={handleYes}
                  className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-[#C8102E] via-[#FF3155] to-[#C8102E] text-white text-base sm:text-lg font-bold shadow-[0_0_30px_rgba(255,49,85,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center gap-3 cursor-pointer font-serif"
                >
                  <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform" />
                  <span>{chooseYou.yesLabel}</span>
                  <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
                </button>

                {/* Dodging THINK Button */}
                <button
                  ref={dodgeBtnRef}
                  onMouseEnter={handleDodge}
                  onTouchStart={handleDodge}
                  onClick={handleDodge}
                  className="px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700/70 text-sm sm:text-base font-medium select-none shadow-md transition-colors cursor-pointer font-serif"
                >
                  {chooseYou.thinkLabel}
                </button>
              </div>

              {/* Funny Warning Message on Dodge attempts */}
              {funnyWarning && (
                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#21080E]/90 border border-[#FF3155]/60 text-xs sm:text-sm text-rose-200 font-medium animate-bounce shadow-lg max-w-md font-serif">
                  <AlertCircle className="w-4 h-4 text-[#FF3155] shrink-0" />
                  <span>{funnyWarning}</span>
                </div>
              )}

              <p className="text-xs text-stone-500 mt-4 italic font-serif">
                (Dhyan se, Miann g: yahan sirf ek hi jawab allowed hai 😉)
              </p>
            </div>
          ) : (
            /* Celebration state after clicking YES */
            <div ref={celebrationRef} className="space-y-6 py-4 animate-fadeIn">
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-radial from-[#FF3155]/40 to-transparent animate-ping" />
                
                <div className="relative w-24 h-24 rounded-full border-4 border-[#D4AF37] shadow-[0_0_35px_rgba(212,175,55,0.7)] flex items-center justify-center bg-[#21080E]/60">
                  <div className="absolute -top-3 w-6 h-6 rotate-45 bg-gradient-to-br from-white via-rose-200 to-[#D4AF37] border-2 border-white shadow-[0_0_15px_#fff]" />
                  <Heart className="w-10 h-10 text-[#FF3155] fill-[#FF3155] animate-pulse" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold font-serif">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Hamesha Ke Liye Sealed</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  {chooseYou.yesResponse}
                </h3>

                <p className="text-sm sm:text-base text-rose-200/90 font-serif italic max-w-lg mx-auto leading-relaxed">
                  "Chhay saal ka saath toh bas shuruaat thi. Har aane wali subah, har chai ka ghont aur har naya lamha mera haath hamesha tumhare haath mein rahega, mere Jann g."
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={onContinue}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-stone-950 font-serif font-bold text-sm sm:text-base hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer"
                >
                  <span>Open Next Surprise ♡</span>
                  <ArrowRight className="w-4 h-4 text-stone-950" />
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="choose-element text-xs sm:text-sm text-stone-400 font-serif">
          Hamesha tumhari Miann ban kar rehne ka wada · Forever & Always ♡
        </p>
      </div>
    </section>
  );
};
