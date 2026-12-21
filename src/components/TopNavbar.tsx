import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Menu, X, Heart, Laugh, Smile, ChevronDown } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';

interface YouTubePlayer { playVideo: () => void; pauseVideo: () => void; destroy: () => void }
interface YouTubeApi {
  Player: new (element: HTMLElement, options: { videoId: string; playerVars: { autoplay: number; playsinline: number }; events: { onReady: (event: { target: YouTubePlayer }) => void; onStateChange: (event: { data: number }) => void } }) => YouTubePlayer;
  PlayerState: { PLAYING: number };
}
declare global { interface Window { YT?: YouTubeApi; onYouTubeIframeAPIReady?: () => void } }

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
  const [youtubePlaying, setYoutubePlaying] = useState(false);
  const [playerVisible, setPlayerVisible] = useState(false);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const playerElementRef = useRef<HTMLDivElement | null>(null);
  const pendingPlayRef = useRef(false);

  const handleToggleMusic = () => {
    setPlayerVisible(true);
    if (playerRef.current) {
      if (youtubePlaying) playerRef.current.pauseVideo();
      else playerRef.current.playVideo();
      return;
    }
    pendingPlayRef.current = true;
    const initialize = () => {
      if (!window.YT || !playerElementRef.current || playerRef.current) return;
      playerRef.current = new window.YT.Player(playerElementRef.current, {
        // Replace this placeholder with the YouTube video ID for “Alfaaz”.
        videoId: 'LjqYjvcB6U4',
        playerVars: { autoplay: 1, playsinline: 1 },
        events: {
          onReady: ({ target }) => { if (pendingPlayRef.current) target.playVideo(); },
          onStateChange: ({ data }) => { if (window.YT) setYoutubePlaying(data === window.YT.PlayerState.PLAYING); },
        },
      });
    };
    if (window.YT) { initialize(); return; }
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
    window.onYouTubeIframeAPIReady = initialize;
  };

  useEffect(() => () => playerRef.current?.destroy(), []);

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
      <header className="fixed top-0 left-0 w-full z-50 border-b border-[#C8102E]/30 bg-[#090607]/92 backdrop-blur-md transition-all shadow-[0_4px_30px_rgba(0,0,0,0.85)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand wordmark + Secret Heart Easter Egg button */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink">
            <button
              onClick={() => {
                onNavigate(1);
                setMobileMenuOpen(false);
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
                youtubePlaying
                  ? 'bg-[#C8102E]/25 border-[#FF3155] text-white shadow-[0_0_15px_rgba(255,49,85,0.35)]'
                  : 'bg-stone-900 border-stone-800 text-stone-300 hover:text-white'
              }`}
              aria-label={youtubePlaying ? 'Pause Alfaaz' : 'Play Alfaaz'}
            >
              {youtubePlaying ? (
                <><Volume2 className="w-4 h-4 text-[#FF3155] animate-pulse shrink-0" /><span className="hidden sm:inline whitespace-nowrap">Pause Alfaaz</span></>
              ) : (
                <><VolumeX className="w-4 h-4 text-stone-400 shrink-0" /><span className="hidden sm:inline whitespace-nowrap">Play Alfaaz</span></>
              )}
            </button>

            {/* Right-Side Hamburger Menu Toggle (Mobile & Tablet) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-200 hover:text-white rounded-xl bg-[#17080C] border border-[#FF3155]/35 hover:border-[#FF3155] cursor-pointer transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FF3155]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {playerVisible && (
        <div className="fixed bottom-4 right-4 z-[60] w-[min(320px,calc(100vw-2rem))] rounded-2xl border border-[#D4AF37]/40 bg-[#120509] p-2 shadow-2xl">
          <div className="mb-2 flex items-center justify-between px-1 text-xs text-rose-100">
            <span>Alfaaz · Hamza Malik &amp; Zain Zohaib</span>
            <span className="text-stone-400">YouTube player</span>
          </div>
          <div ref={playerElementRef} className="aspect-video w-full overflow-hidden rounded-lg" />
        </div>
      )}
    </>
  );
};
