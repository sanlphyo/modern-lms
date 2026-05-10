"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, Clock, BookOpen, CheckCircle, Loader2, ArrowRight } from "lucide-react";
import { Course } from "@/app/(pages)/browse/courses-data";
import { getCategoryBadgeStyle, generateDetailedCourseInfo } from "@/app/(pages)/browse/course-outline-helper";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("modern_lms_enrollments");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.some((item: any) => item.id === course.id)) {
            setIsEnrolled(true);
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, [course.id]);

  const handleEnroll = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isEnrolled) {
      router.push(`/study/${course.id}`);
      return;
    }

    if (isEnrolling) return;

    setIsEnrolling(true);

    // Simulate network delay
    setTimeout(() => {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("modern_lms_enrollments");
        let list = [];
        if (saved) {
          try {
            list = JSON.parse(saved);
          } catch (e) {
            list = [];
          }
        }

        if (!list.some((item: any) => item.id === course.id)) {
          const detailedInfo = generateDetailedCourseInfo(course);
          const totalLects = detailedInfo.syllabus.reduce(
            (acc, ch) => acc + ch.lessons.length,
            0
          );
          
          list.push({
            id: course.id,
            progress: 0,
            completedLectures: 0,
            totalLectures: totalLects,
            lastActive: "Just now"
          });
          localStorage.setItem("modern_lms_enrollments", JSON.stringify(list));
        }
      }
      setIsEnrolling(false);
      setIsEnrolled(true);
    }, 1000);
  };

  return (
    <Link
      href={isEnrolled ? `/study/${course.id}` : `/browse/${course.id}`}
      className="group flex flex-col h-full rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-black/20 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
    >
      {/* Course Banner Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 relative"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Course Details */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Category, Level & Special Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3.5">
          <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider ${getCategoryBadgeStyle(course.category)}`}>
            {course.category}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-700/50 text-[10px] font-extrabold uppercase tracking-wider">
            {course.level}
          </span>
          {course.badge && (
            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider ${course.badgeColor}`}>
              {course.badge}
            </span>
          )}
        </div>
        <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 mb-2">
          Instructed by{" "}
          <span className="text-zinc-700 dark:text-zinc-300 font-bold">
            {course.author}
          </span>
        </p>
        <h3 className="font-bold text-lg text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2 leading-snug mb-3">
          {course.title}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-6">
          {course.description}
        </p>

        <div className="mt-auto space-y-4">
          {/* Rating & Metadata */}
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
              <span className="font-bold text-zinc-800 dark:text-zinc-200">
                {course.rating.toFixed(1)}
              </span>
              <span className="text-zinc-400 dark:text-zinc-500">
                ({course.reviewsCount})
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 shrink-0">
                <Clock className="h-3.5 w-3.5 text-zinc-400" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <BookOpen className="h-3.5 w-3.5 text-zinc-400" />
                <span>{course.lessons} lessons</span>
              </div>
            </div>
          </div>

          {/* Purchase/Action row */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="text-xs text-zinc-400 dark:text-zinc-500 block">
                {isEnrolled ? "Student Progress" : "Enrollment Price"}
              </span>
              <span className="text-xl font-black text-zinc-900 dark:text-white">
                {isEnrolled ? "Active" : course.price}
              </span>
            </div>
            {isEnrolled ? (
              <button
                onClick={handleEnroll}
                className="px-5 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50 font-extrabold text-sm transition-all duration-300 flex items-center gap-2 group/btn cursor-pointer"
              >
                Go to Course
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </button>
            ) : (
              <button
                onClick={handleEnroll}
                disabled={isEnrolling}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-extrabold text-sm transition-all duration-300 shadow-sm shadow-blue-500/10 hover:shadow-md hover:shadow-blue-500/20 active:scale-[0.98] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isEnrolling ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enrolling...
                  </>
                ) : (
                  "Enroll Course"
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}


