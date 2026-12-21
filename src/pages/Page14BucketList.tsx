import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { CheckSquare, Square, Compass, Heart, ArrowRight, MapPin } from 'lucide-react';
import { ROMANTIC_DATA, BucketCategory } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';

interface Page14BucketListProps {
  onContinue: () => void;
}

const STORAGE_KEY = 'miann_bucket_list_v3';

export const Page14BucketList: React.FC<Page14BucketListProps> = ({ onContinue }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [categories, setCategories] = useState<BucketCategory[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : ROMANTIC_DATA.bucketList;
    } catch {
      return ROMANTIC_DATA.bucketList;
    }
  });

  const [activeCategoryId, setActiveCategoryId] = useState<string>(categories[0]?.id || 'bkt-places');

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bucket-fade-in',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const saveCategories = (updated: BucketCategory[]) => {
    setCategories(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleToggleItem = (catId: string, itemId: string) => {
    romanticAudio.playCardFlip();
    const updated = categories.map((cat) => {
      if (cat.id !== catId) return cat;
      return {
        ...cat,
        items: cat.items.map((item) => {
          if (item.id !== itemId) return item;
          const nextCompleted = !item.completed;
          if (nextCompleted) {
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.6 },
              colors: ['#D4AF37', '#FF3155', '#FFFFFF'],
            });
          }
          return { ...item, completed: nextCompleted };
        }),
      };
    });
    saveCategories(updated);
  };

  const allItems = categories.flatMap((c) => c.items);
  const completedCount = allItems.filter((i) => i.completed).length;
  const activeCategory = categories.find((c) => c.id === activeCategoryId) || categories[0];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] pt-24 sm:pt-28 pb-32 px-4 sm:px-6 flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-radial from-[#C8102E]/15 via-[#21080E]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full mx-auto">
        {/* Header in Roman Urdu */}
        <div className="text-center mb-10">
          <div className="bucket-fade-in inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#17080C] border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="tracking-widest uppercase">Chapter 13 · Hamara Mustaqbil</span>
          </div>

          <h2 className="bucket-fade-in text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
            Hamare Adhoore Khwab Aur Khoobsurat Iraday ♡
          </h2>
          <p className="bucket-fade-in text-sm sm:text-base text-rose-200/80 max-w-xl mx-auto font-serif">
            Abhi toh zindagi ke bohat se khoobsurat safar tumhare saath tay karne hain. ❤️
          </p>

          <div className="bucket-fade-in inline-flex items-center gap-3 mt-4 px-4 py-1.5 rounded-full bg-black/50 border border-white/10 text-xs text-stone-300 font-serif">
            <Heart className="w-3.5 h-3.5 text-[#FF3155] fill-[#FF3155]" />
            <span>Hamare Kitne Khwab Poore Hue? <strong className="text-[#D4AF37]">{completedCount} of {allItems.length} ❤️</strong></span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="bucket-fade-in flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-8">
          {categories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            const catCompleted = cat.items.filter((i) => i.completed).length;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  romanticAudio.playCardFlip();
                  setActiveCategoryId(cat.id);
                }}
                className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-serif font-semibold transition-all cursor-pointer flex items-center gap-2 border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#C8102E] to-[#FF3155] text-white border-[#FF3155] shadow-[0_0_20px_rgba(255,49,85,0.35)]'
                    : 'bg-[#17080C]/80 text-stone-300 hover:text-white border-stone-800 hover:border-stone-700'
                }`}
              >
                <span>{cat.title}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-black/30 text-white' : 'bg-stone-800 text-stone-400'}`}>
                  {catCompleted}/{cat.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scrapbook Sheet Card */}
        <div className="bucket-fade-in relative rounded-[28px] bg-gradient-to-b from-[#17080C] to-[#100508] border-2 border-[#D4AF37]/35 shadow-[0_15px_45px_rgba(0,0,0,0.7)] p-6 sm:p-10 overflow-hidden">
          <div className="absolute top-0 left-6 w-16 h-4 bg-amber-200/20 rotate-[-5deg] rounded-sm pointer-events-none" />
          <div className="absolute top-0 right-6 w-16 h-4 bg-amber-200/20 rotate-[5deg] rounded-sm pointer-events-none" />

          {/* Active Category Header */}
          <div className="border-b border-white/10 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#FF3155]" />
                <span>{activeCategory.title}</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 mt-0.5 font-serif">
                {activeCategory.description}
              </p>
            </div>
            <span className="text-xs font-serif text-[#D4AF37] italic">
              Har us khwab par click karo jo hum mil kar poora kar chuke hain.
            </span>
          </div>

          {/* Items Checklist */}
          <div className="space-y-3.5">
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                onClick={() => handleToggleItem(activeCategory.id, item.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 group select-none ${
                  item.completed
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-stone-300'
                    : 'bg-black/40 hover:bg-black/60 border-white/10 hover:border-[#D4AF37]/50 text-white'
                }`}
              >
                <div className="pt-0.5 text-stone-400 group-hover:text-[#FF3155] transition-colors">
                  {item.completed ? (
                    <CheckSquare className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <Square className="w-5 h-5" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm sm:text-base font-serif transition-all ${
                      item.completed
                        ? 'line-through text-stone-500 italic'
                        : 'text-stone-100 group-hover:text-rose-100'
                    }`}
                  >
                    {item.text}
                  </p>
                </div>

                {item.completed && (
                  <span className="text-[11px] font-serif font-semibold text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full shrink-0 border border-emerald-500/30">
                    Poora Hua ♡
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section Navigation Continue */}
        <div className="mt-10 text-center">
          <button
            onClick={onContinue}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-stone-950 font-serif font-bold text-sm sm:text-base hover:scale-105 active:scale-95 transition-all shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer"
          >
            <span>Go to Heart Message</span>
            <ArrowRight className="w-4 h-4 text-stone-950" />
          </button>
        </div>
      </div>
    </section>
  );
};
