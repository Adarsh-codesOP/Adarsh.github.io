import React from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Engineering",
      field: "Computer Science And Engineering",
      institution: "Srinivas Institute of Technology",
      duration: "2022 - 2026",
      score: "CGPA: 7.8/10",
      location: "Mangalore, Karnataka",
      description: "Currently pursuing B.E. in Computer Science with focus on AI/ML, Data Structures, and Software Engineering.",
      achievements: [
        "Joint Secretary - ASCEE Department Association",
        "Placement Coordinator",
        "Active participant in 4+ hackathons"
      ]
    },
    {
      degree: "Plus Two (12th Grade)",
      field: "Science",
      institution: "Navajivana Higher Secondary School Perdala",
      duration: "2020 - 2022",
      score: "Percentage: 83%",
      location: "Kasaragod, Kerala",
      description: "Completed higher secondary education with Science stream, focusing on Mathematics, Physics, and Chemistry."
    },
    {
      degree: "SSLC (10th Grade)",
      field: "General Education",
      institution: "Navajivana Higher Secondary School Perdala",
      duration: "2019 - 2020",
      score: "Percentage: 100%",
      location: "Kasaragod, Kerala",
      description: "Completed secondary education with distinction, achieving full marks across all subjects."
    }
  ];

  const languages = [
    { name: "Malayalam", level: "Native", flag: "🇮🇳" },
    { name: "Kannada", level: "Fluent", flag: "🇮🇳" },
    { name: "English", level: "Advanced", flag: "🇬🇧" },
    { name: "Hindi", level: "Intermediate", flag: "🇮🇳" },
    { name: "Tamil", level: "Basic", flag: "🇮🇳" }
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education & Languages
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Academic journey and multilingual capabilities that shape my global perspective.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
              <Award className="mr-3 text-blue-400" size={28} />
              Academic Qualifications
            </h3>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-blue-400 to-teal-400 rounded-l-xl"></div>
                  
                  <div className="pl-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h4 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-200">
                        {edu.degree}
                      </h4>
                      <div className="flex items-center text-blue-400 text-sm font-semibold">
                        <Calendar size={16} className="mr-1" />
                        {edu.duration}
                      </div>
                    </div>
                    
                    <div className="text-lg text-gray-300 mb-2">{edu.field}</div>
                    <div className="text-gray-400 mb-2">{edu.institution}</div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-3">
                      <div className="flex items-center text-gray-400 text-sm">
                        <MapPin size={16} className="mr-1" />
                        {edu.location}
                      </div>
                      <div className="text-green-400 font-semibold text-sm">
                        {edu.score}
                      </div>
                    </div>
                    
                    <p className="text-gray-400 mb-4">{edu.description}</p>
                    
                    {edu.achievements && (
                      <div>
                        <h5 className="text-white font-medium mb-2">Key Achievements:</h5>
                        <ul className="space-y-1">
                          {edu.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="text-gray-400 text-sm flex items-start">
                              <span className="text-blue-400 mr-2">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
              <span className="mr-3 text-2xl">🌍</span>
              Languages
            </h3>
            
            <div className="space-y-4">
              {languages.map((lang, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{lang.flag}</span>
                      <div>
                        <div className="text-white font-medium">{lang.name}</div>
                        <div className="text-gray-400 text-sm">{lang.level}</div>
                      </div>
                    </div>
                    <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-400 to-teal-400 rounded-full transition-all duration-1000"
                        style={{
                          width: lang.level === 'Native' ? '100%' : 
                                lang.level === 'Fluent' ? '90%' :
                                lang.level === 'Advanced' ? '80%' :
                                lang.level === 'Intermediate' ? '60%' : '40%'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;