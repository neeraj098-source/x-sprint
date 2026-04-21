'use client';

import React, { useState } from 'react';
import { Engineering, RocketLaunch, Psychology, WorkspacePremium } from '@mui/icons-material';

const ProblemSolution = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const features = [
    {
      icon: Engineering,
      label: 'FEATURE',
      title: 'Core Engineering Focus',
      description: 'Deep dive into specialized modules including Mechanical, Civil, Electrical, and Chemical Engineering with industry-standard tools.',
      gradient: 'from-sky-400 to-brand-blue',
      bgGradient: 'from-sky-50 to-white',
      shadow: 'shadow-brand-blue/20',
      neonColor: 'rgba(14, 165, 233, 0.4)',
      neonRing: 'rgba(14, 165, 233, 0.2)'
    },
    {
      icon: RocketLaunch,
      label: 'FEATURE',
      title: 'Real Startup Internships',
      description: 'Gain hands-on experience by solving actual problems for high-growth startups and established companies.',
      gradient: 'from-brand-blue to-sky-600',
      bgGradient: 'from-sky-50 to-white',
      shadow: 'shadow-brand-blue/30',
      neonColor: 'rgba(14, 165, 233, 0.5)',
      neonRing: 'rgba(14, 165, 233, 0.3)'
    },
    {
      icon: Psychology,
      label: 'FEATURE',
      title: 'Expert Mentorship',
      description: '1-on-1 sessions with industry leaders from Fortune 500 companies and successful startup founders.',
      gradient: 'from-sky-500 to-sky-700',
      bgGradient: 'from-sky-50 to-white',
      shadow: 'shadow-brand-blue/30',
      neonColor: 'rgba(14, 165, 233, 0.5)',
      neonRing: 'rgba(14, 165, 233, 0.3)'
    },
    {
      icon: WorkspacePremium,
      label: 'FEATURE',
      title: 'Global Certification',
      description: 'Receive industry-recognized credentials verified by faculty and accepted globally upon successful completion.',
      gradient: 'from-sky-400 to-sky-600',
      bgGradient: 'from-sky-50 to-white',
      shadow: 'shadow-brand-blue/30',
      neonColor: 'rgba(14, 165, 233, 0.5)',
      neonRing: 'rgba(14, 165, 233, 0.3)'
    }
  ];

  return (
    <section className="relative py-24 bg-linear-to-b from-brand-blue via-blue to-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{
              fontFamily: "'Outfit', sans-serif",
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.3), 0 4px 6px rgba(0, 0, 0, 0.3)'
            }}
          >
            The Sprintern Advantage
          </h2>
          <p
            className="text-slate-100 max-w-3xl mx-auto"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(16px, 2.5vw, 18px)',
              lineHeight: '1.7',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
            }}
          >
            Experience a premium, enterprise-grade learning environment focused on accelerating your engineering career
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isHovered = hoveredCard === index;

            return (
              <div
                key={index}
                className="relative transition-all duration-500"
                style={{
                  animationDelay: `${index * 100}ms`,
                  filter: hoveredCard !== null && hoveredCard !== index ? 'brightness(1)' : 'brightness(1)',
                  opacity: hoveredCard !== null && hoveredCard !== index ? 1 : 1
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >

                {/* Enhanced Card */}
                <div
                  className="relative rounded-3xl p-8 border transition-all duration-500 ease-out cursor-pointer"
                  style={{
                    borderColor: isHovered ? '#E2E8F0' : '#F1F5F9',
                    background: '#FFFFFF',
                    transform: isHovered
                      ? 'translate(-2px, -2px)'
                      : 'translate(0, 0)'
                  }}
                >

                  {/* Icon and Title Container */}
                  <div className="flex items-start gap-4 mb-4">
                    {/* Enhanced 3D Icon with smooth animation */}
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-2xl bg-brand-blue flex items-center justify-center shadow-lg relative overflow-hidden transition-all duration-500 ease-out`}
                    >
                      <Icon
                        sx={{
                          fontSize: 24,
                          color: 'white',
                        }}
                      />
                    </div>

                    <h3
                      className="text-xl md:text-2xl font-bold text-slate-900 pt-2 flex-1 transition-all duration-500"
                      style={{
                        fontFamily: "'Outfit', sans-serif"
                      }}
                    >
                      {feature.title}
                    </h3>
                  </div>

                  {/* Description with smooth color transition */}
                  <p
                    className="relative z-10 transition-all duration-300 text-black"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '1.6'
                    }}
                  >
                    {feature.description}
                  </p>

                  {/* Animated Bottom Border with Neon pulse */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} rounded-b-3xl transition-all duration-500 ease-out overflow-hidden`}
                    style={{
                      transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left'
                    }}
                  >
                    {/* Animated shine on border */}
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 ease-out"
                      style={{
                        transform: isHovered ? 'translateX(60%)' : 'translateX(-50%)'
                      }}
                    />
                  </div>

                  {/* Decorative Corner Gradient with smooth pulse */}
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} rounded-bl-full transition-opacity duration-500`}
                    style={{ opacity: isHovered ? 0.12 : 0.05 }}
                  />

                  {/* Floating particles effect on hover */}
                  {isHovered && (
                    <>
                      <div
                        className="absolute rounded-full bg-gradient-to-br opacity-0 animate-float"
                        style={{
                          top: '16px',
                          right: '16px',
                          width: '8px',
                          height: '8px',
                          backgroundImage: `linear-gradient(to bottom right, ${feature.gradient.includes('blue') ? '#3b82f6' : feature.gradient.includes('purple') ? '#a855f7' : feature.gradient.includes('orange') ? '#f97316' : '#10b981'}, ${feature.gradient.includes('cyan') ? '#06b6d4' : feature.gradient.includes('pink') ? '#ec4899' : feature.gradient.includes('red') ? '#ef4444' : '#14b8a6'})`,
                          animation: 'float 3s ease-in-out infinite',
                          opacity: 0.6
                        }}
                      />
                      <div
                        className="absolute rounded-full bg-gradient-to-br animate-float"
                        style={{
                          top: '32px',
                          right: '48px',
                          width: '6px',
                          height: '6px',
                          backgroundImage: `linear-gradient(to bottom right, ${feature.gradient.includes('blue') ? '#06b6d4' : feature.gradient.includes('purple') ? '#ec4899' : feature.gradient.includes('orange') ? '#f59e0b' : '#14b8a6'}, ${feature.gradient.includes('cyan') ? '#3b82f6' : feature.gradient.includes('pink') ? '#a855f7' : feature.gradient.includes('red') ? '#f97316' : '#10b981'})`,
                          animation: 'float 3s ease-in-out infinite 0.5s',
                          opacity: 0.5
                        }}
                      />
                      <div
                        className="absolute rounded-full bg-gradient-to-br animate-float"
                        style={{
                          top: '48px',
                          right: '32px',
                          width: '4px',
                          height: '4px',
                          backgroundImage: `linear-gradient(to bottom right, ${feature.gradient.includes('blue') ? '#8b5cf6' : feature.gradient.includes('purple') ? '#f472b6' : feature.gradient.includes('orange') ? '#fb923c' : '#5eead4'}, ${feature.gradient.includes('cyan') ? '#06b6d4' : feature.gradient.includes('pink') ? '#a855f7' : feature.gradient.includes('red') ? '#f97316' : '#14b8a6'})`,
                          animation: 'float 3s ease-in-out infinite 1s',
                          opacity: 0.4
                        }}
                      />
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
