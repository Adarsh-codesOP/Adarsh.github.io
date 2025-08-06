import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const roles = [
    'Full Stack Developer',
    'AI/ML Enthusiast', 
    'Computer Science Student',
    'Problem Solver'
  ];

  useEffect(() => {
    const currentRole = roles[currentIndex % roles.length];
    if (displayText.length < currentRole.length) {
      const timer = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 100);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setCurrentIndex(currentIndex + 1);
        }
      }, displayText.length === currentRole.length ? 2000 : 50);
      return () => clearTimeout(timer);
    }
  }, [displayText, currentIndex, roles]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-teal-900/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/5 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="animate-fade-in-up">
          <div className="mb-6 relative">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-teal-400 p-1 animate-pulse">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-4xl font-bold text-white">
                AS
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in-up animation-delay-200">
            Adarsh AS
          </h1>
          
          <div className="h-16 mb-6 flex items-center justify-center">
            <h2 className="text-2xl md:text-3xl font-medium text-blue-300 animate-fade-in-up animation-delay-400">
              {displayText}
              <span className="animate-blink">|</span>
            </h2>
          </div>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-600">
            Motivated Computer Science student skilled in Python, data analysis, and full stack development. 
            Passionate about building useful tech, learning fast, and solving meaningful problems collaboratively.
          </p>

          <div className="flex items-center justify-center space-x-2 text-gray-400 mb-8 animate-fade-in-up animation-delay-700">
            <MapPin size={18} />
            <span>Kasaragod, Kerala, India</span>
          </div>
          
          <div className="flex items-center justify-center space-x-6 mb-12 animate-fade-in-up animation-delay-800">
            <a
              href="mailto:adarshas107@gmail.com"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
              aria-label="Email"
            >
              <Mail size={24} className="text-blue-400" />
            </a>
            <a
              href="https://www.linkedin.com/in/adarsh-as-oo7"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110 backdrop-blur-sm"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} className="text-blue-400" />
            </a>
            <a
              href="tel:8590900584"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-full hover:from-blue-600 hover:to-teal-600 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
        
        <button
          onClick={scrollToAbout}
          className="animate-bounce mt-8 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
          aria-label="Scroll to About section"
        >
          <ChevronDown size={32} className="text-blue-400" />
        </button>
      </div>
    </section>
  );
};

export default Hero;