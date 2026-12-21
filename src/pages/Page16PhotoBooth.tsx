import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Camera, Upload, ArrowRight, Check } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import { ASSETS } from '../assets/images';

interface Page16PhotoBoothProps {
  onContinue: () => void;
}

export const Page16PhotoBooth: React.FC<Page16PhotoBoothProps> = ({ onContinue }) => {
  const { photoBooth, defaultMemories } = ROMANTIC_DATA;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const boothFrameRef = useRef<HTMLDivElement | null>(null);

  const [selectedPhoto, setSelectedPhoto] = useState<string>(defaultMemories[0]?.url || ASSETS.coupleFairylights);
  const [selectedFrame, setSelectedFrame] = useState<string>('crimson-velvet');
  const [caption, setCaption] = useState<string>('Miann g & Meri Zaat · Chhay Saal Ka Saath ♡');
  const [activeStickers, setActiveStickers] = useState<string[]>(['❤️', 'Shehzadyyy']);
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.booth-fade-in',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      romanticAudio.playCardFlip();
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setSelectedPhoto(uploadEvent.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSticker = (sticker: string) => {
    romanticAudio.playCardFlip();
    if (activeStickers.includes(sticker)) {
      setActiveStickers(activeStickers.filter((s) => s !== sticker));
    } else {
      setActiveStickers([...activeStickers, sticker]);
    }
  };

  const handleTakeSnapshot = () => {
    romanticAudio.playChime();
    setFlashActive(true);
    setIsSaved(true);

    setTimeout(() => {
      setFlashActive(false);
    }, 200);

    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF3155', '#D4AF37', '#FFFFFF'],
    });

    if (boothFrameRef.current) {
      gsap.timeline()
        .to(boothFrameRef.current, { scale: 1.03, duration: 0.15 })
        .to(boothFrameRef.current, { scale: 1, duration: 0.3, ease: 'bounce.out' });
    }

    setTimeout(() => setIsSaved(false), 3000);
  };

  const currentFrameObj = photoBooth.frameStyles.find((f) => f.id === selectedFrame) || photoBooth.frameStyles[0];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] pt-24 sm:pt-28 pb-32 px-4 sm:px-6 flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-[#C8102E]/15 via-[#21080E]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {flashActive && (
        <div className="fixed inset-0 z-50 bg-white pointer-events-none transition-opacity duration-200" />
      )}

      <div className="relative z-10 max-w-5xl w-full mx-auto">
        <div className="text-center mb-10">
          <div className="booth-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17080C] border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="tracking-widest uppercase">Chapter 15 · Romantic Photo Booth</span>
          </div>

          <h2 className="booth-fade-in text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
            {photoBooth.title} ♡
          </h2>
          <p className="booth-fade-in text-sm sm:text-base text-rose-200/80 max-w-xl mx-auto font-serif">
            {photoBooth.subtitle}
          </p>
        </div>

        {/* Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <div className="booth-fade-in lg:col-span-5 space-y-6">
            <div className="p-5 rounded-2xl bg-[#17080C] border border-[#D4AF37]/30 shadow-md space-y-3">
              <span className="text-xs uppercase font-serif font-bold tracking-wider text-[#D4AF37] block">
                1. Frame Ka Andaaz Chuno
              </span>
              <div className="grid grid-cols-2 gap-2">
                {photoBooth.frameStyles.map((frame) => (
                  <button
                    key={frame.id}
                    onClick={() => {
                      romanticAudio.playCardFlip();
                      setSelectedFrame(frame.id);
                    }}
                    className={`p-3 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer font-serif ${
                      selectedFrame === frame.id
                        ? 'bg-[#C8102E]/30 border-[#FF3155] text-white shadow-sm'
                        : 'bg-black/40 border-stone-800 text-stone-300 hover:border-stone-600'
                    }`}
                  >
                    <span className="block font-semibold">{frame.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#17080C] border border-[#D4AF37]/30 shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-serif font-bold tracking-wider text-[#D4AF37]">
                  2. Tasveer Chuno
                </span>
                <label className="text-xs text-[#FF3155] hover:underline flex items-center gap-1 cursor-pointer font-serif">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {defaultMemories.map((mem) => (
                  <button
                    key={mem.id}
                    onClick={() => {
                      romanticAudio.playCardFlip();
                      setSelectedPhoto(mem.url);
                    }}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedPhoto === mem.url
                        ? 'border-[#FF3155] scale-105 shadow-md'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={mem.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#17080C] border border-[#D4AF37]/30 shadow-md space-y-3">
              <span className="text-xs uppercase font-serif font-bold tracking-wider text-[#D4AF37] block">
                3. Romantic Caption
              </span>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                maxLength={60}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-stone-700 focus:border-[#FF3155] focus:outline-none text-xs sm:text-sm text-white font-serif"
              />
            </div>

            <div className="p-5 rounded-2xl bg-[#17080C] border border-[#D4AF37]/30 shadow-md space-y-3">
              <span className="text-xs uppercase font-serif font-bold tracking-wider text-[#D4AF37] block">
                4. Stickers Lagao
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                {photoBooth.stickers.map((stk) => {
                  const isActive = activeStickers.includes(stk);
                  return (
                    <button
                      key={stk}
                      onClick={() => toggleSticker(stk)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-[#C8102E] border-[#FF3155] text-white shadow-[0_0_10px_rgba(255,49,85,0.4)]'
                          : 'bg-black/50 border-stone-700 text-stone-300 hover:border-stone-500'
                      }`}
                    >
                      {stk}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Photo Booth Frame Preview */}
          <div className="booth-fade-in lg:col-span-7 flex flex-col items-center justify-center">
            <div
              ref={boothFrameRef}
              className={`relative max-w-md w-full p-6 sm:p-8 rounded-[28px] transition-all duration-300 ${currentFrameObj.borderClass}`}
            >
              <div className="flex items-center justify-between pb-3 text-xs opacity-75 font-mono">
                <span>BOOTH #06 · FOR MIANN</span>
                <span>JANUARY 2</span>
              </div>

              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black shadow-inner border border-black/20">
                <img
                  src={selectedPhoto}
                  alt="Couple memory"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 p-3 flex flex-wrap gap-2 items-start justify-end pointer-events-none">
                  {activeStickers.map((stk, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-serif font-bold text-white shadow-lg animate-fadeIn"
                    >
                      {stk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 text-center min-h-[48px] flex items-center justify-center">
                <p className="font-handwriting text-2xl sm:text-3xl text-gradient-crimson">
                  {caption || 'Hamari Khoobsurat Yaadein ♡'}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] opacity-70 font-serif">
                <span>♡ For My Miann ♡</span>
                <span>Chhay Saal Ka Saath</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 justify-center w-full max-w-md">
              <button
                onClick={handleTakeSnapshot}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(255,49,85,0.4)] flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer font-serif"
              >
                {isSaved ? <Check className="w-4 h-4 text-emerald-300" /> : <Camera className="w-4 h-4" />}
                <span>{isSaved ? 'Memory Saved! ♡' : 'Take Keepsake Snap'}</span>
              </button>

              <button
                onClick={onContinue}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-500 text-stone-950 text-xs sm:text-sm font-serif font-bold shadow-md flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span>Back to Finale</span>
                <ArrowRight className="w-4 h-4 text-stone-950" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
