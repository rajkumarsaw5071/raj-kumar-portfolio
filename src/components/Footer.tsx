import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  FileDown, 
  Mail, 
  Phone, 
  ArrowUp, 
  Terminal, 
  ShieldCheck, 
  Layers, 
  Sparkles,
  MapPin
} from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onOpenAtsResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, onOpenAtsResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`border-t transition-colors ${
        darkMode ? 'bg-slate-950 border-slate-800/80 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                RS
              </div>
              <span className={`font-display font-bold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              Software Engineer, Data Science Analyst, and AI Engineer architecting real-time MLOps inference pipelines, deterministic AST LLM security guardrails, and Medallion Lakehouse engines.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Open to Software Engineering, Data Science & AI Opportunities</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <div className={`text-xs font-mono font-bold uppercase tracking-wider ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              Navigation
            </div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="#case-studies" className="hover:text-cyan-400 transition-colors">
                  Interactive Case Studies
                </a>
              </li>
              <li>
                <a href="#tech-stack" className="hover:text-cyan-400 transition-colors">
                  Tech Stack & Search
                </a>
              </li>
              <li>
                <a href="#pillars" className="hover:text-cyan-400 transition-colors">
                  System Architectural Pillars
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-cyan-400 transition-colors">
                  Experience & Education
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-400 transition-colors">
                  Contact & Hiring Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact & ATS Quick CTA */}
          <div className="md:col-span-4 space-y-3">
            <div className={`text-xs font-mono font-bold uppercase tracking-wider ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              Credentials & Resume
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline">
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline">
                  {PERSONAL_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenAtsResume}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/25 transition-all cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className={`flex items-center gap-1 p-2 rounded-lg border transition-colors cursor-pointer ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
