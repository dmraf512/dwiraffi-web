import React from 'react';
import { LanguageProvider } from './hooks/useLanguage';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Certifications } from './components/sections/Certifications';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { PremiumEnhancements } from './components/ui/PremiumEnhancements';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <PremiumEnhancements />
        <Navbar />

        <main className="flex-1">
          <Hero />
          <About />
          <Experience />
          <Education />
          <Skills />
          <Projects />
          <Certifications />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
}




