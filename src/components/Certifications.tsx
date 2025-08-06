import React from 'react';
import { Calendar, ExternalLink, Award, Building } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "AWS Data Engineering",
      issuer: "AWS Academy",
      date: "January 2024",
      description: "Completed hands-on projects related to AWS data engineering, learning cloud data processing and analytics.",
      category: "Cloud Computing",
      color: "from-orange-500 to-yellow-500"
    },
    {
      title: "RPA Developer Virtual Internship",
      issuer: "UiPath",
      date: "March 2025",
      description: "Developed robotic process automation solutions using UiPath platform for business process optimization.",
      category: "Automation",
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Cybersecurity Virtual Internship",
      issuer: "Palo Alto",
      date: "November 2025",
      description: "Acquired foundational knowledge in cybersecurity principles, threat detection, and security protocols.",
      category: "Security",
      color: "from-red-500 to-pink-500"
    },
    {
      title: "Data Analytics",
      issuer: "Pearson Vue",
      date: "March 2024",
      description: "Comprehensive certification covering data analysis techniques, statistical methods, and visualization.",
      category: "Data Science",
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Cloud Computing",
      issuer: "Pearson Vue",
      date: "July 2025",
      description: "Advanced certification in cloud computing concepts, services, and deployment strategies.",
      category: "Cloud Computing",
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "Database Using SQL",
      issuer: "Ethnotech",
      date: "July 2024",
      description: "Mastery in SQL database management, query optimization, and database design principles.",
      category: "Database",
      color: "from-purple-500 to-indigo-500"
    }
  ];

  const publications = [
    {
      title: "Video to Notes Generation",
      publisher: "IEEE (Pending Indexing in IEEE Xplore)",
      conference: "4th International Conference on Recent Innovations in Computer Science (ICRICS-2025)",
      description: "Research paper on automated video-to-notes conversion using NLP and machine learning techniques.",
      status: "Published"
    }
  ];

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications & Publications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-teal-400 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Professional certifications and research contributions that validate expertise and commitment to continuous learning.
          </p>
        </div>

        {/* Publications Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
            <Award className="mr-3 text-green-400" size={28} />
            Publications
          </h3>
          
          {publications.map((pub, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-teal-500/10 border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-2">{pub.title}</h4>
                  <div className="text-gray-300 mb-1">{pub.conference}</div>
                  <div className="flex items-center text-green-400 text-sm">
                    <Building size={16} className="mr-1" />
                    {pub.publisher}
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium">
                  {pub.status}
                </span>
              </div>
              <p className="text-gray-400">{pub.description}</p>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div>
          <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
            <Award className="mr-3 text-blue-400" size={28} />
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
                
                <div className="relative p-6">
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium border border-blue-500/30">
                      {cert.category}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-200">
                    {cert.title}
                  </h4>
                  
                  <div className="flex items-center text-gray-400 text-sm mb-3">
                    <Building size={16} className="mr-1" />
                    {cert.issuer}
                  </div>
                  
                  <div className="flex items-center text-gray-400 text-sm mb-4">
                    <Calendar size={16} className="mr-1" />
                    {cert.date}
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>
                  
                  <div className="flex items-center text-blue-400 hover:text-blue-300 text-sm font-medium cursor-pointer transition-colors duration-200">
                    <span>View Certificate</span>
                    <ExternalLink size={14} className="ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-teal-500/10 border border-blue-400/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">{certifications.length}</div>
              <div className="text-gray-400 text-sm">Certifications</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-1">{publications.length}</div>
              <div className="text-gray-400 text-sm">Publications</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-400 mb-1">5</div>
              <div className="text-gray-400 text-sm">Domains</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;