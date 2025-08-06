import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import EnhancedHero from './components/EnhancedHero';
import About from './components/About';
import Skills from './components/Skills';
import InteractiveProjects from './components/InteractiveProjects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ParticleBackground from './components/ParticleBackground';
import FloatingElements from './components/FloatingElements';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <LoadingScreen onLoadComplete={handleLoadComplete} />}
      
      <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}>
        <ParticleBackground />
        <FloatingElements />
        <ScrollProgress />
        <Navigation />
        <EnhancedHero />
        <About />
        <Skills />
        <InteractiveProjects />
        <Education />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;