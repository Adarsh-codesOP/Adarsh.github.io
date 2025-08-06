import React, { useState } from 'react';
import { ExternalLink, Github, Calendar, Tag, Eye } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const InteractiveProjects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Video to Notes Generation",
      description: "AI-powered system that converts lecture videos into comprehensive notes using NLP and machine learning",
      fullDescription: "Developed a sophisticated system that transforms educational video content into structured, meaningful notes. The system employs advanced speech recognition, natural language processing with DistilBERT, and intelligent summarization algorithms to extract key concepts and create comprehensive study materials automatically.",
      technologies: ["Python", "DistilBERT", "SpeechRecognition", "MoviePy", "HuggingFace", "NLP", "TensorFlow"],
      date: "May 2024",
      category: "AI/ML",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
      status: "Published in IEEE Conference",
      impact: "90% time reduction in note-taking",
      features: ["Real-time transcription", "Intelligent summarization", "Multi-language support", "Export formats"]
    },
    {
      id: 2,
      title: "Chat with YouTube Video",
      description: "Interactive AI chatbot that enables natural conversations about YouTube video content",
      fullDescription: "Built an intelligent conversational AI system that analyzes YouTube video transcripts and enables users to ask questions, get summaries, and explore content through natural language interactions. Leverages OpenAI's GPT models for contextual understanding.",
      technologies: ["Python", "OpenAI API", "YouTube API", "NLP", "Streamlit", "LangChain", "Vector DB"],
      date: "July 2024",
      category: "AI/ML",
      image: "https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg?auto=compress&cs=tinysrgb&w=800",
      impact: "Enhanced learning experience",
      features: ["Video analysis", "Question answering", "Content summarization", "Real-time chat"]
    },
    {
      id: 3,
      title: "Mental Health Chatbot",
      description: "Compassionate AI assistant providing personalized mental health support and resources",
      fullDescription: "Created an empathetic AI chatbot designed to provide mental health support through natural language interactions. Features emotion recognition, personalized advice generation, and crisis intervention protocols with resource recommendations.",
      technologies: ["Python", "NLP", "Intent Recognition", "Machine Learning", "Flask", "SQLite", "NLTK"],
      date: "February 2024",
      category: "AI/ML",
      image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800",
      impact: "24/7 mental health support",
      features: ["Emotion detection", "Crisis intervention", "Resource recommendations", "Privacy-focused"]
    },
    {
      id: 4,
      title: "Job Portal for Handyworks",
      description: "Full-stack platform connecting users with local service professionals",
      fullDescription: "Developed a comprehensive job portal web application that bridges the gap between service seekers and local professionals. Features include real-time booking, secure payments, rating systems, and location-based service matching.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Firebase", "Real-time Database", "PWA", "Maps API"],
      date: "April 2024",
      category: "Web Development",
      image: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800",
      impact: "Connected 500+ service providers",
      features: ["Real-time booking", "Payment integration", "Rating system", "Location services"]
    }
  ];

  const ProjectModal = ({ project, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-800/90 backdrop-blur-md rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10 shadow-2xl">
        <div className="relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 via-transparent to-transparent rounded-t-2xl"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors duration-200 backdrop-blur-sm"
          >
            ✕
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-3 py-1 bg-blue-500/80 text-white text-sm font-medium rounded-full backdrop-blur-sm">
              {project.category}
            </span>
          </div>
        </div>
        
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center space-x-4 text-sm text-gray-400 mb-2">
                <div className="flex items-center">
                  <Calendar size={16} className="mr-1" />
                  <span>{project.date}</span>
                </div>
                <div className="flex items-center">
                  <Eye size={16} className="mr-1" />
                  <span>{project.impact}</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white">{project.title}</h3>
            </div>
            {project.status && (
              <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                <div className="text-green-300 font-medium text-sm">{project.status}</div>
              </div>
            )}
          </div>
          
          <p className="text-gray-300 mb-8 text-lg leading-relaxed">{project.fullDescription}</p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30 hover:bg-blue-500/30 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Key Features</h4>
              <div className="space-y-2">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-teal-400 rounded-full mr-3"></span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-300">
              <Github size={18} />
              <span>View Code</span>
            </button>
            <button className="flex items-center space-x-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/20">
              <ExternalLink size={18} />
              <span>Live Demo</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Featured <span className="text-transparent bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text">Projects</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Showcasing innovative solutions that blend cutting-edge technology with real-world impact
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.id}
              animation="fadeUp"
              delay={index * 200}
              className="group"
            >
              <div
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-500 hover:scale-[1.02] cursor-pointer h-full"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                  
                  {/* Floating category badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-blue-500/80 text-white text-sm font-medium rounded-full backdrop-blur-sm border border-blue-400/30">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className={`absolute inset-0 bg-blue-500/20 backdrop-blur-sm transition-opacity duration-300 flex items-center justify-center ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="text-white text-center">
                      <Eye size={32} className="mx-auto mb-2" />
                      <p className="text-sm font-medium">Click to view details</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center text-sm text-gray-400 mb-3">
                    <Calendar size={16} className="mr-2" />
                    {project.date}
                    <span className="mx-3">•</span>
                    <span className="text-teal-400 font-medium">{project.impact}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.slice(0, 4).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-full text-sm border border-slate-600/50 hover:border-blue-400/50 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-full text-sm border border-slate-600/50">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <button className="text-blue-400 hover:text-blue-300 font-medium text-sm flex items-center transition-colors duration-200 group-hover:translate-x-1">
                      Explore Project
                      <ExternalLink size={16} className="ml-2" />
                    </button>
                    
                    {project.status && (
                      <div className="text-green-400 text-xs font-medium bg-green-400/10 px-3 py-1 rounded-full border border-green-400/30">
                        {project.status}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
};

export default InteractiveProjects;