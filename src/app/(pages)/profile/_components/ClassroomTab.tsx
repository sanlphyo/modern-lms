"use client";

import React from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { getCategoryBadgeStyle } from "../../browse/course-outline-helper";

interface EnrolledItem {
  progress: number;
  completedLectures: number;
  totalLectures: number;
  lastActive: string;
  course: {
    id: string;
    title: string;
    image: string;
    category: string;
    duration: string;
  };
}

interface ClassroomTabProps {
  mockEnrolled: EnrolledItem[];
  onUnenroll?: (id: string) => void;
}

export default function ClassroomTab({ mockEnrolled, onUnenroll }: ClassroomTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">In Progress Curriculums</h3>
        <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          {mockEnrolled.length} active
        </span>
      </div>

      <div className="space-y-4">
        {mockEnrolled.map((item) => (
          <div
            key={item.course.id}
            className="p-5 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            {/* Left: Thumbnail & Name */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="relative w-20 h-14 rounded-xl overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.course.image}
                  alt={item.course.title}
                  className="w-full h-full object-cover"
                />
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
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-bold">
                  Active {item.lastActive} • {item.course.duration} total
                </p>
              </div>
            </div>

            {/* Right: Progress Tracker & Resume Action */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row sm:items-center gap-6 shrink-0">
              <div className="space-y-1.5 flex-1 sm:w-32">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-zinc-500 dark:text-zinc-400">Progress</span>
                  <span className="text-blue-600 dark:text-blue-400">{item.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden border border-zinc-200/20">
                  <div
                    className="h-full rounded-full bg-blue-600 dark:bg-blue-50"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <div className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold flex justify-between">
                  <span>
                    {item.completedLectures}/{item.totalLectures} lectures
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href={`/study/${item.course.id}`}
                  className="px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 dark:bg-blue-950/30 dark:hover:bg-blue-950/60 dark:text-blue-400 text-xs font-extrabold text-center transition-colors cursor-pointer shrink-0"
                >
                  Resume Course
                </Link>
                {onUnenroll && (
                  <button
                    onClick={() => onUnenroll(item.course.id)}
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
    </div>
  );
}
