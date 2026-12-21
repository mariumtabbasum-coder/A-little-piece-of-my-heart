import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import { ASSETS } from '../assets/images';
import confetti from 'canvas-confetti';

interface Page02EnvelopeProps {
  onContinue: () => void;
}

export const Page02Envelope: React.FC<Page02EnvelopeProps> = ({ onContinue }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);
  const [isBroken, setIsBroken] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const letterRef = useRef<HTMLDivElement | null>(null);
  const ribbonRef = useRef<HTMLDivElement | null>(null);

  // GSAP Context for reliable cleanup
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sealRef.current) {
        gsap.to(sealRef.current, {
          scale: 1.05,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleOpenEnvelope = () => {
    if (isOpen) {
      onContinue();
      return;
    }

    setIsOpen(true);
    setIsBroken(true);
    romanticAudio.playWaxSealCrack();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Phase 1: Wax seal cracks and lifts
      tl.to(sealRef.current, {
        scale: 1.25,
        rotation: 10,
        duration: 0.15,
        ease: 'power1.out',
      })
      .to(sealRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.35,
        ease: 'back.in(1.7)',
        onComplete: () => {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.5 },
            colors: ['#FF3155', '#C8102E', '#FCE8E9', '#D4AF37'],
          });
        }
      });

      // Phase 2: 3D flap unhinges upward
      tl.to(flapRef.current, {
        rotateX: 180,
        duration: 0.75,
        ease: 'power2.inOut',
        onStart: () => {
          romanticAudio.playChime();
        }
      }, '-=0.1');

      // Phase 3: Letter slides out of the envelope pocket without overlapping header text
      const slideY = window.innerWidth < 640 ? -65 : -85;
      tl.to(letterRef.current, {
        y: slideY,
        z: 40,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        onComplete: () => {
          setLetterRevealed(true);
          confetti({
            particleCount: 55,
            spread: 65,
            origin: { y: 0.45 },
            colors: ['#FF3155', '#C8102E', '#FCE8E9'],
          });
        }
      }, '-=0.35');

      // Phase 4: Ribbon flutter
      if (ribbonRef.current) {
        tl.fromTo(ribbonRef.current, 
          { rotation: -8 },
          { rotation: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' },
          '-=0.4'
        );
      }
    }, containerRef);
  };

  const { envelope } = ROMANTIC_DATA;

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center px-4 sm:px-6 pt-24 sm:pt-28 pb-32 text-center overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8102E]/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Header text in Roman Urdu */}
      <div className="relative z-10 max-w-xl mx-auto mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D] border border-[#FF3155]/25 text-xs text-rose-300 mb-3 shadow-lg font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#FF3155]" />
          <span>Chapter 02 · Dil Ka Paigham</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-2">
          Mera Khufia Khat 💌
        </h2>
        <p className="font-handwriting text-2xl sm:text-4xl text-[#FF3155] glow-text-subtle px-2">
          {envelope.prompt}
        </p>
      </div>

      {/* 3D Envelope Container with GSAP refs */}
      <div className="relative z-10 w-full max-w-[340px] sm:max-w-lg h-64 sm:h-80 perspective-1000 mt-6 sm:mt-8 mb-6 flex items-center justify-center">
        <div 
          onClick={handleOpenEnvelope}
          className="relative w-full h-full cursor-pointer select-none group"
          role="button"
          tabIndex={0}
          aria-label="Click to break wax seal and open envelope"
        >
          {/* Envelope Body (Luxury Matte Black & Gold Trim) */}
          <div className="absolute inset-x-0 bottom-0 top-10 bg-gradient-to-b from-[#1C070E] to-[#0A0305] rounded-3xl border-2 border-[#D4AF37]/35 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(200,16,46,0.25)] overflow-hidden">
            {/* Front folded envelope pocket triangles */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="none">
                <polygon points="0,240 0,0 200,140" fill="#14050A" opacity="0.95" stroke="rgba(212,175,55,0.2)" strokeWidth="1" />
                <polygon points="400,240 400,0 200,140" fill="#14050A" opacity="0.95" stroke="rgba(212,175,55,0.2)" strokeWidth="1" />
                <polygon points="0,240 400,240 200,115" fill="#19060C" opacity="0.98" stroke="rgba(255,49,85,0.3)" strokeWidth="1" />
              </svg>
            </div>
            
            {/* Subtle gold foil watermark without personal names */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.25em] text-[#D4AF37]/60 font-serif whitespace-nowrap">
              Sealed With Love · Hamesha Tumhari Miann ♡
            </div>
          </div>

          {/* Letter sliding out (Deckled paper styling with crimson ribbon) */}
          <div
            ref={letterRef}
            style={{ opacity: letterRevealed ? 1 : 0, transform: letterRevealed ? undefined : 'translateY(30px)' }}
            className="absolute top-8 sm:top-10 left-4 right-4 sm:left-7 sm:right-7 h-56 sm:h-60 bg-gradient-to-br from-[#FFF8F9] to-[#FCE8E9] rounded-2xl shadow-2xl p-4 sm:p-6 text-left border border-rose-300 z-20"
          >
            {/* Red Satin Ribbon tab at top */}
            <div 
              ref={ribbonRef}
              className="absolute -top-3 left-8 w-6 h-8 bg-gradient-to-b from-[#C8102E] to-[#9B111E] rounded-b shadow-md flex items-center justify-center"
            >
              <Heart className="w-3 h-3 fill-white text-white" />
            </div>

            <div className="flex items-center justify-between border-b border-rose-300/50 pb-2 mb-2.5 sm:mb-3 pt-1 gap-2">
              <span className="font-handwriting text-xl sm:text-2xl text-[#9B111E] truncate">Mere Jann g Ke Naam...</span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold bg-[#21080E] px-2 py-0.5 rounded font-mono shrink-0">For You Only</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-800 line-clamp-4 leading-relaxed font-serif italic">
              "Tumhein shayad andaza bhi nahi ke tum meri zindagi mein kitni ahmiyat rakhte ho. Main sach mein ek pal bhi tumhare baghair rehne ka soch nahi sakti. Chhay saal pehle jab hamari baat shuru hui thi, tab mujhe nahi pata tha ke tum meri poori duniya ban jaoge..."
            </p>
            <div className="mt-3 sm:mt-4 flex justify-end">
              <span className="text-xs font-semibold text-[#C8102E] flex items-center gap-1 group-hover:underline font-serif">
                Click to read the full letter <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Envelope Top Flap (opens upward with GSAP 3D rotateX) */}
          <div
            ref={flapRef}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            }}
            className="absolute top-10 left-0 right-0 h-32 z-10 origin-top pointer-events-none"
          >
            <svg className="w-full h-full filter drop-shadow-lg" viewBox="0 0 400 140" preserveAspectRatio="none">
              <polygon points="0,0 400,0 200,130" fill="#220A12" stroke="rgba(212,175,55,0.3)" strokeWidth="1" />
            </svg>
          </div>

          {/* Photorealistic Wax Seal Stamp Button with GSAP ref */}
          <div
            ref={sealRef}
            className="absolute top-[4.2rem] left-1/2 -translate-x-1/2 z-30"
          >
            <div className="relative group/seal cursor-pointer">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-[0_0_25px_rgba(255,49,85,0.7)] transform active:scale-95 transition-transform duration-200">
                <img
                  src={ASSETS.luxuryWaxSeal}
                  alt="Embossed crimson wax seal stamp"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium text-rose-100 bg-black/85 px-3 py-1 rounded-full border border-[#FF3155]/30 shadow-md font-sans">
                {isBroken ? 'Opening Letter...' : 'Tap to Break Seal'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Prompt */}
      <div className="relative z-10 mt-10">
        {letterRevealed ? (
          <button
            onClick={onContinue}
            className="inline-flex items-center gap-2.5 px-8 sm:px-10 py-4 rounded-2xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white font-semibold text-sm sm:text-base shadow-[0_0_30px_rgba(255,49,85,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer font-serif"
          >
            <span>{envelope.instruction}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <p className="text-xs sm:text-sm text-stone-400 font-serif">
            {envelope.subPrompt}
          </p>
        )}
      </div>
    </section>
  );
};
