import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, MapPin, Download } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const EnhancedHero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = [
    'Full Stack Developer',
    'AI/ML Enthusiast', 
    'Computer Science Student',
    'Problem Solver',
    'Innovation Seeker'
  ];

  useEffect(() => {
    const currentRole = roles[currentIndex % roles.length];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentIndex(currentIndex + 1);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, roles]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/50 to-slate-800"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]"></div>
        
        {/* Animated mesh gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-br from-teal-500/30 to-transparent rounded-full blur-3xl animate-pulse-slower"></div>
          <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse-medium"></div>
        </div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <AnimatedSection animation="fadeUp" delay={300}>
          <div className="mb-8 relative">
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-teal-400 p-1 animate-spin-slow hover:scale-110 transition-transform duration-300 cursor-pointer">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-5xl font-bold text-white relative overflow-hidden">
                <span className="relative z-10">AS</span>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-teal-500/20 animate-pulse"></div>
              </div>
            </div>
          </div>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={600}>
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text mb-6 animate-gradient-x">
            Adarsh AS
          </h1>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={900}>
          <div className="h-20 mb-8 flex items-center justify-center">
            <h2 className="text-3xl md:text-4xl font-medium text-blue-300 relative">
              <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                {displayText}
              </span>
              <span className="animate-blink text-blue-400">|</span>
            </h2>
          </div>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={1200}>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
            Crafting intelligent solutions through{' '}
            <span className="text-blue-400 font-semibold">AI/ML</span>,{' '}
            <span className="text-teal-400 font-semibold">full-stack development</span>, and{' '}
            <span className="text-purple-400 font-semibold">innovative thinking</span>
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fadeUp" delay={1500}>
          <div className="flex items-center justify-center space-x-3 text-gray-400 mb-10">
            <MapPin size={20} className="text-red-400" />
            <span className="text-lg">Kasaragod, Kerala, India</span>
          </div>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={1800}>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="mailto:adarshas107@gmail.com"
              className="group p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20 hover:border-blue-400/50"
              aria-label="Email"
            >
              <Mail size={24} className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
            </a>
            <a
              href="https://www.linkedin.com/in/adarsh-as-oo7"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20 hover:border-blue-400/50"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
            </a>
            <a
              href="#"
              className="group p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20 hover:border-blue-400/50"
              aria-label="GitHub"
            >
              <Github size={24} className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
            </a>
            <a
              href="tel:8590900584"
              className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-full hover:from-blue-600 hover:to-teal-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-blue-500/25 border border-blue-400/30"
            >
              <span className="group-hover:scale-110 transition-transform duration-300 inline-block">
                Get In Touch
              </span>
            </a>
            <button
              className="group px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 hover:border-teal-400/50 flex items-center space-x-2"
            >
              <Download size={18} />
              <span>Resume</span>
            </button>
          </div>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={2100}>
          <button
            onClick={scrollToAbout}
            className="group animate-bounce-slow p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-blue-400/50"
            aria-label="Scroll to About section"
          >
            <ChevronDown size={32} className="text-blue-400 group-hover:scale-110 transition-transform duration-300" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default EnhancedHero;