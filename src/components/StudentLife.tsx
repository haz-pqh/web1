import React, { useState } from 'react';
import {
  Users,
  Bot,
  Shield,
  TrendingUp,
  Sun,
  Globe,
  Trophy,
  Coffee,
  Heart,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { STUDENT_CLUBS } from '../data/universityData';

export const StudentLife: React.FC = () => {
  const [joinedClubs, setJoinedClubs] = useState<string[]>([]);

  const toggleJoinClub = (id: string) => {
    setJoinedClubs((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  return (
    <section id="student-life-section" className="py-16 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-3">
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            <span>200+ Student Clubs & Campus Traditions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight">
            Vibrant Student Life & Campus Culture
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            At Apex Horizon University, learning extends far beyond the lecture hall. Join student-led venture capital funds, solar racing teams, or varsity athletic sports.
          </p>
        </div>

        {/* Featured Clubs Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            Top Student Organizations & Competition Guilds
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDENT_CLUBS.map((club) => {
              const isJoined = joinedClubs.includes(club.id);
              return (
                <div
                  key={club.id}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between hover:border-indigo-500/50 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="bg-indigo-600/20 text-indigo-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-indigo-500/30">
                        {club.category}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-indigo-400" />
                        {club.members} Members
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white">{club.name}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{club.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
                    <span className="text-[11px] text-slate-400 block">
                      Meetings: <strong className="text-slate-200">{club.meetingTime}</strong>
                    </span>

                    <button
                      onClick={() => toggleJoinClub(club.id)}
                      className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                        isJoined
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700'
                      }`}
                    >
                      {isJoined ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                          Joined Organization
                        </>
                      ) : (
                        'Request Membership'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Housing & Dining Feature Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
              RESIDENTIAL ECO-VILLAGE & DINING
            </span>
            <h3 className="text-2xl font-bold text-white font-serif">
              Modern Eco-Friendly Living & Farm-to-Table Dining
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              AHU guarantees 2-year housing across 8 state-of-the-art residence halls equipped with high-speed fiber Wi-Fi, study lounges, laundry facilities, and 100% organic dining menus.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs pt-2">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>24/7 Security & Keycard Access</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                <span>Vegan & Halal Dining Stations</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 h-56 rounded-2xl overflow-hidden border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80"
              alt="AHU Residential Village"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
