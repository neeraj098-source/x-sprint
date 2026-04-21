'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, TrendingUp, Award, Users, ArrowRight } from 'lucide-react';

const heroMain = '/images/right_vector2.png';

const HeroSection = () => {
  const imgRef = useRef<HTMLDivElement | null>(null);
  const [isUnderlineAnimated, setIsUnderlineAnimated] = useState(false);

  // Trigger underline animation after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsUnderlineAnimated(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-24 pb-20">
      {/* Add CSS animations in a style tag */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes expandWidth {
          from {
            width: 0%;
            opacity: 0;
          }
          to {
            width: 100%;
            opacity: 1;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
        }
        
        .animate-fade-in-right {
          animation: fadeInRight 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
        }
        
        .expand-width {
          animation: expandWidth 0.8s ease-out forwards;
        }
        
        .float-animation {
          animation: float 4s ease-in-out infinite;
        }
        
        .animation-delay-400 {
          animation-delay: 400ms;
        }
        
        .animation-delay-500 {
          animation-delay: 500ms;
        }
        
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        
        .animation-delay-800 {
          animation-delay: 800ms;
        }
        
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-6 gap-16 items-center">
          {/* Left Content */}
          <div className="col-span-3">
            <h1
              className="mb-6 text-slate-900 animate-fade-in-up animation-delay-400"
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
              </span>
            </h1>

            <p
              className="text-slate-600 mb-8 animate-fade-in-up animation-delay-500"
              style={{ 
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '1.7'
              }}
            >
              Tool-specific virtual internships for Core Engineers.{' '}
              <br />
              <span className="font-semibold text-brand-blue"> Verified by Faculty.</span>
              <span className="font-semibold text-brand-blue"> Accepted by Industry.</span>
            </p>

            <div className="flex flex-wrap gap-4 mb-10 animate-fade-in-up animation-delay-600">
              <button
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 rounded-xl bg-brand-blue text-white font-semibold shadow-lg shadow-brand-blue/20 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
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
                className="px-8 py-4 rounded-xl border-2 border-brand-blue bg-white text-brand-blue font-semibold hover:bg-brand-blue/5 transition-all duration-300 flex items-center gap-2 hover:scale-105 hover:-translate-y-0.5 active:scale-95"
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
            <div className="grid grid-cols-3 gap-6 animate-fade-in-up animation-delay-800">
              {[
                { icon: Users, value: '10K+', label: 'Students' },
                { icon: Award, value: '98%', label: 'Success Rate' },
                { icon: Sparkles, value: '4.9/5', label: 'Rating' }
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110">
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
          <div className="relative animate-fade-in-right animation-delay-400 col-span-3">
            <div className="flex justify-center">
              <div
                className="relative group w-full max-w-3xl float-animation"
                style={{ 
                  perspective: '1200px',
                }}
                onMouseMove={(e) => {
                  const el = imgRef.current;
                  if (!el) return;
                  const rect = el.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  const rotateY = x * 10;
                  const rotateX = -y * 8;
                  el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                }}
                onMouseLeave={() => {
                  const el = imgRef.current;
                  if (!el) return;
                  el.style.transform = 'rotateX(0deg) rotateY(0deg)';
                }}
              >
                <div
                  ref={imgRef}
                  className="relative rounded-2xl overflow-hidden shadow-2xl shadow-brand-blue/20 transition-transform duration-200 ease-out"
                  style={{ 
                    transformStyle: 'preserve-3d',
                    willChange: 'transform'
                  }}
                >
                  <Image
                    src={heroMain}
                    alt="Engineering Software"
                    width={600}
                    height={600}
                    className="w-full h-full object-cover"
                    priority
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;