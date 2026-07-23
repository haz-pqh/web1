import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  Share2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CAMPUS_EVENTS } from '../data/universityData';

export const EventsNews: React.FC = () => {
  const [rsvpedEvents, setRsvpedEvents] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const toggleRsvp = (id: string) => {
    setRsvpedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredEvents = CAMPUS_EVENTS.filter((evt) =>
    selectedCategory === 'All' ? true : evt.category === selectedCategory
  );

  return (
    <section id="events-section" className="py-16 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-3">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>Campus Keynote Conferences & Academic Symposia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight">
            Upcoming Events & University News
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Stay connected with world-class guest lectures, hackathons, NCAA athletic games, and fall admissions preview sessions.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {['All', 'Conference', 'Hackathon', 'Sports', 'Admissions'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredEvents.map((event) => {
            const isRsvped = rsvpedEvents.includes(event.id);
            return (
              <div
                key={event.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col sm:flex-row hover:border-indigo-500/50 transition-all"
              >
                {/* Image */}
                <div className="sm:w-2/5 relative h-52 sm:h-auto bg-slate-950">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-indigo-300 border border-slate-700">
                    {event.date}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:w-3/5 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">
                      {event.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 leading-snug">{event.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2">{event.description}</p>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between items-center border-t border-slate-800">
                    <span className="text-[11px] text-slate-500">
                      {event.attendeesCount.toLocaleString()} Registered
                    </span>

                    <button
                      onClick={() => toggleRsvp(event.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                        isRsvped
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                      }`}
                    >
                      {isRsvped ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          RSVP Confirmed
                        </>
                      ) : (
                        'RSVP Event'
                      )}
                    </button>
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
