"use client";

import React from "react";
import Link from "next/link";
import { Compass, Flame } from "lucide-react";

interface DashboardHeaderProps {
  firstName: string;
  streakDays: number;
}

export default function DashboardHeader({ firstName, streakDays }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-200/60 dark:border-zinc-800/80">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/40 rounded-lg">
            verified student
          </span>
          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg">
            <Flame className="h-3.5 w-3.5 fill-current animate-pulse text-amber-500" />
            {streakDays} Day Streak
          </span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">
          Welcome back, {firstName || "Scholar"}! ✨
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
          Ready to code? You have completed <span className="font-bold text-zinc-800 dark:text-zinc-200">19 lectures</span> this week. Let&apos;s hit your focus goal.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/browse"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all duration-300 shadow-md shadow-blue-500/10 hover:shadow-lg flex items-center gap-2 cursor-pointer"
        >
          <Compass className="h-4 w-4" />
          Explore More Courses
        </Link>
      </div>
    </div>
  );
}
