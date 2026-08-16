import React, { useState } from 'react';
import { PERSONAL_INFO, ATS_RESUME_RAW_TEXT, WORK_EXPERIENCES, CASE_STUDIES, EDUCATION_LIST, CERTIFICATIONS } from '../data/portfolioData';
import { generateAndDownloadResumePdf } from '../utils/generatePdfResume';
import { 
  FileDown, 
  Printer, 
  Copy, 
  Check, 
  X, 
  ShieldCheck, 
  Sparkles, 
  ExternalLink,
  Download,
  FileText
} from 'lucide-react';

interface AtsResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const AtsResumeModal: React.FC<AtsResumeModalProps> = ({
  isOpen,
  onClose,
  darkMode,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [viewMode, setViewMode] = useState<'formatted' | 'raw'>('formatted');

  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    setDownloadingPdf(true);
    try {
      generateAndDownloadResumePdf();
    } catch (err) {
      console.error('PDF Generation error:', err);
      window.print();
    } finally {
      setTimeout(() => setDownloadingPdf(false), 1000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(ATS_RESUME_RAW_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const element = document.createElement('a');
    const file = new Blob([ATS_RESUME_RAW_TEXT], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = 'Raj_Kumar_Saw_Resume.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div
      id="ats-resume-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
    >
      <div
        id="ats-resume-modal"
        className={`w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden transition-all ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
        }`}
      >
        {/* Modal Header */}
        <div className={`flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5 border-b ${
          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold font-display">
                  ATS-Optimized Resume Hub
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  ATS Verified
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Direct PDF download & ATS-compliant single column layout.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex rounded-lg border border-slate-700 p-0.5 text-xs font-mono">
              <button
                onClick={() => setViewMode('formatted')}
                className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                  viewMode === 'formatted'
                    ? 'bg-cyan-500 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Structured View
              </button>
              <button
                onClick={() => setViewMode('raw')}
                className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                  viewMode === 'raw'
                    ? 'bg-cyan-500 text-white font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Plain Text
              </button>
            </div>

            {/* Direct Download PDF Button */}
            <button
              id="modal-header-download-pdf"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm hover:from-cyan-400 hover:to-blue-500 cursor-pointer"
              title="Download official PDF resume file"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{downloadingPdf ? 'Generating PDF...' : 'Download Resume (PDF)'}</span>
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {viewMode === 'formatted' ? (
            /* ATS Structured Clean Printable Layout */
            <div id="printable-ats-resume" className="max-w-3xl mx-auto space-y-6 font-sans text-slate-800 dark:text-slate-200">
              
              {/* Header */}
              <div className="text-center pb-4 border-b border-slate-300 dark:border-slate-800 space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white uppercase font-display">
                  {PERSONAL_INFO.name}
                </h1>
                <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 flex flex-wrap justify-center items-center gap-2">
                  <span>{PERSONAL_INFO.location}</span>
                  <span>&bull;</span>
                  <span>{PERSONAL_INFO.phone}</span>
                  <span>&bull;</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyan-600 dark:text-cyan-400 underline">
                    {PERSONAL_INFO.email}
                  </a>
                  <span>&bull;</span>
                  <span>LinkedIn: linkedin.com/in/rajkumarsaw</span>
                  <span>&bull;</span>
                  <span>GitHub: github.com/rajkumarsaw</span>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="space-y-1.5">
                <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-300 dark:border-slate-800 pb-0.5">
                  Professional Summary
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 text-justify">
                  {PERSONAL_INFO.summary}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-300 dark:border-slate-800 pb-0.5">
                  Technical Skills
                </h2>
                <div className="text-xs sm:text-sm space-y-1 text-slate-700 dark:text-slate-300">
                  <div><strong>Programming & Databases:</strong> Python, SQL, MySQL, SQLite, TypeScript, JavaScript, Node.js, Express</div>
                  <div><strong>Machine Learning & Data Science:</strong> Scikit-learn, XGBoost, Pandas, NumPy, Feature Engineering, EDA, Predictive Modeling</div>
                  <div><strong>Generative AI & LLMs:</strong> Ollama, RAG, Text-to-SQL, Agent Orchestration, Local LLM Workflows, AST Validation, Prompt Engineering</div>
                  <div><strong>MLOps & Data Engineering:</strong> Feast Feature Store, ML Pipelines, ETL, Data Transformation, Data Quality, Metrics Engineering, Git, GitHub, Docker</div>
                  <div><strong>Analytics & BI:</strong> Power BI, Excel, Power Query, Data Visualization, Statistical Testing, A/B Testing (Z-tests, Welch&apos;s t-test)</div>
                  <div><strong>Web & Development:</strong> React, TypeScript, Node.js, Express, Vite, Tailwind CSS</div>
                </div>
              </div>

              {/* Work Experience */}
              <div className="space-y-4">
                <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-300 dark:border-slate-800 pb-0.5">
                  Work Experience
                </h2>
                {WORK_EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                      <span>{exp.company} — <span className="font-normal italic text-slate-600 dark:text-slate-400">{exp.location}</span></span>
                      <span className="font-mono text-xs">{exp.period}</span>
                    </div>
                    <div className="text-xs italic font-medium text-slate-600 dark:text-slate-400">
                      {exp.role}
                    </div>
                    <ul className="list-disc list-inside text-xs leading-relaxed space-y-1 text-slate-700 dark:text-slate-300">
                      {exp.achievements.map((ach, i) => (
                        <li key={i}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Projects */}
              <div className="space-y-4">
                <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-300 dark:border-slate-800 pb-0.5">
                  High-Impact Projects
                </h2>
                {CASE_STUDIES.map((study) => (
                  <div key={study.id} className="space-y-1">
                    <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                      <span>{study.title}</span>
                      <span className="text-xs text-cyan-600 dark:text-cyan-400 font-mono">
                        <a href={study.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          GitHub
                        </a>
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-xs leading-relaxed space-y-1 text-slate-700 dark:text-slate-300">
                      <li>{study.impactHighlight}</li>
                      <li>{study.solution}</li>
                    </ul>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="space-y-1.5">
                <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-300 dark:border-slate-800 pb-0.5">
                  Certifications
                </h2>
                <div className="text-xs sm:text-sm space-y-1 text-slate-700 dark:text-slate-300">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <div key={idx}>
                      • <strong>{cert.name}</strong> — {cert.issuer} ({cert.year})
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-3">
                <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 border-b border-slate-300 dark:border-slate-800 pb-0.5">
                  Education
                </h2>
                {EDUCATION_LIST.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-baseline text-xs sm:text-sm">
                    <div>
                      <div className="font-bold">{edu.institution}</div>
                      <div className="text-slate-600 dark:text-slate-400">{edu.degree}</div>
                    </div>
                    <div className="font-mono text-xs text-slate-600 dark:text-slate-400">
                      {edu.period}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ) : (
            /* Raw Plaintext View */
            <div className="relative">
              <pre className={`p-4 rounded-xl font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap ${
                darkMode ? 'bg-slate-950 text-slate-300 border border-slate-800' : 'bg-slate-100 text-slate-800 border border-slate-200'
              }`}>
                {ATS_RESUME_RAW_TEXT}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className={`flex flex-wrap items-center justify-between gap-3 p-4 border-t ${
          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="text-xs text-slate-400">
            Clicking <strong>Download Resume (PDF)</strong> generates and downloads the official PDF directly.
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handleDownloadTxt}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .TXT</span>
            </button>

            <button
              id="modal-footer-download-pdf-btn"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-colors cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{downloadingPdf ? 'Generating PDF...' : 'Download Resume (PDF)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
