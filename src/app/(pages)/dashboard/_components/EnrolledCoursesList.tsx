"use client";

import React from "react";
import Link from "next/link";
import { Search, BookOpen, CheckCircle, X } from "lucide-react";
import { getCategoryBadgeStyle } from "../../browse/course-outline-helper";

interface EnrolledCourseItem {
  id: string;
  progress: number;
  completedLectures: number;
  totalLectures: number;
  lastActive: string;
  course: {
    title: string;
    image: string;
    category: string;
    duration: string;
  };
}

interface EnrolledCoursesListProps {
  enrolledCourses: EnrolledCourseItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeFilter: "all" | "progress" | "completed";
  onFilterChange: (f: "all" | "progress" | "completed") => void;
  onUnenroll?: (id: string) => void;
}

export default function EnrolledCoursesList({
  enrolledCourses,
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  onUnenroll,
}: EnrolledCoursesListProps) {
  // Filter enrolled courses locally or use pre-filtered list
  const filteredCourses = enrolledCourses.filter((item) => {
    const matchesSearch =
      item.course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.course.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeFilter === "progress") return item.progress < 100;
    if (activeFilter === "completed") return item.progress === 100;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-black text-zinc-900 dark:text-white">My Active Catalog</h3>
          <p className="text-xs font-semibold text-zinc-400">Manage, search, and resume your student enrollments.</p>
        </div>

        {/* Search & filters bar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search courses..."
              className="w-full sm:w-48 pl-8 pr-3.5 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:border-blue-500 transition-all font-medium text-zinc-850 dark:text-zinc-100"
            />
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
          </div>

          {/* Filter tabs */}
          <div className="flex rounded-xl bg-zinc-100/80 dark:bg-zinc-900/50 p-1 border border-zinc-200/25 dark:border-zinc-800/40">
            <button
              onClick={() => onFilterChange("all")}
              className={`px-3 py-1.5 text-[10px] font-black rounded-lg uppercase transition-all duration-200 cursor-pointer ${
                activeFilter === "all"
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs"
                  : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-850 dark:hover:text-zinc-300"
              }`}
            >
              All
            </button>
            <button
              onClick={() => onFilterChange("progress")}
              className={`px-3 py-1.5 text-[10px] font-black rounded-lg uppercase transition-all duration-200 cursor-pointer ${
                activeFilter === "progress"
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs"
                  : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-850 dark:hover:text-zinc-300"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => onFilterChange("completed")}
              className={`px-3 py-1.5 text-[10px] font-black rounded-lg uppercase transition-all duration-200 cursor-pointer ${
                activeFilter === "completed"
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs"
                  : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-850 dark:hover:text-zinc-300"
              }`}
            >
              Done
            </button>
          </div>
        </div>
      </div>

      {/* Course Catalog list */}
      {filteredCourses.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center space-y-4">
          <div className="p-3.5 rounded-full bg-zinc-50 dark:bg-zinc-900 text-zinc-400">
            <BookOpen className="h-8 w-8" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-black text-zinc-900 dark:text-white">No Enrolled Courses Found</h4>
            <p className="text-xs text-zinc-400 font-semibold max-w-xs mx-auto">
              {searchQuery
                ? "No matches found for your search parameters. Try adjusting filters."
                : "You have not enrolled in any learning courses yet. Explore our course catalog to begin!"}
            </p>
          </div>
          <Link
            href="/browse"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-md"
          >
            Browse Free Catalog
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredCourses.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-2xs hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              {/* Left Side: Thumbnail & Name details */}
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.course.image} alt={item.course.title} className="w-full h-full object-cover" />
                  {item.progress === 100 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-emerald-500 fill-zinc-950" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 space-y-1">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${getCategoryBadgeStyle(
                      item.course.category
                    )}`}
                  >
                    {item.course.category}
                  </span>
                  <h4 className="font-extrabold text-sm sm:text-base text-zinc-800 dark:text-zinc-100 leading-snug truncate max-w-sm sm:max-w-md">
                    {item.course.title}
                  </h4>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold">
                    Active {item.lastActive} • {item.course.duration} total
                  </p>
                </div>
              </div>

              {/* Right Side: Progress tracker and action trigger */}
              <div className="w-full md:w-auto flex flex-col sm:flex-row sm:items-center gap-6 shrink-0">
                <div className="space-y-1.5 flex-1 sm:w-36">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="text-zinc-500 dark:text-zinc-400">Progress</span>
                    <span className={item.progress === 100 ? "text-emerald-500" : "text-blue-600 dark:text-blue-400"}>
                      {item.progress}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden border border-zinc-200/15">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.progress === 100 ? "bg-emerald-500" : "bg-blue-600 dark:bg-blue-500"
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <div className="text-[9px] text-zinc-400 dark:text-zinc-500 font-bold flex justify-between">
                    <span>
                      {item.completedLectures}/{item.totalLectures} lectures
                    </span>
                    {item.progress === 100 && <span className="text-emerald-500">Completed!</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Link
                    href={`/study/${item.id}`}
                    className={`px-4 py-2.5 rounded-xl text-xs font-extrabold text-center transition-colors cursor-pointer shrink-0 ${
                      item.progress === 100
                        ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/45 dark:text-emerald-400"
                        : "bg-blue-50 hover:bg-blue-100 text-blue-600 dark:bg-blue-950/30 dark:hover:bg-blue-950/60 dark:text-blue-400"
                    }`}
                  >
                    {item.progress === 100 ? "Review Material" : "Resume Course"}
                  </Link>
                  {onUnenroll && (
                    <button
                      onClick={() => onUnenroll(item.id)}
                      disabled={item.progress > 0}
                      title={item.progress > 0 ? "Cannot unenroll once you have started learning" : "Unenroll from course"}
                      className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:grayscale"
                    >
                      <X className="h-3 w-3" />
                      Leave Course
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
