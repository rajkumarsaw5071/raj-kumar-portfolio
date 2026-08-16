import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { TechCategory } from '../types';
import { 
  Search, 
  Cpu, 
  Zap, 
  Terminal, 
  Database, 
  Code2, 
  Filter, 
  X,
  Sparkles,
  Layers
} from 'lucide-react';

interface TechStackSearchProps {
  darkMode: boolean;
  selectedCategory: string;
  setSelectedCategory: (cat: TechCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const TechStackSearch: React.FC<TechStackSearchProps> = ({
  darkMode,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}) => {
  const categoryFilters: { id: TechCategory; label: string; icon: any }[] = [
    { id: 'all', label: 'All Technologies', icon: Layers },
    { id: 'mlops', label: 'MLOps & Real-Time ML', icon: Zap },
    { id: 'genai', label: 'Agentic AI & LLMs', icon: Sparkles },
    { id: 'data_eng', label: 'Lakehouse & Data Eng', icon: Database },
    { id: 'web_systems', label: 'Core Systems & Web', icon: Code2 },
  ];

  // Filter skills based on category and search query
  const filteredGroups = SKILL_GROUPS.filter((group) => {
    if (selectedCategory !== 'all' && group.categorySlug !== selectedCategory) {
      return false;
    }
    return true;
  }).map((group) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return group;
    const tokens = q.split(/[\s,+/&|]+/).filter((t) => t.length > 1);

    const matchingSkills = group.skills.filter((skill) => {
      const targetStr = `${skill.name} ${skill.experienceTag} ${skill.level} ${group.category}`.toLowerCase();
      // Match full query or individual significant search tokens
      return targetStr.includes(q) || (tokens.length > 0 && tokens.some((tok) => targetStr.includes(tok)));
    });
    return { ...group, skills: matchingSkills };
  }).filter((group) => group.skills.length > 0);

  const totalSkillCount = filteredGroups.reduce((acc, g) => acc + g.skills.length, 0);

  return (
    <section id="tech-stack" className="py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Cpu className="w-3.5 h-3.5" />
              <span>Production Tech Stack & Skills Matrix</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Browse Architecture & Tech Stack
            </h2>
            <p className={`text-sm sm:text-base max-w-2xl ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Filter competencies by domain or search for specific tools, protocols, and architectural patterns.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-80 relative">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="tech-stack-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Python, Feast, AST, RAG..."
                className={`w-full pl-10 pr-9 py-2.5 rounded-xl text-xs font-mono border transition-all ${
                  darkMode
                    ? 'bg-slate-900/90 border-slate-800 text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-cyan-600 focus:ring-1 focus:ring-cyan-600 shadow-sm'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categoryFilters.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`filter-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white border-transparent shadow-md shadow-cyan-500/20'
                    : darkMode
                    ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Results Counter */}
        {searchQuery && (
          <div className="mb-6 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Showing {totalSkillCount} skills matching &ldquo;{searchQuery}&rdquo;</span>
            <button
              onClick={() => setSearchQuery('')}
              className="text-cyan-400 hover:underline cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        )}

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group.categorySlug}
              id={`skill-group-${group.categorySlug}`}
              className={`p-6 rounded-2xl border transition-all ${
                darkMode ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="mb-4">
                <h3 className={`text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {group.category}
                </h3>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {group.description}
                </p>
              </div>

              <div className="space-y-3">
                {group.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all ${
                      darkMode ? 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700' : 'bg-slate-50/80 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                      <span className={`text-xs font-bold font-mono ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                        {skill.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                        darkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-200/70 text-slate-700'
                      }`}>
                        {skill.experienceTag}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        skill.level === 'Expert'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      }`}>
                        {skill.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="p-12 text-center border rounded-2xl border-dashed border-slate-800">
            <Filter className="w-8 h-8 mx-auto text-slate-500 mb-2" />
            <div className="text-sm font-semibold text-slate-300">No matching technologies found</div>
            <p className="text-xs text-slate-500 mt-1">Try searching for Python, Feast, SQL, XGBoost, or RAG.</p>
          </div>
        )}
      </div>
    </section>
  );
};
