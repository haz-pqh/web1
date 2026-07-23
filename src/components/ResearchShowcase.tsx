import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  Globe,
  Award,
  ChevronRight,
  ExternalLink,
  FileText,
  Microscope,
  CheckCircle2
} from 'lucide-react';
import { RESEARCH_HIGHLIGHTS } from '../data/universityData';

export const ResearchShowcase: React.FC = () => {
  const [selectedHighlight, setSelectedHighlight] = useState(RESEARCH_HIGHLIGHTS[0]);

  return (
    <section id="research-section" className="py-16 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-3">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Pioneering Global Breakthroughs & Patents</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight">
            Research & Innovation Labs
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Backed by $420M+ in annual research grants, AHU faculty and undergraduate scholars drive world-changing discoveries in quantum hardware, synthetic bio-medicine, and clean energy.
          </p>
        </div>

        {/* Featured Research Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
              <Microscope className="w-4 h-4" />
              <span>{selectedHighlight.lab} • {selectedHighlight.date}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-serif leading-tight">
              {selectedHighlight.title}
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed">
              {selectedHighlight.summary}
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <div className="bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Principal Investigator</span>
                <span className="font-semibold text-white">{selectedHighlight.leadResearcher}</span>
              </div>

              <div className="bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Global Recognition</span>
                <span className="font-semibold text-indigo-400">{selectedHighlight.impactScore}</span>
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                onClick={() => alert(`Opening published research paper for "${selectedHighlight.title}"`)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4" />
                Read Published Paper
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-72 rounded-2xl overflow-hidden border border-slate-800">
            <img
              src={selectedHighlight.imageUrl}
              alt={selectedHighlight.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 bg-slate-950/80 px-3 py-1 rounded-lg text-[11px] font-bold text-white border border-slate-700">
              {selectedHighlight.category}
            </div>
          </div>
        </div>

        {/* Other Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESEARCH_HIGHLIGHTS.map((item) => {
            const isSelected = selectedHighlight.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedHighlight(item)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-600/10 border-indigo-500 text-white shadow-xl'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-400 block mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-bold text-white text-base mb-2">{item.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{item.summary}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex justify-between items-center">
                  <span>{item.leadResearcher}</span>
                  <ChevronRight className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
