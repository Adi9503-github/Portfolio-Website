import React, { useState, useEffect, useCallback } from 'react';
import portfolioData from '../data/portfolioData';

const Experience = () => {
  const [animatedItems, setAnimatedItems] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('experience');
      if (element) {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = window.innerHeight - 150;
        if (elementTop < elementVisible) {
          // Animate items one by one
          portfolioData.experience.forEach((_, index) => {
            setTimeout(() => {
              setAnimatedItems(prev => [...prev, index]);
            }, index * 200);
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getCompanyColor = useCallback((index) => {
    const colors = [
      'from-blue-500 to-indigo-600',
      'from-purple-500 to-pink-600',
      'from-green-500 to-teal-600',
      'from-orange-500 to-red-600'
    ];
    return colors[index % colors.length];
  }, []);

  const getTimelineDotColor = useCallback((index) => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-green-500',
      'bg-orange-500'
    ];
    return colors[index % colors.length];
  }, []);

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-full blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${animatedItems.length > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-purple-50 border border-purple-200 rounded-full mb-6">
            <span className="text-purple-700 text-sm font-medium">💼 Professional Journey</span>
          </div>
          <br></br>
          <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
          <p className="section-subtitle">My professional background and key accomplishments</p>
          <div className="section-divider mx-auto"></div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

            {portfolioData.experience.map((exp, index) => (
              <div
                key={index}
                className={`relative mb-12 transition-all duration-1000 ${animatedItems.includes(index) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Timeline dot */}
                <div className={`absolute left-6 w-5 h-5 ${getTimelineDotColor(index)} rounded-full border-4 border-white shadow-lg z-10 ${activeIndex === index ? 'scale-150' : ''} transition-transform duration-300`}></div>

                {/* Content card */}
                <div className={`ml-16 bg-white rounded-2xl p-8 shadow-xl border border-slate-100 hover-lift ${activeIndex === index ? 'shadow-2xl' : ''} transition-all duration-300`}>
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-800 mb-2">{exp.role}</h3>
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${getCompanyColor(index)} rounded-xl flex items-center justify-center shadow-md`}>
                          <span className="text-white font-bold text-lg">
                            {exp.company.charAt(0)}
                          </span>
                        </div>
                        <h4 className="text-xl font-semibold text-slate-700">{exp.company}</h4>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <span className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${getCompanyColor(index)} text-white font-medium rounded-full shadow-md`}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="space-y-4">
                    <h5 className="text-lg font-semibold text-slate-700 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                      </svg>
                      Key Responsibilities
                    </h5>
                    {exp.responsibilities.map((responsibility, idx) => (
                      <div
                        key={idx}
                        className="flex items-start group"
                        style={{ animationDelay: `${index * 0.2 + idx * 0.1}s` }}
                      >
                        <div className={`w-6 h-6 ${getTimelineDotColor(index)} rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                          </svg>
                        </div>
                        <span className="text-slate-600 group-hover:text-slate-800 transition-colors duration-300 leading-relaxed">
                          {responsibility}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Skills used */}
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs text-slate-500 font-medium">Technologies:</span>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium">Python</span>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium">Machine Learning</span>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium">Data Analysis</span>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium">Deep Learning</span>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium">Computer Vision</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;