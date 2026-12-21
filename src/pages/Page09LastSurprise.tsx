import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, ArrowRight, Edit3, X, Check, MapPin, Calendar, Flame } from 'lucide-react';
import { ROMANTIC_DATA } from '../data/romanticContent';
import { romanticAudio } from '../utils/romanticAudio';
import confetti from 'canvas-confetti';

interface Page09LastSurpriseProps {
  onContinue: () => void;
}

export const Page09LastSurprise: React.FC<Page09LastSurpriseProps> = ({ onContinue }) => {
  const [isExpanding, setIsExpanding] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Proposal details editable in localStorage
  const [proposalData, setProposalData] = useState(() => {
    const saved = localStorage.getItem('miann_proposal_data_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return ROMANTIC_DATA.proposalScene;
      }
    }
    return ROMANTIC_DATA.proposalScene;
  });

  const [editForm, setEditForm] = useState(proposalData);

  useEffect(() => {
    localStorage.setItem('miann_proposal_data_v2', JSON.stringify(proposalData));
  }, [proposalData]);

  const handleSaveProposal = () => {
    setProposalData(editForm);
    setIsEditModalOpen(false);
    romanticAudio.playChime();
  };

  const handleTriggerFinal = () => {
    setIsExpanding(true);
    romanticAudio.playWaxSealCrack();
    romanticAudio.playChime();

    // Rose petals & glowing red hearts explosion
    confetti({
      particleCount: 170,
      spread: 110,
      origin: { y: 0.5 },
      colors: ['#FF3155', '#C8102E', '#FCE8E9', '#FFFFFF', '#D4AF37'],
    });

    // Secondary petal bursts
    setTimeout(() => {
      confetti({
        particleCount: 95,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#FF3155', '#C8102E', '#D4AF37'],
      });
      confetti({
        particleCount: 95,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#FF3155', '#C8102E', '#D4AF37'],
      });
    }, 450);

    setTimeout(() => {
      onContinue();
    }, 1300);
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-32 flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-[#C8102E]/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 max-w-2xl mx-auto mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A080D] border border-[#FF3155]/25 text-xs text-rose-300 mb-3 shadow-lg font-serif">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          <span>Chapter 08 · Ek Khaas Baat</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
          {ROMANTIC_DATA.lastSurprise.heading}
        </h2>
        <p className="text-base sm:text-lg font-serif italic text-rose-100 max-w-xl mx-auto leading-relaxed">
          "{ROMANTIC_DATA.lastSurprise.message}"
        </p>
      </div>

      {/* Romantic Proposal-Inspired Card (with Editable Details) */}
      <div className="relative z-10 w-full max-w-3xl mb-8">
        <div className="relative p-6 sm:p-10 rounded-3xl bg-[#17080C]/90 border-2 border-[#D4AF37]/50 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl text-left">
          {/* Top Badge & Edit Action */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <span className="text-xs font-serif font-bold uppercase tracking-widest text-[#D4AF37] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              {proposalData.badge}
            </span>
            <button
              onClick={() => {
                setEditForm(proposalData);
                setIsEditModalOpen(true);
              }}
              className="text-stone-400 hover:text-[#D4AF37] text-xs flex items-center gap-1 transition-colors cursor-pointer"
              title="Personalize proposal vows and details"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Personalize Vow</span>
            </button>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3 text-center sm:text-left">
            {proposalData.title}
          </h3>

          <p className="text-sm sm:text-base text-stone-200 font-serif leading-relaxed mb-4">
            {proposalData.leadVow}
          </p>

          {/* The Golden Proposal Question Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#21080E] via-[#17080C] to-[#21080E] border border-[#D4AF37] my-4 shadow-inner text-center">
            <p className="font-handwriting text-2xl sm:text-3xl text-rose-100 glow-text-subtle leading-relaxed">
              "{proposalData.theQuestion}"
            </p>
          </div>

          {/* Proposal Symbolism and Custom Notes */}
          <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF3155]" />
              <span>{proposalData.editableLocation}</span>
              <span aria-hidden="true">·</span>
              <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{proposalData.editableSeason}</span>
            </div>
            <span className="text-rose-200 font-serif italic text-center sm:text-right">
              {proposalData.ringSymbolism}
            </span>
          </div>
        </div>
      </div>

      {/* Animated 3D Multifaceted Red Crystal Heart */}
      <div className="relative z-10 my-4">
        <div
          onClick={handleTriggerFinal}
          className={`relative cursor-pointer transition-all duration-1000 ${
            isExpanding ? 'scale-[2.4] opacity-80' : 'hover:scale-110 active:scale-95 animate-heart-beat'
          }`}
          role="button"
          tabIndex={0}
          aria-label="Click to open the final surprise"
        >
          {/* Heart Outer Halo Glow */}
          <div className="absolute -inset-6 bg-gradient-to-tr from-[#D4AF37]/30 via-[#FF3155]/70 to-[#C8102E]/50 rounded-full opacity-70 blur-3xl" />

          {/* 3D Crystal Heart SVG with faceted reflections */}
          <div className="relative w-36 h-36 sm:w-48 sm:h-48 filter drop-shadow-[0_0_40px_rgba(255,49,85,0.85)]">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <linearGradient id="crystalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFA6B9" />
                  <stop offset="30%" stopColor="#FF3155" />
                  <stop offset="70%" stopColor="#C8102E" />
                  <stop offset="100%" stopColor="#4A050F" />
                </linearGradient>
                <linearGradient id="facetHighlight" x1="0%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Main Heart Body */}
              <path
                d="M50 88.9L16.7 55.6C7.2 46.1 7.2 30.7 16.7 21.2s24.9-9.5 33.3 0c8.5-9.5 23.8-9.5 33.3 0s9.5 24.9 0 34.4L50 88.9z"
                fill="url(#crystalGrad)"
                stroke="#D4AF37"
                strokeWidth="1.2"
                strokeOpacity="0.5"
              />

              {/* Faceted geometric lines */}
              <polygon points="50,22 35,42 50,55 65,42" fill="url(#facetHighlight)" />
              <polygon points="50,55 35,42 50,88" fill="rgba(0,0,0,0.15)" />
              <polygon points="50,55 65,42 50,88" fill="rgba(255,255,255,0.12)" />

              <line x1="50" y1="22" x2="50" y2="88" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.6" />
              <line x1="16.7" y1="21.2" x2="50" y2="55" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.3" />
              <line x1="83.3" y1="21.2" x2="50" y2="55" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.3" />
            </svg>
          </div>
        </div>

        <p className="text-xs text-rose-300/80 mt-4 tracking-wider uppercase font-semibold">
          {isExpanding ? 'Revealing our forever...' : 'Tap the crystal heart to seal our promise ♡'}
        </p>
      </div>

      {/* Button: "One Last Thing..." */}
      <div className="relative z-10 mt-4">
        <button
          onClick={handleTriggerFinal}
          disabled={isExpanding}
          className="group inline-flex items-center gap-3 px-8 sm:px-12 py-4 rounded-2xl bg-gradient-to-r from-[#C8102E] via-[#FF3155] to-[#C8102E] text-white font-semibold text-base sm:text-lg shadow-[0_0_35px_rgba(255,49,85,0.45)] hover:shadow-[0_0_55px_rgba(255,49,85,0.7)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>{ROMANTIC_DATA.lastSurprise.cta}</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Edit Proposal Details Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#17080C] border-2 border-[#D4AF37]/50 rounded-3xl p-6 sm:p-8 shadow-2xl text-left">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-full bg-black/40 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h4 className="text-2xl font-serif font-bold text-white mb-4">
              Personalize Proposal Vow
            </h4>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-300 font-medium mb-1">Proposal Lead Vow</label>
                <textarea
                  rows={3}
                  value={editForm.leadVow}
                  onChange={e => setEditForm({ ...editForm, leadVow: e.target.value })}
                  className="w-full bg-black/50 border border-stone-700 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">The Proposal Question</label>
                <input
                  type="text"
                  value={editForm.theQuestion}
                  onChange={e => setEditForm({ ...editForm, theQuestion: e.target.value })}
                  className="w-full bg-black/50 border border-stone-700 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Special Location</label>
                  <input
                    type="text"
                    value={editForm.editableLocation}
                    onChange={e => setEditForm({ ...editForm, editableLocation: e.target.value })}
                    className="w-full bg-black/50 border border-stone-700 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Time / Setting</label>
                  <input
                    type="text"
                    value={editForm.editableSeason}
                    onChange={e => setEditForm({ ...editForm, editableSeason: e.target.value })}
                    className="w-full bg-black/50 border border-stone-700 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Promise / Ring Symbolism Note</label>
                <input
                  type="text"
                  value={editForm.ringSymbolism}
                  onChange={e => setEditForm({ ...editForm, ringSymbolism: e.target.value })}
                  className="w-full bg-black/50 border border-stone-700 rounded-xl px-3 py-2 text-white outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 text-xs text-stone-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProposal}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-[#C8102E] to-[#FF3155] rounded-xl shadow hover:opacity-95 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
