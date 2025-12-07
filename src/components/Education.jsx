import React, { useState, useEffect, useCallback } from 'react';
import portfolioData from '../data/portfolioData';

const Education = () => {
  const [animatedItems, setAnimatedItems] = useState([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('education');
      if (element) {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = window.innerHeight - 150;
        if (elementTop < elementVisible) {
          // Animate items one by one
          portfolioData.education.forEach((_, index) => {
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

  const getSchoolColor = useCallback((index) => {
    const colors = [
      'from-blue-500 to-indigo-600',
      'from-purple-500 to-pink-600',
      'from-green-500 to-teal-600',
      'from-orange-500 to-red-600'
    ];
    return colors[index % colors.length];
  }, []);

  const getSchoolIcon = useCallback((index) => {
    const icons = ['🎓', '📚', '🏫', '🎯'];
    return icons[index % icons.length];
  }, []);

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-green-100/50 to-teal-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-br from-yellow-100/50 to-orange-100/50 rounded-full blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${animatedItems.length > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-green-50 border border-green-200 rounded-full mb-6">
            <span className="text-green-700 text-sm font-medium">🎓 Academic Background</span>
          </div>
          <br></br>
          <h2 className="section-title"><span className="gradient-text">Education</span> Journey</h2>
          <p className="section-subtitle">My academic qualifications and achievements</p>
          <div className="section-divider mx-auto"></div>
        </div>

        {/* Education Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {portfolioData.education.map((edu, index) => (
            <div
              key={index}
              className={`relative transition-all duration-1000 ${animatedItems.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 0.2}s` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Card with gradient accent */}
              <div className={`bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden hover-lift ${hoveredIndex === index ? 'shadow-2xl' : ''} transition-all duration-300`}>
                {/* Accent bar */}
                <div className={`h-2 bg-gradient-to-r ${getSchoolColor(index)}`}></div>
                
                <div className="p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-16 h-16 bg-gradient-to-br ${getSchoolColor(index)} rounded-2xl flex items-center justify-center shadow-lg transform ${hoveredIndex === index ? 'rotate-12 scale-110' : ''} transition-all duration-300`}>
                          <span className="text-white text-2xl">{getSchoolIcon(index)}</span>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-slate-800 mb-1">{edu.institution}</h3>
                          <h4 className="text-xl font-semibold text-slate-700">{edu.degree}</h4>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 md:mt-0">
                      <span className={`inline-flex items-center px-4 py-2 bg-gradient-to-r ${getSchoolColor(index)} text-white font-medium rounded-full shadow-md`}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        {edu.duration}
                      </span>
                    </div>
                  </div>

                  {/* GPA Badge */}
                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-full">
                        <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="font-bold text-slate-700">{edu.gpa}</span>
                      </div>
                    </div>
                    
                  </div>

                  {/* Additional details on hover */}
                  {hoveredIndex === index && (
                    <div className="mt-6 pt-6 border-t border-slate-100 animate-fadeIn">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-800">10.0</div>
                          <div className="text-sm text-slate-500">Scale</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-800">151</div>
                          <div className="text-sm text-slate-500">Credits</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-800">2025</div>
                          <div className="text-sm text-slate-500">Graduation</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-600 ${animatedItems.length > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-full">
            <span className="text-green-700 font-medium">📚 Continuous Learning</span>
            <span className="text-green-600">•</span>
            <span className="text-green-600 text-sm">Always expanding knowledge</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;