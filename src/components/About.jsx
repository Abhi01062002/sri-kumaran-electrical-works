import React from 'react';
import { Award, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SITE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Electrical Engineering Expertise',
    desc: 'Structured load planning and power distribution engineering.',
  },
  {
    title: 'Professional Installation Services',
    desc: 'Disciplined cabling, earthing, and industrial switchgear erection.',
  },
  {
    title: 'Electrical Project Consultation',
    desc: 'Practical advisory for facility setups and TNEB coordination.',
  },
  {
    title: 'Panel Board Fabrication',
    desc: 'Custom industrial panels built with clean busbar and wiring layouts.',
  },
  {
    title: "TNEB 'A' Grade Contractor Status",
    desc: 'Government-approved authorization for compliant electrical works.',
  },
];

export function About() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Column: Architectural Framed Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Offset Navy Backing Block */}
              <div
                className="hidden sm:block absolute -bottom-4 -left-4 w-full h-full rounded-2xl bg-[#081529] -z-0"
                aria-hidden="true"
              />
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
                <img
                  src={SITE_IMAGES.aboutEngineering}
                  alt="Electrical engineer reviewing electrical schematics at an industrial plant"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#081529]/40 via-transparent to-transparent" />
              </div>

              {/* Inset Secondary Image */}
              <div className="hidden md:block absolute -bottom-8 -right-4 z-20 w-56 rounded-xl overflow-hidden shadow-2xl border-4 border-white bg-[#081529]">
                <img
                  src={SITE_IMAGES.electricalDesign}
                  alt="High-voltage substation busbars and electrical engineering infrastructure"
                  className="w-full h-36 object-cover"
                  loading="lazy"
                />
              </div>

              {/* Floating Credential Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:top-5 sm:-left-5 z-20 inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-[#081529] text-white shadow-xl border border-sky-400/25">
                <div className="w-10 h-10 rounded-lg bg-[#DC2626] flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-300 font-semibold">
                    Government Approved
                  </p>
                  <p className="text-sm font-bold">TNEB &apos;A&apos; Grade Contractor</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Corporate Narrative & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#0284C7]">
                <span className="w-6 h-[2px] bg-[#DC2626]" />
                <span>About Company</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#081529] tracking-tight leading-tight">
                About Sri Kumaran Electrical Works
              </h2>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              <strong className="text-[#081529] font-semibold">{COMPANY_INFO.name}</strong> is an
              electrical engineering and contracting company delivering{' '}
              <strong className="text-[#081529] font-medium">
                electrical design, installation, commissioning, consultation, and panel board
                fabrication
              </strong>{' '}
              services across Manapparai, Trichy, and Tamil Nadu.
            </p>

            {/* Structured Capability Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-[#0284C7]/40 transition-colors flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0284C7] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-bold text-[#081529]">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Verified Registration & Location Bar */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#081529] text-white flex items-center gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#DC2626] flex-shrink-0" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-sky-300">
                    Verified GSTIN
                  </p>
                  <p className="font-mono-tech text-sm font-bold mt-0.5">{COMPANY_INFO.gstin}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 flex items-center gap-3.5">
                <MapPin className="w-5 h-5 text-[#0284C7] flex-shrink-0" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-500">
                    Headquarters
                  </p>
                  <p className="text-sm font-bold text-[#081529] mt-0.5">
                    Manapparai, Trichy DT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
