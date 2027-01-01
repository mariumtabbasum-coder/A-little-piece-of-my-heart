import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Menu, X, Heart, Laugh, Smile, ChevronDown } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';

interface TopNavbarProps {
  currentPage: number;
  onNavigate: (page: number) => void;
  onOpenQuiz: () => void;
  onOpenSmileCatcher: () => void;
  onOpenSecretHeart: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenQuiz,
  onOpenSmileCatcher,
  onOpenSecretHeart,
}) => {
  const [isPlaying, setIsPlaying] = useState(romanticAudio.isPlaying);
  const [songTitle, setSongTitle] = useState(romanticAudio.songTitle);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [heartClickCount, setHeartClickCount] = useState(0);
  const lastMenuCloseRef = useRef<number>(0);

  const handleCloseMobileMenu = (e?: React.SyntheticEvent) => {
    if (e) {
      e.stopPropagation();
    }
    lastMenuCloseRef.current = performance.now();
    setMobileMenuOpen(false);
  };

  const handleToggleMobileMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (performance.now() - lastMenuCloseRef.current < 380) {
      return;
    }
    if (mobileMenuOpen) {
      lastMenuCloseRef.current = performance.now();
      setMobileMenuOpen(false);
    } else {
      setMobileMenuOpen(true);
    }
  };

  const handleMobileNavigate = (page: number) => {
    lastMenuCloseRef.current = performance.now();
    setMobileMenuOpen(false);
    requestAnimationFrame(() => {
      onNavigate(page);
    });
  };

  const handleMobileAction = (action: () => void) => {
    lastMenuCloseRef.current = performance.now();
    setMobileMenuOpen(false);
    requestAnimationFrame(() => {
      action();
    });
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        lastMenuCloseRef.current = performance.now();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleToggleMusic = () => {
    romanticAudio.togglePlay();
  };

  useEffect(() => romanticAudio.subscribe(() => {
    setIsPlaying(romanticAudio.isPlaying);
    setSongTitle(romanticAudio.songTitle);
  }), []);

  // Secret Heart Easter Egg tracker: 5 clicks unlocks secret whisper
  const handleHeartClick = () => {
    const nextCount = heartClickCount + 1;
    setHeartClickCount(nextCount);
    romanticAudio.playWaxSealCrack();

    if (nextCount >= 5) {
      setHeartClickCount(0);
      onOpenSecretHeart();
    }
  };

  // 4 Top-level Clean Categories (15 chapters, music handled right here in navbar)
  const categories = [
    {
      id: 'story',
      label: 'Our Story',
      items: [
        { label: '01. Birthday Welcome', page: 1 },
        { label: '02. Secret Envelope', page: 2 },
        { label: '03. Love Letter', page: 3 },
        { label: '04. Polaroid Memories', page: 4 },
        { label: '05. Six-Year Journey', page: 5 },
      ],
    },
    {
      id: 'love',
      label: 'My Love',
      items: [
        { label: '06. Reasons I Love You', page: 6 },
        { label: '07. Birthday Gifts', page: 7 },
        { label: '10. Still Choose You', page: 10 },
        { label: '11. Jar Full of Love', page: 11 },
      ],
    },
    {
      id: 'fun',
      label: 'Fun & Surprises',
      items: [
        { label: '12. Special Love Coupons', page: 12 },
        { label: '13. Forever Bucket List', page: 13 },
        { label: '15. Our Photo Booth', page: 15 },
      ],
    },
    {
      id: 'forever',
      label: 'Forever',
      items: [
        { label: '08. One Last Surprise', page: 8 },
        { label: '09. Forever & Always', page: 9 },
        { label: '14. Heart Time Capsule', page: 14 },
      ],
    },
  ];

  return (
    <>
      <header
        onClickCapture={(e) => {
          if (performance.now() - lastMenuCloseRef.current < 380) {
            e.stopPropagation();
            e.preventDefault();
          }
        }}
        className="fixed top-0 left-0 w-full z-50 border-b border-[#C8102E]/30 bg-[#090607]/92 backdrop-blur-md transition-colors shadow-[0_4px_30px_rgba(0,0,0,0.85)]"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand wordmark + Secret Heart Easter Egg button */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink">
            <button
              onClick={() => {
                if (mobileMenuOpen) {
                  handleMobileNavigate(1);
                } else {
                  onNavigate(1);
                }
              }}
              className="text-sm sm:text-lg lg:text-xl font-serif tracking-wide text-white hover:text-rose-200 transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer truncate"
            >
              <span className="font-serif italic font-medium bg-gradient-to-r from-white via-rose-100 to-[#FCE8E9] bg-clip-text text-transparent">
                ♡ For My Miann ♡
              </span>
            </button>

            {/* Interactive Easter Egg Heart Button */}
            <button
              onClick={handleHeartClick}
              className="p-1 rounded-full text-rose-400 hover:text-[#FF3155] transition-transform active:scale-125 cursor-pointer shrink-0"
              title={heartClickCount > 0 ? `Secret Heart (${heartClickCount}/5 clicks)` : 'Tap 5 times for a secret whisper ♡'}
              aria-label="Secret heart easter egg"
            >
              <Heart className={`w-4 h-4 ${heartClickCount > 0 ? 'fill-[#FF3155] text-[#FF3155] animate-bounce' : 'text-rose-400/60 hover:text-[#FF3155]'}`} />
            </button>
          </div>

          {/* 4 Clean Categories Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs sm:text-sm font-medium shrink-0">
            {categories.map((cat) => {
              const hasActivePage = cat.items.some((item) => item.page === currentPage);
              const isDropdownOpen = openDropdown === cat.id;

              return (
                <div
                  key={cat.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(cat.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    onClick={() => onNavigate(cat.items[0].page)}
                    className={`flex items-center gap-1.5 py-2 transition-colors relative cursor-pointer ${
                      hasActivePage ? 'text-[#FF3155] font-semibold' : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                    {hasActivePage && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C8102E] to-[#FF3155] rounded-full" />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-60 rounded-2xl bg-[#17080C] border border-[#D4AF37]/40 shadow-[0_10px_35px_rgba(0,0,0,0.85)] py-2 z-50 animate-fadeIn backdrop-blur-xl">
                      {cat.items.map((item) => {
                        const isItemActive = currentPage === item.page;
                        return (
                          <button
                            key={item.page}
                            onClick={() => {
                              onNavigate(item.page);
                              setOpenDropdown(null);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                              isItemActive
                                ? 'bg-[#C8102E]/25 text-[#FF3155] font-semibold border-l-2 border-[#FF3155]'
                                : 'text-stone-300 hover:bg-white/5 hover:text-white'
                            }`}
                          >
                            <span className="truncate">{item.label}</span>
                            {isItemActive && <Heart className="w-3 h-3 fill-[#FF3155] shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Side Quick Actions, Persistent Music & Hamburger Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Smile Catcher Trigger (Tablet & Desktop) */}
            <button
              onClick={onOpenSmileCatcher}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-200 bg-[#21080E] hover:bg-[#C8102E]/30 border border-[#D4AF37]/40 rounded-xl transition-all cursor-pointer shadow-sm"
              title="Smile Sensor Analysis"
            >
              <Smile className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden xl:inline font-serif">Smile Sensor 😊</span>
            </button>

            {/* Love Quiz Trigger (Tablet & Desktop) */}
            <button
              onClick={onOpenQuiz}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-200 bg-[#21080E] hover:bg-[#C8102E]/30 border border-[#FF3155]/40 rounded-xl transition-all cursor-pointer shadow-sm"
              title="Love Quiz"
            >
              <Laugh className="w-3.5 h-3.5 text-[#FF3155]" />
              <span className="font-serif">Love Quiz 😂</span>
            </button>

            {/* Persistent Music Play/Pause Control */}
            <button
              onClick={handleToggleMusic}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-medium rounded-xl transition-all border cursor-pointer ${
                isPlaying
                  ? 'bg-[#C8102E]/25 border-[#FF3155] text-white shadow-[0_0_15px_rgba(255,49,85,0.35)]'
                  : 'bg-stone-900 border-stone-800 text-stone-300 hover:text-white'
              }`}
              aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
            >
              {isPlaying ? (
                <><Volume2 className="w-4 h-4 text-[#FF3155] animate-pulse shrink-0" /><span className="hidden sm:inline whitespace-nowrap max-w-[105px] truncate">{songTitle} ♫</span></>
              ) : (
                <><VolumeX className="w-4 h-4 text-stone-400 shrink-0" /><span className="hidden sm:inline whitespace-nowrap">Play Music ♫</span></>
              )}
            </button>

            {/* Right-Side Hamburger Menu Toggle (Mobile & Tablet) */}
            <button
              type="button"
              onClick={handleToggleMobileMenu}
              className="lg:hidden p-2 text-stone-200 hover:text-white rounded-xl bg-[#17080C] border border-[#FF3155]/35 hover:border-[#FF3155] cursor-pointer transition-colors touch-manipulation select-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FF3155] pointer-events-none" /> : <Menu className="w-5 h-5 pointer-events-none" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden pointer-events-auto" style={{ zIndex: 100 }}>
          <div
            role="presentation"
            onClick={handleCloseMobileMenu}
            className="absolute inset-0 z-10 h-full w-full bg-black/80 cursor-pointer pointer-events-auto touch-manipulation"
            aria-label="Close navigation menu"
          />
          <aside
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 z-20 flex h-full w-[min(88vw,22rem)] flex-col overflow-hidden border-l border-[#C8102E]/40 bg-[#120509] shadow-2xl pointer-events-auto"
          >
            <div className="relative z-30 flex h-16 shrink-0 items-center justify-between border-b border-[#C8102E]/25 bg-[#120509] px-5">
              <span className="font-serif italic text-rose-100">For My Miann ♡</span>
              <button
                type="button"
                onTouchEnd={handleCloseMobileMenu}
                onClick={handleCloseMobileMenu}
                className="relative z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40 p-2 text-stone-300 hover:text-white active:scale-95 cursor-pointer pointer-events-auto touch-manipulation select-none"
                aria-label="Close menu"
              >
                <X className="h-5 w-5 pointer-events-none" />
              </button>
            </div>

            <div
              className="flex-1 overflow-y-auto overscroll-contain space-y-6 px-4 py-5"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleMobileAction(onOpenQuiz)}
                  className="rounded-xl border border-[#FF3155]/40 bg-[#21080E] p-3 text-sm text-rose-100 cursor-pointer touch-manipulation active:scale-95 transition-transform"
                >
                  <Laugh className="mr-2 inline h-4 w-4 text-[#FF3155] pointer-events-none" />Love Quiz
                </button>
                <button
                  type="button"
                  onClick={() => handleMobileAction(onOpenSmileCatcher)}
                  className="rounded-xl border border-[#D4AF37]/40 bg-[#21080E] p-3 text-sm text-amber-100 cursor-pointer touch-manipulation active:scale-95 transition-transform"
                >
                  <Smile className="mr-2 inline h-4 w-4 text-[#D4AF37] pointer-events-none" />Smile Sensor
                </button>
              </div>

              {categories.map((category) => (
                <section key={category.id} className="space-y-2">
                  <h2 className="px-1 font-serif text-xs font-bold uppercase tracking-widest text-[#D4AF37]">{category.label}</h2>
                  <div className="space-y-1">
                    {category.items.map((item) => (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => handleMobileNavigate(item.page)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm cursor-pointer touch-manipulation ${currentPage === item.page ? 'border-l-2 border-[#FF3155] bg-[#C8102E]/20 text-rose-200' : 'text-stone-300 hover:bg-white/5 hover:text-white'}`}
                      >
                        <span>{item.label}</span>
                        {currentPage === item.page && <Heart className="h-3.5 w-3.5 fill-[#FF3155] text-[#FF3155] pointer-events-none" />}
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </aside>
        </div>
      )}

    </>
  );
};
