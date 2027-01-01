import React, { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Heart, X, Sparkles, Laugh, ShieldAlert, Award, ArrowRight, RotateCcw } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';
import { ROMANTIC_DATA, QuizQuestion } from '../data/romanticContent';

interface LoveQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoveQuizModal: React.FC<LoveQuizModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'knowMe' | 'dodgerTest'>('knowMe');

  // "Dekhte hain, tum apni Miann ko kitna jaante ho!" 5-Question Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Dodger Test State
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [noPos, setNoPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [noAttempts, setNoAttempts] = useState(0);
  const [q1Answered, setQ1Answered] = useState(false);
  const [q1SuccessMessage, setQ1SuccessMessage] = useState('');
  const [q1FunnyWarning, setQ1FunnyWarning] = useState('');
  const [q2Answer, setQ2Answer] = useState<'me' | 'you' | null>(null);
  const [q2Message, setQ2Message] = useState('');

  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const q1QuestionRef = useRef<HTMLDivElement | null>(null);
  const q1WarningRef = useRef<HTMLDivElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const noOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const prevNoLocalPosRef = useRef<{ left: number; top: number } | null>(null);
  const lastDodgeTimeRef = useRef<number>(0);
  const lastTouchTimeRef = useRef<number>(0);

  const applyNoTransform = useCallback((x: number, y: number) => {
    noOffsetRef.current = { x, y };
    if (noBtnRef.current) {
      noBtnRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    setNoPos((prev) => (prev.x === x && prev.y === y ? prev : { x, y }));
  }, []);

  const computeBoundedNoOffset = useCallback((preferMove: boolean, avoidLocalPos?: { left: number; top: number } | null) => {
    const cardEl = modalRef.current;
    const btnEl = noBtnRef.current;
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
    const baseLeft = curLeft - noOffsetRef.current.x;
    const baseTop = curTop - noOffsetRef.current.y;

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
    [tabsRef.current, q1QuestionRef.current, q1WarningRef.current].forEach((headerEl) => {
      if (headerEl) {
        const hr = toLocalRect(headerEl, 10);
        minTop = Math.max(minTop, hr.bottom);
      }
    });

    const minLeft = SAFE_PAD;
    const maxLeft = Math.max(minLeft, cardW - btnW - SAFE_PAD);
    const maxTop = Math.max(minTop, cardH - btnH - SAFE_PAD);

    const obstacles = [closeBtnRef.current, tabsRef.current, q1QuestionRef.current, q1WarningRef.current, yesBtnRef.current]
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
          x: noOffsetRef.current.x,
          y: noOffsetRef.current.y,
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
      prevNoLocalPosRef.current = { left: curLeft, top: curTop };
    }

    let bestCand = { left: Math.min(maxLeft, Math.max(minLeft, curLeft)), top: Math.min(maxTop, Math.max(minTop, curTop)) };
    let bestScore = -Infinity;

    const candidates: Array<{ left: number; top: number }> = [];
    for (let i = 0; i < 40; i++) {
      // Slightly favor interior & opposite horizontal side so button never camps in a corner
      const rx = i % 4 === 0 ? 0.12 + Math.random() * 0.76 : Math.random();
      const ry = i % 4 === 0 ? 0.12 + Math.random() * 0.76 : Math.random();
      candidates.push({
        left: minLeft + rx * spanX,
        top: minTop + ry * spanY,
      });
    }
    // Include deterministic anchor points along edges/center inside safe bounds
    [0.08, 0.28, 0.5, 0.72, 0.92].forEach((fx) => {
      [0.15, 0.5, 0.88].forEach((fy) => {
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

      const score = -overlap * 100 - jumpPenalty + Math.min(dist, 140) * 0.35 + oppositeBonus + cornerBonus + Math.random() * 18;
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

  const questions: QuizQuestion[] = ROMANTIC_DATA.quiz;
  const currentQ = questions[currentQuestionIndex];

  useEffect(() => {
    if (isOpen) {
      setCurrentQuestionIndex(0);
      setSelectedOptionIndex(null);
      setScore(0);
      setQuizFinished(false);

      noOffsetRef.current = { x: 0, y: 0 };
      prevNoLocalPosRef.current = null;
      setNoPos({ x: 0, y: 0 });
      if (noBtnRef.current) {
        noBtnRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      setNoAttempts(0);
      setQ1Answered(false);
      setQ1SuccessMessage('');
      setQ1FunnyWarning('');
      setQ2Answer(null);
      setQ2Message('');
      setCurrentStep(1);

      if (modalRef.current) {
        gsap.fromTo(
          modalRef.current,
          { scale: 0.88, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.5)' }
        );
      }
    }
  }, [isOpen]);

  // Reset runaway transform when switching tabs or steps, and clamp dynamically on warning mount & resize
  useEffect(() => {
    noOffsetRef.current = { x: 0, y: 0 };
    prevNoLocalPosRef.current = null;
    setNoPos({ x: 0, y: 0 });
    if (noBtnRef.current) {
      noBtnRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
    }
  }, [activeTab, currentStep]);

  useLayoutEffect(() => {
    if (!isOpen || activeTab !== 'dodgerTest' || currentStep !== 1 || q1Answered) return;
    if (noAttempts === 0 && noOffsetRef.current.x === 0 && noOffsetRef.current.y === 0) return;
    const adjusted = computeBoundedNoOffset(false, prevNoLocalPosRef.current);
    if (adjusted) {
      applyNoTransform(adjusted.x, adjusted.y);
    }
  }, [q1FunnyWarning, noAttempts, isOpen, activeTab, currentStep, q1Answered, computeBoundedNoOffset, applyNoTransform]);

  useEffect(() => {
    if (!isOpen || activeTab !== 'dodgerTest' || currentStep !== 1 || q1Answered) return;
    const handleResize = () => {
      if (noOffsetRef.current.x === 0 && noOffsetRef.current.y === 0) return;
      const adjusted = computeBoundedNoOffset(false);
      if (adjusted) {
        applyNoTransform(adjusted.x, adjusted.y);
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [isOpen, activeTab, currentStep, q1Answered, computeBoundedNoOffset, applyNoTransform]);

  if (!isOpen) return null;

  const handleSelectOption = (idx: number) => {
    if (selectedOptionIndex !== null) return;
    setSelectedOptionIndex(idx);

    const option = currentQ.options[idx];
    if (option.isCorrect) {
      setScore((prev) => prev + 1);
      romanticAudio.playChime();
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#FF3155', '#D4AF37', '#FFFFFF'],
      });
    } else {
      romanticAudio.playWaxSealCrack();
    }
  };

  const handleNextQuestion = () => {
    romanticAudio.playCardFlip();
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
    } else {
      setQuizFinished(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#FF3155', '#D4AF37', '#FFFFFF', '#FCE8E9'],
      });
    }
  };

  const handleRestartKnowMeQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setScore(0);
    setQuizFinished(false);
  };

  // Dodger Button Logic (strictly inside modalRef with GPU translate3d)
  const triggerDodge = () => {
    const now = performance.now();
    if (now - lastDodgeTimeRef.current < 120) return;
    lastDodgeTimeRef.current = now;

    const attempts = noAttempts + 1;
    setNoAttempts(attempts);
    romanticAudio.playWaxSealCrack();

    const nextOffset = computeBoundedNoOffset(true);
    if (nextOffset) {
      applyNoTransform(nextOffset.x, nextOffset.y);
    }

    if (attempts >= 3) {
      setQ1FunnyWarning("Arrey Miann g! Yeh option toh hamari dunya mein allow hi nahi hai! 😂❤️");
    }
  };

  const handleNoTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    lastTouchTimeRef.current = performance.now();
    triggerDodge();
  };

  const handleNoMouseEnter = () => {
    if (performance.now() - lastTouchTimeRef.current < 600) return;
    triggerDodge();
  };

  const handleNoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (performance.now() - lastTouchTimeRef.current < 600) return;
    triggerDodge();
  };

  const handleMouseMoveArea = (e: React.MouseEvent) => {
    if (performance.now() - lastTouchTimeRef.current < 600) return;
    if (activeTab !== 'dodgerTest' || currentStep !== 1 || q1Answered || !noBtnRef.current) return;
    const btnRect = noBtnRef.current.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    const distX = e.clientX - btnCenterX;
    const distY = e.clientY - btnCenterY;
    const distance = Math.sqrt(distX * distX + distY * distY);

    if (distance < 85) {
      triggerDodge();
    }
  };

  const handleYesClick = () => {
    setQ1Answered(true);
    setQ1SuccessMessage("MUJHE PATA THA! LOVE YOU SO MUCH! ❤️");
    romanticAudio.playChime();

    confetti({
      particleCount: 130,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#FF3155', '#C8102E', '#FCE8E9', '#FFFFFF', '#D4AF37'],
    });

    setTimeout(() => {
      setCurrentStep(2);
    }, 2000);
  };

  const handleQ2Choice = (choice: 'me' | 'you') => {
    setQ2Answer(choice);
    romanticAudio.playCardFlip();

    if (choice === 'you') {
      setQ2Message("Shabash! Seekh rahe ho aahista aahista 😂❤️");
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF3155', '#D4AF37', '#FCE8E9'],
      });
      setTimeout(() => {
        setCurrentStep(3);
      }, 1600);
    } else {
      setQ2Message("Galat jawab! Dobara koshish karo, mere Shehzadyyy 😭");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto"
      onMouseMove={handleMouseMoveArea}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-xl p-6 sm:p-8 rounded-[32px] bg-[#17080C] border-2 border-[#D4AF37]/50 shadow-[0_0_60px_rgba(200,16,46,0.5)] text-center overflow-hidden my-auto"
      >
        <button
          ref={closeBtnRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 text-stone-400 hover:text-white rounded-full bg-black/50 hover:bg-[#C8102E]/30 transition-colors cursor-pointer touch-manipulation"
          aria-label="Close Quiz"
        >
          <X className="w-5 h-5 pointer-events-none" />
        </button>

        {/* Tab Switcher */}
        <div ref={tabsRef} className="flex flex-wrap items-center justify-center gap-2 mb-6 pr-6">
          <button
            onClick={() => setActiveTab('knowMe')}
            className={`px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer border ${
              activeTab === 'knowMe'
                ? 'bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white border-[#FF3155] shadow-md'
                : 'bg-black/50 border-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            How Well Do You Know Me? 💭
          </button>
          <button
            onClick={() => setActiveTab('dodgerTest')}
            className={`px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer border ${
              activeTab === 'dodgerTest'
                ? 'bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white border-[#FF3155] shadow-md'
                : 'bg-black/50 border-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            Runaway Love Test 😂
          </button>
        </div>

        {/* TAB 1: 5 QUESTIONS IN ROMAN URDU */}
        {activeTab === 'knowMe' && (
          <div>
            <div className="mb-4">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Dekhte hain, tum apni Miann ko kitna jaante ho! 😂❤️
              </h3>
            </div>

            {!quizFinished ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs text-[#D4AF37] font-mono mb-2">
                  <span>Sawaal {currentQuestionIndex + 1} of {questions.length}</span>
                  <span>Score: {score}/{questions.length}</span>
                </div>
                <div className="w-full bg-stone-900 rounded-full h-2 overflow-hidden border border-stone-800">
                  <div
                    className="bg-gradient-to-r from-[#C8102E] to-[#FF3155] h-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>

                <div className="p-5 rounded-2xl bg-black/40 border border-white/5">
                  <h4 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                    "{currentQ.question}"
                  </h4>
                </div>

                <div className="space-y-3 text-left">
                  {currentQ.options.map((option, idx) => {
                    const isSelected = selectedOptionIndex === idx;
                    let style = 'bg-black/50 border-stone-800 text-stone-200 hover:border-stone-600';

                    if (selectedOptionIndex !== null) {
                      if (option.isCorrect) {
                        style = 'bg-emerald-950/60 border-emerald-500/80 text-emerald-200 shadow-md';
                      } else if (isSelected) {
                        style = 'bg-rose-950/60 border-rose-500/80 text-rose-200';
                      } else {
                        style = 'bg-black/30 border-stone-900 text-stone-500 opacity-50';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        disabled={selectedOptionIndex !== null}
                        className={`w-full p-4 rounded-xl border text-xs sm:text-sm font-serif transition-all flex items-start gap-3 cursor-pointer ${style}`}
                      >
                        <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-xs font-mono">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <div className="flex-1">
                          <p>{option.text}</p>
                          {isSelected && (
                            <p className="mt-2 text-xs font-serif italic text-rose-200 animate-fadeIn">
                              {option.reaction}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedOptionIndex !== null && (
                  <div className="pt-2 animate-fadeIn">
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 text-stone-950 font-serif font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{currentQuestionIndex + 1 === questions.length ? 'See Results' : 'Next Question'}</span>
                      <ArrowRight className="w-4 h-4 text-stone-950" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6 py-4 animate-fadeIn">
                <div className="w-20 h-20 mx-auto rounded-full bg-[#21080E] border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                  <Award className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    Quiz Mukammal!
                  </h4>
                  <div className="text-3xl font-serif font-extrabold text-[#D4AF37]">
                    {score} / {questions.length} Sahi Jawab
                  </div>
                  <p className="text-sm sm:text-base text-rose-200 font-serif italic max-w-sm mx-auto">
                    {score >= 4
                      ? "Waah mere Shehzadyyy! Tum toh apni Miann ko bohat achi tarah jaante ho! 😂❤️"
                      : "Chalo koi baat nahi, mohabbat mein number nahi dil dekha jata hai! ❤️"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleRestartKnowMeQuiz}
                    className="px-4 py-2 text-xs text-stone-300 hover:text-white rounded-xl bg-black/60 border border-stone-700 flex items-center gap-1.5 cursor-pointer font-serif"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Play Again</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white text-xs font-bold shadow-md cursor-pointer font-serif"
                  >
                    Back to Surprise ♡
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: DODGING LOVE TEST */}
        {activeTab === 'dodgerTest' && (
          <div>
            {currentStep === 1 && (
              <div className="space-y-6">
                <div ref={q1QuestionRef} className="p-5 rounded-2xl bg-black/40 border border-white/5">
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold font-serif">Sawaal 1</span>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
                    "Kya tum mujhse pyaar karte ho?"
                  </h4>
                </div>

                {q1FunnyWarning && (
                  <div ref={q1WarningRef} className="p-3.5 rounded-xl bg-[#260910] border border-[#FF3155] text-xs sm:text-sm text-rose-200 animate-bounce flex items-center justify-center gap-2 shadow-lg font-serif">
                    <ShieldAlert className="w-4 h-4 text-[#FF3155] shrink-0" />
                    <span>{q1FunnyWarning}</span>
                  </div>
                )}

                {q1SuccessMessage ? (
                  <div className="p-5 rounded-2xl bg-[#C8102E]/25 border-2 border-[#FF3155] text-xl font-serif font-bold text-[#FF3155] animate-pulse">
                    {q1SuccessMessage}
                  </div>
                ) : (
                  <div className="relative min-h-[180px] sm:min-h-[140px] flex items-center justify-center gap-5 flex-wrap">
                    <button
                      ref={yesBtnRef}
                      onClick={handleYesClick}
                      className="relative z-20 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white font-semibold shadow-[0_0_25px_rgba(255,49,85,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer touch-manipulation font-serif"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                      <span>YES, FOREVER! ❤️</span>
                    </button>

                    <button
                      ref={noBtnRef}
                      type="button"
                      onMouseEnter={handleNoMouseEnter}
                      onTouchStart={handleNoTouchStart}
                      onClick={handleNoClick}
                      style={{
                        transform: `translate3d(${noPos.x}px, ${noPos.y}px, 0)`,
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                        willChange: 'transform',
                      }}
                      className="relative z-10 px-6 py-3.5 rounded-2xl bg-stone-800/90 hover:bg-stone-700 text-stone-300 font-medium border border-stone-600/50 select-none cursor-pointer touch-manipulation font-serif"
                    >
                      <span>NO 🙄</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-black/40 border border-white/5">
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold font-serif">Sawaal 2</span>
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
                    "Hamesha theek kaun hota hai?"
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => handleQ2Choice('you')}
                    className={`p-4 rounded-2xl border transition-all text-center flex flex-col items-center gap-2 cursor-pointer ${
                      q2Answer === 'you'
                        ? 'bg-[#C8102E]/30 border-[#D4AF37] shadow-lg text-white'
                        : 'bg-black/50 border-stone-700/60 hover:border-[#D4AF37]/60 text-stone-200'
                    }`}
                  >
                    <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                    <span className="text-base font-serif font-semibold">Me (Your Miann) ❤️</span>
                    <span className="text-[11px] text-stone-400 font-serif">Undeniable truth</span>
                  </button>

                  <button
                    onClick={() => handleQ2Choice('me')}
                    className={`p-4 rounded-2xl border transition-all text-center flex flex-col items-center gap-2 cursor-pointer ${
                      q2Answer === 'me'
                        ? 'bg-stone-800/60 border-red-500/50 text-stone-300'
                        : 'bg-black/50 border-stone-700/60 hover:border-stone-500 text-stone-200'
                    }`}
                  >
                    <Laugh className="w-5 h-5 text-stone-400" />
                    <span className="text-base font-serif font-semibold">You (Shehzadyyy)</span>
                    <span className="text-[11px] text-stone-400 font-serif">Very risky choice</span>
                  </button>
                </div>

                {q2Message && (
                  <div className={`p-3.5 rounded-xl text-xs sm:text-sm font-semibold font-serif ${
                    q2Answer === 'you' ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border border-rose-500/50 text-rose-300'
                  }`}>
                    {q2Message}
                  </div>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-5 py-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#C8102E]/20 border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-lg">
                  <Award className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">
                    Evaluation Mukammal: 100% Score! 💯
                  </h4>
                  <p className="text-sm sm:text-base text-rose-200 font-serif italic">
                    "Chhay saal ho gaye aur abhi tak ye nahi pata ke main hamesha theek hoti hoon! 😂❤️"
                  </p>
                </div>

                <div className="mt-3 p-4 rounded-2xl bg-black/40 border border-[#D4AF37]/30 text-left space-y-2 max-h-44 overflow-y-auto">
                  <span className="text-[10px] uppercase font-serif font-bold text-[#D4AF37] block tracking-wider">
                    Chhay Saal Ka Teasing Clause:
                  </span>
                  {ROMANTIC_DATA.funnyTeasing.map((joke) => (
                    <div key={joke.id} className="text-xs border-b border-white/5 pb-1.5 font-serif">
                      <span className="text-[#FF3155] font-semibold block">{joke.setup}:</span>
                      <span className="text-stone-300 italic">{joke.punchline}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
