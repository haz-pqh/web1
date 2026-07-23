import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  ArrowRight,
  Play,
  CheckCircle2,
  Award,
  Users,
  TrendingUp,
  Zap,
  Globe,
  MapPin,
  Bot
} from 'lucide-react';
import { UNIVERSITY_STATS } from '../data/universityData';

interface HeroProps {
  onNavigate: (tab: string) => void;
  onOpenApplyModal: () => void;
  onToggleChat: () => void;
  onSearchProgram: (query: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigate,
  onOpenApplyModal,
  onToggleChat,
  onSearchProgram,
}) => {
  const [heroSearchInput, setHeroSearchInput] = useState('');
  const [showVideoModal, setShowVideoModal] = useState(false);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearchInput.trim()) {
      onSearchProgram(heroSearchInput);
      onNavigate('academics');
    }
  };

  return (
    <section id="hero-section" className="relative min-h-[88vh] bg-slate-950 flex flex-col justify-center overflow-hidden pt-8 pb-16">
      {/* Background Campus Image with Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=2000&q=80"
          alt="Apex Horizon University Campus"
          className="w-full h-full object-cover object-center opacity-35 scale-105 filter brightness-90 animate-pulse-subtle"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950/60 to-slate-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Top Highlight Pill */}
        <div className="flex justify-center md:justify-start mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Ranked #4 National University for Technological Innovation & AI Research</span>
          </div>
        </div>

        {/* Main Grid: Headline & Interactive Video Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-serif">
              Architects of Tomorrow.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-sky-300 to-amber-300">
                Discover Your Future.
              </span>
            </h1>

            <p className="text-slate-300 text-lg sm:text-xl font-normal leading-relaxed max-w-2xl">
              Apex Horizon University fuses world-class academic rigors with cutting-edge laboratories in Artificial Intelligence, Quantum Systems, BioMedicine, and Global Leadership.
            </p>

            {/* Quick Major Search Input */}
            <form onSubmit={handleHeroSearchSubmit} className="max-w-xl pt-2">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-indigo-400" />
                <input
                  type="text"
                  placeholder="Search 120+ majors, e.g. 'Computer Science', 'Quantum', 'BioMed'..."
                  value={heroSearchInput}
                  onChange={(e) => setHeroSearchInput(e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-700/80 rounded-2xl pl-12 pr-32 py-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 shadow-xl backdrop-blur-lg"
                />
                <button
                  type="submit"
                  className="absolute right-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-1"
                >
                  Find Program
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <button
                onClick={onOpenApplyModal}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-7 py-3.5 rounded-2xl text-base shadow-xl shadow-indigo-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                Start Application 2026
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate('campus')}
                className="bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold px-6 py-3.5 rounded-2xl text-sm shadow-lg transition-all flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-amber-400" />
                3D Virtual Campus
              </button>

              <button
                onClick={onToggleChat}
                className="bg-slate-900/90 hover:bg-indigo-950/60 text-indigo-300 border border-indigo-500/40 font-semibold px-5 py-3.5 rounded-2xl text-sm shadow-lg transition-all flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-indigo-400" />
                Ask AI Advisor
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Campus Highlight Video Box */}
          <div className="lg:col-span-5">
            <div className="relative group bg-slate-900/80 border border-slate-800 rounded-3xl p-3 shadow-2xl backdrop-blur-md">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80"
                  alt="Science & AI Innovation Hub"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Play Video Trigger Overlay */}
                <button
                  onClick={() => setShowVideoModal(true)}
                  className="absolute inset-0 flex flex-col items-center justify-center group-hover:scale-105 transition-transform cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-2xl shadow-indigo-500/50 border border-white/20 group-hover:bg-amber-500 transition-colors">
                    <Play className="w-7 h-7 text-white fill-white ml-1" />
                  </div>
                  <span className="mt-3 text-xs font-bold text-white uppercase tracking-widest bg-slate-950/80 px-3 py-1 rounded-full border border-slate-700">
                    Watch Campus Life Reel (2:15)
                  </span>
                </button>

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-amber-400 tracking-wider">FEATURED FACILITY</span>
                    <h3 className="text-base font-bold text-white">Science & AI Innovation Hub</h3>
                  </div>
                  <span className="bg-indigo-600/80 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg backdrop-blur-md">
                    256-Qubit Lab
                  </span>
                </div>
              </div>

              {/* Quick Feature Chips */}
              <div className="grid grid-cols-2 gap-2 mt-3 pt-2 px-1">
                <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                  <span>100% Internship Guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>$82M+ Merit Scholarships</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Bar */}
        <div className="mt-16 pt-10 border-t border-slate-800/80">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {UNIVERSITY_STATS.map((stat, idx) => (
              <div key={idx} className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl text-center hover:border-indigo-500/40 transition-colors">
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-serif text-indigo-400">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal Reel Simulation */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-4 relative shadow-2xl">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-950/80 text-slate-300 hover:text-white rounded-xl border border-slate-700"
            >
              Close ✕
            </button>

            <div className="relative pt-[56.25%] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
              <iframe
                className="absolute inset-0 w-full h-full rounded-2xl"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Apex Horizon University Tour Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-4 flex justify-between items-center text-xs text-slate-400">
              <span className="font-semibold text-white">Apex Horizon University • Official Campus Documentary</span>
              <span>4K High-Definition Interactive Reel</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
