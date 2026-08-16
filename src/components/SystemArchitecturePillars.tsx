import React from 'react';
import { SYSTEM_ARCHITECTURAL_PILLARS } from '../data/portfolioData';
import { 
  Zap, 
  ShieldCheck, 
  Database, 
  LineChart, 
  Terminal, 
  Server,
  Layers
} from 'lucide-react';

interface SystemArchitecturePillarsProps {
  darkMode: boolean;
}

export const SystemArchitecturePillars: React.FC<SystemArchitecturePillarsProps> = ({ darkMode }) => {
  const iconMap: Record<string, any> = {
    Zap,
    ShieldCheck,
    Database,
    LineChart,
  };

  return (
    <section id="pillars" className="py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Server className="w-3.5 h-3.5" />
            <span>Production System Design Principles</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Core Architectural & Engineering Pillars
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Fundamental software and data engineering tenets applied across all production systems for reliability, low latency, and zero data leakage.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SYSTEM_ARCHITECTURAL_PILLARS.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon] || Zap;
            return (
              <div
                key={idx}
                id={`pillar-${idx}`}
                className={`p-6 rounded-2xl border transition-all hover:scale-[1.02] ${
                  darkMode
                    ? 'bg-slate-900/80 border-slate-800 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-950/20'
                    : 'bg-white border-slate-200 hover:border-cyan-500 hover:shadow-md'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className={`text-base font-bold font-display mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {pillar.title}
                </h3>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
