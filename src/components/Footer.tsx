import React from 'react';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Mail size={20} />,
      href: "mailto:adarshas107@gmail.com",
      label: "Email"
    },
    {
      icon: <Linkedin size={20} />,
      href: "https://www.linkedin.com/in/adarsh-as-oo7",
      label: "LinkedIn"
    },
    {
      icon: <Github size={20} />,
      href: "#",
      label: "GitHub"
    }
  ];

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent mb-4">
              Adarsh AS
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Computer Science student passionate about AI/ML, full-stack development, 
              and creating innovative solutions to real-world problems.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="text-gray-400">
                <div className="font-medium text-white mb-1">Email</div>
                <a href="mailto:adarshas107@gmail.com" className="hover:text-blue-400 transition-colors duration-200">
                  adarshas107@gmail.com
                </a>
              </div>
              <div className="text-gray-400">
                <div className="font-medium text-white mb-1">Phone</div>
                <a href="tel:8590900584" className="hover:text-blue-400 transition-colors duration-200">
                  +91 8590900584
                </a>
              </div>
              <div className="text-gray-400">
                <div className="font-medium text-white mb-1">Location</div>
                <span>Kasaragod, Kerala, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Adarsh AS. All rights reserved.
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <span>Made with</span>
              <Heart size={16} className="mx-2 text-red-400 animate-pulse" />
              <span>and lots of</span>
              <span className="ml-1 text-blue-400 font-medium">code</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;