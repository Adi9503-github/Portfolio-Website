import React, { useState, useEffect, useCallback } from "react";
import portfolioData from "../data/portfolioData";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleDownloadResume = useCallback(() => {
    const link = document.createElement("a");
    link.href = portfolioData.hero.resumeLink;
    link.download = "Aditya_B_Anant_Resume.pdf";
    link.click();
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-20 overflow-hidden relative"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-indigo-500/20 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`
          }}
        ></div>
        <div 
          className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-full blur-3xl animate-float animation-delay-200"
          style={{
            transform: `translate(${mousePosition.x * -0.3}px, ${mousePosition.y * -0.3}px)`
          }}
        ></div>
        <div 
          className="absolute bottom-20 left-1/2 w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-teal-500/20 rounded-full blur-3xl animate-float animation-delay-400"
          style={{
            transform: `translate(${mousePosition.x * 0.4}px, ${mousePosition.y * 0.4}px)`
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10 flex items-center justify-center min-h-[80vh]">
        <div className="text-center max-w-4xl">
          {/* Text Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="space-y-6">
              <div className="inline-flex items-center justify-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mx-auto">
                <span className="text-blue-700 text-sm font-medium">👋 Welcome to my portfolio</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-tight">
                Hi, I'm{" "}
                <span className="gradient-text inline-block">
                  {portfolioData.hero.name.split(' ')[2]}
                </span>
              </h1>

              <h2 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
                {portfolioData.hero.title}
              </h2>

              <p className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed mx-auto">
                {portfolioData.hero.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownloadResume}
                className="group btn-primary inline-flex items-center justify-center gap-2 mx-auto sm:mx-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Download Resume
              </button>

              <a
                href={portfolioData.hero.contactLink}
                className="group btn-secondary inline-flex items-center justify-center gap-2 mx-auto sm:mx-0"
              >
                <span>Get in Touch</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </a>
            </div>

            {/* Social Links */}
            
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default Hero;