import React, { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface Page11ChooseYouProps {
  onContinue: () => void;
}

export const Page11ChooseYou: React.FC<Page11ChooseYouProps> = ({ onContinue }) => {
  const [hasChosenYes, setHasChosenYes] = useState(false);
  const [dodgeAttempts, setDodgeAttempts] = useState(0);
  const [dodgePos, setDodgePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [funnyWarning, setFunnyWarning] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const questionRef = useRef<HTMLParagraphElement | null>(null);
  const warningRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const dodgeBtnRef = useRef<HTMLButtonElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const celebrationRef = useRef<HTMLDivElement | null>(null);
  const dodgeOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const prevDodgeLocalPosRef = useRef<{ left: number; top: number } | null>(null);
  const lastDodgeTimeRef = useRef<number>(0);
  const lastTouchTimeRef = useRef<number>(0);

  const { chooseYou } = ROMANTIC_DATA;

  const applyDodgeTransform = useCallback((x: number, y: number) => {
    dodgeOffsetRef.current = { x, y };
    if (dodgeBtnRef.current) {
      dodgeBtnRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    setDodgePos((prev) => (prev.x === x && prev.y === y ? prev : { x, y }));
  }, []);

  const computeBoundedDodgeOffset = useCallback((preferMove: boolean, avoidLocalPos?: { left: number; top: number } | null) => {
    const cardEl = cardRef.current;
    const btnEl = dodgeBtnRef.current;
    if (!cardEl || !btnEl) return null;

    const SAFE_PAD = 18;
    const OBSTACLE_GAP = 10;

    const cardRect = cardEl.getBoundingClientRect();
    const scaleX = cardEl.offsetWidth > 0 ? cardRect.width / cardEl.offsetWidth : 1;
    const scaleY = cardEl.offsetHeight > 0 ? cardRect.height / cardEl.offsetHeight : 1;
    const borderLeft = cardEl.clientLeft || 0;
    const borderTop = cardEl.clientTop || 0;
    const cardW = cardEl.clientWidth;
    const cardH = cardEl.clientHeight;

    const btnW = btnEl.offsetWidth;
    const btnH = btnEl.offsetHeight;
    const btnRect = btnEl.getBoundingClientRect();

    const curLeft = (btnRect.left - cardRect.left) / scaleX - borderLeft;
    const curTop = (btnRect.top - cardRect.top) / scaleY - borderTop;
    const baseLeft = curLeft - dodgeOffsetRef.current.x;
    const baseTop = curTop - dodgeOffsetRef.current.y;

    const toLocalRect = (el: HTMLElement, gap: number) => {
      const r = el.getBoundingClientRect();
      return {
        left: (r.left - cardRect.left) / scaleX - borderLeft - gap,
        top: (r.top - cardRect.top) / scaleY - borderTop - gap,
        right: (r.right - cardRect.left) / scaleX - borderLeft + gap,
        bottom: (r.bottom - cardRect.top) / scaleY - borderTop + gap,
      };
    };

    let minTop = SAFE_PAD;
    if (questionRef.current) {
      minTop = Math.max(minTop, toLocalRect(questionRef.current, 10).bottom);
    }

    let maxBottom = cardH - SAFE_PAD;
    if (hintRef.current) {
      maxBottom = Math.min(maxBottom, toLocalRect(hintRef.current, 8).top);
    }

    const minLeft = SAFE_PAD;
    const maxLeft = Math.max(minLeft, cardW - btnW - SAFE_PAD);
    const maxTop = Math.max(minTop, maxBottom - btnH);

    const obstacles = [questionRef.current, yesBtnRef.current, warningRef.current, hintRef.current]
      .filter((el): el is HTMLElement => Boolean(el))
      .map((el) => toLocalRect(el, OBSTACLE_GAP));

    const getOverlapArea = (left: number, top: number) => {
      const right = left + btnW;
      const bottom = top + btnH;
      let area = 0;
      for (const ob of obstacles) {
        const ox = Math.max(0, Math.min(right, ob.right) - Math.max(left, ob.left));
        const oy = Math.max(0, Math.min(bottom, ob.bottom) - Math.max(top, ob.top));
        area += ox * oy;
      }
      return area;
    };

    if (!preferMove) {
      const clampedL = Math.min(maxLeft, Math.max(minLeft, curLeft));
      const clampedT = Math.min(maxTop, Math.max(minTop, curTop));
      if (
        Math.abs(clampedL - curLeft) < 1 &&
        Math.abs(clampedT - curTop) < 1 &&
        getOverlapArea(clampedL, clampedT) === 0
      ) {
        return {
          x: dodgeOffsetRef.current.x,
          y: dodgeOffsetRef.current.y,
        };
      }
    }

    const spanX = maxLeft - minLeft;
    const spanY = maxTop - minTop;
    const refLeft = avoidLocalPos ? avoidLocalPos.left : curLeft;
    const refTop = avoidLocalPos ? avoidLocalPos.top : curTop;
    const shouldJump = preferMove || Boolean(avoidLocalPos);
    const minJump = shouldJump ? Math.min(55, Math.hypot(spanX, spanY) * 0.42) : 0;

    if (preferMove) {
      prevDodgeLocalPosRef.current = { left: curLeft, top: curTop };
    }

    let bestCand = { left: Math.min(maxLeft, Math.max(minLeft, curLeft)), top: Math.min(maxTop, Math.max(minTop, curTop)) };
    let bestScore = -Infinity;

    const candidates: Array<{ left: number; top: number }> = [];
    for (let i = 0; i < 40; i++) {
      const rx = i % 4 === 0 ? 0.12 + Math.random() * 0.76 : Math.random();
      const ry = i % 4 === 0 ? 0.12 + Math.random() * 0.76 : Math.random();
      candidates.push({
        left: minLeft + rx * spanX,
        top: minTop + ry * spanY,
      });
    }
    [0.08, 0.28, 0.5, 0.72, 0.92].forEach((fx) => {
      [0.15, 0.5, 0.85].forEach((fy) => {
        candidates.push({
          left: minLeft + fx * spanX,
          top: minTop + fy * spanY,
        });
      });
    });

    const midX = (minLeft + maxLeft) / 2;
    const curOnRight = refLeft > midX;

    for (const cand of candidates) {
      const overlap = getOverlapArea(cand.left, cand.top);
      const dist = Math.hypot(cand.left - refLeft, cand.top - refTop);
      const oppositeBonus = shouldJump && spanX > 30 && ((curOnRight && cand.left < midX) || (!curOnRight && cand.left >= midX)) ? 22 : 0;
      const jumpPenalty = shouldJump && dist < minJump ? (minJump - dist) * 6 : 0;
      const cornerDist = Math.min(cand.left - minLeft, maxLeft - cand.left) + Math.min(cand.top - minTop, maxTop - cand.top);
      const cornerBonus = Math.min(14, cornerDist * 0.2);

      const score = -overlap * 100 - jumpPenalty + Math.min(dist, 150) * 0.35 + oppositeBonus + cornerBonus + Math.random() * 18;
      if (score > bestScore) {
        bestScore = score;
        bestCand = cand;
      }
    }

    const finalLeft = Math.min(maxLeft, Math.max(minLeft, bestCand.left));
    const finalTop = Math.min(maxTop, Math.max(minTop, bestCand.top));

    return {
      x: Math.round(finalLeft - baseLeft),
      y: Math.round(finalTop - baseTop),
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.choose-element',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out', clearProps: 'transform' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (hasChosenYes) return;
    if (dodgeAttempts === 0 && dodgeOffsetRef.current.x === 0 && dodgeOffsetRef.current.y === 0) return;
    const adjusted = computeBoundedDodgeOffset(false, prevDodgeLocalPosRef.current);
    if (adjusted) {
      applyDodgeTransform(adjusted.x, adjusted.y);
    }
  }, [funnyWarning, dodgeAttempts, hasChosenYes, computeBoundedDodgeOffset, applyDodgeTransform]);

  useEffect(() => {
    if (hasChosenYes) return;
    const handleResize = () => {
      if (dodgeOffsetRef.current.x === 0 && dodgeOffsetRef.current.y === 0) return;
      const adjusted = computeBoundedDodgeOffset(false);
      if (adjusted) {
        applyDodgeTransform(adjusted.x, adjusted.y);
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [hasChosenYes, computeBoundedDodgeOffset, applyDodgeTransform]);

  const handleDodge = () => {
    const now = performance.now();
    if (now - lastDodgeTimeRef.current < 120) return;
    lastDodgeTimeRef.current = now;

    const nextAttempts = dodgeAttempts + 1;
    setDodgeAttempts(nextAttempts);
    romanticAudio.playWaxSealCrack();

    const msgIndex = (nextAttempts - 1) % chooseYou.funnyThinkMessages.length;
    setFunnyWarning(chooseYou.funnyThinkMessages[msgIndex]);

    const nextOffset = computeBoundedDodgeOffset(true);
    if (nextOffset) {
      applyDodgeTransform(nextOffset.x, nextOffset.y);
    }
  };

  const handleDodgeTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    lastTouchTimeRef.current = performance.now();
    handleDodge();
  };

  const handleDodgeMouseEnter = () => {
    if (performance.now() - lastTouchTimeRef.current < 600) return;
    handleDodge();
  };

  const handleDodgeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (performance.now() - lastTouchTimeRef.current < 600) return;
    handleDodge();
  };

  const handleMouseMoveArea = (e: React.MouseEvent) => {
    if (performance.now() - lastTouchTimeRef.current < 600) return;
    if (hasChosenYes || !dodgeBtnRef.current) return;

    const rect = dodgeBtnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const dist = Math.sqrt(distX * distX + distY * distY);

    if (dist < 85) {
      handleDodge();
    }
  };

  const handleYes = () => {
    setHasChosenYes(true);
    romanticAudio.playChime();

    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#FF3155', '#C8102E', '#D4AF37', '#FCE8E9', '#FFFFFF'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 90,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.5 },
        colors: ['#FF3155', '#D4AF37'],
      });
      confetti({
        particleCount: 90,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.5 },
        colors: ['#FF3155', '#D4AF37'],
      });
    }, 300);

    if (celebrationRef.current) {
      gsap.fromTo(
        celebrationRef.current,
        { opacity: 0, scale: 0.85, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' }
      );
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMoveArea}
      className="relative min-h-[92vh] flex items-center justify-center pt-24 sm:pt-28 pb-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-radial from-[#C8102E]/20 via-[#21080E]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full mx-auto text-center">
        {/* Chapter pill badge */}
        <div className="choose-element inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17080C] border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-6 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="tracking-widest uppercase">Chapter 10 · Hamara Hamesha Ka Wada</span>
        </div>

        {/* Main Heading */}
        <h2 className="choose-element text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight tracking-tight">
          Chhay Saal Baad Bhi... <br />
          <span className="font-handwriting text-4xl sm:text-6xl lg:text-7xl text-gradient-crimson block mt-2">
            Main Tumhein Hi Chunoongi ❤️
          </span>
        </h2>

        {/* Supporting Message */}
        <p className="choose-element text-base sm:text-xl text-rose-100/90 font-serif italic max-w-2xl mx-auto mb-8 leading-relaxed">
          "{chooseYou.message}"
        </p>

        {/* Romantic Promise Question Card */}
        <div
          ref={cardRef}
          className="choose-element relative p-8 sm:p-10 rounded-[28px] bg-gradient-to-b from-[#17080C] to-[#0D0407] border-2 border-[#D4AF37]/30 shadow-[0_0_50px_rgba(200,16,46,0.3)] mb-10 overflow-hidden"
        >
          <div className="absolute top-3 left-3 text-[#D4AF37]/40 text-sm font-serif select-none pointer-events-none">✦</div>
          <div className="absolute top-3 right-3 text-[#D4AF37]/40 text-sm font-serif select-none pointer-events-none">✦</div>
          <div className="absolute bottom-3 left-3 text-[#D4AF37]/40 text-sm font-serif select-none pointer-events-none">✦</div>
          <div className="absolute bottom-3 right-3 text-[#D4AF37]/40 text-sm font-serif select-none pointer-events-none">✦</div>

          <p ref={questionRef} className="text-xl sm:text-2xl font-serif text-white font-semibold mb-6">
            "{chooseYou.question}"
          </p>

          {!hasChosenYes ? (
            <div className="relative min-h-[160px] flex flex-col items-center justify-center">
              {/* Interactive Buttons Container */}
              <div className="flex items-center justify-center gap-6 flex-wrap relative z-10">
                {/* YES Button */}
                <button
                  ref={yesBtnRef}
                  onClick={handleYes}
                  className="group relative z-20 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#C8102E] via-[#FF3155] to-[#C8102E] text-white text-base sm:text-lg font-bold shadow-[0_0_30px_rgba(255,49,85,0.5)] hover:scale-105 active:scale-95 transition-all flex items-center gap-3 cursor-pointer touch-manipulation font-serif"
                >
                  <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform" />
                  <span>{chooseYou.yesLabel}</span>
                  <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
                </button>

                {/* Dodging THINK Button */}
                <button
                  ref={dodgeBtnRef}
                  type="button"
                  onMouseEnter={handleDodgeMouseEnter}
                  onTouchStart={handleDodgeTouchStart}
                  onClick={handleDodgeClick}
                  style={{
                    transform: `translate3d(${dodgePos.x}px, ${dodgePos.y}px, 0)`,
                    transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                    willChange: 'transform',
                  }}
                  className="relative z-10 px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700/70 text-sm sm:text-base font-medium select-none shadow-md transition-colors cursor-pointer touch-manipulation font-serif"
                >
                  {chooseYou.thinkLabel}
                </button>
              </div>

              {/* Funny Warning Message on Dodge attempts */}
              {funnyWarning && (
                <div
                  ref={warningRef}
                  className="mt-12 sm:mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#21080E]/90 border border-[#FF3155]/60 text-xs sm:text-sm text-rose-200 font-medium animate-bounce shadow-lg max-w-md font-serif"
                >
                  <AlertCircle className="w-4 h-4 text-[#FF3155] shrink-0" />
                  <span>{funnyWarning}</span>
                </div>
              )}

              <p ref={hintRef} className="text-xs text-stone-500 mt-4 italic font-serif">
                (Dhyan se, Miann g: yahan sirf ek hi jawab allowed hai 😉)
              </p>
            </div>
          ) : (
            /* Celebration state after clicking YES */
            <div ref={celebrationRef} className="space-y-6 py-4 animate-fadeIn">
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-radial from-[#FF3155]/40 to-transparent animate-ping" />
                
                <div className="relative w-24 h-24 rounded-full border-4 border-[#D4AF37] shadow-[0_0_35px_rgba(212,175,55,0.7)] flex items-center justify-center bg-[#21080E]/60">
                  <div className="absolute -top-3 w-6 h-6 rotate-45 bg-gradient-to-br from-white via-rose-200 to-[#D4AF37] border-2 border-white shadow-[0_0_15px_#fff]" />
                  <Heart className="w-10 h-10 text-[#FF3155] fill-[#FF3155] animate-pulse" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold font-serif">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Hamesha Ke Liye Sealed</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  {chooseYou.yesResponse}
                </h3>

                <p className="text-sm sm:text-base text-rose-200/90 font-serif italic max-w-lg mx-auto leading-relaxed">
                  "Chhay saal ka saath toh bas shuruaat thi. Har aane wali subah, har chai ka ghont aur har naya lamha mera haath hamesha tumhare haath mein rahega, mere Jann g."
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={onContinue}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-stone-950 font-serif font-bold text-sm sm:text-base hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer"
                >
                  <span>Open Next Surprise ♡</span>
                  <ArrowRight className="w-4 h-4 text-stone-950" />
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="choose-element text-xs sm:text-sm text-stone-400 font-serif">
          Hamesha tumhari Miann ban kar rehne ka wada · Forever & Always ♡
        </p>
      </div>
    </section>
  );
};
