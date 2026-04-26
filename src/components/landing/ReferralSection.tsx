'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Wallet, Users, Gift, Star, TrendingUp, CheckCircle2, Zap, Rocket, Target, Award, ArrowRight, Share2, Clock, Shield } from 'lucide-react';

const ReferralSection = () => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const router = useRouter();

  const steps = [
    {
      icon: Share2,
      title: 'Share Your Link',
      description: 'Get your unique referral code instantly after signup. Share it with friends via WhatsApp, email, or social media.',
      highlight: 'No limits on referrals',
      gradient: 'from-sky-400 to-sky-600',
      color: '#0EA5E9',
      delay: 500,
      activities: [
        'Instant unique referral code generation',
        'Share via WhatsApp, Email, or Social Media',
        'Track clicks and conversions in real-time'
      ]
    },
    {
      icon: Wallet,
      title: 'Earn Rewards',
      description: 'Get ₹50 credited instantly when your friend enrolls. Track your growing earnings in real-time dashboard.',
      highlight: 'Instant credit to wallet',
      gradient: 'from-sky-500 to-blue-600',
      color: '#3B82F6',
      delay: 600,
      activities: [
        '₹50 per successful referral',
        'Real-time earnings dashboard',
        'Withdraw or reinvest anytime'
      ]
    },
    {
      icon: Gift,
      title: 'Unlock Benefits',
      description: 'Use your accumulated credits for any course. No expiry dates, no hidden charges - full flexibility.',
      highlight: 'Lifetime validity',
      gradient: 'from-brand-blue to-sky-700',
      color: '#1D4ED8',
      delay: 700,
      activities: [
        'Use credits for any course enrollment',
        'No minimum withdrawal limit',
        'Combine with other offers'
      ]
    }
  ];

  const stats = [
    { value: '₹50', label: 'Per Referral', icon: TrendingUp },
    { value: '2,500+', label: 'Active Referrers', icon: Users },
    { value: '₹15L+', label: 'Total Earned', icon: Award },
    { value: '24/7', label: 'Support Available', icon: Clock }
  ];

  return (
    <section id="referral" className="relative py-24 bg-gradient-to-br from-sky-900 via-sky-600 to-sky-900 overflow-hidden">


      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in animation-delay-200"
            style={{
              fontFamily: "'Outfit', sans-serif",
              lineHeight: '1.1'
            }}
          >
            Learn for Free?
            <br />
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
              Yes, It's Possible!
            </span>
          </h2>

          <p
            className="text-white/90 max-w-2xl mx-auto animate-fade-in animation-delay-300"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(16px, 2.5vw, 18px)',
              lineHeight: '1.7'
            }}
          >
            Share the gift of learning with your friends and earn rewards for every successful enrollment
          </p>

        </div>


        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isHovered = hoveredStep === index;

            return (
              <div
                key={index}
                className="relative group animate-fade-in-up"
                style={{ animationDelay: `${step.delay}ms` }}
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                {/* Enhanced 3D Shadow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-30 rounded-3xl transition-all duration-500 ease-out blur-sm`}
                  style={{
                    transform: isHovered ? 'translate(4px, 4px)' : 'translate(4px, 4px)'
                  }}
                />

                {/* Glassmorphic Card */}
                <div
                  className="relative backdrop-blur-xl rounded-3xl overflow-hidden border transition-all duration-500 ease-out"
                  style={{
                    borderColor: isHovered ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)',
                    background: isHovered
                      ? 'rgba(255, 255, 255, 0.15)'
                      : 'rgba(255, 255, 255, 0.1)',
                    boxShadow: isHovered
                      ? `0 25px 60px rgba(0, 0, 0, 0.3), inset 0 0 40px rgba(255, 255, 255, 0.15)`
                      : '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 0 20px rgba(255, 255, 255, 0.1)'
                  }}
                >
                  {/* Gradient Top Border */}
                  <div className={`h-1.5 bg-gradient-to-r ${step.gradient} relative overflow-hidden`}>
                    <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out`} />
                    {isHovered && (
                      <div className="absolute inset-0 animate-pulse"
                        style={{ boxShadow: `0 0 8px ${step.color}, 0 0 16px ${step.color}` }}
                      />
                    )}
                  </div>

                  <div className="p-8 relative">
                    {/* Icon & Step Number */}
                    <div className="flex items-start justify-between mb-6">
                      {/* Enhanced 3D Icon */}
                      <div
                        className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center transition-all duration-500 ease-out`}
                        style={{
                          boxShadow: isHovered
                            ? `0 20px 40px rgba(0, 0, 0, 0.3), inset 0 -4px 8px rgba(0, 0, 0, 0.2), 0 0 0 2px rgba(255, 255, 255, 0.2)`
                            : `0 12px 24px rgba(0, 0, 0, 0.2), inset 0 -2px 4px rgba(0, 0, 0, 0.1)`,
                        }}
                      >
                        <Icon className="w-10 h-10 text-white relative z-10" strokeWidth={1.5} />
                      </div>

                      {/* Step Number */}
                      <div
                        className="text-white/20 relative z-10 transition-all duration-500"
                        style={{
                          fontFamily: "'Outfit', sans-serif",
                          fontWeight: 900,
                          fontSize: '48px',
                          textShadow: isHovered ? `0 0 20px ${step.color}` : 'none'
                        }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>

                    {/* Highlight Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm mb-4">
                      <Zap className="w-3.5 h-3.5 text-yellow-300" />
                      <span
                        className="text-xs font-semibold text-white/90"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {step.highlight}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-white mb-3 transition-all duration-500 ${
                        isHovered ? `bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent` : ''
                      }`}
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 700,
                        fontSize: 'clamp(20px, 3vw, 24px)',
                        lineHeight: '1.3'
                      }}
                    >
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-white/80 mb-6 transition-colors duration-300"
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '1.6'
                      }}
                    >
                      {step.description}
                    </p>

                    {/* Activities List */}
                    <div className="space-y-2.5">
                      {step.activities.map((activity, actIdx) => (
                        <div
                          key={actIdx}
                          className="flex items-start gap-2.5 transition-all duration-300"
                          style={{
                            transform: isHovered ? 'translateX(2px)' : 'translateX(0)',
                            transitionDelay: `${actIdx * 50}ms`
                          }}
                        >
                          <div className={`shrink-0 w-5 h-5 rounded-lg bg-gradient-to-br ${step.gradient} flex items-center justify-center mt-0.5`}>
                            <CheckCircle2 className="w-3 h-3 text-white" strokeWidth={3} />
                          </div>
                          <span
                            className="text-white/80 flex-1 text-sm"
                            style={{ fontFamily: "'Poppins', sans-serif", fontSize: '12px', lineHeight: '1.5' }}
                          >
                            {activity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${step.gradient} rounded-bl-full transition-opacity duration-500`}
                    style={{ opacity: isHovered ? 0.15 : 0.05 }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced CTA Button */}
        <div className="text-center animate-fade-in animation-delay-800">
          <button
            onClick={() => router.push('/dashboard/referrals')}
            className="group relative px-12 py-5 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 inline-block"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: '18px'
            }}
          >
            {/* 3D Shadow layers */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl transform translate-y-2 group-hover:translate-y-3 transition-all duration-300 ease-out" />
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-2xl transform translate-y-1 opacity-70" />

            {/* Neon glow on hover */}
            <div className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
              style={{ background: 'radial-gradient(circle at center, rgba(251, 146, 60, 0.6), transparent 70%)' }}
            />

            {/* Button gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-yellow-300 to-orange-400" />

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

            {/* Inner highlight */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent rounded-2xl" />

            <span className="relative text-purple-900 z-10 flex items-center justify-center gap-3">
              Get Your Referral Link
              <TrendingUp className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
          </button>

          <p
            className="text-white/70 mt-4 animate-fade-in animation-delay-1000"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 400,
              fontSize: '14px'
            }}
          >
            Join 2,500+ students already earning credits
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        
        @keyframes float-rotate {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(10deg);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-scale-in {
          animation: scale-in 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-blob {
          animation: blob 7s infinite ease-in-out;
        }
        
        .animate-float-rotate {
          animation: float-rotate 4s infinite ease-in-out;
        }
        
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        
        .animation-delay-300 {
          animation-delay: 300ms;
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
        
        .animation-delay-700 {
          animation-delay: 700ms;
        }
        
        .animation-delay-800 {
          animation-delay: 800ms;
        }
        
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
        
        .animation-delay-2000 {
          animation-delay: 2000ms;
        }
        
        .animation-delay-4000 {
          animation-delay: 4000ms;
        }
      `}</style>
    </section>
  );
};

export default ReferralSection;