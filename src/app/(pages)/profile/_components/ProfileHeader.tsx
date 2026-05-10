"use client";

import React from "react";
import { Flame, Calendar } from "lucide-react";

interface ProfileHeaderProps {
  fullName: string;
  joinDate: string;
}

export default function ProfileHeader({ fullName, joinDate }: ProfileHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-200/60 dark:border-zinc-800/80">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/40 rounded-lg">
            Verified Scholar
          </span>
          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg">
            <Flame className="h-3.5 w-3.5 fill-current" />
            3 Day Streak
          </span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white flex items-center gap-3">
          Classroom Profile: {fullName || "Student"}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
          Review and update your credentials, upload avatar files, and manage study reminders in one unified spot.
        </p>
      </div>

      <div className="h-11 px-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-xs font-bold text-zinc-600 dark:text-zinc-400 flex items-center gap-2 shadow-2xs">
        <Calendar className="h-4 w-4 text-blue-500" />
        Joined {joinDate}
      </div>
    </div>
  );
}
