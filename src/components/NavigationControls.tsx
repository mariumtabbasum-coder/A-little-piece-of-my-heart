import React from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';

interface NavigationControlsProps {
  currentPage: number;
  totalPages: number;
  pageTitles: string[];
  onNavigate: (page: number) => void;
}

export const NavigationControls: React.FC<NavigationControlsProps> = ({
  currentPage,
  totalPages,
  pageTitles,
  onNavigate,
}) => {
  const handlePrev = () => {
    if (currentPage > 1) {
      romanticAudio.playCardFlip();
      onNavigate(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      romanticAudio.playChime();
      onNavigate(currentPage + 1);
    } else {
      // Loop or restart
      romanticAudio.playChime();
      onNavigate(1);
    }
  };

  const currentTitle = pageTitles[currentPage - 1] || `Chapter ${currentPage}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none p-2.5 sm:p-5">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 sm:gap-4 p-2 sm:p-3 rounded-2xl bg-[#17080C]/95 backdrop-blur-2xl border-2 border-[#D4AF37]/35 shadow-[0_15px_40px_rgba(0,0,0,0.85)] pointer-events-auto">
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className={`flex items-center gap-1 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all shrink-0 ${
            currentPage === 1
              ? 'opacity-25 cursor-not-allowed text-stone-500'
              : 'text-stone-300 hover:text-white hover:bg-white/10 active:scale-95 cursor-pointer'
          }`}
          aria-label="Previous Chapter"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {/* Center: Chapter Progress & Title */}
        <div className="flex flex-col items-center justify-center text-center px-1 sm:px-2 min-w-0 flex-1">
          <div className="flex items-center justify-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-[#D4AF37] font-semibold tracking-wider uppercase font-serif w-full">
            <span className="shrink-0">Page {currentPage}/{totalPages}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-rose-100 truncate max-w-[160px] md:max-w-[260px] font-sans font-medium">{currentTitle}</span>
          </div>
          <span className="sm:hidden text-[11px] text-rose-100 truncate max-w-full font-sans font-medium mt-0.5">
            {currentTitle}
          </span>

          {/* Dots Indicator */}
          <div className="hidden sm:flex items-center gap-1 mt-1.5 max-w-[280px] overflow-hidden">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              const isActive = p === currentPage;
              return (
                <button
                  key={p}
                  onClick={() => {
                    romanticAudio.playCardFlip();
                    onNavigate(p);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    isActive
                      ? 'w-5 bg-gradient-to-r from-[#D4AF37] to-[#FF3155] shadow-[0_0_8px_rgba(255,49,85,0.7)]'
                      : 'w-1 bg-stone-700 hover:bg-stone-500'
                  }`}
                  aria-label={`Jump to page ${p}`}
                />
              );
            })}
          </div>
        </div>

        {/* Next / Continue Button */}
        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#C8102E] via-[#FF3155] to-[#C8102E] hover:opacity-95 shadow-[0_0_20px_rgba(255,49,85,0.4)] active:scale-95 transition-all cursor-pointer"
          aria-label={currentPage === totalPages ? "Restart Experience" : "Continue to Next Chapter"}
        >
          <span>{currentPage === totalPages ? 'Restart ♡' : 'Continue'}</span>
          {currentPage === totalPages ? (
            <Heart className="w-4 h-4 fill-white animate-pulse" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};
