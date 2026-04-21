'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, TrendingUp, Award, Users, ArrowRight } from 'lucide-react';
import { BackgroundEffect } from './BackgroundEffect';
import { FloatingParticles } from './FloatingParticles';

const heroMain = '/images/hero (1).svg';

const HeroSection = () => {
  const imgRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-24 pb-20">
      {/* Animated Background Elements */}
      <BackgroundEffect variant="gradient" />
      <FloatingParticles count={15} color="#4CAEF1" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-fade-in animation-delay-300 relative group bg-slate-100 border border-slate-200"
            >
              <Sparkles className="w-4 h-4 text-brand-blue" />
              <span 
                className="text-slate-900"
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '14px'
                }}
              >
                Transform Your Career in 14 Days
              </span>
            </div>

            <h1
              className="mb-6 text-slate-900 animate-fade-in animation-delay-400"
              style={{ 
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                fontSize: '56px',
                lineHeight: '1.1'
              }}
            >
              Get Industrial Experience in{' '}
              <span className="relative inline-block text-brand-blue">
                14 Days
                <div
                  className="absolute -bottom-2 left-0 right-0 h-2 bg-brand-blue/20 rounded animate-expand-width animation-delay-1000"
                />
              </span>
            </h1>

            <p
              className="text-slate-600 mb-8 animate-fade-in animation-delay-500"
              style={{ 
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '1.7'
              }}
            >
              Tool-specific virtual internships for Core Engineers.{' '}
              <span className="font-semibold text-brand-blue"> Verified by Faculty.</span>
              <span className="font-semibold text-brand-blue"> Accepted by Industry.</span>
            </p>

            <div
              className="flex flex-wrap gap-4 mb-10 animate-fade-in animation-delay-600"
            >
              <button
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 rounded-xl bg-brand-blue text-white font-semibold shadow-lg shadow-brand-blue/20 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '16px'
                }}
              >
                Explore Internships
                <TrendingUp className="w-5 h-5 text-white" />
              </button>


              <Link
                href="/courses"
                className="px-8 py-4 rounded-xl border-2 border-brand-blue bg-white text-brand-blue font-semibold hover:bg-brand-blue/5 transition-all flex items-center gap-2 hover:scale-105 hover:-translate-y-0.5 active:scale-95"
                style={{ 
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '16px'
                }}
              >
                Try Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div
              className="grid grid-cols-3 gap-6 animate-fade-in animation-delay-800"
            >
              {[
                { icon: Users, value: '10K+', label: 'Students' },
                { icon: Award, value: '98%', label: 'Success Rate' },
                { icon: Sparkles, value: '4.9/5', label: 'Rating' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div 
                    className="text-slate-900 mb-1"
                    style={{ 
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 700,
                      fontSize: '20px'
                    }}
                  >
                    {stat.value}
                  </div>
                  <div 
                    className="text-slate-600"
                    style={{ 
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 400,
                      fontSize: '13px'
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - 3D Card Grid */}
          <div className="relative animate-fade-in-right animation-delay-400">
            <div className="flex justify-center">
              {[
                { img: heroMain, delay: 500 }
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative group animate-fade-in-up w-full max-w-3xl"
                  style={{ 
                    perspective: '1200px',
                    animationDelay: `${item.delay}ms`
                  }}
                  onMouseMove={(e) => {
                    const el = imgRef.current;
                    if (!el) return;
                    const rect = el.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;
                    const rotateY = x * 14;
                    const rotateX = -y * 10;
                    el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
                  }}
                  onMouseLeave={() => {
                    const el = imgRef.current;
                    if (!el) return;
                    el.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
                  }}
                >
                  <div
                    ref={imgRef}
                    className="relative rounded-2xl overflow-hidden shadow-2xl shadow-brand-blue/20 transition-transform duration-500"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="absolute inset-0 bg-linear-to-br from-brand-blue/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                    <Image
                      src={item.img}
                      alt="Engineering Software"
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover"
                      priority
                    />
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

export default HeroSection;
