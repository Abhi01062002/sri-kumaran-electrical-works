import React from 'react';
import {
  ArrowRight,
  Boxes,
  DraftingCompass,
  Gauge,
  HardHat,
  Lightbulb,
} from 'lucide-react';
import { EXPERTISE_PILLARS } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  DraftingCompass,
  HardHat,
  Gauge,
  Lightbulb,
  Boxes,
};

const WORKFLOW_STAGES = [
  { step: '01', label: 'Design & Planning' },
  { step: '02', label: 'Panel Fabrication' },
  { step: '03', label: 'Site Installation' },
  { step: '04', label: 'System Commissioning' },
  { step: '05', label: 'Engineering Consultation' },
];

export function Expertise() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#081529] text-white relative overflow-hidden"
    >
      {/* Blueprint Grid & Subtle Lighting */}
      <div className="absolute inset-0 bg-engineering-grid opacity-45 pointer-events-none" />
      <div
        className="absolute -top-24 right-0 w-[460px] h-[460px] bg-[#0284C7]/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-sky-400">
              <span className="w-6 h-[2px] bg-[#DC2626]" />
              <span>Our Expertise</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Core Electrical Engineering Capabilities
            </h2>
          </div>
          <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
            Every project integrates disciplined engineering planning, precision panel assembly,
            and structured field commissioning for dependable operation.
          </p>
        </div>

        {/* Horizontal Engineering Lifecycle Strip */}
        <div className="mb-12 rounded-2xl bg-[#050D1A]/80 border border-white/10 p-4 sm:p-5 overflow-x-auto">
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <React.Fragment key={stage.step}>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-xs font-bold px-2 py-1 rounded bg-[#0E2444] text-sky-300 border border-sky-400/25">
                    {stage.step}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 whitespace-nowrap">
                    {stage.label}
                  </span>
                </div>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#DC2626] flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 5 Expertise Pillars + 1 CTA Tile */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {EXPERTISE_PILLARS.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || DraftingCompass;
            return (
              <div
                key={item.code}
                className="group relative rounded-2xl bg-[#0E2444]/80 border border-white/10 p-7 hover:border-sky-400/60 hover:bg-[#122D54] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#0284C7]/20 border border-sky-400/30 flex items-center justify-center text-sky-300 group-hover:bg-[#0284C7] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="font-mono-tech text-2xl font-bold text-white/15 group-hover:text-[#DC2626] transition-colors">
                      {item.code}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-300/90 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-wider text-sky-300/80">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                    <span>Verified Scope</span>
                  </span>
                  <span>SKE Engineering</span>
                </div>
              </div>
            );
          })}

          {/* Architectural Consultation CTA Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0284C7] via-[#0B3C6D] to-[#050D1A] border border-sky-400/40 p-7 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-industrial-hatch opacity-60 pointer-events-none" />
            <div className="relative z-10 space-y-3">
              <span className="inline-block px-3 py-1 rounded bg-[#DC2626] text-white font-mono-tech text-[11px] font-bold uppercase tracking-wider">
                Direct Engineering Desk
              </span>
              <h3 className="text-2xl font-bold text-white leading-snug">
                Planning an Industrial or Commercial Electrical Project?
              </h3>
              <p className="text-sky-100 text-sm leading-relaxed">
                Consult with Sri Kumaran Electrical Works for electrical design, installation,
                commissioning, and panel board fabrication across Tamil Nadu.
              </p>
            </div>
            <div className="relative z-10 pt-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-white text-[#081529] font-bold text-sm hover:bg-slate-100 transition-colors shadow-lg"
              >
                <span>Contact Our Engineering Team</span>
                <ArrowRight className="w-4 h-4 text-[#DC2626]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
