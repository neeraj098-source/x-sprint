'use client';

import { useState, useEffect } from 'react';
import { Loader2, AlertCircle, Sparkles, Filter, ChevronLeft, ChevronRight, BookOpen, GraduationCap } from 'lucide-react';
import { CourseCard } from '@/components/course/CourseCard';
import { getCourses, getBranches, type Course, type Branch } from '@/lib/api';

interface CourseCatalogProps {
  initialCourses?: Course[];
  initialBranches?: Branch[];
  enrolledCourseIds?: string[];
}

export function CourseCatalog({ initialCourses, initialBranches, enrolledCourseIds = [] }: CourseCatalogProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses || []);
  const [branches, setBranches] = useState<Branch[]>(initialBranches || []);
  const [loading, setLoading] = useState(!initialCourses);
  const [error, setError] = useState('');
  const [enrolledIds, setEnrolledIds] = useState<string[]>(enrolledCourseIds);

  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const categories = ['All', 'Chemical', 'Civil', 'Mechanical', 'Electrical', 'Electronic', 'CSE/IT'];

  const filteredCourses = enrolledIds.length > 0
    ? (activeCategory === 'All'
      ? courses.filter(c => !enrolledIds.includes(c.courseId))
      : courses.filter(c =>
          !enrolledIds.includes(c.courseId) &&
          (c.affiliatedBranch.toLowerCase().includes(activeCategory.toLowerCase().split(' ')[0]) ||
          activeCategory.toLowerCase().includes(c.affiliatedBranch.toLowerCase()))
        ))
    : (activeCategory === 'All'
      ? courses
      : courses.filter(course =>
          course.affiliatedBranch.toLowerCase().includes(activeCategory.toLowerCase().split(' ')[0]) ||
          activeCategory.toLowerCase().includes(course.affiliatedBranch.toLowerCase())
        ));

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

  return (
    <section id="courses" className="py-24 relative overflow-hidden bg-white">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-400/5 rounded-full blur-3xl" />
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

            {/* Pagination */}
            {totalPages > 1 && filteredCourses.length > 0 && (
              <div className="flex items-center justify-center gap-3 mt-12">
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white disabled:opacity-40 disabled:cursor-not-allowed hover:border-brand-blue/30 hover:shadow-sm transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="text-sm font-medium">Previous</span>
                </button>
                
                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum: number;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (page <= 3) {
                      pageNum = i + 1;
                    } else if (page >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = page - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-10 h-10 rounded-lg font-medium transition-all ${
                          page === pageNum
                            ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/25'
                            : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white disabled:opacity-40 disabled:cursor-not-allowed hover:border-brand-blue/30 hover:shadow-sm transition-all"
                >
                  <span className="text-sm font-medium">Next</span>
                  <ChevronRight className="w-4 h-4" />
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