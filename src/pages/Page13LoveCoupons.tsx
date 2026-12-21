import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { Ticket, Sparkles, CheckCircle2, RotateCcw, Heart, ArrowRight } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface Page13LoveCouponsProps {
  onContinue: () => void;
}

const STORAGE_KEY = 'miann_redeemed_coupons_v2';

export const Page13LoveCoupons: React.FC<Page13LoveCouponsProps> = ({ onContinue }) => {
  const { loveCoupons } = ROMANTIC_DATA;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [redeemedMap, setRedeemedMap] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.coupon-fade-in',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleRedeem = (couponId: string) => {
    romanticAudio.playChime();
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const updated = {
      ...redeemedMap,
      [couponId]: today,
    };
    setRedeemedMap(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#FF3155', '#FFFFFF'],
    });
  };

  const handleUnredeem = (couponId: string) => {
    romanticAudio.playCardFlip();
    const updated = { ...redeemedMap };
    delete updated[couponId];
    setRedeemedMap(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const redeemedCount = Object.keys(redeemedMap).length;

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] pt-24 sm:pt-28 pb-32 px-4 sm:px-6 flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-radial from-[#C8102E]/15 via-[#21080E]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="text-center mb-12">
          <div className="coupon-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17080C] border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Ticket className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="tracking-widest uppercase">Chapter 12 · Golden Vouchers</span>
          </div>

          <h2 className="coupon-fade-in text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
            Tumhare Khaas Love Coupons ♡
          </h2>
          <p className="coupon-fade-in text-sm sm:text-base text-rose-200/80 max-w-xl mx-auto font-serif">
            Miann g ke liye chhay golden vouchers. Valid forever, jab chaho redeem karo!
          </p>

          <div className="coupon-fade-in inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-black/40 border border-white/10 text-xs text-stone-300 font-serif">
            <span>Coupons used: <strong className="text-[#D4AF37]">{redeemedCount} of {loveCoupons.length}</strong></span>
          </div>
        </div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {loveCoupons.map((coupon) => {
            const isRedeemed = Boolean(redeemedMap[coupon.id]);
            const redeemedDate = redeemedMap[coupon.id];

            return (
              <div
                key={coupon.id}
                className="coupon-fade-in group relative rounded-[24px] bg-[#17080C] border-2 border-[#D4AF37]/35 shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_12px_40px_rgba(200,16,46,0.3)] transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#090607] border-r-2 border-[#D4AF37]/40" />
                <div className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#090607] border-l-2 border-[#D4AF37]/40" />

                <div className="p-6 pb-4 border-b border-dashed border-[#D4AF37]/30">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono tracking-widest text-[#D4AF37] uppercase">
                      {coupon.code}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full border font-serif ${
                        isRedeemed
                          ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                          : 'bg-[#21080E] border-[#FF3155]/40 text-[#FF3155]'
                      }`}
                    >
                      {isRedeemed ? 'Used' : 'Always Valid'}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-rose-200 transition-colors">
                    {coupon.title}
                  </h3>
                </div>

                <div className="p-6 pt-4 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-stone-300/90 font-serif leading-relaxed">
                    {coupon.description}
                  </p>

                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center gap-2 text-xs text-[#D4AF37] font-serif">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-medium italic">{coupon.perk}</span>
                  </div>

                  <div className="pt-2">
                    {isRedeemed ? (
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium font-serif">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Used: {redeemedDate}</span>
                        </div>
                        <button
                          onClick={() => handleUnredeem(coupon.id)}
                          className="text-[11px] text-stone-400 hover:text-white flex items-center gap-1 hover:underline cursor-pointer font-serif"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleRedeem(coupon.id)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C8102E] to-[#FF3155] hover:opacity-90 active:scale-95 text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer font-serif"
                      >
                        <Heart className="w-3.5 h-3.5 fill-white" />
                        <span>Use Coupon ♡</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="px-6 py-2.5 bg-black/60 border-t border-white/5 flex items-center justify-between text-[10px] text-stone-400 font-serif">
                  <span>FOR: SHEHZADYYY</span>
                  <span>AUTHORIZED BY: MIANN ♡</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onContinue}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-stone-950 font-serif font-bold text-sm sm:text-base hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer"
          >
            <span>Go to Bucket List</span>
            <ArrowRight className="w-4 h-4 text-stone-950" />
          </button>
        </div>
      </div>
    </section>
  );
};
