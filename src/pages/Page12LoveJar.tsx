import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, RefreshCw, ArrowRight, BookOpen } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface Page12LoveJarProps {
  onContinue: () => void;
}

export const Page12LoveJar: React.FC<Page12LoveJarProps> = ({ onContinue }) => {
  const { loveJar } = ROMANTIC_DATA;
  const totalNotes = loveJar.notes.length;

  const [availableIndices, setAvailableIndices] = useState<number[]>(() =>
    Array.from({ length: totalNotes }, (_, i) => i)
  );
  const [currentNote, setCurrentNote] = useState<string | null>(null);
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number | null>(null);
  const [drawnCount, setDrawnCount] = useState<number>(0);
  const [isOpening, setIsOpening] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const jarLidRef = useRef<HTMLDivElement | null>(null);
  const floatingNoteRef = useRef<HTMLDivElement | null>(null);
  const noteCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.jar-fade-in',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const drawNote = () => {
    if (isOpening) return;
    setIsOpening(true);
    romanticAudio.playCardFlip();

    let pool = [...availableIndices];
    if (pool.length === 0) {
      pool = Array.from({ length: totalNotes }, (_, i) => i);
    }

    const randomPoolIdx = Math.floor(Math.random() * pool.length);
    const selectedNoteIdx = pool[randomPoolIdx];

    const newPool = pool.filter((_, idx) => idx !== randomPoolIdx);
    setAvailableIndices(newPool);
    setDrawnCount((prev) => prev + 1);

    if (jarLidRef.current) {
      gsap.timeline()
        .to(jarLidRef.current, { y: -38, rotation: -14, duration: 0.4, ease: 'back.out(2)' })
        .to(jarLidRef.current, { y: 0, rotation: 0, duration: 0.45, delay: 0.7, ease: 'bounce.out' });
    }

    if (floatingNoteRef.current) {
      gsap.timeline()
        .fromTo(
          floatingNoteRef.current,
          { opacity: 0, scale: 0.3, y: 40, rotation: -10 },
          { opacity: 1, scale: 1, y: -70, rotation: 8, duration: 0.6, ease: 'power2.out' }
        )
        .to(floatingNoteRef.current, {
          opacity: 0,
          scale: 1.2,
          y: -120,
          duration: 0.35,
          delay: 0.3,
          onComplete: () => {
            setCurrentNote(loveJar.notes[selectedNoteIdx]);
            setCurrentNoteIndex(selectedNoteIdx + 1);
            setIsOpening(false);
            romanticAudio.playChime();

            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.6 },
              colors: ['#FF3155', '#D4AF37', '#FCE8E9'],
            });

            if (noteCardRef.current) {
              gsap.fromTo(
                noteCardRef.current,
                { opacity: 0, scale: 0.88, y: 25 },
                { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' }
              );
            }
          },
        });
    }
  };

  const handleResetJar = () => {
    setAvailableIndices(Array.from({ length: totalNotes }, (_, i) => i));
    setDrawnCount(0);
    setCurrentNote(null);
    setCurrentNoteIndex(null);
    romanticAudio.playWaxSealCrack();
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] flex items-center justify-center pt-24 sm:pt-28 pb-32 px-4 sm:px-6 overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#C8102E]/20 via-[#21080E]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full mx-auto text-center">
        <div className="jar-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17080C] border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="tracking-widest uppercase">Chapter 11 · Mohabbat Ka Jar</span>
        </div>

        <h2 className="jar-fade-in text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
          {loveJar.title}
        </h2>
        <p className="jar-fade-in text-sm sm:text-base text-rose-200/80 max-w-xl mx-auto mb-10 font-serif">
          {loveJar.subtitle}
        </p>

        {/* Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-3xl mx-auto">
          {/* Glass Jar */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative group cursor-pointer" onClick={drawNote}>
              <div
                ref={floatingNoteRef}
                className="absolute left-1/2 -translate-x-1/2 top-4 z-30 pointer-events-none opacity-0"
              >
                <div className="w-16 h-14 bg-gradient-to-br from-[#FCE8E9] to-rose-200 text-[#C8102E] rounded-xl shadow-[0_0_25px_rgba(255,49,85,0.8)] border border-white flex items-center justify-center rotate-6">
                  <Heart className="w-7 h-7 fill-current" />
                </div>
              </div>

              {/* Jar Lid */}
              <div
                ref={jarLidRef}
                className="relative z-20 w-36 h-10 mx-auto rounded-t-xl bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 border-2 border-[#D4AF37] shadow-[0_4px_15px_rgba(0,0,0,0.6)] flex items-center justify-center"
              >
                <div className="w-12 h-3.5 rounded-t-md bg-amber-900 border border-[#D4AF37]/50" />
                <div className="absolute -bottom-2 w-32 h-2.5 bg-[#C8102E] rounded-full shadow-md" />
              </div>

              {/* Jar Glass Body */}
              <div className="relative w-44 sm:w-48 h-64 mx-auto rounded-b-[40px] rounded-t-lg bg-gradient-to-b from-white/10 via-rose-500/10 to-[#C8102E]/25 border-2 border-white/30 backdrop-blur-md shadow-[0_15px_40px_rgba(200,16,46,0.4)] overflow-hidden flex flex-col justify-end p-4 transition-transform group-hover:scale-105 duration-300">
                <div className="absolute top-2 left-3 w-3 h-52 bg-white/20 rounded-full blur-[1px] transform -rotate-2 pointer-events-none" />
                <div className="absolute top-6 right-3 w-1.5 h-44 bg-white/15 rounded-full blur-[1px] pointer-events-none" />

                <div className="relative z-10 grid grid-cols-3 gap-2 pb-2">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-10 h-9 rounded-lg bg-gradient-to-br from-[#FF3155]/80 to-[#C8102E] border border-white/40 shadow-sm flex items-center justify-center animate-pulse"
                      style={{
                        animationDuration: `${2.2 + (i % 3) * 0.7}s`,
                        transform: `rotate(${(i * 17) % 30 - 15}deg)`,
                      }}
                    >
                      <Heart className="w-4 h-4 text-white fill-white" />
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              </div>

              <div className="w-40 h-5 mx-auto bg-[#FF3155]/20 rounded-full blur-md mt-2" />
            </div>

            <button
              onClick={drawNote}
              disabled={isOpening}
              className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C8102E] to-[#FF3155] hover:opacity-90 active:scale-95 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(255,49,85,0.4)] flex items-center gap-2 cursor-pointer transition-all font-serif"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>{isOpening ? 'Drawing Note...' : 'Pick a Love Note ♡'}</span>
            </button>

            <div className="flex items-center gap-3 mt-3 text-xs text-stone-400 font-serif">
              <span>{drawnCount} of {totalNotes} notes drawn</span>
              {drawnCount > 0 && (
                <button
                  onClick={handleResetJar}
                  className="flex items-center gap-1 text-[#D4AF37] hover:underline cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Jar</span>
                </button>
              )}
            </div>
          </div>

          {/* Note Reveal Card */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {currentNote ? (
              <div
                ref={noteCardRef}
                className="relative p-7 sm:p-9 rounded-[28px] bg-gradient-to-b from-[#1C0A10] to-[#120508] border-2 border-[#D4AF37]/50 shadow-[0_0_40px_rgba(212,175,55,0.25)] text-left"
              >
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-[#C8102E]/30 border border-[#FF3155]/40 flex items-center justify-center text-[#FF3155] text-xs font-bold">
                      #{currentNoteIndex}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-serif font-semibold">
                      Dil Ki Baat · For Miann g
                    </span>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                </div>

                <p className="font-serif italic text-lg sm:text-2xl text-rose-100 leading-relaxed min-h-[100px] flex items-center">
                  "{currentNote}"
                </p>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-serif">
                  <span className="text-xs text-stone-400">
                    Bepanah mohabbat ke saath,
                  </span>
                  <span className="font-handwriting text-2xl text-[#FF3155]">
                    Tumhari Miann ♡
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 flex-wrap">
                  <button
                    onClick={drawNote}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-stone-200 text-xs font-medium border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer font-serif"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Pick Another Note</span>
                  </button>

                  <button
                    onClick={onContinue}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 text-stone-950 text-xs font-bold hover:opacity-95 transition-all flex items-center gap-1.5 ml-auto cursor-pointer font-serif"
                  >
                    <span>Next Section</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-12 rounded-[28px] bg-black/40 border border-white/10 text-center flex flex-col items-center justify-center min-h-[260px]">
                <div className="w-16 h-16 rounded-full bg-[#21080E] border border-[#FF3155]/30 flex items-center justify-center text-[#FF3155] mb-4">
                  <Heart className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-serif font-semibold text-white mb-2">
                  Tumhara Love Jar Intezaar Kar Raha Hai
                </h4>
                <p className="text-xs sm:text-sm text-stone-400 max-w-sm mb-6 font-serif">
                  Is jar mein chhay saal ki be-panah yaadon aur duaon se bhare 20 notes hain. Pehla note nikalne ke liye jar par tap karo!
                </p>
                <button
                  onClick={drawNote}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white text-xs font-semibold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer font-serif"
                >
                  Pick First Note ♡
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
