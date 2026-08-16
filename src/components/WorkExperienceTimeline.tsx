import React from 'react';
import { WORK_EXPERIENCES, EDUCATION_LIST, CERTIFICATIONS } from '../data/portfolioData';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2,
  ExternalLink,
  Search
} from 'lucide-react';

interface WorkExperienceTimelineProps {
  darkMode: boolean;
  onSelectTechTag?: (techName: string) => void;
}

export const WorkExperienceTimeline: React.FC<WorkExperienceTimelineProps> = ({ darkMode, onSelectTechTag }) => {
  return (
    <section id="experience" className="py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Track Record & Credentials</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Work Experience, Education & Certifications
          </h2>
          <p className={`text-sm sm:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Proven industry contributions in predictive pipelines, business KPI dashboards, and foundational academic excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Work Experience */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className={`text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Work Experience
              </h3>
            </div>

            <div className="space-y-6 relative border-l-2 border-slate-800 ml-4 pl-6">
              {WORK_EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  id={`experience-${exp.id}`}
                  className={`p-6 rounded-2xl border relative transition-all ${
                    darkMode
                      ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  {/* Timeline Dot */}
                  <span className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-cyan-400 ring-4 ring-slate-950"></span>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {exp.role} <span className="text-cyan-400 font-semibold">@ {exp.company}</span>
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-400" />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                          {exp.period}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex self-start sm:self-center px-2.5 py-1 rounded text-[11px] font-semibold font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Data Science
                    </span>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{ach}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/40">
                    {exp.skills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => onSelectTechTag?.(skill)}
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded border transition-all cursor-pointer flex items-center gap-1 group/skill hover:scale-[1.02] ${
                          darkMode
                            ? 'bg-slate-950 border-slate-800 text-slate-400 hover:border-cyan-400 hover:text-cyan-300 hover:bg-slate-900'
                            : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-cyan-600 hover:text-cyan-700 hover:bg-white'
                        }`}
                        title={`Filter Tech Stack by "${skill}"`}
                      >
                        <span>{skill}</span>
                        <Search className="w-2.5 h-2.5 opacity-50 group-hover/skill:opacity-100 text-cyan-400" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certifications */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Education Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className={`text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Academic Education
                </h3>
              </div>

              <div className="space-y-4">
                {EDUCATION_LIST.map((edu, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border ${
                      darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${
                        edu.status === 'In Progress'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {edu.period}
                      </span>
                      <span className="text-xs text-slate-400">{edu.location}</span>
                    </div>

                    <h4 className={`text-sm font-bold mt-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {edu.degree}
                    </h4>
                    <div className="text-xs text-cyan-400 font-medium mb-3">
                      {edu.institution}
                    </div>

                    <ul className="space-y-1 text-xs text-slate-400">
                      {edu.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-cyan-400 font-bold">&bull;</span>
                          <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className={`text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Industry Certifications
                </h3>
              </div>

              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border flex items-center justify-between gap-4 ${
                    darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="text-xs font-mono text-amber-400 font-semibold">{cert.year}</div>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {cert.name}
                    </h4>
                    <p className="text-xs text-slate-400">{cert.issuer}</p>
                  </div>
                  <div className="text-right">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
