'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  CheckCircle2,
  Loader2,
  AlertCircle,
  HelpCircle,
  Lock,
  Menu,
  X,
} from 'lucide-react';
import { getDayContent, fetchApi, DayContent } from '@/lib/api';
import { VideoPlayer } from '@/components/video/VideoPlayer';

const poppins: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };
const outfit: React.CSSProperties = { fontFamily: "'Outfit', sans-serif" };

interface DayProgress {
  dayNumber: number;
  title: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  quizPassed: boolean;
}

export default function LearnDayPage() {
  const params = useParams();
  const router = useRouter();
  const enrollmentId = params.enrollmentId as string;
  const dayNumber = parseInt(params.dayNumber as string, 10) || 1;

  const [day, setDay] = useState<DayContent | null>(null);
  const [allDays, setAllDays] = useState<DayProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigateDay = (d: number) => {
    router.push(`/learn/${enrollmentId}/day/${d}`);
    setSidebarOpen(false);
  };

  useEffect(() => {
    if (!enrollmentId || !dayNumber) return;

    const fetchDay = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getDayContent(enrollmentId, dayNumber);
        if (response.success && response.data) {
          const dayData = response.data.day;
          setDay(dayData);
        } else {
          setError(response.error?.message || 'Failed to load day content');
        }

        // Fetch progress for all course days for sidebar
        const progressRes = await fetchApi<{ progress: DayProgress[] }>(
          `/api/enrollments/${enrollmentId}/progress`
        );
        if (progressRes.success && progressRes.data) {
          // API returns .progress, not .days
          setAllDays(progressRes.data.progress || []);
        }
      } catch (err: any) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchDay();
    window.scrollTo(0, 0);
  }, [enrollmentId, dayNumber]);



  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-brand-blue animate-spin" />
          <p className="text-black" style={{ ...poppins, fontWeight: 500 }}>Loading Day {dayNumber}…</p>
        </div>
      </div>
    );
  }

  if (error || !day) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-4 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-400" />
          <h2 className="text-2xl font-bold text-black" style={{ ...outfit, fontWeight: 800 }}>Can't Access This Day</h2>
          <p className="text-black" style={{ ...poppins, fontSize: '15px' }}>{error || 'Content not found'}</p>
          <Link href="/dashboard" className="px-6 py-3 rounded-xl bg-brand-blue text-white hover:shadow-lg transition-all" style={{ ...poppins, fontWeight: 600 }}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const totalDays = day.totalDays || 7;

  // Build sidebar items — fallback to generic days if API didn't return progress
  const sidebarDays: DayProgress[] = (allDays || []).length > 0 ? allDays : Array.from({ length: totalDays }, (_, i) => ({
    dayNumber: i + 1,
    title: `Day ${i + 1}`,
    isUnlocked: i + 1 <= dayNumber,
    isCompleted: i + 1 < dayNumber,
    quizPassed: i + 1 < dayNumber,
  }));

  return (
    <div className="min-h-screen pt-20 pb-16 flex">

      {/* ── LEFT SIDEBAR ── */}
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`
        fixed top-20 left-0 h-[calc(100vh-80px)] w-64 bg-white border-r border-brand-blue/20 shadow-lg z-40
        transition-transform duration-300 overflow-y-auto
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:shadow-none
      `}>
        <div className="p-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-black hover:text-brand-blue text-sm mb-5 transition-colors"
            style={{ ...poppins, fontWeight: 500 }}
          >
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </Link>

          <h3 className="text-xs font-bold text-black uppercase tracking-widest mb-3" style={poppins}>
            Course Progress
          </h3>

          <div className="space-y-1">
            {sidebarDays.map((d) => {
              const isCurrent = d.dayNumber === dayNumber;
              const isLocked = !d.isUnlocked;
              return (
                <button
                  key={d.dayNumber}
                  onClick={() => !isLocked && navigateDay(d.dayNumber)}
                  disabled={isLocked}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${isCurrent
                      ? 'bg-brand-blue text-white shadow-md'
                      : isLocked
                        ? 'text-black cursor-not-allowed'
                        : 'text-black hover:bg-brand-blue/5 hover:text-brand-blue'
                    }`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isCurrent ? 'bg-white/20 text-white'
                      : d.isCompleted ? 'bg-green-100 text-green-600'
                        : isLocked ? 'bg-white text-black'
                          : 'bg-brand-blue text-brand-blue'
                    }`}>
                    {d.isCompleted && !isCurrent ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : isLocked ? (
                      <Lock className="w-3 h-3" />
                    ) : d.dayNumber}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs truncate ${isCurrent ? 'text-white font-semibold' : ''}`} style={poppins}>
                      {d.title || `Day ${d.dayNumber}`}
                    </p>
                    {d.quizPassed && !isCurrent && (
                      <p className="text-[10px] text-green-500" style={poppins}>Quiz passed ✓</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Submit Project link after final day */}
          {sidebarDays.find(d => d.dayNumber === totalDays)?.quizPassed && (
            <div className="mt-4 pt-4 border-t border-brand-blue/20">
              <Link
                href={`/dashboard/submit?enrollmentId=${enrollmentId}`}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-brand-blue/5 text-brand-blue text-xs hover:bg-brand-blue transition-colors"
                style={{ ...poppins, fontWeight: 600 }}
              >
                <ArrowRight className="w-4 h-4" /> Submit Project
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 lg:ml-64 min-w-0">

        {/* Top Banner */}
        <div className="bg-brand-blue text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex items-center gap-4">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setSidebarOpen(o => !o)}
              className="lg:hidden p-2 rounded-xl bg-white/20 hover:bg-white/30 transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className="px-3 py-1 rounded-full bg-white/20 text-sm" style={{ ...poppins, fontWeight: 600 }}>
                  Day {day.dayNumber} of {totalDays}
                </span>
                {day.quiz.passed && (
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-400/30 text-sm" style={{ ...poppins, fontWeight: 600 }}>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Quiz Passed
                  </span>
                )}
              </div>
              <h1 style={{ ...outfit, fontWeight: 800, fontSize: 'clamp(20px, 3.5vw, 30px)' }}>
                {day.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-6 space-y-6 pb-16">
          {/* Video Player */}
          {day.videoUrl && <VideoPlayer videoUrl={day.videoUrl} title={day.title} />}

          {/* Lesson Content */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-brand-blue/20 shadow-sm">
            <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
              <BookOpen className="w-5 h-5 text-brand-blue" /> Lesson Content
            </h2>
            <div className="text-black leading-relaxed prose prose-sm max-w-none" style={{ ...poppins, fontSize: '15px', lineHeight: 1.85 }}>
              {day.content || day.description}
            </div>
          </div>

          {day.transcriptText && (
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-brand-blue/20 shadow-sm">
              <h2 className="text-xl font-bold text-black mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
                <FileText className="w-5 h-5 text-emerald-600" /> Transcript
              </h2>
              <pre className="whitespace-pre-wrap text-black leading-relaxed text-sm" style={{ ...poppins, lineHeight: 1.85 }}>
                {day.transcriptText}
              </pre>
            </div>
          )}

          {/* Downloadable Resources */}
          {day.resources && day.resources.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-black mb-3 uppercase tracking-wider" style={poppins}>Downloads</h3>
              <div className="space-y-2">
                {day.resources.map((resource, idx) => (
                  <a
                    key={idx}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-brand-blue/20 hover:border-brand-blue/30 hover:shadow-sm transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-blue group-hover:bg-brand-blue flex items-center justify-center transition-colors">
                      <Download className="w-5 h-5 text-brand-blue" />
                    </div>
                    <p className="text-sm font-semibold text-black group-hover:text-brand-blue transition-colors" style={poppins}>
                      {resource.title}
                    </p>
                    <ArrowRight className="w-4 h-4 text-black group-hover:text-brand-blue ml-auto transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Quiz Section */}
          <div className="bg-white rounded-2xl p-6 border border-brand-blue/20 shadow-sm">
            <h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
              <HelpCircle className="w-5 h-5 text-brand-blue" /> Day {day.dayNumber} Quiz
            </h3>

            {day.isLocked ? (
              <div className="flex flex-col items-center text-center py-6">
                <Lock className="w-12 h-12 text-black mb-3" />
                <p className="text-black font-semibold" style={poppins}>Complete Previous Day First</p>
                <p className="text-sm text-black mt-1" style={poppins}>
                  Pass the quiz for Day {day.dayNumber - 1} to unlock this content.
                </p>
              </div>
            ) : day.quiz.passed ? (
              <div className="flex flex-col items-center text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-green-500 mb-3" />
                <p className="text-green-700 font-semibold" style={poppins}>Quiz Passed! 🎉</p>
                {dayNumber < totalDays && (
                  <button
                    onClick={() => navigateDay(dayNumber + 1)}
                    className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue/5 text-brand-blue text-sm hover:bg-brand-blue transition-colors"
                    style={{ ...poppins, fontWeight: 600 }}
                  >
                    Continue to Day {dayNumber + 1} <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                {dayNumber === totalDays && (
                  <Link
                    href={`/dashboard/submit?enrollmentId=${enrollmentId}`}
                    className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-blue text-white text-sm hover:shadow-lg transition-all"
                    style={{ ...poppins, fontWeight: 600 }}
                  >
                    Submit Your Project <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center text-center py-6">
                <HelpCircle className="w-12 h-12 text-brand-blue mb-3" />
                <p className="text-black font-semibold mb-1" style={{ ...poppins, fontWeight: 600 }}>Ready to test your knowledge?</p>
                <p className="text-sm text-black mb-5" style={poppins}>
                  Pass with ≥ 4/5 to unlock Day {dayNumber < totalDays ? dayNumber + 1 : 'submission'}.
                </p>
                <Link
                  href={`/quiz/${dayNumber}?enrollmentId=${enrollmentId}`}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue text-white hover:shadow-lg transition-all hover:scale-[1.02] active:scale-95"
                  style={{ ...poppins, fontWeight: 600 }}
                >
                  <HelpCircle className="w-4 h-4" /> Start Quiz
                </Link>
              </div>
            )}
          </div>

          {/* Day Navigation */}
          <div className="flex gap-3">
            {dayNumber > 1 && (
              <button
                onClick={() => navigateDay(dayNumber - 1)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-brand-blue/20 text-black hover:bg-white text-sm transition-colors"
                style={{ ...poppins, fontWeight: 500 }}
              >
                <ArrowLeft className="w-4 h-4" /> Day {dayNumber - 1}
              </button>
            )}
            {dayNumber < totalDays && (
              <button
                onClick={() => navigateDay(dayNumber + 1)}
                disabled={!day.quiz.passed && dayNumber < totalDays}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm transition-all ${day.quiz.passed
                    ? 'bg-brand-blue text-white hover:shadow-md'
                    : 'bg-white text-black cursor-not-allowed'
                  }`}
                style={{ ...poppins, fontWeight: 600 }}
              >
                Day {dayNumber + 1} <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
