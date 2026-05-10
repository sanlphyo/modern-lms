"use client";

import React from "react";
import { SignInButton } from "@clerk/nextjs";
import Link from "next/link";
import { Flame, RefreshCw, PlayCircle, FileText, Award, Activity, Check, ArrowRight } from "lucide-react";
import { Course } from "../../courses-data";

interface CourseEnrollmentCardProps {
  course: Course;
  isEnrolled: boolean;
  isEnrollTransitioning: boolean;
  isSignedIn: boolean;
  onEnroll: () => void;
  totalLessonsCount: number;
}

export default function CourseEnrollmentCard({
  course,
  isEnrolled,
  isEnrollTransitioning,
  isSignedIn,
  onEnroll,
  totalLessonsCount,
}: CourseEnrollmentCardProps) {
  return (
    <div className="rounded-3xl border border-zinc-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 p-6 shadow-xl space-y-6">
      {/* Course Image Wrapper */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/20 shadow-xs">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Pricing display */}
      <div className="space-y-1">
        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-extrabold block uppercase tracking-wider">
          Single Course Enrollment
        </span>
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-black text-zinc-900 dark:text-white">
            {isEnrolled ? "Active" : course.price}
          </span>
          {!isEnrolled && (
            <>
              <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 line-through">
                $199.99
              </span>
              <span className="text-xs font-black text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md">
                Save 85%
              </span>
            </>
          )}
        </div>
      </div>

      {/* Interactive Action CTA */}
      <div className="pt-2">
        {isEnrolled ? (
          <div className="w-full space-y-3">
            <div className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-extrabold text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30">
              <Check className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
              You are Enrolled
            </div>
            <Link
              href={`/study/${course.id}`}
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-black text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 shadow-md shadow-blue-500/15 transition-all cursor-pointer group"
            >
              Go to Study Page
              <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        ) : !isSignedIn ? (
          <SignInButton mode="modal">
            <button className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-extrabold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 shadow-md shadow-blue-500/15 hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98] transition-all cursor-pointer">
              Sign In to Enroll
            </button>
          </SignInButton>
        ) : (
          <button
            onClick={onEnroll}
            disabled={isEnrollTransitioning}
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-extrabold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 shadow-md shadow-blue-500/15 hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
          >
            {isEnrollTransitioning ? (
              <span className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 animate-spin" />
                Registering Scholar...
              </span>
            ) : (
              <>
                <Flame className="h-4.5 w-4.5 fill-current" />
                Enroll for {course.price}
              </>
            )}
          </button>
        )}
      </div>

      {/* Course Includes Checklist */}
      <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
        <h4 className="text-xs font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
          This Course Includes:
        </h4>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-xs font-bold text-zinc-500 dark:text-zinc-400">
            <PlayCircle className="h-4 w-4 text-blue-500" />
            <span>{totalLessonsCount} on-demand video lectures</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-zinc-500 dark:text-zinc-400">
            <FileText className="h-4 w-4 text-indigo-500" />
            <span>Coding labs & syllabus readings</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-zinc-500 dark:text-zinc-400">
            <Award className="h-4 w-4 text-emerald-500" />
            <span>Verifiable LMS Honor Certificate</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold text-zinc-500 dark:text-zinc-400">
            <Activity className="h-4 w-4 text-pink-500" />
            <span>Full lifetime study access</span>
          </div>
        </div>
      </div>
    </div>
  );
}
