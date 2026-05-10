"use client";

import React from "react";
import Link from "next/link";
import { Play, BookMarked } from "lucide-react";

interface NextUpCardProps {
  nextUpCourse: {
    id: string;
    progress: number;
    completedLectures: number;
    totalLectures: number;
    course: {
      title: string;
    };
  };
  nextUpLesson: {
    title: string;
    duration: string;
  };
  nextUpChapterTitle: string;
  onPlayLesson: (lesson: any) => void;
}

export default function NextUpCard({
  nextUpCourse,
  nextUpLesson,
  nextUpChapterTitle,
  onPlayLesson,
}: NextUpCardProps) {
  return (
    <section className="relative rounded-3xl overflow-hidden bg-zinc-900 dark:bg-zinc-950 text-white p-6 sm:p-8 shadow-xl border border-zinc-800/40 group">
      <div className="absolute inset-0 bg-radial-gradient(circle_at_70%_20%,rgba(37,99,235,0.12),transparent) pointer-events-none" />
      <div className="absolute -right-16 -bottom-16 w-60 h-60 rounded-full bg-blue-600/10 blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row gap-6 items-start justify-between">
        <div className="space-y-4 flex-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/10 text-[9px] font-extrabold uppercase tracking-wider">
              Next Up
            </span>
            <span className="text-[10px] font-extrabold text-zinc-450">
              Syllabus Progress: {nextUpCourse.progress}%
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] uppercase font-black tracking-widest text-zinc-400 leading-none">
              {nextUpCourse.course.title}
            </p>
            <h3 className="text-lg sm:text-xl font-black text-white leading-snug tracking-tight line-clamp-2">
              {nextUpLesson.title}
            </h3>
            <p className="text-[11px] font-semibold text-zinc-400 flex items-center gap-1.5">
              <BookMarked className="h-3.5 w-3.5 text-blue-500" />
              {nextUpChapterTitle}
            </p>
          </div>

          <div className="text-[11px] font-bold text-zinc-400">
            You are on lecture <span className="text-white font-extrabold">{nextUpCourse.completedLectures + 1}</span> of <span className="text-white font-extrabold">{nextUpCourse.totalLectures}</span>. Let&apos;s pick up from yesterday!
          </div>
        </div>

        <div className="w-full sm:w-auto shrink-0 flex sm:flex-col gap-3.5 pt-2 sm:pt-0">
          <button
            onClick={() => onPlayLesson({
              ...nextUpLesson,
              courseTitle: nextUpCourse.course.title,
            })}
            className="flex-1 sm:flex-initial px-5 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 group/btn"
          >
            <Play className="h-4 w-4 fill-white animate-pulse" />
            Study Lesson Now
          </button>
          <Link
            href={`/browse/${nextUpCourse.id}`}
            className="flex-1 sm:flex-initial px-5 py-3.5 rounded-2xl bg-zinc-800 hover:bg-zinc-750 text-zinc-200 hover:text-white font-extrabold text-xs transition-all duration-250 text-center border border-zinc-700/60"
          >
            Class Syllabus
          </Link>
        </div>
      </div>
    </section>
  );
}
