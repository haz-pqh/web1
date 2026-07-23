import React, { useState, useMemo } from 'react';
import {
  Search,
  BookOpen,
  Clock,
  DollarSign,
  TrendingUp,
  Award,
  ChevronRight,
  Bookmark,
  CheckCircle,
  X,
  Sparkles,
  Users,
  FileText
} from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data/universityData';
import { AcademicProgram, AcademicCategory, DegreeLevel } from '../types';

interface ProgramFinderProps {
  onOpenApplyModal: (programTitle?: string) => void;
  initialSearchQuery?: string;
}

export const ProgramFinder: React.FC<ProgramFinderProps> = ({
  onOpenApplyModal,
  initialSearchQuery = '',
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<AcademicCategory>('All');
  const [selectedLevel, setSelectedLevel] = useState<DegreeLevel | 'All'>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [activeModalProgram, setActiveModalProgram] = useState<AcademicProgram | null>(null);

  const categories: AcademicCategory[] = [
    'All',
    'Computing & AI',
    'Engineering & Tech',
    'Medicine & Bio',
    'Business & Finance',
    'Arts & Humanities',
    'Law & Policy',
  ];

  const degreeLevels: (DegreeLevel | 'All')[] = ['All', 'Undergraduate', "Master's", 'Ph.D.'];

  const filteredPrograms = useMemo(() => {
    return ACADEMIC_PROGRAMS.filter((program) => {
      const matchesSearch =
        program.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        program.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        program.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === 'All' || program.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || program.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchQuery, selectedCategory, selectedLevel]);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="academic-programs-section" className="py-16 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
            <span>Academic Rigor & World-Class Degrees</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight">
            Explore Degree Programs & Majors
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Discover undergraduate majors, graduate master's degrees, and Ph.D. research fellowships engineered for tomorrow's industry leaders.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mb-10 shadow-xl space-y-6">
          {/* Top Row: Search input + Degree Level Toggle */}
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-center">
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search degree title, topic, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Degree Level Pills */}
            <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 w-full lg:w-auto overflow-x-auto">
              <span className="text-xs text-slate-500 font-semibold px-2 hidden sm:inline">Level:</span>
              {degreeLevels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedLevel === lvl
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Row: Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap border ${
                  selectedCategory === cat
                    ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40 font-semibold'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center mb-6 text-xs text-slate-400">
          <span>
            Showing <strong className="text-white">{filteredPrograms.length}</strong> academic programs
          </span>
          {bookmarkedIds.length > 0 && (
            <span className="text-amber-400 font-semibold flex items-center gap-1">
              <Bookmark className="w-3.5 h-3.5 fill-amber-400" />
              {bookmarkedIds.length} Saved Programs
            </span>
          )}
        </div>

        {/* Program Cards Grid */}
        {filteredPrograms.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No degree programs found</h3>
            <p className="text-slate-400 text-xs mt-1">Try resetting your search filter or selecting another category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedLevel('All');
              }}
              className="mt-4 bg-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((program) => {
              const isBookmarked = bookmarkedIds.includes(program.id);
              return (
                <div
                  key={program.id}
                  onClick={() => setActiveModalProgram(program)}
                  className="bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-xl hover:shadow-indigo-500/10 cursor-pointer flex flex-col group"
                >
                  {/* Card Thumbnail Image */}
                  <div className="relative h-48 overflow-hidden bg-slate-950">
                    <img
                      src={program.imageUrl}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Level & Category Badge */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-slate-950/80 backdrop-blur-md text-indigo-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-slate-700">
                        {program.level}
                      </span>
                    </div>

                    {/* Bookmark Button */}
                    <button
                      onClick={(e) => toggleBookmark(program.id, e)}
                      className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-300 hover:text-amber-400 backdrop-blur-md transition-colors"
                      title="Bookmark program"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                      <span className="text-[11px] font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        {program.annualTuition === 0 ? 'Fully Funded Ph.D.' : `$${program.annualTuition.toLocaleString()}/yr Tuition`}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                        {program.title}
                      </h3>
                      <p className="text-slate-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                        {program.description}
                      </p>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{program.employmentRate} Placement</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                        <span>{program.startingSalary}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {program.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded-md border border-slate-800">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Card Footer Button */}
                    <div className="pt-2 flex items-center justify-between text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                      <span>View Program Details</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Program Detail Modal */}
      {activeModalProgram && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <button
              onClick={() => setActiveModalProgram(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-950 rounded-xl border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 mb-2">
              <span className="uppercase tracking-wider">{activeModalProgram.category}</span>
              <span>•</span>
              <span>{activeModalProgram.level}</span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-4">{activeModalProgram.title}</h2>

            <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
              <img
                src={activeModalProgram.imageUrl}
                alt={activeModalProgram.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {activeModalProgram.description}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Duration</span>
                <span className="text-sm font-bold text-white">{activeModalProgram.duration}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Credits</span>
                <span className="text-sm font-bold text-white">{activeModalProgram.credits} Units</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Career Placement</span>
                <span className="text-sm font-bold text-indigo-400">{activeModalProgram.employmentRate}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Avg Start Salary</span>
                <span className="text-sm font-bold text-amber-400">{activeModalProgram.startingSalary}</span>
              </div>
            </div>

            {/* Faculty & Featured Course */}
            <div className="space-y-3 mb-6 text-xs bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-start gap-2">
                <Users className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-300 block">Faculty Lead:</strong>
                  <span className="text-slate-400">{activeModalProgram.facultyLead}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <FileText className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-300 block">Featured Core Syllabus:</strong>
                  <span className="text-slate-400">{activeModalProgram.featuredCourse}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  const title = activeModalProgram.title;
                  setActiveModalProgram(null);
                  onOpenApplyModal(title);
                }}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl text-sm shadow-lg shadow-indigo-600/20 text-center"
              >
                Apply to this Program
              </button>
              <button
                onClick={() => {
                  alert(`Brochure & Syllabus PDF for "${activeModalProgram.title}" requested! Downloading sample catalog.`);
                }}
                className="bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 font-semibold px-5 py-3 rounded-xl text-sm"
              >
                Request Syllabus
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
