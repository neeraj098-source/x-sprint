'use client';

import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface SimpleInfoPageProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function SimpleInfoPage({ title, description, children }: SimpleInfoPageProps) {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-slate-50 relative via-white to-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h1 
            className="text-4xl md:text-6xl font-bold text-black mb-6 animate-fade-in"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {title}
          </h1>
          <p 
            className="text-gray-600 text-lg md:text-xl animate-fade-in animation-delay-200"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {description}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg max-w-none">
            {children || (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
                <p className="text-gray-400 italic">This page is currently being updated with fresh content. Please check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
