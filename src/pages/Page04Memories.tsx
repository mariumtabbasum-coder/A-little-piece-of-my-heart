import React, { useState, useEffect } from 'react';
import { Sparkles, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { ROMANTIC_DATA, MemoryPhoto } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import { ASSETS } from '../assets/images';

interface Page04MemoriesProps {
  onContinue: () => void;
}

const sanitizeUrl = (url: string): string => {
  if (url.includes('couple_memory_fairylights')) return ASSETS.coupleFairylights;
  if (url.includes('couple_memory_sunset')) return ASSETS.coupleSunset;
  if (url.includes('couple_memory_cozy')) return ASSETS.coupleCozy;
  if (url.includes('birthday_teddy_roses')) return ASSETS.memoryFour;
  if (url.includes('couple_moonlight_ocean')) return ASSETS.memoryFive;
  return url;
};

export const Page04Memories: React.FC<Page04MemoriesProps> = ({ onContinue }) => {
  const [memories, setMemories] = useState<MemoryPhoto[]>(() => {
    const saved = localStorage.getItem('miann_memories_v3');
    if (saved) {
      try {
        const parsed: MemoryPhoto[] = JSON.parse(saved);
        return parsed.map(p => ({ ...p, url: sanitizeUrl(p.url) }));
      } catch {
        return ROMANTIC_DATA.defaultMemories;
      }
    }
    return ROMANTIC_DATA.defaultMemories;
  });

  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem('miann_memories_v3', JSON.stringify(memories));
  }, [memories]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex(prev => (prev! > 0 ? prev! - 1 : memories.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex(prev => (prev! < memories.length - 1 ? prev! + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, memories.length]);

  const handleOpenLightbox = (index: number) => {
    romanticAudio.playCardFlip();
    setActivePhotoIndex(index);
  };

  const handleUploadNewPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const newPhoto: MemoryPhoto = {
          id: `custom-mem-${Date.now()}`,
          url: reader.result,
          caption: "Kaash ye lamhe hamesha ruk jayein ♡",
          date: "Uploaded with Love",
          location: "Hamari Yaadein",
          rotation: Math.floor(Math.random() * 6) - 3,
        };
        setMemories(prev => [newPhoto, ...prev]);
        romanticAudio.playChime();
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 flex flex-col items-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[750px] bg-[#C8102E]/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D] border border-[#FF3155]/25 text-xs text-rose-300 mb-2 shadow-lg font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#FF3155]" />
          <span>Chapter 04 · Hamari Khoobsurat Yaadein</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-1">
          Hamari Yaadein ♡
        </h2>
        <p className="font-handwriting text-2xl sm:text-4xl text-[#FF3155] glow-text-subtle">
          Tum aur main, bas itna hi kaafi hai.
        </p>

        {/* Action strip to upload custom real photos */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#21080E] hover:bg-[#C8102E]/30 border border-[#FF3155]/40 text-xs font-semibold text-rose-100 transition-all shadow-md font-serif">
            <Camera className="w-4 h-4 text-[#FF3155]" />
            <span>Upload New Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleUploadNewPhoto}
              className="hidden"
            />
          </label>
          <span className="text-xs text-stone-400 font-serif">
            {memories.length} polaroids pinned · Tap any to view
          </span>
        </div>
      </div>

      {/* Polaroid Gallery Grid */}
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-stretch justify-items-center px-2">
        {memories.map((photo, index) => {
          const tapes = ['w-24 bg-amber-100/80 -top-3.5 rotate-[-2deg]', 'w-20 bg-rose-100/70 -top-3 rotate-[3deg]', 'w-28 bg-stone-100/80 -top-4 rotate-[-1deg]'];
          const tapeStyle = tapes[index % tapes.length];

          return (
            <div
              key={photo.id}
              onClick={() => handleOpenLightbox(index)}
              style={{
                transform: `rotate(${photo.rotation}deg)`,
              }}
              className="w-full max-w-[290px] sm:max-w-[320px] bg-white p-4 pt-5 pb-7 rounded-2xl shadow-[0_20px_45px_rgba(0,0,0,0.7)] hover:shadow-[0_25px_55px_rgba(255,49,85,0.4)] hover:rotate-0 hover:scale-105 transition-all duration-300 cursor-pointer flex flex-col justify-between group border border-stone-200 relative select-none"
            >
              {/* Washi tape sticker */}
              <div className={`h-6 ${tapeStyle} border border-amber-300/40 absolute left-1/2 -translate-x-1/2 shadow-xs flex items-center justify-center`}>
                <span className="text-[8px] uppercase tracking-widest text-stone-600 font-mono">OUR MEMORIES ♡</span>
              </div>

              {/* Photo Image with frame shadow */}
              <div className="w-full h-60 sm:h-72 rounded-xl overflow-hidden bg-stone-100 relative shadow-inner">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                <span className="absolute bottom-2 right-2 text-[10px] bg-black/60 text-white px-2 py-0.5 rounded backdrop-blur-xs font-mono">
                  Full View
                </span>
              </div>

              {/* Polaroid Caption Area */}
              <div className="mt-4 px-1 text-center">
                <div className="relative">
                  <p className="font-handwriting text-2xl text-stone-900 line-clamp-2 min-h-[3.25rem] flex items-center justify-center">
                    "{photo.caption}"
                  </p>
                  <div className="flex items-center justify-center text-[11px] text-stone-500 pt-2 border-t border-stone-200 mt-2 font-sans">
                    <span className="font-serif italic">{photo.date}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full-screen Lightbox Modal */}
      {activePhotoIndex !== null && (
        <div 
          onClick={() => setActivePhotoIndex(null)}
          onTouchStart={e => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={e => {
            if (touchStartX === null) return;
            const touchEndX = e.changedTouches[0].clientX;
            const diffX = touchStartX - touchEndX;
            if (Math.abs(diffX) > 40) {
              if (diffX > 0) {
                setActivePhotoIndex(prev => (prev! < memories.length - 1 ? prev! + 1 : 0));
              } else {
                setActivePhotoIndex(prev => (prev! > 0 ? prev! - 1 : memories.length - 1));
              }
              romanticAudio.playCardFlip();
            }
            setTouchStartX(null);
          }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
        >
          {/* Close button */}
          <button
            onClick={() => setActivePhotoIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 sm:p-3 rounded-full bg-stone-900/90 text-stone-300 hover:text-white hover:bg-stone-800 border border-stone-700 transition-colors z-50 cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex(prev => (prev! > 0 ? prev! - 1 : memories.length - 1));
              romanticAudio.playCardFlip();
            }}
            className="absolute left-2 sm:left-8 p-2.5 sm:p-3 rounded-full bg-stone-900/90 text-stone-300 hover:text-white hover:bg-stone-800 border border-stone-700 transition-colors z-50 cursor-pointer"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex(prev => (prev! < memories.length - 1 ? prev! + 1 : 0));
              romanticAudio.playCardFlip();
            }}
            className="absolute right-2 sm:right-8 p-2.5 sm:p-3 rounded-full bg-stone-900/90 text-stone-300 hover:text-white hover:bg-stone-800 border border-stone-700 transition-colors z-50 cursor-pointer"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Lightbox Content Card */}
          <div 
            onClick={e => e.stopPropagation()}
            className="max-w-4xl max-h-[90vh] flex flex-col items-center bg-[#17080C] p-4 sm:p-6 rounded-3xl border border-[#FF3155]/40 shadow-[0_0_60px_rgba(200,16,46,0.35)] overflow-hidden"
          >
            <div className="relative w-full max-h-[65vh] overflow-hidden rounded-2xl bg-black flex items-center justify-center">
              <img
                src={memories[activePhotoIndex].url}
                alt={memories[activePhotoIndex].caption}
                className="max-h-[65vh] w-auto max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-4 text-center max-w-xl">
              <p className="font-handwriting text-3xl sm:text-4xl text-rose-100 glow-text-subtle">
                "{memories[activePhotoIndex].caption}"
              </p>
              <div className="flex items-center justify-center gap-4 text-xs text-stone-400 mt-2 font-mono">
                <span>{memories[activePhotoIndex].date}</span>
                <span aria-hidden="true">·</span>
                <span>{memories[activePhotoIndex].location}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#FF3155]">{activePhotoIndex + 1} of {memories.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
