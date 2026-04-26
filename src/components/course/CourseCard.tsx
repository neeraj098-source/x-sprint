'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Clock, Users, Star, CheckCircle2, Sparkles, Award } from 'lucide-react';
import type { Course } from '@/lib/api';

interface CourseCardProps {
  course: Course;
  index?: number;
  popular?: boolean;
  purchased?: boolean;
}

const getBranchGradient = (branch: string): string => {
  const normalized = branch.toLowerCase();
  // Using variations of Sky Blue for different branches to keep them visually distinct but brand-consistent
  if (normalized.includes('chemical')) return 'from-sky-500 to-blue-600';
  if (normalized.includes('civil')) return 'from-sky-400 to-sky-600';
  if (normalized.includes('mechanical')) return 'from-brand-blue to-blue-700';
  if (normalized.includes('electrical')) return 'from-sky-500 to-brand-blue';
  if (normalized.includes('electronic') || normalized.includes('ece')) return 'from-cyan-500 to-sky-600';
  if (normalized.includes('computer') || normalized.includes('it') || normalized.includes('cse') || normalized.includes('cs')) return 'from-sky-600 to-blue-800';
  return 'from-sky-500 to-sky-700';
};

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(price);
};

export function CourseCard({ course, index = 0, popular = false, purchased = false }: CourseCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();
  const gradient = getBranchGradient(course.affiliatedBranch);
  const tags = Array.isArray(course.tags) ? course.tags : [];
  const features = tags.slice(0, 4);
  const tools = tags.slice(0, 3);

  // Calculate discount
  const originalPrice = Math.round(course.coursePrice * 1.5);
  const hasDiscount = course.coursePrice < originalPrice;

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="block"
    >
      <div
        className="relative group animate-fade-in-up"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        {/* Popular Badge - Enhanced with Neon Glow */}
        {popular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
            <div className="relative">
              {/* Badge Neon Glow */}
              <div className="absolute inset-0 rounded-full blur-lg opacity-70"
                style={{ boxShadow: '0 0 30px rgba(14, 165, 233, 0.4)' }}
              />
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-linear-to-r from-sky-400 to-brand-blue shadow-lg border border-sky-300/50">
                <Sparkles className="w-4 h-4 text-white" />
                <span
                  className="text-white"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: '12px'
                  }}
                >
                  MOST POPULAR
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced 3D Shadow */}
        <div 
          className={`absolute inset-0 bg-linear-to-br ${gradient} rounded-3xl translate-y-0 translate-x-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300`} 
        />

        {/* Multi-layer Neon Glow - Enhanced */}
        <div 
          className={`absolute -inset-3 rounded-3xl bg-linear-to-br ${gradient} opacity-0 blur-2xl`} 
        />
        <div 
          className={`absolute -inset-1 rounded-3xl bg-linear-to-br ${gradient} opacity-0 blur-xl`} 
        />

        {/* Glassmorphic Card Container - Enhanced */}
        <div 
          className="relative backdrop-blur-xl rounded-3xl overflow-hidden shadow-lg border-2 transition-all duration-300 group-hover:shadow-xl"
          style={{
            borderColor: popular ? 'rgba(14, 165, 233, 0.3)' : 'rgba(243, 244, 246, 0.5)',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.85) 100%)',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)'
          }}
        >
          <div
            className={`pointer-events-none absolute inset-0 rounded-3xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
            style={{
              borderColor: popular ? 'rgba(14, 165, 233, 0.28)' : 'rgba(14, 165, 233, 0.16)'
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: popular
                ? 'linear-gradient(135deg, rgba(14, 165, 233, 0.08), rgba(255, 255, 255, 0))'
                : 'linear-gradient(135deg, rgba(14, 165, 233, 0.08), rgba(59, 130, 246, 0.04), rgba(255, 255, 255, 0))'
            }}
          />

          {/* Header with Enhanced Gradient Background */}
          <div className={`relative p-4 bg-linear-to-br ${gradient} overflow-hidden`}>
            {/* Animated Pattern */}
            <div className="absolute inset-0 opacity-3">
              <div 
                className="absolute inset-0" 
                style={{
                  backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} 
              />
            </div>

            {/* Branch Badge & Rating */}
            <div className="relative flex items-center justify-between mb-4">
              <span
                className="px-3 py-1 rounded-full bg-white/30 backdrop-blur-md text-white border border-white/40"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '12px',
                  letterSpacing: '0.5px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                }}
              >
                {course.affiliatedBranch}
              </span>

              {/* Rating with enhanced glow */}
              <div 
                className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/30 backdrop-blur-md border border-white/40"
                style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }}
              >
                <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                <span
                  className="text-white"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: '13px'
                  }}
                >
                  5.0
                </span>
              </div>
            </div>

            {/* Title - Enhanced */}
            <h3
              className="text-white mb-3 relative"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(20px, 3vw, 24px)',
                lineHeight: '1.3',
                minHeight: '62px',
                textShadow: 'none'
              }}
            >
              {course.courseName}
            </h3>

            {/* Tools - Enhanced */}
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 rounded bg-white/30 backdrop-blur-md text-white border border-white/40"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 500,
                    fontSize: '11px',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Content - Enhanced */}
          <div className="p-6 relative">
            {/* Stats - Enhanced */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-brand-blue/20">
              <div className="flex items-center gap-2 text-black">
                <Clock className="w-4 h-4" />
                <span
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 500,
                    fontSize: '14px'
                  }}
                >
                  14 Days
                </span>
              </div>
              <div className="w-1 h-1 rounded-full bg-white" />
              <div className="flex items-center gap-2 text-black">
                <Users className="w-4 h-4" />
                <span
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 500,
                    fontSize: '14px'
                  }}
                >
                  New
                </span>
              </div>
            </div>

            {/* Features with stagger animation - Enhanced */}
            <div className="space-y-3 mb-6">
              {features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start gap-2"
                  style={{
                    transform: 'translateX(0)',
                    transitionDelay: `${idx * 50}ms`
                  }}
                >
                  <div 
                    className="shrink-0 w-5 h-5 rounded-lg bg-linear-to-br from-green-400 to-emerald-500 flex items-center justify-center mt-0.5"
                    style={{
                      boxShadow: '0 2px 8px rgba(52, 211, 153, 0.2)',
                      transform: 'scale(1)'
                    }}
                  >
                    <CheckCircle2 className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                  <span
                    className="text-black"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '1.5'
                    }}
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Section - Enhanced with 3D Effect */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`bg-linear-to-r ${gradient} bg-clip-text text-transparent`}
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 800,
                      fontSize: 'clamp(28px, 4vw, 32px)'
                    }}
                  >
                    {formatPrice(course.coursePrice)}
                  </span>
                  {hasDiscount && (
                    <span
                      className="text-black line-through"
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 500,
                        fontSize: '16px'
                      }}
                    >
                      {formatPrice(originalPrice)}
                    </span>
                  )}
                </div>
                {hasDiscount && (
                  <span
                    className="text-green-600"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      fontSize: '12px'
                    }}
                  >
                    Limited Time Offer
                  </span>
                )}
              </div>
              {purchased && (
                <span
                  className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Already Purchased
                </span>
              )}
            </div>

            {/* Enhanced 3D CTA Button */}
            <button
              onClick={async (e) => {
                e.preventDefault(); // stop the parent Link from firing
                e.stopPropagation();
                try {
                  const res = await fetch('/api/auth/session', { credentials: 'include' });
                  const data = await res.json().catch(() => null);
                  if (data?.success && data?.data?.user) {
                    // User is logged in, go to course
                    router.push(`/courses/${course.slug}`);
                  } else {
                    // User not logged in, redirect to login page with return URL
                    const returnUrl = `/courses/${course.slug}`;
                    router.push(`/login?redirect=${encodeURIComponent(returnUrl)}`);
                  }
                } catch {
                  // Network error, redirect to login
                  const returnUrl = `/courses/${course.slug}`;
                  router.push(`/login?redirect=${encodeURIComponent(returnUrl)}`);
                }
              }}
              className={`relative w-full py-4 rounded-xl overflow-hidden shadow-lg`}
            >
              {/* 3D Shadow */}
              <div className={`absolute inset-0 bg-linear-to-r ${gradient} opacity-70 translate-y-0.5 rounded-xl`} />

              {/* Button Gradient */}
              <div className={`absolute inset-0 bg-linear-to-r ${gradient}`} />

              {/* Inner Highlight */}
              <div className="absolute inset-0 bg-linear-to-b from-white/20 via-transparent to-transparent" />

              <span
                className="relative flex items-center justify-center gap-2 text-white z-10"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '16px'
                }}
              >
                <Award className="w-5 h-5 group-hover/btn:rotate-12 transition-transform duration-300" />
                {purchased ? 'Open Course' : 'Enroll Now'}
              </span>
            </button>
          </div>

          {/* Decorative Corner with pulse */}
          <div 
            className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${gradient} rounded-bl-full transition-opacity duration-500`}
            style={{ opacity: 0.04 }}
          />
        </div>
      </div>
    </Link>
  );
}
function useState(initial: boolean): [boolean, (value: boolean) => void] {
  let state = initial;
  const setState = (value: boolean) => {
    state = value;
  };
  return [state, setState];
}

