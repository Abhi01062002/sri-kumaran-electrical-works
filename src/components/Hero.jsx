import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Phone,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SITE_IMAGES } from '../data/images';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[840px] flex flex-col justify-between pt-24 lg:pt-32 bg-[#050D1A] overflow-hidden"
    >
      {/* Full-Bleed Architectural Switchyard Backdrop */}
      <div className="absolute inset-0">
        <img
          src={SITE_IMAGES.heroSubstation}
          alt="High-voltage electrical substation and industrial power infrastructure"
          className="w-full h-full object-cover object-center opacity-50"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(5,13,26,0.97) 0%, rgba(8,21,41,0.92) 50%, rgba(14,36,68,0.72) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-engineering-grid opacity-55" />
      </div>

      {/* Subtle Glows */}
      <div
        className="absolute -top-20 right-1/4 w-[480px] h-[480px] rounded-full bg-[#0284C7]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-24 left-12 w-72 h-72 rounded-full bg-[#DC2626]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 lg:py-14 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            {/* Trust Indicator */}
            <div className="animate-hero-1 inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#0E2444]/90 border-l-4 border-[#DC2626] border-y border-r border-y-sky-400/20 border-r-sky-400/20 backdrop-blur-md text-sky-100 text-xs sm:text-sm font-semibold tracking-wide shadow-lg">
              <ShieldCheck className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
              <span>{COMPANY_INFO.tagline}</span>
            </div>

            {/* Display Heading */}
            <div className="animate-hero-2 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#0EA5E9]" />
                <p className="font-mono-tech text-sky-300 uppercase tracking-[0.2em] text-xs font-semibold">
                  {COMPANY_INFO.name}
                </p>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.08] tracking-tight">
                {COMPANY_INFO.heroHeading}
              </h1>
            </div>

            <p className="animate-hero-3 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {COMPANY_INFO.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#0284C7] hover:bg-[#0EA5E9] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#0284C7]/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 text-[#DC2626]" />
                <span>Contact Our Team</span>
              </a>
            </div>

            {/* Compact Mobile Visual Preview Strip */}
            <div className="sm:hidden grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl bg-[#0E2444]/90 border border-white/15 p-2 flex items-center gap-2.5">
                <img
                  src={SITE_IMAGES.panelFabrication}
                  alt="Panel board fabrication"
                  className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-white leading-tight">Panel Fabrication</p>
                  <p className="text-[10px] text-sky-300 truncate">Custom Panels</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#0E2444]/90 border border-white/15 p-2 flex items-center gap-2.5">
                <img
                  src={SITE_IMAGES.industrialSwitchgear}
                  alt="Industrial switchgear"
                  className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-white leading-tight">Switchgear</p>
                  <p className="text-[10px] text-sky-300 truncate">Installation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Layered Industrial Visuals */}
          <div className="lg:col-span-5 hidden sm:block animate-hero-3">
            <div className="relative pl-4 pb-8">
              {/* Architectural Red Corner Bracket */}
              <div
                className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-[#DC2626] rounded-tl-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Main Switchgear Visual */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#081529] shadow-2xl">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={SITE_IMAGES.industrialSwitchgear}
                    alt="Industrial medium-voltage electrical switchgear infrastructure"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050D1A] via-[#050D1A]/20 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded bg-[#050D1A]/85 border border-white/15 backdrop-blur-md">
                    <span className="font-mono-tech text-[11px] text-sky-300 font-semibold">
                      TRICHY &bull; TAMIL NADU
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[11px] font-mono-tech uppercase tracking-widest text-[#38BDF8] mb-1">
                      Electrical Contracting &amp; Engineering
                    </p>
                    <p className="text-white font-display font-bold text-lg">
                      Industrial Power &amp; Switchgear Solutions
                    </p>
                  </div>
                </div>
              </div>

              {/* Overlapping Floating Spec & Panel Card */}
              <div className="relative -mt-10 ml-6 mr-2 rounded-xl bg-[#0E2444]/95 backdrop-blur-md border border-sky-400/25 p-3.5 shadow-2xl grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-lg bg-[#050D1A]/60 p-2 border border-white/10">
                  <img
                    src={SITE_IMAGES.panelFabrication}
                    alt="Panel board fabrication"
                    className="w-14 h-12 rounded object-cover flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">Panel Fabrication</p>
                    <p className="text-[11px] text-sky-300 truncate">Custom Enclosures</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg bg-[#050D1A]/60 p-2 border border-white/10">
                  <img
                    src={SITE_IMAGES.installationCommissioning}
                    alt="Electrical system commissioning"
                    className="w-14 h-12 rounded object-cover flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">Commissioning</p>
                    <p className="text-[11px] text-sky-300 truncate">Testing &amp; Verification</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Capability Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#050D1A]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:divide-x sm:divide-white/10">
          <div className="flex items-center gap-3 sm:pr-4">
            <div className="w-9 h-9 rounded-lg bg-[#0284C7]/20 border border-sky-400/30 flex items-center justify-center text-sky-300 flex-shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Electrical Design &amp; Engineering</p>
              <p className="text-[11px] text-slate-400">Layouts, Schematics &amp; Consultation</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:px-6">
            <div className="w-9 h-9 rounded-lg bg-[#0284C7]/20 border border-sky-400/30 flex items-center justify-center text-sky-300 flex-shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Installation &amp; Commissioning</p>
              <p className="text-[11px] text-slate-400">Disciplined Site Execution &amp; Testing</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:pl-6">
            <div className="w-9 h-9 rounded-lg bg-[#DC2626]/20 border border-red-400/30 flex items-center justify-center text-red-400 flex-shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Panel Board Fabrication</p>
              <p className="text-[11px] text-slate-400">Custom Switchgear &amp; Busbar Panels</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
