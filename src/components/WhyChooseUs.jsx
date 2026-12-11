import React from 'react';
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO, WHY_CHOOSE_ITEMS } from '../data/companyData';
import { SITE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  ShieldCheck,
  Zap,
  CheckCircle2,
  Layers,
  FileCheck2,
};

export function WhyChooseUs() {
  const [sectionRef, isVisible] = useScrollReveal();
  const featuredItem = WHY_CHOOSE_ITEMS[0];
  const capabilityItems = WHY_CHOOSE_ITEMS.slice(1);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div
          className={`max-w-3xl space-y-3 mb-12 reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#0284C7]">
            <span className="w-6 h-[2px] bg-[#DC2626]" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#081529] tracking-tight leading-tight">
            Authorized Contracting Standing &amp; Technical Accountability
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {COMPANY_INFO.name} combines government-approved contracting authorization with
            integrated engineering, fabrication, installation, and commissioning services.
          </p>
        </div>

        {/* Architectural Split Layout */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Featured TNEB Credential Card */}
          <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#081529] text-white shadow-xl border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="h-56 relative overflow-hidden">
                <img
                  src={SITE_IMAGES.industrialSwitchgear}
                  alt="Industrial electrical switchgear room and power distribution panels"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081529] via-[#081529]/45 to-transparent" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded bg-[#DC2626] text-white font-mono-tech text-[11px] font-bold uppercase tracking-wider">
                  Authorized Contractor
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#DC2626] flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-snug">{featuredItem.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {featuredItem.description}
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-7 py-5 bg-[#050D1A]/80 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-tech text-[10px] text-slate-400 uppercase">Entity</p>
                  <p className="font-semibold text-white mt-0.5">{COMPANY_INFO.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FileCheck2 className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-tech text-[10px] text-slate-400 uppercase">GSTIN</p>
                  <p className="font-mono-tech font-semibold text-white mt-0.5">
                    {COMPANY_INFO.gstin}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 2x2 Verified Capability Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {capabilityItems.map((item, idx) => {
              const IconComponent = ICON_MAP[item.icon] || CheckCircle2;
              return (
                <div
                  key={item.title}
                  className="group p-6 rounded-2xl bg-[#F4F7FA] hover:bg-white border border-slate-200 hover:border-[#0284C7]/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-[#0284C7] group-hover:bg-[#081529] group-hover:text-white group-hover:border-[#081529] flex items-center justify-center shadow-xs transition-colors duration-300">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="font-mono-tech text-xs font-bold text-slate-400 group-hover:text-[#DC2626] transition-colors">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#081529]">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200/70 flex items-center gap-2 text-xs font-semibold text-[#0284C7]">
                    <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                    <span>Verified Company Capability</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
