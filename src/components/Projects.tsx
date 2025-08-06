import React, { useState } from 'react';
import { ExternalLink, Github, Calendar, Tag } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Video to Notes Generation",
      description: "Built a Python tool to convert lecture videos into summarized notes using SpeechRecognition, MoviePy, and HuggingFace DistilBERT.",
      fullDescription: "Developed a comprehensive system that converts lecture videos into concise notes using advanced NLP techniques. The system uses SpeechRecognition for audio extraction, MoviePy for video processing, and DistilBERT for natural language processing to create meaningful summaries.",
      technologies: ["Python", "DistilBERT", "SpeechRecognition", "MoviePy", "HuggingFace", "NLP"],
      date: "May 2024",
      category: "AI/ML",
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
      status: "Published in IEEE Conference"
    },
    {
      id: 2,
      title: "Chat with YouTube Video",
      description: "Developed a chatbot that answers questions from YouTube transcripts using OpenAI GPT and video transcript parsing.",
      fullDescription: "Created an intelligent chatbot that can interact with YouTube videos by analyzing their transcripts. Users can ask questions about the video content and receive accurate answers based on the video's information using OpenAI's GPT models.",
      technologies: ["Python", "OpenAI API", "YouTube API", "NLP", "Streamlit"],
      date: "July 2024",
      category: "AI/ML",
      image: "https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 3,
      title: "Mental Health Chatbot",
      description: "Created an AI chatbot offering emotional support using basic NLP and intent recognition with Python.",
      fullDescription: "Developed a compassionate AI chatbot designed to provide mental health support and resources. The system uses natural language processing to understand user emotions and provides personalized advice and guidance for mental well-being.",
      technologies: ["Python", "NLP", "Intent Recognition", "Machine Learning", "Flask"],
      date: "February 2024",
      category: "AI/ML",
      image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 4,
      title: "Job Portal for Handyworks",
      description: "Designed a web app using HTML, JS, and Firebase to connect users with local service professionals.",
      fullDescription: "Built a comprehensive job portal web application that connects users with local service professionals for handywork services like plumbing, electrical work, and repairs. Features user authentication, service booking, and real-time notifications.",
      technologies: ["HTML", "CSS", "JavaScript", "Firebase", "Real-time Database"],
      date: "April 2024",
      category: "Web Development",
      image: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  const ProjectModal = ({ project, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-48 object-cover rounded-t-xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors duration-200"
          >
            <span className="sr-only">Close</span>
            ✕
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex items-center space-x-2 text-sm text-gray-400 mb-2">
            <Calendar size={16} />
            <span>{project.date}</span>
            <span>•</span>
            <Tag size={16} />
            <span>{project.category}</span>
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
          <p className="text-gray-300 mb-6 leading-relaxed">{project.fullDescription}</p>
          
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-white mb-3">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          {project.status && (
            <div className="mb-6 p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
              <div className="text-green-300 font-medium">Status: {project.status}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of innovative projects spanning AI/ML, web development, and automation solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-blue-500/80 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-400 mb-3">
                  <Calendar size={16} className="mr-2" />
                  {project.date}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-200">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-sm">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <button className="text-blue-400 hover:text-blue-300 font-medium text-sm flex items-center transition-colors duration-200">
                    View Details
                    <ExternalLink size={16} className="ml-1" />
                  </button>
                  
                  {project.status && (
                    <div className="text-green-400 text-xs font-medium bg-green-400/10 px-2 py-1 rounded">
                      {project.status}
                    </div>
                  )}
                </div>
              </div>
            </div>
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

export default Projects;