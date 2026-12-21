import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, X } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface SecretHeartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecretHeartModal: React.FC<SecretHeartModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    romanticAudio.playChime();

    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#FF3155', '#D4AF37', '#FFFFFF', '#FCE8E9'],
    });

    if (modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.85, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)' }
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        ref={modalRef}
        className="relative w-full max-w-md p-6 sm:p-8 rounded-[32px] bg-gradient-to-b from-[#21080E] to-[#120408] border-2 border-[#D4AF37] shadow-[0_0_60px_rgba(255,49,85,0.5)] text-center overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-full bg-black/40 hover:bg-[#C8102E]/30 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-full bg-[#C8102E]/30 border-2 border-[#FF3155] flex items-center justify-center text-[#FF3155] mb-4 shadow-[0_0_25px_rgba(255,49,85,0.5)]">
          <Heart className="w-8 h-8 fill-current animate-pulse" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 border border-[#D4AF37]/50 text-xs text-[#D4AF37] font-serif mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Secret Easter Egg Unlocked</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-4">
          A Hidden Whisper for Miann g ♡
        </h3>

        <div className="p-5 rounded-2xl bg-black/40 border border-white/10 text-sm sm:text-base font-serif italic text-rose-100 leading-relaxed mb-6">
          "{ROMANTIC_DATA.secretHeartWhisper}"
        </div>

        <button
          onClick={onClose}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 text-stone-950 font-serif font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          I Love You Too ♡
        </button>
      </div>
    </div>
  );
};
