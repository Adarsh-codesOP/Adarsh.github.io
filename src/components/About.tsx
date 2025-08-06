import React from 'react';
import { Code, Brain, Users, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code className="text-blue-400" size={28} />,
      title: "Full Stack Development",
      description: "Experienced in building end-to-end applications using modern technologies and frameworks."
    },
    {
      icon: <Brain className="text-teal-400" size={28} />,
      title: "AI & Machine Learning",
      description: "Passionate about implementing AI solutions and exploring emerging technologies in ML."
    },
    {
      icon: <Users className="text-purple-400" size={28} />,
      title: "Leadership & Collaboration",
      description: "Proven track record in leading teams and coordinating projects as Joint Secretary and Placement Coordinator."
    },
    {
      icon: <Zap className="text-orange-400" size={28} />,
      title: "Innovation & Problem Solving",
      description: "4+ hackathons participant with a passion for innovative solutions to complex problems."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A dedicated Computer Science student passionate about emerging technologies like AI and game development, 
            eager to apply technical skills to real-world projects. With a strong curiosity for learning and a 
            collaborative mindset, I am committed to contributing fresh ideas and a strong work ethic to any team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-blue-400/50"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-teal-500/10 border border-blue-400/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">4+</div>
              <div className="text-gray-400 text-sm">Hackathons</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-400 mb-1">10+</div>
              <div className="text-gray-400 text-sm">Projects</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-1">7+</div>
              <div className="text-gray-400 text-sm">Certifications</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;