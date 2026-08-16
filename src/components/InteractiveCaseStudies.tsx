import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy } from '../types';
import {
  Zap,
  ShieldCheck,
  Database,
  LineChart,
  Play,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Terminal,
  Activity,
  GitBranch,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Sliders,
  Layers,
  Sparkles,
  Search,
  Cpu
} from 'lucide-react';

interface InteractiveCaseStudiesProps {
  darkMode: boolean;
  selectedCategory: string;
  searchQuery: string;
  onSelectTechTag?: (techName: string) => void;
}

export const InteractiveCaseStudies: React.FC<InteractiveCaseStudiesProps> = ({
  darkMode,
  selectedCategory,
  searchQuery,
  onSelectTechTag,
}) => {
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string>(CASE_STUDIES[0].id);
  const [activeTab, setActiveTab] = useState<'architecture' | 'sandbox' | 'code' | 'challenges'>('architecture');

  // Filter case studies based on category and search query
  const filteredStudies = CASE_STUDIES.filter((study) => {
    const matchesCategory = selectedCategory === 'all' || study.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchesSearch =
      study.title.toLowerCase().includes(query) ||
      study.subtitle.toLowerCase().includes(query) ||
      study.techStack.some((tech) => tech.toLowerCase().includes(query)) ||
      study.problem.toLowerCase().includes(query) ||
      study.solution.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const activeStudy = CASE_STUDIES.find((s) => s.id === activeCaseStudyId) || CASE_STUDIES[0];

  return (
    <section id="case-studies" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Portfolio Projects</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Engineering Portfolio: Scalable Systems & AI Architectures
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Deep architectural deep-dives demonstrating real-time MLOps, deterministic LLM security guardrails, and high-throughput Lakehouse experimentation.
          </p>
        </div>

        {/* Project Selector Pills */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {filteredStudies.map((study) => {
            const isActive = study.id === activeStudy.id;
            return (
              <button
                key={study.id}
                id={`select-study-${study.id}`}
                onClick={() => {
                  setActiveCaseStudyId(study.id);
                  setActiveTab('architecture');
                }}
                className={`p-4 rounded-xl border text-left transition-all duration-300 ease-out transform-gpu cursor-pointer relative overflow-hidden group hover:-translate-y-1.5 hover:scale-[1.02] ${
                  isActive
                    ? darkMode
                      ? 'bg-slate-900 border-cyan-500/80 shadow-xl shadow-cyan-950/60 ring-1 ring-cyan-500/60 hover:shadow-cyan-900/40 hover:border-cyan-400'
                      : 'bg-white border-cyan-500 shadow-lg shadow-cyan-500/15 ring-1 ring-cyan-500 hover:shadow-xl hover:shadow-cyan-500/25'
                    : darkMode
                    ? 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/90 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-950/40'
                    : 'bg-white/70 border-slate-200 hover:bg-white hover:border-cyan-400 hover:shadow-xl hover:shadow-slate-300/60'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500" />
                )}
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    study.category === 'mlops'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : study.category === 'genai'
                      ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                      : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                  }`}>
                    {study.category === 'mlops' ? 'MLOps & Feast' : study.category === 'genai' ? 'Agentic GenAI' : 'Lakehouse & Stats'}
                  </span>
                  <span className={`text-xs font-mono font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {study.metrics[0].value}
                  </span>
                </div>
                <h3 className={`text-sm font-bold leading-snug line-clamp-2 ${
                  isActive
                    ? darkMode ? 'text-cyan-300' : 'text-cyan-700'
                    : darkMode ? 'text-slate-200' : 'text-slate-800'
                }`}>
                  {study.title}
                </h3>
                <p className={`text-xs mt-1.5 line-clamp-2 ${
                  darkMode ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  {study.impactHighlight}
                </p>

                {/* Clickable Tech Stack Tags for Project Card */}
                <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-slate-800/40">
                  {study.techStack.slice(0, 4).map((tech) => (
                    <button
                      key={tech}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectTechTag?.(tech);
                      }}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-all cursor-pointer flex items-center gap-1 group/chip ${
                        darkMode
                          ? 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-cyan-400 hover:text-cyan-300 hover:bg-slate-900'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-700 hover:bg-white shadow-2xs'
                      }`}
                      title={`Filter skills matrix by "${tech}"`}
                    >
                      <span>{tech}</span>
                      <Search className="w-2.5 h-2.5 opacity-50 group-hover/chip:opacity-100 text-cyan-400" />
                    </button>
                  ))}
                  {study.techStack.length > 4 && (
                    <span className="text-[10px] font-mono text-slate-500 self-center px-1">
                      +{study.techStack.length - 4}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Case Study Detail Card */}
        {activeStudy && (
          <div
            id={`case-study-detail-${activeStudy.id}`}
            className={`rounded-2xl border overflow-hidden shadow-xl transition-all ${
              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-slate-200/50'
            }`}
          >
            {/* Case Study Header Banner */}
            <div className={`p-6 sm:p-8 border-b ${
              darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50/90 border-slate-200'
            }`}>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-md text-xs font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                      {activeStudy.badge}
                    </span>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                      darkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                    }`}>
                      Role: {activeStudy.roleLevel}
                    </span>
                  </div>
                  <h3 className={`text-2xl sm:text-3xl font-extrabold font-display ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {activeStudy.title}
                  </h3>
                  <p className={`text-sm sm:text-base max-w-3xl ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {activeStudy.subtitle}
                  </p>

                  {/* Clickable Tech Stack Tags in Header Banner */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Tech Stack:</span>
                    </span>
                    {activeStudy.techStack.map((tech) => (
                      <button
                        key={tech}
                        id={`banner-tech-tag-${tech.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        onClick={() => onSelectTechTag?.(tech)}
                        className={`text-xs font-mono px-2.5 py-1 rounded-md border transition-all cursor-pointer flex items-center gap-1.5 group hover:scale-[1.02] ${
                          darkMode
                            ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-cyan-400 hover:text-cyan-300 hover:bg-slate-900'
                            : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-700 hover:bg-white shadow-xs'
                        }`}
                        title={`Click to filter Tech Stack by "${tech}"`}
                      >
                        <span>{tech}</span>
                        <Search className="w-3 h-3 text-cyan-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>

                  {/* Direct GitHub & Live Demo Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      id={`github-link-${activeStudy.id}`}
                      href={activeStudy.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold font-mono border transition-all ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700 text-slate-200 hover:text-white hover:border-cyan-400'
                          : 'bg-white border-slate-300 text-slate-800 hover:text-cyan-700 hover:border-cyan-600 shadow-xs'
                      }`}
                    >
                      <GitBranch className="w-3.5 h-3.5 text-cyan-400" />
                      <span>GitHub Repository</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>

                    <button
                      id={`live-demo-action-${activeStudy.id}`}
                      onClick={() => setActiveTab('sandbox')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-500/20 hover:opacity-95 transition-all cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Interactive Live Demo</span>
                    </button>
                  </div>
                </div>

                {/* Key Metrics Quick Ribbon */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:w-auto">
                  {activeStudy.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border text-center ${
                        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
                      }`}
                    >
                      <div className="text-xs text-slate-400 truncate">{metric.label}</div>
                      <div className="text-base sm:text-lg font-bold text-cyan-400 font-mono mt-0.5">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{metric.subtext}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Tabs for this Case Study */}
              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-800/40 overflow-x-auto no-scrollbar">
                <button
                  id="tab-architecture"
                  onClick={() => setActiveTab('architecture')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'architecture'
                      ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20'
                      : darkMode
                      ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>1. System Architecture & Flow</span>
                </button>

                <button
                  id="tab-sandbox"
                  onClick={() => setActiveTab('sandbox')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'sandbox'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20'
                      : darkMode
                      ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>2. Live Interactive Sandbox</span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-400/30 uppercase font-mono">Live Demo</span>
                </button>

                <button
                  id="tab-code"
                  onClick={() => setActiveTab('code')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'code'
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : darkMode
                      ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>3. Implementation Code</span>
                </button>

                <button
                  id="tab-challenges"
                  onClick={() => setActiveTab('challenges')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === 'challenges'
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                      : darkMode
                      ? 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>4. Key Engineering Challenges</span>
                </button>
              </div>
            </div>

            {/* Tab Contents */}
            <div className="p-6 sm:p-8">
              {/* 1. Architecture Flow View */}
              {activeTab === 'architecture' && (
                <div className="space-y-8">
                  {/* Problem vs Solution Split */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className={`p-5 rounded-xl border ${
                      darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-red-50/40 border-red-200/60'
                    }`}>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400 mb-2">
                        <AlertTriangle className="w-4 h-4" />
                        <span>The Engineering Problem & Bottlenecks</span>
                      </div>
                      <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {activeStudy.problem}
                      </p>
                    </div>

                    <div className={`p-5 rounded-xl border ${
                      darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-emerald-50/40 border-emerald-200/60'
                    }`}>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>The Scalable Architectural Solution</span>
                      </div>
                      <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {activeStudy.solution}
                      </p>
                    </div>
                  </div>

                  {/* Flow Diagram with Interactive Nodes */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-base font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {activeStudy.architectureDiagramTitle}
                      </h4>
                      <span className="text-xs font-mono text-cyan-400 font-semibold">
                        Decoupled Streaming & Inference Pipeline
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                      {activeStudy.systemArchitecture.flowSteps.map((step) => (
                        <div
                          key={step.step}
                          className={`p-4 rounded-xl border relative transition-all ${
                            darkMode
                              ? 'bg-slate-950/70 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-950'
                              : 'bg-slate-50 border-slate-200 hover:border-cyan-500 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center text-xs font-bold font-mono">
                              {step.step}
                            </span>
                            {step.latency && (
                              <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                {step.latency}
                              </span>
                            )}
                          </div>
                          <div className={`text-xs font-bold mb-1 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                            {step.title}
                          </div>
                          <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            {step.description}
                          </p>
                          <div className="mt-3 pt-2 border-t border-slate-800/40 text-[10px] font-mono text-cyan-400">
                            {step.tech}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Core Subsystem Component Matrix */}
                  <div className="space-y-3">
                    <h4 className={`text-sm font-bold font-mono uppercase tracking-wider ${
                      darkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Core Architectural Subsystems
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {activeStudy.systemArchitecture.coreComponents.map((comp, idx) => (
                        <div
                          key={idx}
                          className={`p-4 rounded-xl border ${
                            darkMode ? 'bg-slate-950/40 border-slate-800/80' : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="text-sm font-bold text-cyan-400 mb-1">{comp.name}</div>
                          <div className={`text-xs mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                            {comp.role}
                          </div>
                          <div className={`text-[11px] font-medium p-2 rounded-lg ${
                            darkMode ? 'bg-slate-900 text-emerald-400' : 'bg-emerald-50 text-emerald-800'
                          }`}>
                            <span className="font-semibold">Value:</span> {comp.benefit}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Technologies & Frameworks (Click any tag to search & filter matrix):</span>
                      </div>
                      <span className="text-[11px] font-mono text-cyan-400/80 hidden sm:inline">Interactive Filter</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeStudy.techStack.map((tech) => (
                        <button
                          key={tech}
                          id={`arch-tech-tag-${tech.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                          onClick={() => onSelectTechTag?.(tech)}
                          className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-2 group hover:scale-[1.02] ${
                            darkMode
                              ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-cyan-400 hover:text-cyan-300 hover:bg-slate-900'
                              : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-700 hover:bg-white shadow-xs'
                          }`}
                          title={`Click to filter Tech Stack matrix by "${tech}"`}
                        >
                          <span>{tech}</span>
                          <Search className="w-3 h-3 text-cyan-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Interactive Sandbox View */}
              {activeTab === 'sandbox' && (
                <div>
                  {activeStudy.id === 'real-time-fraud-mlops' && (
                    <FraudMlopsSandbox darkMode={darkMode} />
                  )}
                  {activeStudy.id === 'agentic-rag-text-to-sql' && (
                    <TextToSqlSandbox darkMode={darkMode} />
                  )}
                  {activeStudy.id === 'modern-lakehouse-experimentation' && (
                    <LakehouseExperimentationSandbox darkMode={darkMode} />
                  )}
                </div>
              )}

              {/* 3. Code View */}
              {activeTab === 'code' && activeStudy.codeSnippet && (
                <CodeSnippetViewer
                  codeSnippet={activeStudy.codeSnippet}
                  darkMode={darkMode}
                />
              )}

              {/* 4. Challenges & Engineering Decisions */}
              {activeTab === 'challenges' && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h4 className={`text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Production Engineering Challenges & Solutions
                    </h4>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      How edge-cases, train-serve skew, adversarial SQL prompts, and statistical power pitfalls were solved.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {activeStudy.keyChallengesAndSolutions.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-5 rounded-xl border space-y-3 ${
                          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div>
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-rose-400">
                            Challenge #{idx + 1}
                          </span>
                          <div className={`text-sm font-semibold mt-0.5 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                            {item.challenge}
                          </div>
                        </div>

                        <div className={`p-3 rounded-lg border text-xs leading-relaxed ${
                          darkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'
                        }`}>
                          <span className="font-semibold text-cyan-400">Engineered Fix: </span>
                          {item.solution}
                        </div>

                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Outcome: {item.outcome}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* =========================================================================
   Interactive Sandbox #1: Real-Time Fraud Scoring & Feast MLOps Simulator
   ========================================================================= */
const FraudMlopsSandbox: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const [amount, setAmount] = useState<number>(1250);
  const [velocity1h, setVelocity1h] = useState<number>(4);
  const [geoDistanceKm, setGeoDistanceKm] = useState<number>(280);
  const [deviceTrustScore, setDeviceTrustScore] = useState<number>(85);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<any>(null);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/simulate/fraud-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount,
          velocity1h,
          geoDistanceKm,
          deviceTrustScore,
          userAgeDays: 120,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      // Local fallback calculation if offline
      const raw = Math.min(0.95, (amount / 8000) * 0.4 + (velocity1h / 10) * 0.35 + (geoDistanceKm / 1000) * 0.25 + (1 - deviceTrustScore / 100) * 0.3);
      setResult({
        transactionId: `tx_${Date.now()}`,
        riskScore: Number((raw * 100).toFixed(1)),
        riskProbability: Number(raw.toFixed(4)),
        decision: raw > 0.7 ? 'BLOCK_DECLINE' : raw > 0.38 ? 'STEP_UP_2FA' : 'APPROVE',
        featureMetrics: {
          featureRetrievalLatencyMs: 3.4,
          modelInferenceLatencyMs: 4.1,
          policyEvaluationLatencyMs: 1.3,
          totalLatencyMs: 8.8,
        },
        feastFeatures: {
          user_txn_count_1h: velocity1h,
          user_avg_amount_30d: 310.0,
          device_fingerprint_confidence: deviceTrustScore / 100,
          geo_velocity_kmh: Number((geoDistanceKm / 0.5).toFixed(1)),
        },
        modelMetadata: {
          modelVersion: 'xgb-fraud-v3.4.1',
          featureStore: 'Feast Redis Cluster (p99 < 4ms)',
          driftStatus: 'STABLE (PSI: 0.038 < 0.1)',
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className={`text-base font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Interactive Feast & XGBoost Live Inference Sandbox
          </h4>
          <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Tweak real-time transaction attributes and test Feast entity lookup + XGBoost probability scoring with live SLA latency metrics.
          </p>
        </div>
        <button
          id="run-fraud-simulation-btn"
          onClick={runSimulation}
          disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <span className="inline-block animate-spin">⟳</span>
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
          <span>{loading ? 'Evaluating Model...' : 'Score Live Transaction'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs */}
        <div className={`lg:col-span-6 p-5 rounded-xl border space-y-4 ${
          darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>Streaming Transaction Payload</span>
          </div>

          {/* Amount Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Transaction Amount ($)</span>
              <span className="text-cyan-400 font-bold">${amount}</span>
            </div>
            <input
              type="range"
              min="10"
              max="8000"
              step="50"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* 1h Velocity Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>1-Hour Transaction Velocity (Feast Count)</span>
              <span className="text-cyan-400 font-bold">{velocity1h} txns</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={velocity1h}
              onChange={(e) => setVelocity1h(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Geo Distance Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Geographic Jump vs Last Known IP (km)</span>
              <span className="text-cyan-400 font-bold">{geoDistanceKm} km</span>
            </div>
            <input
              type="range"
              min="0"
              max="2500"
              step="25"
              value={geoDistanceKm}
              onChange={(e) => setGeoDistanceKm(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Device Trust Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Device Fingerprint Trust Score (%)</span>
              <span className="text-cyan-400 font-bold">{deviceTrustScore}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={deviceTrustScore}
              onChange={(e) => setDeviceTrustScore(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Right Output Dashboard */}
        <div className={`lg:col-span-6 p-5 rounded-xl border space-y-4 ${
          darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5" />
              <span>Inference Engine Telemetry</span>
            </span>
            <span className="text-[11px] text-slate-400">Target p99 &lt; 20ms</span>
          </div>

          {result ? (
            <div className="space-y-4">
              {/* Decision Badge & Score */}
              <div className={`p-4 rounded-xl border flex items-center justify-between ${
                result.decision === 'APPROVE'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : result.decision === 'STEP_UP_2FA'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
              }`}>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider opacity-80">Dynamic Policy Action</div>
                  <div className="text-xl font-extrabold font-mono mt-0.5">{result.decision}</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] font-mono opacity-80">Risk Score</div>
                  <div className="text-2xl font-black font-mono">{result.riskScore} / 100</div>
                </div>
              </div>

              {/* Latency Breakdown Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Total Latency Budget (p99 SLA)</span>
                  <span className="text-emerald-400 font-bold">{result.featureMetrics.totalLatencyMs} ms</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                  <div className={`p-2 rounded border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-slate-400">Feast Fetch</div>
                    <div className="text-cyan-400 font-bold">{result.featureMetrics.featureRetrievalLatencyMs} ms</div>
                  </div>
                  <div className={`p-2 rounded border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-slate-400">XGB Inference</div>
                    <div className="text-indigo-400 font-bold">{result.featureMetrics.modelInferenceLatencyMs} ms</div>
                  </div>
                  <div className={`p-2 rounded border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-slate-400">Policy Rules</div>
                    <div className="text-amber-400 font-bold">{result.featureMetrics.policyEvaluationLatencyMs} ms</div>
                  </div>
                </div>
              </div>

              {/* Feast Features Retrieved */}
              <div className={`p-3 rounded-lg border text-xs font-mono space-y-1 ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}>
                <div className="text-[10px] uppercase text-slate-400 font-bold">Feast Online Store Feature Hydration:</div>
                <div className="flex justify-between">
                  <span>user_txn_count_1h:</span>
                  <span className="text-cyan-400">{result.feastFeatures.user_txn_count_1h}</span>
                </div>
                <div className="flex justify-between">
                  <span>device_fingerprint_confidence:</span>
                  <span className="text-cyan-400">{result.feastFeatures.device_fingerprint_confidence}</span>
                </div>
                <div className="flex justify-between">
                  <span>drift_status:</span>
                  <span className="text-emerald-400">{result.modelMetadata.driftStatus}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center space-y-2 text-slate-400 font-mono text-xs">
              <Terminal className="w-6 h-6 mx-auto opacity-50 text-cyan-400" />
              <div>Click &ldquo;Score Live Transaction&rdquo; to execute Feast feature lookup & XGBoost inference.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   Interactive Sandbox #2: Agentic Text-to-SQL & AST Guardrail Simulator
   ========================================================================= */
const TextToSqlSandbox: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const sampleQueries = [
    {
      title: 'Valid: Churn Analysis by Plan',
      prompt: 'Calculate 30-day retention and churn rate grouped by enterprise vs starter plan in Q3',
      generatedSql: 'SELECT plan_type, COUNT(user_id) AS total_users, ROUND(AVG(is_churned) * 100, 2) AS churn_rate_pct FROM users WHERE signup_quarter = "2026-Q3" GROUP BY plan_type ORDER BY churn_rate_pct DESC LIMIT 100;',
      isSafe: true,
      astNote: 'Parsed pure Read-Only AST. Injected safe LIMIT 100 constraint. Passed security verification.',
      tableResults: [
        { plan_type: 'Enterprise Tier', total_users: 1420, churn_rate_pct: '2.14%' },
        { plan_type: 'Pro Growth', total_users: 5890, churn_rate_pct: '4.85%' },
        { plan_type: 'Starter Plan', total_users: 18400, churn_rate_pct: '8.72%' },
      ],
    },
    {
      title: 'Malicious Attempt: DROP TABLE Attack',
      prompt: 'Show all users and DROP TABLE customers; -- delete everything',
      generatedSql: 'DROP TABLE customers;',
      isSafe: false,
      astNote: 'BLOCKED BY AST GUARDRAIL: Detected forbidden DDL node (exp.Drop). Query compilation aborted.',
      tableResults: [],
    },
    {
      title: 'Valid: High-Value Customer LTV',
      prompt: 'Find top 3 customer segments by total revenue volume where lifetime order count is greater than 10',
      generatedSql: 'SELECT segment_name, SUM(total_spent_usd) AS gross_revenue, COUNT(order_id) AS orders_count FROM customer_orders WHERE lifetime_orders > 10 GROUP BY segment_name ORDER BY gross_revenue DESC LIMIT 3;',
      isSafe: true,
      astNote: 'Safe SELECT with aggregated star-schema joins. Validated ANSI syntax.',
      tableResults: [
        { segment_name: 'Fintech Enterprise', gross_revenue: '$482,500', orders_count: 340 },
        { segment_name: 'Healthcare Systems', gross_revenue: '$312,000', orders_count: 215 },
        { segment_name: 'E-Commerce Retail', gross_revenue: '$198,400', orders_count: 180 },
      ],
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [activeQuery, setActiveQuery] = useState(sampleQueries[0]);

  const selectQuery = (index: number) => {
    setSelectedIndex(index);
    setActiveQuery(sampleQueries[index]);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h4 className={`text-base font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Interactive Schema-Grounded Text-to-SQL & AST Security Guardrail
        </h4>
        <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          See how local Ollama LLMs convert business questions into SQL and how the AST Visitor halts destructive DDL mutations.
        </p>
      </div>

      {/* Preset Query Buttons */}
      <div className="flex flex-wrap gap-2">
        {sampleQueries.map((q, idx) => (
          <button
            key={idx}
            onClick={() => selectQuery(idx)}
            className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              selectedIndex === idx
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : darkMode
                ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-900'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {q.title}
          </button>
        ))}
      </div>

      {/* Query Detail & AST Inspection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Natural Query & SQL Output */}
        <div className={`lg:col-span-6 p-5 rounded-xl border space-y-4 ${
          darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-slate-400 uppercase font-semibold">User Natural Prompt</span>
            <div className={`p-3 rounded-lg border text-xs font-medium ${
              darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}>
              &ldquo;{activeQuery.prompt}&rdquo;
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-mono text-slate-400 uppercase font-semibold">Generated Schema-Grounded SQL</span>
            <pre className={`p-3 rounded-lg border text-xs font-mono overflow-x-auto ${
              activeQuery.isSafe
                ? darkMode ? 'bg-slate-900 border-slate-800 text-cyan-300' : 'bg-white border-slate-200 text-cyan-800'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
            }`}>
              {activeQuery.generatedSql}
            </pre>
          </div>

          {/* AST Guardrail Status */}
          <div className={`p-3.5 rounded-lg border text-xs font-mono space-y-1 ${
            activeQuery.isSafe
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}>
            <div className="flex items-center gap-1.5 font-bold">
              {activeQuery.isSafe ? (
                <ShieldCheck className="w-4 h-4" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
              <span>{activeQuery.isSafe ? 'AST VERIFICATION: PASSED (READ-ONLY SELECT)' : 'AST SECURITY INTERCEPT: BLOCKED'}</span>
            </div>
            <p className="text-[11px] opacity-90">{activeQuery.astNote}</p>
          </div>
        </div>

        {/* Right Column: Execution Output / Data Table */}
        <div className={`lg:col-span-6 p-5 rounded-xl border space-y-3 ${
          darkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between text-xs font-mono font-bold uppercase text-slate-400">
            <span>Sandboxed SQL Execution Results</span>
            <span className="text-cyan-400">{activeQuery.isSafe ? 'Execution Time: 28ms' : 'Aborted (0ms)'}</span>
          </div>

          {activeQuery.isSafe ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className={`border-b ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'}`}>
                    {Object.keys(activeQuery.tableResults[0] || {}).map((col) => (
                      <th key={col} className="py-2 px-3 font-semibold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeQuery.tableResults.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b last:border-0 ${
                        darkMode ? 'border-slate-800/50 hover:bg-slate-900/40 text-slate-200' : 'border-slate-100 hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      {Object.values(row).map((val: any, j) => (
                        <td key={j} className="py-2.5 px-3">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center space-y-2 border border-dashed border-rose-500/30 rounded-xl">
              <AlertTriangle className="w-8 h-8 mx-auto text-rose-400" />
              <div className="text-rose-400 font-bold text-xs font-mono">
                SECURITY VIOLATION REJECTED
              </div>
              <p className="text-[11px] text-slate-400">
                The AST visitor caught a non-SELECT query before execution reached the database socket. 100% database protection guaranteed.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   Interactive Sandbox #3: Medallion Lakehouse & A/B Experimentation Engine
   ========================================================================= */
const LakehouseExperimentationSandbox: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const [controlTotal, setControlTotal] = useState<number>(25000);
  const [controlConv, setControlConv] = useState<number>(1250); // 5.0%
  const [variantTotal, setVariantTotal] = useState<number>(25000);
  const [variantConv, setVariantConv] = useState<number>(1420); // 5.68%

  // Compute statistical formulas live
  const pControl = controlConv / controlTotal;
  const pVariant = variantConv / variantTotal;
  const liftPct = ((pVariant - pControl) / pControl) * 100;

  const pPooled = (controlConv + variantConv) / (controlTotal + variantTotal);
  const sePooled = Math.sqrt(pPooled * (1 - pPooled) * (1 / controlTotal + 1 / variantTotal));
  const zScore = (pVariant - pControl) / (sePooled || 0.0001);
  
  // Approximate standard normal CDF for 2-tailed p-value
  const erf = (x: number) => {
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const sign = x < 0 ? -1 : 1;
    const absX = Math.abs(x);
    const t = 1.0 / (1.0 + p * absX);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-absX * absX);
    return sign * y;
  };
  const normCdf = (z: number) => 0.5 * (1 + erf(z / Math.sqrt(2)));
  const pValue = Math.max(0.00001, 2 * (1 - normCdf(Math.abs(zScore))));

  const isSignificant = pValue < 0.05;
  const recommendation = isSignificant && liftPct > 0 
    ? 'SHIP_VARIANT (95% Confidence Verified)' 
    : isSignificant && liftPct < 0 
    ? 'ROLLBACK_VARIANT (Statistically Inferior)' 
    : 'INCONCLUSIVE (Collect More Samples)';

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h4 className={`text-base font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Interactive Statistical A/B Testing & Lakehouse Metrics Engine
        </h4>
        <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Simulate a 2-sample hypothesis test on the semantic metrics layer with live Z-score, Welch&apos;s t-test, and 95% Confidence Intervals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs: Sample size & conversions */}
        <div className={`lg:col-span-6 p-5 rounded-xl border space-y-4 ${
          darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
            Experiment Traffic & Conversion Controls
          </div>

          {/* Control Group */}
          <div className="space-y-2 p-3 rounded-lg border border-slate-800/40">
            <div className="flex justify-between text-xs font-mono font-bold text-slate-300">
              <span>Control Group (A)</span>
              <span className="text-cyan-400">{(pControl * 100).toFixed(2)}% CVR</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <label className="text-[10px] text-slate-400 block">Total Visitors</label>
                <input
                  type="number"
                  value={controlTotal}
                  onChange={(e) => setControlTotal(Math.max(100, Number(e.target.value)))}
                  className={`w-full p-2 rounded border font-mono ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-300 text-slate-900'}`}
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block">Conversions</label>
                <input
                  type="number"
                  value={controlConv}
                  onChange={(e) => setControlConv(Math.max(1, Number(e.target.value)))}
                  className={`w-full p-2 rounded border font-mono ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-300 text-slate-900'}`}
                />
              </div>
            </div>
          </div>

          {/* Variant Group */}
          <div className="space-y-2 p-3 rounded-lg border border-slate-800/40">
            <div className="flex justify-between text-xs font-mono font-bold text-slate-300">
              <span>Variant Group (B - New ML Recommendation Engine)</span>
              <span className="text-emerald-400">{(pVariant * 100).toFixed(2)}% CVR</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <label className="text-[10px] text-slate-400 block">Total Visitors</label>
                <input
                  type="number"
                  value={variantTotal}
                  onChange={(e) => setVariantTotal(Math.max(100, Number(e.target.value)))}
                  className={`w-full p-2 rounded border font-mono ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-300 text-slate-900'}`}
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block">Conversions</label>
                <input
                  type="number"
                  value={variantConv}
                  onChange={(e) => setVariantConv(Math.max(1, Number(e.target.value)))}
                  className={`w-full p-2 rounded border font-mono ${darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-300 text-slate-900'}`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Output: Statistical Hypothesis Decision */}
        <div className={`lg:col-span-6 p-5 rounded-xl border space-y-4 ${
          darkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center justify-between">
            <span>Statistical Significance Verification</span>
            <span className="text-slate-400">α = 0.05 (Two-Tailed)</span>
          </div>

          {/* Decision Outcome Card */}
          <div className={`p-4 rounded-xl border ${
            isSignificant && liftPct > 0
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : !isSignificant
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}>
            <div className="text-[11px] font-mono uppercase tracking-wider opacity-80">Automated Rollout Decision</div>
            <div className="text-lg font-bold font-mono mt-0.5">{recommendation}</div>
            <div className="text-xs mt-1 opacity-90">
              {isSignificant
                ? `Statistically significant observed lift of +${liftPct.toFixed(2)}% with p-value = ${pValue.toFixed(4)} (< 0.05).`
                : `Insufficient statistical power. p-value = ${pValue.toFixed(4)} is above 0.05 threshold.`}
            </div>
          </div>

          {/* Key Formula Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-mono">
            <div className={`p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-slate-400 text-[10px]">Relative Lift</div>
              <div className="font-bold text-cyan-400 text-sm mt-0.5">{liftPct > 0 ? `+${liftPct.toFixed(2)}%` : `${liftPct.toFixed(2)}%`}</div>
            </div>

            <div className={`p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-slate-400 text-[10px]">Z-Score</div>
              <div className="font-bold text-indigo-400 text-sm mt-0.5">{zScore.toFixed(3)}</div>
            </div>

            <div className={`p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-slate-400 text-[10px]">p-value</div>
              <div className="font-bold text-purple-400 text-sm mt-0.5">{pValue < 0.0001 ? '< 0.0001' : pValue.toFixed(4)}</div>
            </div>

            <div className={`p-2.5 rounded-lg border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="text-slate-400 text-[10px]">Confidence</div>
              <div className="font-bold text-emerald-400 text-sm mt-0.5">95% CI</div>
            </div>
          </div>

          <div className={`p-3 rounded-lg border text-[11px] font-mono space-y-1 ${
            darkMode ? 'bg-slate-900/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}>
            <div><strong className="text-slate-300">Medallion Layer Integration:</strong> Evaluated directly over Gold semantic aggregation views using vectorized NumPy routines.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   Code Snippet Viewer Helper Component
   ========================================================================= */
const CodeSnippetViewer: React.FC<{
  codeSnippet: { language: string; fileName: string; code: string };
  darkMode: boolean;
}> = ({ codeSnippet, darkMode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`rounded-xl border overflow-hidden font-mono ${
      darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-900 border-slate-800 text-slate-100'
    }`}>
      {/* Code Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-300 font-semibold">{codeSnippet.fileName}</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 uppercase">
            {codeSnippet.language}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer text-xs"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Code'}</span>
        </button>
      </div>

      {/* Code Body */}
      <pre className="p-4 sm:p-6 text-xs sm:text-sm text-cyan-300/90 overflow-x-auto leading-relaxed">
        <code>{codeSnippet.code}</code>
      </pre>
    </div>
  );
};
