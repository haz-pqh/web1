import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Globe,
  ArrowRight,
  Shield,
  Heart
} from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenApplyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenApplyModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer id="main-footer" className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-lg text-white font-serif tracking-tight">
                APEX HORIZON UNIVERSITY
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Apex Horizon University is a premier research institution dedicated to pioneering discoveries in Artificial Intelligence, Quantum Information, BioMedicine, and Global Leadership.
            </p>

            <div className="space-y-2 pt-2 text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                <span>100 Innovation Parkway, Horizon Bay, CA 94025</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Admissions Hotline: +1 (800) 555-AHU-EDU</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>admissions@apexhorizon.edu</span>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-serif">
              Academics
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-white transition">
                  College of Computing & AI
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-white transition">
                  School of Engineering
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-white transition">
                  Institute of BioMedicine
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-white transition">
                  Business & Finance School
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-white transition">
                  Law & Cyber Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Campus & Admissions */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-serif">
              Admissions
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={onOpenApplyModal} className="text-indigo-400 hover:underline font-semibold">
                  Start Online Application
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-white transition">
                  Tuition & Merit Aid
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('campus')} className="hover:text-white transition">
                  Schedule Campus Tour
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('events')} className="hover:text-white transition">
                  Admissions Open House
                </button>
              </li>
              <li>
                <a href="#portal" className="hover:text-white transition">
                  Student Portal Login
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-serif">
              University Digest
            </h4>
            <p className="text-slate-400">
              Subscribe to monthly research breakthroughs, admissions advice, and campus news.
            </p>

            {subscribed ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Subscribed to University Digest!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 rounded-xl transition-all shadow-md"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500">
          <div>
            © {new Date().getFullYear()} Apex Horizon University. All Rights Reserved. Fully Accredited WASC Institution.
          </div>

          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-300">Terms of Use</a>
            <a href="#titleix" className="hover:text-slate-300">Title IX Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
