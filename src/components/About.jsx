import React, { useState, useEffect, useCallback } from 'react';
import portfolioData from '../data/portfolioData';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('about');
      if (element) {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = window.innerHeight - 100;
        if (elementTop < elementVisible) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    { name: 'Data Analysis', icon: '📊', color: 'blue' },
    { name: 'Machine Learning', icon: '🤖', color: 'purple' },
    { name: 'Python', icon: '🐍', color: 'green' },
    { name: 'Deep Learning', icon: '🧠', color: 'indigo' },
    { name: 'Problem Solving', icon: '💡', color: 'yellow' },
    { name: 'Predictive Modeling', icon: '📈', color: 'pink' }
  ];

  const getSkillColor = useCallback((color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
      purple: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100',
      green: 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
      indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100',
      yellow: 'bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100',
      pink: 'bg-pink-50 text-pink-700 border-pink-200 hover:bg-pink-100'
    };
    return colors[color] || colors.blue;
  }, []);

  // Image source preference: hero.image -> about.imageUrl
  const heroImage = portfolioData?.hero?.image;
  const aboutImage = portfolioData?.about?.imageUrl;
  const imgSrc = heroImage || (aboutImage && aboutImage.trim() !== "" ? aboutImage : null);

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-20 w-64 h-64 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-full blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-6">
            <span className="text-blue-700 text-sm font-medium">👨‍💻 About Me</span>
          </div>
          <br></br>
          <h2 className="section-title">Discover <span className="gradient-text">My Story</span></h2>
          <p className="section-subtitle">Learn more about my journey, expertise, and what drives my passion for data science</p>
          <div className="section-divider mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual Section */}
          <div className={`flex justify-center transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              {/* Main card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-slate-100 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative z-10">
                    {/* Image with fallback to initials */}
                    {imgSrc && !imgError ? (
                      <div className="w-32 h-32 mx-auto mb-6 rounded-2xl overflow-hidden shadow-lg">
                        <img
                          src={imgSrc}
                          alt={portfolioData?.hero?.name || 'Profile'}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                          onError={() => setImgError(true)}
                        />
                      </div>
                    ) : (
                      <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg mb-6">
                        <span className="text-white text-4xl font-bold">
                          {portfolioData?.hero?.name ? portfolioData.hero.name.split(' ').map(n => n[0]).join('') : 'PS'}
                        </span>
                      </div>
                    )}

                    <h3 className="text-2xl font-bold text-slate-800 text-center mb-2">{portfolioData?.hero?.name}</h3>
                    <p className="text-slate-600 text-center mb-4">{portfolioData?.hero?.title}</p>
                    <div className="flex justify-center gap-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">Fresher</div>
                        <div className="text-sm text-slate-500">Years Experience</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-indigo-600">5+ projects</div>
                        <div className="text-sm text-slate-500">Projects</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">10+</div>
                        <div className="text-sm text-slate-500">Technologies</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-float">
                <span className="text-white text-2xl">🚀</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg animate-float animation-delay-200">
                <span className="text-white text-xl">💡</span>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className={`space-y-8 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover-lift">
              <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">👋</span>
                </span>
                Who I Am
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                {portfolioData?.about?.summary}
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                With a strong foundation in data analytics and machine learning, I'm passionate about solving complex problems and turning data into meaningful insights. My experience spans across various domains including financial risk assessment, traffic optimization, and environmental monitoring.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover-lift">
              <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">⚡</span>
                </span>
                Core Competencies
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className={`group relative px-4 py-3 ${getSkillColor(skill.color)} border rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-md cursor-pointer`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="font-medium text-sm">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center lg:text-left">
              <a
                href="#contact"
                className="group btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <span>Let's Work Together</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;