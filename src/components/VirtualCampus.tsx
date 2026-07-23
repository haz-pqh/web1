import React, { useState } from 'react';
import {
  MapPin,
  Compass,
  Clock,
  CheckCircle2,
  Maximize2,
  Sparkles,
  Layers,
  ArrowRight,
  Info,
  Navigation
} from 'lucide-react';
import { CAMPUS_HOTSPOTS } from '../data/universityData';
import { CampusHotspot } from '../types';

export const VirtualCampus: React.FC = () => {
  const [selectedHotspot, setSelectedHotspot] = useState<CampusHotspot>(CAMPUS_HOTSPOTS[0]);
  const [viewMode, setViewMode] = useState<'map' | 'photo360'>('map');

  return (
    <section id="virtual-campus-section" className="py-16 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-3">
            <Compass className="w-3.5 h-3.5 text-indigo-400" />
            <span>450-Acre State-of-the-Art Innovation Campus</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight">
            Interactive 3D Virtual Tour
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Click on any landmark below to explore our quantum computing labs, eco-residences, athletic arenas, and digital libraries.
          </p>
        </div>

        {/* View Mode Toggle Bar */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-slate-800 flex gap-2">
            <button
              onClick={() => setViewMode('map')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                viewMode === 'map'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" />
              Interactive Campus Blueprint
            </button>
            <button
              onClick={() => setViewMode('photo360')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                viewMode === 'photo360'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Maximize2 className="w-4 h-4" />
              360° Photorealistic View
            </button>
          </div>
        </div>

        {/* Interactive Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Canvas (Blueprint Map or 360 View) */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-2xl overflow-hidden relative min-h-[480px]">
            {viewMode === 'map' ? (
              /* Map Canvas View */
              <div className="relative w-full h-[480px] sm:h-[540px] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 select-none">
                {/* Vector Ground Campus Map Background */}
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1600&q=80"
                  alt="Apex Horizon Campus Blueprint"
                  className="w-full h-full object-cover filter brightness-[0.4] contrast-125 saturate-50"
                />

                {/* Grid Overlay Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />

                {/* Hotspot Markers */}
                {CAMPUS_HOTSPOTS.map((hotspot) => {
                  const isSelected = selectedHotspot.id === hotspot.id;
                  return (
                    <div
                      key={hotspot.id}
                      style={{
                        left: `${hotspot.coordinates.x}%`,
                        top: `${hotspot.coordinates.y}%`,
                      }}
                      onClick={() => setSelectedHotspot(hotspot)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                    >
                      {/* Pulse ring for selected hotspot */}
                      {isSelected && (
                        <div className="absolute -inset-3 rounded-full bg-indigo-500/30 animate-ping" />
                      )}

                      <div
                        className={`relative px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-2xl transition-all ${
                          isSelected
                            ? 'bg-indigo-600 text-white scale-110 border-2 border-white'
                            : 'bg-slate-950/90 text-slate-200 border border-slate-700 hover:scale-105 hover:bg-slate-900'
                        }`}
                      >
                        <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-300' : 'text-indigo-400'}`} />
                        <span className="hidden sm:inline">{hotspot.name}</span>
                      </div>
                    </div>
                  );
                })}

                {/* Canvas Compass Legend */}
                <div className="absolute bottom-4 left-4 bg-slate-950/90 border border-slate-800 p-3 rounded-xl text-[11px] text-slate-400 backdrop-blur-md flex items-center gap-3">
                  <Navigation className="w-4 h-4 text-indigo-400 rotate-45" />
                  <div>
                    <span className="font-bold text-white block">Apex Horizon Central Quad</span>
                    <span>North Coordinates: 37.7749° N, 122.4194° W</span>
                  </div>
                </div>
              </div>
            ) : (
              /* 360 Photo Showcase Mode */
              <div className="relative w-full h-[480px] sm:h-[540px] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 group">
                <img
                  src={selectedHotspot.imageUrl}
                  alt={selectedHotspot.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-xl text-xs text-indigo-300 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>360° Panorama Studio Preview</span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 bg-slate-950/90 border border-slate-800 p-5 rounded-2xl backdrop-blur-md">
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                    {selectedHotspot.category}
                  </span>
                  <h3 className="text-xl font-bold text-white">{selectedHotspot.name}</h3>
                  <p className="text-xs text-slate-300 mt-1">{selectedHotspot.fullDetails}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Hotspot Details Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            {/* Hotspots Quick Selector List */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-xl">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">
                Campus Locations ({CAMPUS_HOTSPOTS.length})
              </h3>
              <div className="space-y-1.5">
                {CAMPUS_HOTSPOTS.map((hotspot) => {
                  const isSelected = selectedHotspot.id === hotspot.id;
                  return (
                    <button
                      key={hotspot.id}
                      onClick={() => setSelectedHotspot(hotspot)}
                      className={`w-full text-left p-3 rounded-2xl text-xs font-medium transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                          : 'bg-slate-950/50 text-slate-300 border border-slate-800/80 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <MapPin className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                        <span>{hotspot.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
                        {hotspot.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Hotspot Detailed Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                    {selectedHotspot.category} Facility
                  </span>
                  <h3 className="text-lg font-bold text-white leading-tight mt-0.5">
                    {selectedHotspot.name}
                  </h3>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  {selectedHotspot.status}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedHotspot.description}
              </p>

              {/* Key Features list */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Facility Highlights:
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {selectedHotspot.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats pill */}
              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-xs text-amber-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{selectedHotspot.stats}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
