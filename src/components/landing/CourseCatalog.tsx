'use client';

import { useState, useEffect } from 'react';
import { Loader2, AlertCircle, Sparkles, Filter } from 'lucide-react';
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
  // Persist enrolled course IDs from server to use during client-side page changes
  const [enrolledIds, setEnrolledIds] = useState<string[]>(enrolledCourseIds);

  const [activeCategory, setActiveCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const categories = ['All', 'Chemical', 'Civil', 'Mechanical', 'Electrical', 'Electronic', 'CSE/IT'];

  // Filter out enrolled courses - use enrolledIds (persisted from server) for client-side fetches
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
    // Only fetch if we don't have initial data - enrolledCourseIds is not a dependency
    // because it doesn't affect whether we need to fetch; we always use server data first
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on mount - initialCourses and initialBranches are stable from server

  // Sync enrolledIds when prop changes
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
      <div className="container mx-auto px-6 relative z-10">

        {/* Section Header - Enhanced */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 mb-4 animate-fade-in">
            <Sparkles className="w-4 h-4 text-brand-blue" />
            <span className="text-sm font-semibold text-slate-900 tracking-wide uppercase">
              Industry-Ready Certification
            </span>
          </div>

          <h2
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Explore Our Course Catalog
          </h2>
          
          {/* Enhanced Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3 animate-fade-in animation-delay-200">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white">
              <Filter className="w-4 h-4 text-slate-900" />
              <span
                className="text-slate-900"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '14px'
                }}
              >
                Filter:
              </span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-2 rounded-xl transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/30 scale-105'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '14px'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Error State - Enhanced */}
        {error && (
          <div className="flex items-center justify-center gap-2 py-8 text-red-600">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading State - Enhanced */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
              <p className="text-slate-600" style={{ fontFamily: "'Poppins', sans-serif" }}>Loading courses...</p>
            </div>
          </div>
        )}

        {/* Course Grid - Enhanced */}
        {!loading && !error && (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredCourses.map((course, index) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  index={index}
                  // Mark first course as popular for demo
                  popular={index === 0 && activeCategory === 'All'}
                />
              ))}
            </div>

            {/* Empty State - Enhanced */}
            {filteredCourses.length === 0 && (
              <div className="text-center py-20">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200">
                  <Sparkles className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-900 text-lg mb-2">No courses found</p>
                <p className="text-slate-600 text-sm">Try selecting a different category</p>
              </div>
            )}

            {/* Bottom CTA - Enhanced */}
            <div className="text-center animate-fade-in animation-delay-400">
              <p
                className="text-slate-600 mb-6"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 500,
                  fontSize: '16px'
                }}
              >
                Can't find your specialization? We're constantly adding new courses!
              </p>
              <button
                className="group px-10 py-4 rounded-xl bg-brand-blue text-white shadow-lg shadow-brand-blue/30 hover:shadow-brand-blue/40 transition-all hover:scale-105 active:scale-95"
              >
                <span
                  className="flex items-center gap-2"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: '16px'
                  }}
                >
                  Request a Course
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </span>
              </button>
            </div>

            {/* Pagination - Enhanced */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg border border-brand-blue/20 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                >
                  Previous
                </button>
                <span className="px-4 py-2">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-lg border border-brand-blue/20 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
