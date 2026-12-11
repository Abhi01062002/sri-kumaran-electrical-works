import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Expertise } from './components/Expertise';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Projects } from './components/Projects';
import { ScopeEstimator } from './components/ScopeEstimator';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { SERVICES_LIST } from './data/companyData';

export default function App() {
  const [selectedService, setSelectedService] = useState(SERVICES_LIST[0].title);
  const [prefilledBrief, setPrefilledBrief] = useState(null);

  const handleAttachBrief = (briefData) => {
    setPrefilledBrief({ ...briefData, ts: Date.now() });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services onSelectService={setSelectedService} />
        <Expertise />
        <WhyChooseUs />
        <Projects />
        <ScopeEstimator onAttachBrief={handleAttachBrief} />
        <Contact selectedService={selectedService} prefilledBrief={prefilledBrief} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
