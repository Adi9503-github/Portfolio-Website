import React, { useState, useEffect, useCallback } from 'react';
import portfolioData from '../data/portfolioData';

const Skills = () => {
  const [animatedSections, setAnimatedSections] = useState([]);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('skills');
      if (element) {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = window.innerHeight - 150;
        if (elementTop < elementVisible) {
          // Animate sections one by one
          const sections = ['programming', 'ml', 'tools', 'soft'];
          sections.forEach((section, index) => {
            setTimeout(() => {
              setAnimatedSections(prev => [...prev, section]);
            }, index * 300);
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getSkillLevel = useCallback((skill) => {
    // Simulate skill levels based on skill name
    const advancedSkills = ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning', 'Deep Learning'];
    const intermediateSkills = ['JavaScript', 'SQL', 'Tableau', 'Git', 'Docker', 'React', 'OpenCV'];
    
    if (advancedSkills.includes(skill)) return 'advanced';
    if (intermediateSkills.includes(skill)) return 'intermediate';
    return 'beginner';
  }, []);

  const getSkillColor = useCallback((level) => {
    const colors = {
      advanced: 'bg-gradient-to-r from-green-500 to-emerald-600',
      intermediate: 'bg-gradient-to-r from-blue-500 to-indigo-600',
      beginner: 'bg-gradient-to-r from-yellow-500 to-orange-500'
    };
    return colors[level];
  }, []);

  const skillCategories = [
    {
      id: 'programming',
      title: 'Programming Languages',
      skills: portfolioData.skills.programming,
      icon: '💻',
      bgColor: 'from-blue-500 to-indigo-600',
      description: 'Languages and frameworks I use to build solutions'
    },
    {
      id: 'ml',
      title: 'Machine Learning & AI',
      skills: portfolioData.skills.machineLearning,
      icon: '🤖',
      bgColor: 'from-green-500 to-teal-600',
      description: 'ML frameworks and data science techniques'
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      skills: portfolioData.skills.tools,
      icon: '🛠️',
      bgColor: 'from-purple-500 to-pink-600',
      description: 'Development tools and platforms'
    },
    {
      id: 'soft',
      title: 'Professional Skills',
      skills: portfolioData.skills.softSkills,
      icon: '👥',
      bgColor: 'from-orange-500 to-red-600',
      description: 'Soft skills that enhance collaboration and delivery'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-br from-orange-100/50 to-red-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${animatedSections.length > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-orange-50 border border-orange-200 rounded-full mb-6">
            <span className="text-orange-700 text-sm font-medium">🚀 Technical Expertise</span>
          </div>
          <br></br>
          <h2 className="section-title">Skills & <span className="gradient-text">Technologies</span></h2>
          <p className="section-subtitle">Here are the technologies and skills I've acquired through my experience and projects</p>
          <div className="section-divider mx-auto"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div
              key={category.id}
              className={`transition-all duration-1000 ${animatedSections.includes(category.id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 0.3}s` }}
            >
              <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden hover-lift">
                {/* Header */}
                <div className={`h-2 bg-gradient-to-r ${category.bgColor}`}></div>
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${category.bgColor} rounded-2xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300`}>
                      <span className="text-white text-2xl">{category.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800">{category.title}</h3>
                      <p className="text-slate-600 text-sm mt-1">{category.description}</p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill, idx) => {
                      const level = getSkillLevel(skill);
                      return (
                        <div
                          key={idx}
                          className="group relative"
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onMouseLeave={() => setHoveredSkill(null)}
                        >
                          <div className={`px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl hover:shadow-md transition-all duration-300 hover:scale-105 cursor-pointer`}>
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-slate-700 text-sm">{skill}</span>
                              <div className={`w-3 h-3 rounded-full ${getSkillColor(level)} ${hoveredSkill === skill ? 'scale-125' : ''} transition-transform duration-300`}></div>
                            </div>
                          </div>
                          
                          {/* Tooltip on hover */}
                          {hoveredSkill === skill && (
                            <div className="absolute z-10 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-slate-800 text-white text-xs rounded-lg shadow-lg whitespace-nowrap">
                              <div className="font-medium capitalize">{level}</div>
                              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                                <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800"></div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Skill level indicator */}
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600"></div>
                        <span className="text-slate-600">Advanced</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                        <span className="text-slate-600">Intermediate</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500"></div>
                        <span className="text-slate-600">Beginner</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-600 ${animatedSections.length > 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover-lift transition-all duration-300">
              <div className="text-3xl font-bold text-slate-800 mb-2">10+</div>
              <div className="text-sm text-slate-600">Technologies</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover-lift transition-all duration-300">
              <div className="text-3xl font-bold text-slate-800 mb-2">5+</div>
              <div className="text-sm text-slate-600">Projects</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover-lift transition-all duration-300">
              <div className="text-3xl font-bold text-slate-800 mb-2">Fresher</div>
              <div className="text-sm text-slate-600">Years Experience</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover-lift transition-all duration-300">
              <div className="text-3xl font-bold text-slate-800 mb-2">2 Industry Accredited</div>
              <div className="text-sm text-slate-600">Certificates</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;