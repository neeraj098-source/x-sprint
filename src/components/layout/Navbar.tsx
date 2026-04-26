'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Mail, Lock, User, Phone, Calendar, ChevronDown, LogOut, Loader2, ArrowRight } from 'lucide-react';
import { getFirebaseAuth, getGoogleProvider } from '@/lib/firebase-client';

type View = 'login' | 'signup' | 'forgot';

interface AuthedUser {
  id: string;
  name: string;
  email: string;
  role: string;
  emailVerified: boolean;
}

interface FieldErrors {
  email?: string[];
  password?: string[];
  name?: string[];
  phone?: string[];
  dob?: string[];
  studyLevel?: string[];
  referralCode?: string[];
}

const STUDY_LEVEL_OPTIONS = [
  { value: 'NINTH', label: '9th Grade' },
  { value: 'TENTH', label: '10th Grade' },
  { value: 'ELEVENTH', label: '11th Grade' },
  { value: 'TWELFTH', label: '12th Grade' },
  { value: 'COLLEGE_1', label: 'College 1st Year' },
  { value: 'COLLEGE_2', label: 'College 2nd Year' },
  { value: 'COLLEGE_3', label: 'College 3rd Year' },
  { value: 'COLLEGE_4', label: 'College 4th Year' },
  { value: 'GRADUATED', label: 'Graduated' },
];

const inputClass =
  'w-full px-4 py-3 pr-10 border border-brand-blue/20 rounded-xl focus:outline-none focus:border-brand-blue/30 focus:ring-2 focus:ring-brand-blue transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-white text-black placeholder:text-black';
const inputStyle: React.CSSProperties = {
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 400,
  fontSize: '14px',
  color: '#1f2937',
};
const labelStyle: React.CSSProperties = {
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 600,
  color: '#374151',
};
const btnStyle: React.CSSProperties = {
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 600,
  fontSize: '15px',
};

