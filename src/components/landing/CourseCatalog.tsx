'use client';

import { useState, useEffect } from 'react';
import { Loader2, AlertCircle, Sparkles, Filter, ChevronLeft, ChevronRight, BookOpen, GraduationCap } from 'lucide-react';
import { CourseCard } from '@/components/course/CourseCard';
import { createCourseRequest, getCourses, getBranches, type Course, type Branch } from '@/lib/api';
import StatsLoop from './StatsLoop';

interface CourseCatalogProps {
  initialCourses?: Course[];
  initialBranches?: Branch[];
  enrolledCourseIds?: string[];
  hideEnrolledCourses?: boolean;
}

export function CourseCatalog({
  initialCourses,
  initialBranches,
  enrolledCourseIds = [],
  hideEnrolledCourses = false,
}: CourseCatalogProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses || []);
  const [branches, setBranches] = useState<Branch[]>(initialBranches || []);
  const [loading, setLoading] = useState(!initialCourses);
  const [error, setError] = useState('');
  const [enrolledIds, setEnrolledIds] = useState<string[]>(enrolledCourseIds);

  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [requestMessage, setRequestMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [requestForm, setRequestForm] = useState({
    name: '',
    requestedCourse: '',
    description: '',
    stream: '',
    email: '',
  });

  const categories = ['All', 'Chemical', 'Civil', 'Mechanical', 'Electrical', 'Electronic', 'CSE/IT'];

  const filteredCourses = activeCategory === 'All'
    ? courses.filter(course => !hideEnrolledCourses || !enrolledIds.includes(course.courseId))
    : courses.filter(course => {
        const branchMatches =
          course.affiliatedBranch.toLowerCase().includes(activeCategory.toLowerCase().split(' ')[0]) ||
          activeCategory.toLowerCase().includes(course.affiliatedBranch.toLowerCase());

        if (!branchMatches) return false;
        return !hideEnrolledCourses || !enrolledIds.includes(course.courseId);
      });

  useEffect(() => {
    if (initialCourses && initialBranches && initialCourses.length > 0) return;
    
    async function fetchData() {
      setLoading(true);
      setError('');
      try {
        const [coursesRes, branchesRes] = await Promise.all([
          getCourses({ page: 1, limit: 50 }),
          getBranches(),
        ]);

        if (coursesRes.success && coursesRes.data) {
          setCourses(coursesRes.data.courses);
          setTotalPages(coursesRes.pagination?.totalPages || 1);
        } else {
          setError(coursesRes.error?.message || 'Failed to load courses');
        }

        if (branchesRes.success && branchesRes.data) {
          setBranches(branchesRes.data.branches);
        }
      } catch (err) {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    if (enrolledCourseIds.length > 0) {
      setEnrolledIds(enrolledCourseIds);
    }
  }, [enrolledCourseIds]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setPage(1);
  };

  const handlePageChange = async (newPage: number) => {
    setLoading(true);
    try {
      const res = await getCourses({ page: newPage, limit: 12 });
      
      if (res.success && res.data) {
        setCourses(res.data.courses);
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      setError('Failed to load page');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestCourse = async () => {
    setSubmittingRequest(true);
    setRequestMessage(null);

    try {
      const response = await createCourseRequest(requestForm);
      if (!response.success) {
        setRequestMessage({ ok: false, text: response.error?.message || 'Failed to submit course request.' });
        return;
      }

      setRequestMessage({ ok: true, text: 'Course request sent successfully.' });
      setRequestForm({
        name: '',
        requestedCourse: '',
        description: '',
        stream: '',
        email: '',
      });
      setTimeout(() => {
        setShowRequestModal(false);
        setRequestMessage(null);
      }, 1200);
    } finally {
      setSubmittingRequest(false);
    }
  };

  return (
    <section id="courses" className="py-24 relative overflow-hidden bg-white">
      {showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-5">
              <h3 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Outfit', sans-serif" }}>Request a Course</h3>
              <p className="mt-1 text-sm text-gray-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Send your request directly to suggestion@sprintern.com.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                value={requestForm.name}
                onChange={(event) => setRequestForm((current) => ({ ...current, name: event.target.value }))}
                placeholder="Name"
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-purple-500"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
              <input
                value={requestForm.email}
                onChange={(event) => setRequestForm((current) => ({ ...current, email: event.target.value }))}
                placeholder="Your Email Address"
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-purple-500"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
              <input
                value={requestForm.requestedCourse}
                onChange={(event) => setRequestForm((current) => ({ ...current, requestedCourse: event.target.value }))}
                placeholder="Requested Course"
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-purple-500"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
              <input
                value={requestForm.stream}
                onChange={(event) => setRequestForm((current) => ({ ...current, stream: event.target.value }))}
                placeholder="Stream"
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-purple-500"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
              <textarea
                value={requestForm.description}
                onChange={(event) => setRequestForm((current) => ({ ...current, description: event.target.value }))}
                placeholder="Description"
                rows={5}
                className="sm:col-span-2 w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-purple-500"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
            </div>

            {requestMessage && (
              <div className={`mt-4 rounded-2xl px-4 py-3 text-sm ${requestMessage.ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
                {requestMessage.text}
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setShowRequestModal(false);
                  setRequestMessage(null);
                }}
                className="flex-1 rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-700"
                style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
              >
                Cancel
              </button>
              <button
                onClick={() => void handleRequestCourse()}
                disabled={submittingRequest || !requestForm.name.trim() || !requestForm.email.trim() || !requestForm.requestedCourse.trim() || !requestForm.description.trim() || !requestForm.stream.trim()}
                className="flex-1 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 text-sm text-white disabled:opacity-60"
                style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}
              >
                {submittingRequest ? 'Sending...' : 'Submit Request'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-purple-50/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-blue-50/50 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">

          <h2
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Explore Our{' '}
            <span className="bg-gradient-to-r from-brand-blue to-sky-600 bg-clip-text text-transparent">
              Course Catalog
            </span>
          </h2>
          
          <p
            className="text-slate-600 max-w-2xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif", fontSize: '16px', lineHeight: '1.6' }}
          >
            Choose from industry-relevant courses designed to accelerate your career
          </p>

          {/* Filter Bar */}
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 text-slate-500">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">Filter by:</span>
              </div>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-5 py-2 rounded-full transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/25 scale-105'
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-brand-blue/30'
                  }`}
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 500,
                    fontSize: '14px'
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center gap-3 py-12">
            <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-50 border border-red-200">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span className="text-red-600 font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 border-4 border-brand-blue/20 rounded-full" />
                <div className="absolute top-0 left-0 w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-slate-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Loading courses...
              </p>
            </div>
          </div>
        )}

        {/* Course Grid */}
        {!loading && !error && (
          <>
            {/* Results count */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-slate-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Showing <span className="font-semibold text-slate-700">{filteredCourses.length}</span> courses
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredCourses.map((course, index) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  index={index}
                  purchased={enrolledIds.includes(course.courseId)}
                  // Mark first course as popular for demo
                  popular={index === 0 && activeCategory === 'All'}
                />
              ))}
            </div>

            {/* Empty State */}
            {filteredCourses.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">No courses found</h3>
                <p className="text-slate-500">Try selecting a different category or check back later</p>
                <button
                  onClick={() => handleCategoryChange('All')}
                  className="mt-6 px-6 py-2 rounded-lg text-brand-blue hover:bg-brand-blue/10 transition-colors"
                >
                  View all courses →
                </button>
              </div>
            )}

          

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-white text-sm text-slate-400">or</span>
                </div>
              </div>
              
              <div className="mt-8">
                <p
                  className="text-slate-600 mb-4"
                  style={{ fontFamily: "'Poppins', sans-serif", fontSize: '14px' }}
                >
                  Can't find your specialization?
                </p>
                <button
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-blue to-sky-600 text-white font-semibold shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="text-sm">Request a Course</span>
                  <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        .animation-delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
    </section>
  );
}