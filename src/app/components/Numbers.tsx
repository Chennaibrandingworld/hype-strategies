import React, { useEffect, useRef, useState } from 'react'

export const Numbers = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    { number: "10+", label: "SATISFIED CLIENTS", icon: "👥" },
    { number: "5+", label: "GLOBAL TEAM MEMBERS", icon: "🌎" },
    { number: "10+", label: "PROJECTS COMPLETED", icon: "🚀" },
    { number: "3+", label: "YEARS IN BUSINESS", icon: "⭐" }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-50 via-white to-pink-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-blue-200/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float animation-delay-4000"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Animated Stats Grid - Cards Only */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`group relative p-8 rounded-3xl bg-white/70 backdrop-blur-sm border border-white/50 shadow-2xl hover:shadow-3xl transform transition-all duration-700 hover:-translate-y-3 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Background Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-500/5 via-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-[1px]">
                <div className="w-full h-full rounded-3xl bg-white/70 backdrop-blur-sm"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Icon */}
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-500">
                  {stat.icon}
                </div>
                
                {/* Number with Counting Animation */}
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4 group-hover:from-pink-600 group-hover:to-purple-600 transition-all duration-500">
                  {stat.number}
                </div>
                
                {/* Label */}
                <h3 className="text-lg font-semibold text-gray-600 uppercase tracking-wider mb-3 group-hover:text-gray-800 transition-colors duration-300">
                  {stat.label}
                </h3>
                
                {/* Animated Underline */}
                <div className="w-0 group-hover:w-12 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto transition-all duration-500"></div>
              </div>

              {/* Floating Particles */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500"></div>
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 animation-delay-300"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-300 {
          animation-delay: 0.3s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}