"use client";

import React from "react";
import { Clock, BookOpen } from "lucide-react";
import { Course } from "../../courses-data";
import { getCategoryBadgeStyle } from "../../course-outline-helper";

interface CourseHeroProps {
  course: Course;
  totalLessonsCount: number;
}

export default function CourseHero({ course, totalLessonsCount }: CourseHeroProps) {
  return (
    <section className="relative rounded-3xl overflow-hidden bg-zinc-900 dark:bg-zinc-950 text-white p-8 md:p-12 shadow-xl mb-12 border border-zinc-800/40">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.15),transparent) pointer-events-none" />
      <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-3xl space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className={`px-3.5 py-1.5 rounded-xl text-[10px] font-extrabold uppercase tracking-wider ${getCategoryBadgeStyle(course.category)}`}>
            {course.category}
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-white/10 text-zinc-100 backdrop-blur-md text-[10px] font-extrabold uppercase tracking-wider border border-white/10">
            {course.level}
          </span>
          {course.badge && (
            <span className={`px-3.5 py-1.5 rounded-xl text-[10px] font-extrabold uppercase tracking-wider ${course.badgeColor}`}>
              {course.badge}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
          {course.title}
        </h1>

        <p className="text-zinc-300 text-base md:text-lg font-medium leading-relaxed max-w-2xl">
          {course.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-xs font-semibold text-zinc-400">
          <span className="text-zinc-200">
            Created by <span className="font-bold text-white">{course.author}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-blue-500" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-indigo-500" />
            {totalLessonsCount} lectures
          </span>
        </div>
      </div>
    </section>
  );
}
