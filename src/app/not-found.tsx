'use client';

import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

const poppins: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };
const outfit: React.CSSProperties = { fontFamily: "'Outfit', sans-serif" };

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-blue via-white to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* 404 Visual */}
        <div className="relative mb-8">
          <h1 
            className="text-[150px] md:text-[200px] font-bold text-transparent bg-clip-text bg-brand-blue leading-none"
            style={{ ...outfit, fontWeight: 900, lineHeight: 1 }}
          >
            404
          </h1>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Search className="w-16 h-16 text-brand-blue/20" />
          </div>
        </div>

        <h2 
          className="text-3xl md:text-4xl font-bold text-black mb-4"
          style={{ ...outfit, fontWeight: 800 }}
        >
          Page Not Found
        </h2>
        
        <p 
          className="text-black mb-8 max-w-sm mx-auto"
          style={{ ...poppins, fontSize: '16px', lineHeight: 1.6 }}
        >
          Oops! The page you&apos;re looking for seems to have wandered off. 
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className=" justifyinline-flex items-center-center gap-2 px-8 py-4 rounded-xl bg-brand-blue text-white font-semibold hover:shadow-lg hover:shadow-brand-blue/30 transition-all hover:scale-105"
            style={{ ...poppins, fontWeight: 600 }}
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-brand-blue/20 text-black font-semibold hover:border-brand-blue/30 hover:bg-brand-blue/5 transition-all"
            style={{ ...poppins, fontWeight: 600 }}
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Help Links */}
        <div className="mt-12 pt-8 border-t border-brand-blue/20">
          <p className="text-sm text-black mb-4" style={poppins}>
            Need help? Contact our support team
          </p>
          <a 
            href="mailto:support@sprintern.in"
            className="text-brand-blue hover:text-brand-blue font-medium"
            style={poppins}
          >
            support@sprintern.in
          </a>
        </div>
      </div>
    </div>
  );
}
