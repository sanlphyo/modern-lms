"use client";

import React from "react";
import { CheckCircle, Calendar, ChevronRight, Sparkles } from "lucide-react";

interface CourseOverviewProps {
  courseAuthor: string;
  detailedInfo: {
    description: string;
    whatYouWillLearn: string[];
    skillsAcquired: string[];
    prerequisites: string[];
    instructor: {
      bio: string;
      avatar: string;
    };
  };
}

export default function CourseOverview({ courseAuthor, detailedInfo }: CourseOverviewProps) {
  return (
    <div className="space-y-10 animate-fade-in text-zinc-600 dark:text-zinc-400 font-medium">
      {/* Course Detailed Description Text */}
      <div className="space-y-3">
        <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Course Overview</h3>
        <p className="text-sm sm:text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
          {detailedInfo.description}
        </p>
      </div>

      {/* Objectives checkmark cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">What You&apos;ll Learn</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {detailedInfo.whatYouWillLearn.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/40 dark:border-zinc-800/60 flex items-start gap-3"
            >
              <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Skills list cards */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Skills You&apos;ll Acquire</h3>
        <div className="flex flex-wrap gap-2.5">
          {detailedInfo.skillsAcquired.map((skill, idx) => (
            <span
              key={idx}
              className="px-4 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xs hover:scale-102 transition-transform cursor-default flex items-center gap-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Prerequisites section */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Prerequisites</h3>
        <div className="space-y-3">
          {detailedInfo.prerequisites.map((req, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <ChevronRight className="h-4 w-4 text-blue-500 shrink-0" />
              <span>{req}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Meets the Instructor bio card */}
      <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
        <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">Meet Your Instructor</h3>
        <div className="p-6 sm:p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/20 border border-zinc-200/50 dark:border-zinc-800/80 shadow-inner flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shadow-md border-2 border-white dark:border-zinc-900 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={detailedInfo.instructor.avatar}
              alt={courseAuthor}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3 text-center sm:text-left">
            <div>
              <h4 className="text-xl font-black text-zinc-900 dark:text-white leading-tight">
                {courseAuthor}
              </h4>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-bold mt-1">
                LMS Master Educator
              </p>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {detailedInfo.instructor.bio}
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-6 gap-y-2 pt-2 text-[11px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="text-amber-500">★</span> 4.9 Instructor Rating
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                184,520 Students
              </span>
              <span className="text-zinc-400">24 Courses</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
