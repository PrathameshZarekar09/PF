import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { PlaygroundSection } from './components/PlaygroundSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#03050c] text-slate-100">
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <Navbar />

      <main className="bg-grid-universe">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <PlaygroundSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
