import React from 'react';
import { Heart, Sparkles, Gift, ArrowRight } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import { ASSETS } from '../assets/images';

interface Page01WelcomeProps {
  onContinue: () => void;
}

export const Page01Welcome: React.FC<Page01WelcomeProps> = ({ onContinue }) => {
  const handleStart = () => {
    romanticAudio.playChime();
    if (!romanticAudio.isPlaying) {
      romanticAudio.play();
    }
    onContinue();
  };

  const { welcome } = ROMANTIC_DATA;

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 text-center overflow-hidden">
      {/* Cinematic ambient lighting: deep red spotlight & gold dust */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[850px] h-[650px] sm:h-[850px] bg-gradient-to-b from-[#C8102E]/25 via-[#21080E]/20 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#FF3155]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {/* Editorial Subheading Kicker */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1A080D]/90 border border-[#FF3155]/30 text-xs sm:text-sm text-rose-200 mb-6 shadow-xl backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-[#FF3155] animate-pulse" />
          <span className="tracking-wide font-serif">{welcome.subheading}</span>
          <span className="text-[#D4AF37] text-xs">✨</span>
        </div>

        {/* Large glowing handwritten heading */}
        <h1 className="font-handwriting text-4xl sm:text-7xl md:text-8xl lg:text-9xl text-white glow-text mb-4 leading-tight tracking-wide break-words px-2">
          {welcome.heading}
        </h1>

        {/* Supporting message in natural Roman Urdu */}
        <p className="max-w-2xl text-sm sm:text-base md:text-lg text-rose-100/90 font-normal leading-relaxed mb-8 text-balance font-serif italic px-2">
          "{welcome.supportingMessage}"
        </p>

        {/* 3D Teddy Bear with Heart & Roses - Luxury Framed Stage */}
        <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg mb-8 group">
          {/* Outer glowing halo */}
          <div className="absolute -inset-1.5 rounded-[32px] bg-gradient-to-r from-[#D4AF37]/40 via-[#FF3155]/60 to-[#C8102E]/40 opacity-50 blur-xl group-hover:opacity-80 transition duration-700" />
          
          <div className="relative rounded-[28px] overflow-hidden border border-[#FF3155]/40 bg-[#17080C] shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
            <img
              src={ASSETS.birthdayTeddy}
              alt="Luxury 3D teddy bear holding glowing crimson heart with red roses and birthday gift boxes"
              className="w-full h-64 sm:h-80 md:h-96 object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient scrim at base */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090607] via-transparent to-black/20" />

            {/* Bottom floating keepsake badge */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-rose-100 bg-[#120609]/85 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 shadow-lg">
              <span className="flex items-center gap-2 font-medium">
                <Heart className="w-4 h-4 fill-[#FF3155] text-[#FF3155] animate-pulse" />
                <span className="font-serif">Dedicated to Miann g</span>
              </span>
              <span className="text-[#D4AF37] font-serif italic">Chhay Saal Ka Saath ♡</span>
            </div>
          </div>
        </div>

        {/* Birthday Message Card (Replacing the countdown timer) */}
        <div className="w-full max-w-xl mb-10">
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#1C0A10] via-[#15060A] to-[#0D0407] border-2 border-[#D4AF37]/50 shadow-[0_0_50px_rgba(200,16,46,0.4)] backdrop-blur-xl overflow-hidden group">
            {/* Soft decorative background glows */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#FF3155]/15 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-44 h-44 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

            {/* Corner filigree accents */}
            <div className="absolute top-3 left-4 text-[#D4AF37]/50 text-xs select-none">✦</div>
            <div className="absolute top-3 right-4 text-[#D4AF37]/50 text-xs select-none">✦</div>
            <div className="absolute bottom-3 left-4 text-[#D4AF37]/50 text-xs select-none">✦</div>
            <div className="absolute bottom-3 right-4 text-[#D4AF37]/50 text-xs select-none">✦</div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#21080E] border border-[#FF3155]/40 text-xs font-serif text-[#FF3155] mb-3 shadow-sm">
              <Gift className="w-3.5 h-3.5" />
              <span className="font-semibold tracking-wide">Meri Jaan Ki Saalgirah 🎂❤️</span>
            </div>

            {/* Card Heading */}
            <h2 className="text-xl sm:text-3xl font-serif font-bold text-white mb-3 leading-snug">
              {welcome.birthdayCardHeading}
            </h2>

            {/* Card Supporting Text */}
            <p className="text-xs sm:text-base text-rose-100/90 font-serif leading-relaxed mb-4">
              "{welcome.birthdayCardText}"
            </p>

            {/* Dua / Ameen line */}
            <div className="p-3 sm:p-4 rounded-2xl bg-black/40 border border-white/10 text-xs sm:text-sm font-serif text-[#D4AF37] italic flex items-center justify-center gap-2">
              <Heart className="w-4 h-4 fill-[#FF3155] text-[#FF3155] shrink-0" />
              <span>{welcome.birthdayCardAmeen}</span>
            </div>
          </div>
        </div>

        {/* Primary CTA Button */}
        <button
          onClick={handleStart}
          className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-10 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-[#C8102E] via-[#FF3155] to-[#C8102E] bg-[length:200%_auto] hover:bg-right text-white text-sm sm:text-lg font-semibold shadow-[0_0_35px_rgba(255,49,85,0.45)] hover:shadow-[0_0_55px_rgba(255,49,85,0.7)] hover:scale-105 active:scale-95 transition-all duration-500 cursor-pointer w-full sm:w-auto max-w-xs sm:max-w-none"
        >
          <span className="font-serif">{welcome.cta}</span>
          <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform duration-300 shrink-0" />
        </button>
      </div>
    </section>
  );
};
