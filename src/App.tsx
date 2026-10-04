import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Pillars } from './components/Pillars';
import { Projects } from './components/Projects';
import { AgenticTrack } from './components/AgenticTrack';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Pillars />
        <Projects />
        <AgenticTrack />
        <SkillsMatrix />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