function parseApiError(data: any, httpStatus: number): { message: string; fields: FieldErrors } {
  const code: string = data?.error?.code ?? '';
  const message: string = data?.error?.message ?? data?.message ?? 'Something went wrong. Please try again.';
  const details = data?.error?.details ?? data?.details ?? {};
  const fieldErrors: FieldErrors = details?.errors ?? {};

  const friendlyMessages: Record<string, string> = {
    AUTH_INVALID_CREDENTIALS: 'Invalid email or password. Please try again.',
    AUTH_EMAIL_EXISTS: 'An account with this email already exists.',
    AUTH_PHONE_EXISTS: 'An account with this phone number already exists.',
    AUTH_ACCOUNT_DISABLED: 'Your account has been disabled. Please contact support.',
    AUTH_SESSION_EXPIRED: 'Your session has expired. Please log in again.',
    RATE_LIMITED: 'Too many attempts. Please wait a moment and try again.',
    SERVICE_UNAVAILABLE: 'Service is temporarily unavailable. Please try again shortly.',
    VALIDATION_ERROR: httpStatus === 409
      ? 'An account with this email already exists.'
      : message,
  };

  return {
    message: friendlyMessages[code] ?? message,
    fields: fieldErrors,
  };
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState<View>('login');

  const [authedUser, setAuthedUser] = useState<AuthedUser | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [studyLevel, setStudyLevel] = useState('');
  const [referralCode, setReferralCode] = useState('');

  // Google OAuth state
  const [googleUser, setGoogleUser] = useState<{ idToken?: string; email?: string; name?: string } | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await fetch('/api/auth/session', { credentials: 'include' });
        const data = await res.json().catch(() => null);
        if (data?.success && data?.data?.user) {
          setAuthedUser(data.data.user);
        }
      } catch (err) {
        console.error('Failed to fetch session:', err);
      }
    };
    fetchSession();
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const resetForm = () => {
    setEmail(''); setPassword(''); setName(''); setPhone('');
    setDob(''); setStudyLevel(''); setReferralCode('');
    setGoogleUser(null);
    setError(''); setFieldErrors({}); setSuccessMessage(''); setIsLoading(false);
  };

  const openModal = (v: View) => { resetForm(); setView(v); setShowModal(true); };
  const closeModal = () => { setShowModal(false); resetForm(); };
  const switchView = (v: View) => { resetForm(); setView(v); };

  const handleSignUp = async () => {
    setError(''); setFieldErrors({});

    if (!name.trim()) { setError('Please enter your full name.'); return; }
    if (!email.trim()) { setError('Please enter your email address.'); return; }

    // For Google signup, password is not required
    const isGoogleSignup = !!googleUser?.idToken;
    if (!isGoogleSignup && !password) { setError('Please enter a password.'); return; }

    setIsLoading(true);
    try {
      if (isGoogleSignup) {
        // Google signup - use OAuth API
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            idToken: googleUser.idToken,
            referralCode: referralCode.trim() || undefined,
            profileData: {
              phone: phone.trim() || undefined,
              dob: dob || undefined,
              studyLevel: studyLevel || undefined,
            },
          }),
          credentials: 'include',
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          window.location.replace('/dashboard');
        } else {
          const parsed = parseApiError(data, res.status);
          setError(parsed.message);
          setIsLoading(false);
        }
      } else {
        // Regular signup - use register API
        const body: Record<string, unknown> = { name, email, password };
        if (referralCode.trim()) body.referralCode = referralCode.trim();
        if (phone.trim()) body.phone = phone.trim();
        if (dob) body.dob = dob;
        if (studyLevel) body.studyLevel = studyLevel;

        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          credentials: 'include',
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          setSuccessMessage('Account created! Redirecting to your dashboard.');
          setTimeout(() => {
            window.location.replace('/dashboard');
          }, 1000);
        } else {
          const parsed = parseApiError(data, res.status);
          setError(parsed.message);
          setFieldErrors(parsed.fields);
          setIsLoading(false);
        }
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    setError(''); setFieldErrors({});

    if (!email.trim()) { setError('Please enter your email address.'); return; }
    if (!password) { setError('Please enter a password.'); return; }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setSuccessMessage('Logged in successfully!');
        setTimeout(() => {
          closeModal();
          // Use replace instead of href to avoid history issues
          window.location.replace('/dashboard');
        }, 800);
      } else {
        const parsed = parseApiError(data, res.status);
        setError(parsed.message);
        setIsLoading(false);
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError(''); setFieldErrors({});

    if (!email.trim()) { setError('Please enter your email address.'); return; }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setSuccessMessage('If that email exists, a reset link has been sent. Check your inbox.');
      } else {
        const parsed = parseApiError(data, res.status);
        setError(parsed.message);
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }).catch(() => { });
    setAuthedUser(null);
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setIsLoading(true);
    try {
      const auth = getFirebaseAuth();
      const provider = getGoogleProvider();
      const result = await import('firebase/auth').then(m => m.signInWithPopup(auth, provider));
      const idToken = await result.user.getIdToken();
      const email = result.user.email || '';
      const name = result.user.displayName || '';

      if (view === 'login') {
        // For login view: check if user exists first
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken }),
          credentials: 'include',
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          // User exists - log them in and redirect to dashboard
          window.location.replace('/dashboard');
        } else {
          // User doesn't exist - pre-fill signup form with Google data
          setName(name);
          setEmail(email);
          setGoogleUser({ idToken, email, name });
          setView('signup');
          setIsLoading(false);
        }
      } else {
        // For signup view: pre-fill form with Google data
        setName(name);
        setEmail(email);
        setGoogleUser({ idToken, email, name });
        setView('signup');
        setIsLoading(false);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Google sign-in failed. Please try again.';
      if (message.includes('popup-closed-by-user') || message.includes('Firebase: Error (auth/popup-closed-by-user)')) {
        setError('');
        setIsLoading(false);
        return;
      }
      setError(message);
      setIsLoading(false);
    }
  };

  const FieldError = ({ name }: { name: keyof FieldErrors }) =>
    fieldErrors[name]?.length ? (
      <p className="text-red-500 text-xs mt-1" style={inputStyle}>
        {fieldErrors[name]!.join(' ')}
      </p>
    ) : null;

  const StatusBlock = () => (
    <>
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-red-600 text-sm" style={inputStyle}>{error}</p>
        </div>
      )}
      {successMessage && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3">
          <p className="text-green-700 text-sm font-semibold" style={inputStyle}>{successMessage}</p>
        </div>
      )}
    </>
  );

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-brand-blue/20' : 'bg-transparent'
          }`}
        style={{ animation: 'slideDown 0.6s ease-out' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="relative flex items-center justify-between">
            {/* Logo - Left */}
            <Link href="/" className="flex items-center mt-2 gap-2 transition-transform duration-200 hover:scale-105">
              <Image
                src="/images/logo1.png"
                alt="Sprintern logo"
                width={460}
                height={300}
                className="h-16 w-52 object-cover"
                priority
              />
            </Link>

            {/* Nav Items - Absolutely Centered */}
            <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
              {([
                { label: 'Home', href: '/' },
                { label: 'Courses', href: '/#courses' },
                { label: 'How It Works', href: '/#roadmap' },
              ] as { label: string; href: string }[]).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-slate-900 hover:text-brand-blue transition-all duration-200 relative group hover:-translate-y-0.5 whitespace-nowrap"
                  style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '15px' }}
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
              <Link
                href="/verify"
                className="text-slate-900 hover:text-brand-blue transition-all duration-200 relative group hover:-translate-y-0.5 whitespace-nowrap"
                style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '15px' }}
              >
                Verify Certificate
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue group-hover:w-full transition-all duration-300" />
              </Link>
            </div>

            {/* Auth Buttons - Right */}
            <div className="flex items-center gap-4">
              {authedUser ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen((o) => !o)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-brand-blue/5 transition-all duration-200 group"
                    style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-linear-to-br bg-brand-blue flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {authedUser.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:block text-black group-hover:text-brand-blue transition-colors text-sm max-w-[120px] truncate">
                      {authedUser.name}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-black transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-brand-blue/20 py-1 z-50 animate-scale-up origin-top-right">
                      <div className="px-4 py-3 border-b border-brand-blue/20">
                        <p className="text-sm font-semibold text-black truncate" style={{ fontFamily: "'Poppins', sans-serif" }}>
                          {authedUser.name}
                        </p>
                        <p className="text-xs text-black truncate" style={{ fontFamily: "'Poppins', sans-serif" }}>
                          {authedUser.email}
                        </p>
                        {!authedUser.emailVerified && (
                          <span className="inline-block mt-1 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                            Email not verified
                          </span>
                        )}
                      </div>
                      <Link
                        href="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-black hover:bg-brand-blue/5 hover:text-brand-blue transition-colors"
                        style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                      >
                        My Dashboard
                      </Link>
                      <Link
                        href="/dashboard/wallet"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-black hover:bg-brand-blue/5 hover:text-brand-blue transition-colors"
                        style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                      >
                        Wallet &amp; Referrals
                      </Link>
                      <div className="border-t border-brand-blue/20 my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <button
                    onClick={() => openModal('login')}
                    className="text-black hover:text-brand-blue transition-all duration-200 hover:scale-105"
                    style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '15px' }}
                  >
                    LOGIN
                  </button>
                  <button
                    onClick={() => openModal('signup')}
                    className="px-4 py-2 rounded-xl bg-brand-blue text-white font-semibold shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/40 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 active:scale-95"
                    style={btnStyle}
                  >
                    Start Free Trial
                  </button>

                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {showModal && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-scale-up max-h-[92vh] overflow-y-auto">
            <div className="flex justify-end p-6 pb-0">
              <button onClick={closeModal} className="text-black hover:text-black transition-all">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="px-6 pb-8 pt-4">

              {view === 'login' && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-bold text-black mb-1" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
                      WELCOME BACK, ENGINEER.
                    </h2>
                    <p className="text-black" style={{ ...inputStyle, fontSize: '14px' }}>
                      Continue your sprint exactly where you left off.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 bg-white border border-brand-blue/20 shadow-sm text-black font-semibold py-3 rounded-xl hover:bg-white transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
                    style={{ fontFamily: "'Poppins', sans-serif", fontSize: '15px' }}
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    )}
                    Continue with Google
                  </button>

                  <div className="flex items-center gap-4 -my-1">
                    <div className="flex-1 border-t border-brand-blue/20"></div>
                    <span className="text-xs text-black font-medium tracking-wider" style={{ fontFamily: "'Poppins', sans-serif" }}>OR</span>
                    <div className="flex-1 border-t border-brand-blue/20"></div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>Enter Registered Email</label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="e.g. anujdubey19@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                        className={inputClass}
                        style={inputStyle}
                      />
                      <Mail className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="email" />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>Password</label>
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleLogin()}
                        disabled={isLoading}
                        className={inputClass}
                        style={inputStyle}
                      />
                      <Lock className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="password" />
                  </div>

                  <div className="text-right -mt-2">
                    <button
                      onClick={() => switchView('forgot')}
                      className="text-brand-blue text-sm hover:text-brand-blue transition-all"
                      style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500 }}
                    >
                      Forgot password?
                    </button>
                  </div>

                  <StatusBlock />

                  <button
                    onClick={handleLogin}
                    disabled={isLoading}
                    className="w-full bg-brand-blue text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    style={btnStyle}
                  >
                    {isLoading ? 'LOGGING IN...' : 'LOGIN'}
                  </button>

                  <div className="text-center">
                    <p className="text-black" style={{ ...inputStyle, fontSize: '14px' }}>
                      First time here?{' '}
                      <button onClick={() => switchView('signup')} className="text-brand-blue font-semibold hover:text-brand-blue transition-all" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                        START 14-DAY SPRINT →
                      </button>
                    </p>
                  </div>
                </div>
              )}

              {view === 'signup' && (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl font-bold text-black mb-1" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
                      {googleUser?.idToken ? 'CONFIRM SIGNUP' : 'SETUP YOUR PROFILE'}
                    </h2>
                    <p className="text-black" style={{ ...inputStyle, fontSize: '14px' }}>
                      {googleUser?.idToken
                        ? 'Your Google account will be linked to complete signup.'
                        : 'Join 500+ core engineers mastering industry tools.'}
                    </p>
                  </div>

                  {googleUser?.idToken ? (
                    /* Google account info banner */
                    <div className="p-3 bg-brand-blue/5 border border-brand-blue/30 rounded-lg flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-blue flex items-center justify-center">
                        <User className="w-5 h-5 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-black" style={inputStyle}>{googleUser.name}</p>
                        <p className="text-xs text-black" style={inputStyle}>{googleUser.email}</p>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={isLoading}
                      className="w-full flex items-center justify-center gap-2 bg-white border border-brand-blue/20 shadow-sm text-black font-semibold py-3 rounded-xl hover:bg-white transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
                      style={{ fontFamily: "'Poppins', sans-serif", fontSize: '15px' }}
                    >
                      {isLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                      )}
                      Continue with Google
                    </button>
                  )}

                  <div className="flex items-center gap-4 -my-1">
                    <div className="flex-1 border-t border-brand-blue/20"></div>
                    <span className="text-xs text-black font-medium tracking-wider" style={{ fontFamily: "'Poppins', sans-serif" }}>OR EMAIL</span>
                    <div className="flex-1 border-t border-brand-blue/20"></div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isLoading}
                        className={inputClass}
                        style={inputStyle}
                      />
                      <User className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="name" />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>College Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="yourname@college.edu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                        className={inputClass}
                        style={inputStyle}
                      />
                      <Mail className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="email" />
                  </div>

                  {!googleUser?.idToken && (
                    <div className="space-y-1">
                      <label className="block text-sm text-black" style={labelStyle}>Password</label>
                      <div className="relative">
                        <input
                          type="password"
                          placeholder="Min 8 chars · 1 uppercase · 1 number"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          disabled={isLoading}
                          className={inputClass}
                          style={inputStyle}
                        />
                        <Lock className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                      </div>
                      <FieldError name="password" />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>
                      Phone Number <span className="text-black font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="+91 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={isLoading}
                        className={inputClass}
                        style={inputStyle}
                      />
                      <Phone className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="phone" />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>
                      Date of Birth <span className="text-black font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        disabled={isLoading}
                        className={inputClass}
                        style={inputStyle}
                        max="2010-01-01"
                      />
                      <Calendar className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="dob" />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>
                      Study Level <span className="text-black font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <select
                        value={studyLevel}
                        onChange={(e) => setStudyLevel(e.target.value)}
                        disabled={isLoading}
                        className={`${inputClass} appearance-none bg-white`}
                        style={inputStyle}
                      >
                        <option value="">Select your study level</option>
                        {STUDY_LEVEL_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="studyLevel" />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>
                      Referral Code <span className="text-black font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="FRIEND2025"
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value)}
                      disabled={isLoading}
                      className={inputClass}
                      style={inputStyle}
                    />
                    <p className="text-black text-xs" style={inputStyle}>
                      Have a code? Enter to get ₹50 cashback later.
                    </p>
                    <FieldError name="referralCode" />
                  </div>

                  <StatusBlock />

                  <button
                    onClick={handleSignUp}
                    disabled={isLoading}
                    className="w-full bg-brand-blue text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    style={btnStyle}
                  >
                    {isLoading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
                  </button>

                  <div className="text-center">
                    <p className="text-black" style={{ ...inputStyle, fontSize: '14px' }}>
                      Already have an account?{' '}
                      <button onClick={() => switchView('login')} className="text-brand-blue font-semibold hover:text-brand-blue transition-all" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                        LOGIN HERE
                      </button>
                    </p>
                  </div>
                </div>
              )}

              {view === 'forgot' && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-bold text-black mb-1" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
                      RESET PASSWORD
                    </h2>
                    <p className="text-black" style={{ ...inputStyle, fontSize: '14px' }}>
                      Enter your registered email and we&apos;ll send you a reset link.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm text-black" style={labelStyle}>Registered Email</label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="e.g. anujdubey19@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleForgotPassword()}
                        disabled={isLoading}
                        className={inputClass}
                        style={inputStyle}
                      />
                      <Mail className="absolute right-3 top-3.5 w-5 h-5 text-black pointer-events-none" />
                    </div>
                    <FieldError name="email" />
                  </div>

                  <StatusBlock />

                  <button
                    onClick={handleForgotPassword}
                    disabled={isLoading || !!successMessage}
                    className="w-full bg-brand-blue text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    style={btnStyle}
                  >
                    {isLoading ? 'SENDING...' : 'SEND RESET LINK'}
                  </button>

                  <div className="text-center">
                    <button onClick={() => switchView('login')} className="text-brand-blue font-semibold hover:text-brand-blue transition-all text-sm" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                      ← Back to Login
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
}