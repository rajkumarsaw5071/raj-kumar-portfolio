/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SystemArchitecturePillars } from './components/SystemArchitecturePillars';
import { InteractiveCaseStudies } from './components/InteractiveCaseStudies';
import { TechStackSearch } from './components/TechStackSearch';
import { WorkExperienceTimeline } from './components/WorkExperienceTimeline';
import { AtsResumeModal } from './components/AtsResumeModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TechCategory } from './types';
import { FileDown, Sparkles } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('rajkumar_portfolio_theme');
    if (saved !== null) {
      return saved === 'dark';
    }
    return true; // Default to sleek dark mode
  });

  const [isAtsModalOpen, setIsAtsModalOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persist dark mode in localStorage and update document element class
  useEffect(() => {
    localStorage.setItem('rajkumar_portfolio_theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.className = 'bg-slate-950 text-slate-100 font-sans antialiased transition-colors duration-300';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.className = 'bg-slate-50 text-slate-900 font-sans antialiased transition-colors duration-300';
    }
  }, [darkMode]);

  // Global keyboard shortcut: press "/" to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        const searchInput = document.getElementById('tech-stack-search-input');
        if (searchInput) {
          searchInput.focus();
          const techStackSection = document.getElementById('tech-stack');
          techStackSection?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenSearch = () => {
    const techStackSection = document.getElementById('tech-stack');
    techStackSection?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const searchInput = document.getElementById('tech-stack-search-input');
      searchInput?.focus();
    }, 400);
  };

  const handleSelectTechTag = (techName: string) => {
    setSearchQuery(techName);
    setSelectedCategory('all');
    const techStackSection = document.getElementById('tech-stack');
    techStackSection?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const searchInput = document.getElementById('tech-stack-search-input');
      searchInput?.focus();
    }, 350);
  };

  return (
    <div className={`min-h-screen flex flex-col selection:bg-cyan-500 selection:text-white ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Top Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAtsResume={() => setIsAtsModalOpen(true)}
        onOpenSearch={handleOpenSearch}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* 1. Hero Section: 25-30 LPA Profile & Key Metrics */}
        <HeroSection
          darkMode={darkMode}
          onOpenAtsResume={() => setIsAtsModalOpen(true)}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat as TechCategory);
            handleOpenSearch();
          }}
        />

        {/* 2. System Architectural Pillars */}
        <SystemArchitecturePillars darkMode={darkMode} />

        {/* 3. Interactive Case Studies (The 3 Core Projects with Live Sandboxes) */}
        <InteractiveCaseStudies
          darkMode={darkMode}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onSelectTechTag={handleSelectTechTag}
        />

        {/* 4. Tech Stack Browser & Instant Search */}
        <TechStackSearch
          darkMode={darkMode}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* 5. Work Experience, Education & Certifications */}
        <WorkExperienceTimeline
          darkMode={darkMode}
          onSelectTechTag={handleSelectTechTag}
        />

        {/* 6. Contact Form with Email Notification Dispatch & Scheduling */}
        <ContactSection darkMode={darkMode} />
      </main>

      {/* Footer */}
      <Footer
        darkMode={darkMode}
        onOpenAtsResume={() => setIsAtsModalOpen(true)}
      />

      {/* ATS-Optimized Resume Hub Modal */}
      <AtsResumeModal
        isOpen={isAtsModalOpen}
        onClose={() => setIsAtsModalOpen(false)}
        darkMode={darkMode}
      />

      {/* Floating Quick ATS Resume Access Button on Mobile */}
      <div className="fixed bottom-6 right-6 z-40 sm:hidden">
        <button
          onClick={() => setIsAtsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full text-xs font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-xl shadow-cyan-500/30 cursor-pointer"
        >
          <FileDown className="w-4 h-4" />
          <span>Download Resume</span>
        </button>
      </div>
    </div>
  );
}
