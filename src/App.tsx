import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FloatingParticles } from './components/FloatingParticles';
import { TopNavbar } from './components/TopNavbar';
import { NavigationControls } from './components/NavigationControls';
import { LoveQuizModal } from './components/LoveQuizModal';
import { SmileCatcherModal } from './components/SmileCatcherModal';
import { SecretHeartModal } from './components/SecretHeartModal';

import { Page01Welcome } from './pages/Page01Welcome';
import { Page02Envelope } from './pages/Page02Envelope';
import { Page03Letter } from './pages/Page03Letter';
import { Page04Memories } from './pages/Page04Memories';
import { Page05Timeline } from './pages/Page05Timeline';
import { Page06Reasons } from './pages/Page06Reasons';
import { Page07Gifts } from './pages/Page07Gifts';
import { Page09LastSurprise } from './pages/Page09LastSurprise';
import { Page10Forever } from './pages/Page10Forever';
import { Page11ChooseYou } from './pages/Page11ChooseYou';
import { Page12LoveJar } from './pages/Page12LoveJar';
import { Page13LoveCoupons } from './pages/Page13LoveCoupons';
import { Page14BucketList } from './pages/Page14BucketList';
import { Page15HeartCapsule } from './pages/Page15HeartCapsule';
import { Page16PhotoBooth } from './pages/Page16PhotoBooth';

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isSmileCatcherOpen, setIsSmileCatcherOpen] = useState<boolean>(false);
  const [isSecretHeartOpen, setIsSecretHeartOpen] = useState<boolean>(false);
  const pageContainerRef = useRef<HTMLDivElement | null>(null);

  const totalPages = 15;
  const pageTitles = [
    'Birthday Welcome',
    'The Secret Envelope',
    'Khat Mere Jann g Ke Naam',
    'Our Memories',
    'Six-Year Love Story',
    'Reasons I Love You',
    'Birthday Surprises',
    'One Last Surprise',
    'Forever & Always',
    "I'd Still Choose You",
    'A Jar Full of Love',
    'Special Love Coupons',
    'Our Forever Bucket List',
    'Message From My Heart',
    'Our Photo Booth',
  ];

  // Smooth GPU-composited GSAP page transition on page change (no heavy blur filter)
  useEffect(() => {
    if (!pageContainerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        pageContainerRef.current,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform',
        }
      );
    }, pageContainerRef);

    return () => ctx.revert();
  }, [currentPage]);

  // Keyboard navigation for desktop: Left/Right arrows to flip pages
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (
        activeTag === 'input' ||
        activeTag === 'textarea' ||
        isQuizOpen ||
        isSmileCatcherOpen ||
        isSecretHeartOpen
      ) {
        return;
      }

      if (e.key === 'ArrowRight' && currentPage < totalPages) {
        handleNavigate(currentPage + 1);
      } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        handleNavigate(currentPage - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, isQuizOpen, isSmileCatcherOpen, isSecretHeartOpen, totalPages]);

  // Scroll to top whenever page changes
  const handleNavigate = (page: number) => {
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentPage(page);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#090607] text-white selection:bg-[#FF3155]/30 selection:text-white antialiased overflow-x-hidden font-sans">
      {/* Interactive Floating Hearts & Petals Canvas */}
      <FloatingParticles />

      {/* Fixed Top Bar with 4 clean categories, music player & right-side mobile hamburger */}
      <TopNavbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenSmileCatcher={() => setIsSmileCatcherOpen(true)}
        onOpenSecretHeart={() => setIsSecretHeartOpen(true)}
      />

      {/* Active Page View wrapped with GSAP transition ref */}
      <main ref={pageContainerRef} className="relative z-20 w-full pb-28 sm:pb-32">
        {currentPage === 1 && (
          <Page01Welcome onContinue={() => handleNavigate(2)} />
        )}
        {currentPage === 2 && (
          <Page02Envelope onContinue={() => handleNavigate(3)} />
        )}
        {currentPage === 3 && (
          <Page03Letter onContinue={() => handleNavigate(4)} />
        )}
        {currentPage === 4 && (
          <Page04Memories onContinue={() => handleNavigate(5)} />
        )}
        {currentPage === 5 && (
          <Page05Timeline onContinue={() => handleNavigate(6)} />
        )}
        {currentPage === 6 && (
          <Page06Reasons onContinue={() => handleNavigate(7)} />
        )}
        {currentPage === 7 && (
          <Page07Gifts onContinue={() => handleNavigate(8)} />
        )}
        {currentPage === 8 && (
          <Page09LastSurprise onContinue={() => handleNavigate(9)} />
        )}
        {currentPage === 9 && (
          <Page10Forever
            onRestart={() => handleNavigate(1)}
            onOpenQuiz={() => setIsQuizOpen(true)}
            onExploreMore={() => handleNavigate(10)}
          />
        )}
        {currentPage === 10 && (
          <Page11ChooseYou onContinue={() => handleNavigate(11)} />
        )}
        {currentPage === 11 && (
          <Page12LoveJar onContinue={() => handleNavigate(12)} />
        )}
        {currentPage === 12 && (
          <Page13LoveCoupons onContinue={() => handleNavigate(13)} />
        )}
        {currentPage === 13 && (
          <Page14BucketList onContinue={() => handleNavigate(14)} />
        )}
        {currentPage === 14 && (
          <Page15HeartCapsule onContinue={() => handleNavigate(15)} />
        )}
        {currentPage === 15 && (
          <Page16PhotoBooth onContinue={() => handleNavigate(9)} />
        )}
      </main>

      {/* Story Progression Controls Dock (Previous · Chapter Title · Continue) */}
      <NavigationControls
        currentPage={currentPage}
        totalPages={totalPages}
        pageTitles={pageTitles}
        onNavigate={handleNavigate}
      />

      {/* Playful Relationship Quiz Modal (5 Questions + Dodger Test) */}
      <LoveQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
      />

      {/* Smile Catcher Radar Sensor Modal */}
      <SmileCatcherModal
        isOpen={isSmileCatcherOpen}
        onClose={() => setIsSmileCatcherOpen(false)}
      />

      {/* Secret Easter Egg Heart Modal */}
      <SecretHeartModal
        isOpen={isSecretHeartOpen}
        onClose={() => setIsSecretHeartOpen(false)}
      />
    </div>
  );
}
