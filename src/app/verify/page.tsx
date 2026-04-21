'use client';

import React, { useState } from 'react';
import { SimpleInfoPage } from '@/components/layout/SimpleInfoPage';
import { Search, Loader2, CheckCircle, XCircle } from 'lucide-react';

export default function VerifyPage() {
  const [certId, setCertId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<'success' | 'not-found' | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;
    
    setLoading(true);
    setResult(null);
    
    // Simulate verification
    setTimeout(() => {
      setLoading(false);
      // For demo purposes, any ID starting with "CERT" is valid
      setResult(certId.toUpperCase().startsWith('CERT') ? 'success' : 'not-found');
    }, 1500);
  };

  return (
    <SimpleInfoPage 
      title="Verify Certificate" 
      description="Enter your unique certificate ID to verify its authenticity and access the digital credentials."
    >
      <div className="bg-white p-8 rounded-3xl border shadow-xl shadow-brand-blue/5 max-w-2xl mx-auto">
        <form onSubmit={handleVerify} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Certificate ID
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. CERT-123-ABC"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
                className="w-full px-5 py-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading || !certId.trim()}
            className="w-full py-4 bg-brand-blue text-white rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify Now'}
          </button>
        </form>

        {result === 'success' && (
          <div className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-200 animate-fade-in">
            <div className="flex items-center gap-4 text-green-700">
              <CheckCircle className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-bold">Certificate Verified!</p>
                <p className="text-sm">This is a valid certificate issued by Sprintern.</p>
              </div>
            </div>
          </div>
        )}

        {result === 'not-found' && (
          <div className="mt-8 p-6 bg-red-50 rounded-2xl border border-red-200 animate-fade-in">
            <div className="flex items-center gap-4 text-red-700">
              <XCircle className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-bold">Invalid Certificate ID</p>
                <p className="text-sm">We couldn't find a certificate with this ID. Please check and try again.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimpleInfoPage>
  );
}
