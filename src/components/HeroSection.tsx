import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  FileDown, 
  ArrowRight, 
  Terminal, 
  CheckCircle2, 
  Database, 
  Zap, 
  ShieldCheck, 
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Code2,
  Cpu,
  ExternalLink
} from 'lucide-react';

interface HeroSectionProps {
  darkMode: boolean;
  onOpenAtsResume: () => void;
  onSelectCategory: (category: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  darkMode,
  onOpenAtsResume,
  onSelectCategory,
}) => {
  return (
    <section
      id="hero-section"
      className={`relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden ${
        darkMode
          ? 'bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950'
          : 'bg-gradient-to-b from-slate-50 via-sky-50/30 to-slate-100/50'
      }`}
    >
      {/* Background Architectural Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(${darkMode ? '#38bdf8' : '#0284c7'} 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline, Bio & Primary CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Official Engineering Portfolio &bull; Open to Roles</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display leading-[1.1] ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500">High-Impact</span> AI & Scalable Software Systems.
              </h1>
              <p className={`text-lg sm:text-xl font-medium ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                <span className="font-semibold text-cyan-400">Software Engineer</span> | <span className="font-semibold text-sky-400">Data Science Analyst</span> | <span className="font-semibold text-indigo-400">AI Engineer</span>
              </p>
            </div>

            {/* Quick Bio Summary */}
            <p className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              {PERSONAL_INFO.summary}
            </p>

            {/* Contact & Location Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border ${
                darkMode ? 'bg-slate-900/80 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
              }`}>
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-colors ${
                  darkMode ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-cyan-400' : 'bg-white border-slate-200 text-slate-700 hover:text-cyan-600'
                }`}
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-colors ${
                  darkMode ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-indigo-400' : 'bg-white border-slate-200 text-slate-700 hover:text-indigo-600'
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                id="hero-explore-cases-btn"
                href="#case-studies"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
              >
                <span>Explore Portfolio Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-download-ats-btn"
                onClick={onOpenAtsResume}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                  darkMode
                    ? 'bg-slate-900/90 border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-white shadow-sm'
                    : 'bg-white border-slate-300 text-slate-800 hover:border-cyan-600 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <FileDown className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </button>

              <a
                id="hero-contact-btn"
                href="#contact"
                className={`px-5 py-3 rounded-xl text-sm font-semibold border transition-all ${
                  darkMode
                    ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20'
                    : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                Hire / Contact
              </a>
            </div>

            {/* Quick Tech Badges */}
            <div className="pt-3 flex flex-wrap items-center gap-2">
              <span className={`text-xs font-mono font-medium ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                Core Stack:
              </span>
              {['Python', 'Feast Feature Store', 'XGBoost', 'Ollama RAG', 'AST Text-to-SQL', 'Medallion Lakehouse', 'A/B Testing Engine', 'React/TS'].map((tech) => (
                <button
                  key={tech}
                  onClick={() => onSelectCategory('all')}
                  className={`text-xs px-2.5 py-1 rounded-md border font-mono transition-colors ${
                    darkMode
                      ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300'
                      : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-700'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Live Interactive Architectural Visualizer Card */}
          <div className="lg:col-span-5">
            <div
              id="hero-system-terminal"
              className={`rounded-2xl border shadow-2xl overflow-hidden transition-all ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800/90 shadow-cyan-950/30'
                  : 'bg-white border-slate-200 shadow-slate-300/40'
              }`}
            >
              {/* Terminal Header */}
              <div className={`flex items-center justify-between px-4 py-3 border-b ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className={`ml-2 text-xs font-mono font-semibold ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    system-telemetry.prod.io
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  PRODUCTION VERIFIED
                </div>
              </div>

              {/* Terminal Content: Key SLA Metrics Matrix */}
              <div className="p-5 space-y-4 font-mono">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800/50">
                  <span className="text-slate-400">Core Engineering Pillars</span>
                  <span className="text-cyan-400 font-bold">AI &bull; Data &bull; Software Systems</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className={`p-3 rounded-xl border ${
                    darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>p99 Latency</span>
                    </div>
                    <div className="text-xl font-bold text-emerald-400">&lt; 12.0 ms</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Feast + XGBoost Redis</div>
                  </div>

                  <div className={`p-3 rounded-xl border ${
                    darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                      <Database className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Daily Events</span>
                    </div>
                    <div className="text-xl font-bold text-cyan-400">10M+ Rows</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Medallion Lakehouse</div>
                  </div>

                  <div className={`p-3 rounded-xl border ${
                    darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                      <span>SQL Safety</span>
                    </div>
                    <div className="text-xl font-bold text-indigo-400">100.0%</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">AST DDL Guardrail</div>
                  </div>

                  <div className={`p-3 rounded-xl border ${
                    darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      <span>A/B Rigor</span>
                    </div>
                    <div className="text-xl font-bold text-purple-400">95% CI</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Welch’s t-test Engine</div>
                  </div>
                </div>

                {/* Live Architecture Flow Stream */}
                <div className={`p-3 rounded-xl border text-xs space-y-2 ${
                  darkMode ? 'bg-slate-950/90 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                    <span>Active System Pipelines</span>
                    <span className="text-cyan-400">3 Verified</span>
                  </div>
                  
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="truncate pr-2">1. Real-Time Feast MLOps</span>
                      <span className="text-emerald-400 font-bold">p99 9.5ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="truncate pr-2">2. Schema-Grounded SQL Copilot</span>
                      <span className="text-indigo-400 font-bold">0 DDL Slips</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="truncate pr-2">3. Medallion Experiment Engine</span>
                      <span className="text-purple-400 font-bold">p &lt; 0.05 Valid</span>
                    </div>
                  </div>
                </div>

                {/* Candidate Credentials Quick Strip */}
                <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400">
                  <span>SRM Chennai (MCA) &bull; Amity (BCA)</span>
                  <span className="text-cyan-400 font-semibold">Be10x &bull; Oracle Certified</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
