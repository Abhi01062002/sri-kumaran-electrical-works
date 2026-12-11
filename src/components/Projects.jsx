import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PROJECTS_PLACEHOLDERS } from '../data/projectsData';
import { SITE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Projects() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_PLACEHOLDERS
      : PROJECTS_PLACEHOLDERS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredProjects.findIndex((p) => p.id === activeProject.id);
        if (idx >= 0) {
          setActiveProject(filteredProjects[(idx + 1) % filteredProjects.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredProjects.findIndex((p) => p.id === activeProject.id);
        if (idx >= 0) {
          setActiveProject(
            filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, filteredProjects]);

  const navigateModal = (direction) => {
    if (!activeProject) return;
    const idx = filteredProjects.findIndex((p) => p.id === activeProject.id);
    if (idx < 0) return;
    const nextIdx = (idx + direction + filteredProjects.length) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIdx]);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#F4F7FA] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#0284C7]">
              <span className="w-6 h-[2px] bg-[#DC2626]" />
              <span>Projects &amp; Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#081529] tracking-tight">
              Engineering &amp; Infrastructure Showcase
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#081529] text-white shadow-md'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0284C7] hover:text-[#081529]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Transparent Placeholder Notice */}
        <div className="mb-10 rounded-xl bg-white border-l-4 border-[#0284C7] border-y border-r border-y-slate-200 border-r-slate-200 px-4 py-3.5 flex items-start sm:items-center gap-3 shadow-xs">
          <Info className="w-5 h-5 text-[#0284C7] flex-shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs sm:text-sm text-slate-600">
            <strong className="text-[#081529]">Representative Engineering Placeholders:</strong>{' '}
            These visuals illustrate our industrial electrical scope and are structured in{' '}
            <code className="font-mono-tech text-xs text-[#0284C7]">projectsData.js</code> so you
            can drop in actual project site photographs anytime.
          </p>
        </div>

        {/* Editorial Gallery Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {filteredProjects.map((project) => {
            const imageSrc = SITE_IMAGES[project.imageKey];
            return (
              <article
                key={project.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#081529] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] cursor-pointer"
                  aria-label={`Inspect ${project.title}`}
                >
                  <img
                    src={imageSrc}
                    alt={`${project.title} — ${project.placeholderLabel}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050D1A]/90 via-[#050D1A]/20 to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="inline-block px-2.5 py-1 rounded bg-[#081529]/90 backdrop-blur-sm border border-white/15 font-mono-tech text-[11px] font-semibold text-sky-300">
                      {project.scope}
                    </span>
                  </div>
                  <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider font-semibold text-sky-300 block">
                      {project.placeholderLabel}
                    </span>
                  </div>
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-[#081529] group-hover:text-[#0284C7] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{project.description}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-bold uppercase tracking-wider text-[#0284C7] hover:text-[#DC2626] transition-colors cursor-pointer"
                    >
                      Inspect Preview &rarr;
                    </button>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Enhanced Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#050D1A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#081529]">
              <img
                src={SITE_IMAGES[activeProject.imageKey]}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#081529]/85 text-white hover:bg-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => navigateModal(-1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#081529]/80 text-white hover:bg-[#0284C7] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous visual"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModal(1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#081529]/80 text-white hover:bg-[#0284C7] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Next visual"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <span className="absolute bottom-3 left-4 px-3 py-1 rounded bg-[#081529]/90 text-sky-300 font-mono-tech text-[11px] font-semibold">
                {activeProject.placeholderLabel}
              </span>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded bg-slate-100 text-[#0284C7] font-mono-tech text-xs font-bold">
                  {activeProject.scope}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {activeProject.category}
                </span>
              </div>
              <h3 id="modal-project-title" className="text-xl font-bold text-[#081529]">
                {activeProject.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
