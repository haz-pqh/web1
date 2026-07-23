import React, { useState } from 'react';
import {
  GraduationCap,
  Search,
  Menu,
  X,
  Bot,
  Compass,
  BookOpen,
  Calculator,
  Calendar,
  Sparkles,
  ChevronRight,
  User,
  ExternalLink
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenApplyModal: () => void;
  onToggleChat: () => void;
  isChatOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenApplyModal,
  onToggleChat,
  isChatOpen,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPortalModal, setShowPortalModal] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'academics', label: 'Programs & Majors', icon: BookOpen },
    { id: 'campus', label: 'Virtual Campus', icon: Compass },
    { id: 'calculator', label: 'Tuition & Aid', icon: Calculator },
    { id: 'research', label: 'Research', icon: Sparkles },
    { id: 'events', label: 'Events & News', icon: Calendar },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Banner Announcement Ticker */}
      <div id="top-announcement-banner" className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-indigo-600/30 text-indigo-400 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border border-indigo-500/30">
              Fall 2026 Admissions Open
            </span>
            <span className="truncate hidden md:inline text-slate-300">
              Early Action Deadline: November 1st • Free Application Fee Waiver Available for Qualified Applicants
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <button
              onClick={() => setShowPortalModal(true)}
              className="hover:text-white transition flex items-center gap-1 font-medium"
            >
              <User className="w-3.5 h-3.5" />
              Student Portal
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={onToggleChat}
              className="hover:text-indigo-400 transition flex items-center gap-1 font-medium text-indigo-300"
            >
              <Bot className="w-3.5 h-3.5 text-indigo-400" />
              Ask AI Counselor
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar Header */}
      <header id="main-header" className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* University Crest & Brand Logo */}
            <div
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-amber-400 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-indigo-400 group-hover:text-amber-400 transition-colors" />
                </div>
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white font-serif block leading-none">
                  APEX HORIZON
                </span>
                <span className="text-[10px] tracking-[0.25em] text-indigo-400 uppercase font-semibold block mt-1">
                  University • Est. 1894
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav id="desktop-navigation" className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button
                id="header-ai-advisor-btn"
                onClick={onToggleChat}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
                  isChatOpen
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900 text-slate-200 border-slate-700/80 hover:border-indigo-500/50 hover:bg-slate-800'
                }`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                <Bot className="w-4 h-4 text-indigo-400" />
                AI Counselor
              </button>

              <button
                id="header-apply-btn"
                onClick={onOpenApplyModal}
                className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/40 transition-all flex items-center gap-1.5 active:scale-95"
              >
                Apply Now
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                id="mobile-chat-toggle"
                onClick={onToggleChat}
                className="p-2.5 text-indigo-400 bg-slate-900 rounded-xl border border-slate-800"
              >
                <Bot className="w-5 h-5" />
              </button>

              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 text-slate-300 hover:text-white bg-slate-900 rounded-xl border border-slate-800"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-navigation-drawer" className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`p-3 rounded-xl text-xs font-medium text-left flex items-center gap-2.5 ${
                      isActive
                        ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                        : 'bg-slate-900/80 text-slate-300 border border-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-indigo-400" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApplyModal();
                }}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold text-sm shadow-md flex items-center justify-center gap-2"
              >
                Start Application 2026
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowPortalModal(true);
                }}
                className="w-full bg-slate-900 text-slate-300 border border-slate-800 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5"
              >
                Student & Faculty Portal Login
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Student Portal Modal Simulation */}
      {showPortalModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowPortalModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                <User className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">AHU Canvas Portal</h3>
                <p className="text-xs text-slate-400">Single Sign-On for Students & Faculty</p>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setShowPortalModal(false); alert('Portal demo: Logging in with demo credentials.'); }} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">University ID or Email</label>
                <input
                  type="text"
                  placeholder="student@apexhorizon.edu"
                  defaultValue="alex.mercer@apexhorizon.edu"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  defaultValue="password123"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-between items-center text-xs">
                <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded bg-slate-950 border-slate-800 text-indigo-600" />
                  Remember me
                </label>
                <a href="#forgot" className="text-indigo-400 hover:underline">Forgot password?</a>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl text-sm shadow-lg shadow-indigo-600/20 transition-all"
              >
                Sign In to Portal
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-slate-800 text-center text-xs text-slate-500">
              Need assistance? Contact IT Helpdesk at <span className="text-indigo-400">support@apexhorizon.edu</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
