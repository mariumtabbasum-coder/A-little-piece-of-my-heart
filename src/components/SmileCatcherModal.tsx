import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Smile, Sparkles, X, Camera, Heart, CheckCircle2 } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface SmileCatcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SmileCatcherModal: React.FC<SmileCatcherModalProps> = ({ isOpen, onClose }) => {
  const [phase, setPhase] = useState<'scanning' | 'caught'>('scanning');
  const [scanProgress, setScanProgress] = useState(0);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const { smileCatcher } = ROMANTIC_DATA;

  useEffect(() => {
    if (!isOpen) return;

    setPhase('scanning');
    setScanProgress(0);
    romanticAudio.playWaxSealCrack();

    // GSAP entrance
    if (modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { scale: 0.85, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.5)' }
      );
    }

    // Scanning progress interval
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 98) {
          clearInterval(interval);
          setPhase('caught');
          romanticAudio.playChime();

          // Confetti celebration
          confetti({
            particleCount: 120,
            spread: 90,
            origin: { y: 0.55 },
            colors: ['#FF3155', '#D4AF37', '#FFFFFF', '#FCE8E9'],
          });
          return 100;
        }
        return prev + 12;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        ref={modalRef}
        className="relative w-full max-w-md p-6 sm:p-8 rounded-[32px] bg-[#17080C] border-2 border-[#D4AF37]/50 shadow-[0_0_50px_rgba(200,16,46,0.5)] text-center overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-full bg-black/40 hover:bg-[#C8102E]/30 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {phase === 'scanning' ? (
          <div className="space-y-6 py-4">
            {/* Radar scanner visual */}
            <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#FF3155]/40 animate-ping" />
              <div className="relative w-24 h-24 rounded-full border-2 border-[#D4AF37] bg-black/60 flex items-center justify-center">
                <Camera className="w-10 h-10 text-[#FF3155] animate-pulse" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Romantic Sensor Active
              </h3>
              <p className="text-xs text-rose-200/80 font-mono">
                {smileCatcher.scanningText}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-stone-900 rounded-full h-2.5 overflow-hidden border border-stone-800">
              <div
                className="bg-gradient-to-r from-[#C8102E] to-[#FF3155] h-full transition-all duration-200"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
            <span className="text-xs text-stone-400 font-mono block">
              Calibrating warmth: {scanProgress}%
            </span>
          </div>
        ) : (
          <div className="space-y-6 py-4 animate-fadeIn">
            {/* Caught visual */}
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#C8102E] to-[#FF3155] border-2 border-[#D4AF37] flex items-center justify-center text-white shadow-[0_0_30px_rgba(255,49,85,0.6)]">
              <Smile className="w-10 h-10 text-white animate-bounce" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                {smileCatcher.detectedText}
              </h3>
              <p className="text-sm sm:text-base text-rose-200 font-serif italic max-w-xs mx-auto">
                "{smileCatcher.punchlineText}"
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-xs text-rose-200">
              <p>Tumhari muskurahat is poori dunya ki sab se pyari cheez hai, Miann g ♡</p>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white font-serif font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              You Got Me! 😂❤️
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
