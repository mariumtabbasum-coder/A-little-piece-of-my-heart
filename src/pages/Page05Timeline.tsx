import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';

interface Page05TimelineProps {
  onContinue: () => void;
}

export const Page05Timeline: React.FC<Page05TimelineProps> = () => {
  const milestones = ROMANTIC_DATA.defaultMilestones;

  return (
    <section className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 flex flex-col items-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[750px] h-[750px] bg-[#C8102E]/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D] border border-[#FF3155]/25 text-xs text-rose-300 mb-2 shadow-lg font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#FF3155]" />
          <span>Chapter 05 · Hamara Chhay Saal Ka Safar</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-1">
          Chhay Saal Ka Saath ❤️
        </h2>
        <p className="font-handwriting text-2xl sm:text-4xl text-[#FF3155] glow-text-subtle">
          Pehli baat se shuru ho kar hamesha tak ka safar.
        </p>
        <p className="text-xs text-stone-400 mt-2 max-w-md mx-auto font-serif">
          Hamara har lamha sachai aur aitebaar se bana hai.
        </p>

        {/* 6-Year Anniversary Highlights Bar */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          {ROMANTIC_DATA.sixYearAnniversary.highlights.map((h, i) => (
            <div key={i} className="p-3.5 rounded-2xl bg-black/40 border border-[#D4AF37]/30 shadow-md">
              <span className="text-[10px] uppercase font-serif font-bold text-[#D4AF37] block tracking-wider">
                {h.label}
              </span>
              <p className="text-xs text-stone-300 mt-1 leading-snug font-serif">
                {h.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Container */}
      <div className="relative w-full max-w-4xl mx-auto">
        <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 bg-gradient-to-b from-[#D4AF37] via-[#FF3155] to-[#C8102E] rounded-full shadow-[0_0_15px_rgba(255,49,85,0.5)]" />

        {/* Milestones list */}
        <div className="space-y-8 sm:space-y-12">
          {milestones.map((milestone, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={milestone.id}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#17080C] border-2 border-[#D4AF37] shadow-[0_0_20px_rgba(255,49,85,0.7)] flex items-center justify-center z-10">
                  <Heart className="w-4 h-4 fill-[#FF3155] text-[#FF3155] animate-pulse" />
                </div>

                <div className="ml-14 sm:ml-0 sm:w-1/2 sm:px-8 w-[calc(100%-3.5rem)]">
                  <div className="group relative p-6 sm:p-7 rounded-3xl bg-[#17080C]/90 border border-[#FF3155]/25 hover:border-[#D4AF37]/70 shadow-2xl transition-all duration-300 hover:scale-[1.02] backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] bg-[#21080E] px-3.5 py-1 rounded-full border border-[#D4AF37]/30 shadow-xs font-serif">
                        {milestone.period}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-white group-hover:text-rose-100 transition-colors">
                      {milestone.title}
                    </h3>

                    <p className="text-sm text-stone-300 mt-2.5 leading-relaxed font-serif">
                      {milestone.description}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between text-xs text-rose-300 font-serif italic">
                      <span>"{milestone.highlight}"</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
