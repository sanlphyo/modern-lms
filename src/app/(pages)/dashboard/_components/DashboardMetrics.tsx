"use client";

import React from "react";
import { Flame, Clock, TrendingUp, Award } from "lucide-react";

interface DashboardMetricsProps {
  streakDays: number;
  weeklyHours: number;
}

export default function DashboardMetrics({ streakDays, weeklyHours }: DashboardMetricsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Streak Metric */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs flex items-center justify-between group hover:border-amber-500/20 transition-all duration-300">
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Active Habits</p>
          <p className="text-2xl font-black text-zinc-900 dark:text-white group-hover:scale-102 transition-transform duration-300 flex items-baseline gap-1">
            {streakDays} <span className="text-sm text-zinc-400 font-bold">Days</span>
          </p>
          <p className="text-[10px] text-zinc-500 font-semibold">Daily goal: 60 mins</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
          <Flame className="h-6 w-6 text-amber-500 fill-current animate-pulse" />
        </div>
      </div>

      {/* Study Hours Metric */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs flex items-center justify-between group hover:border-blue-500/20 transition-all duration-300">
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Learning Activity</p>
          <p className="text-2xl font-black text-zinc-900 dark:text-white group-hover:scale-102 transition-transform duration-300 flex items-baseline gap-1">
            {weeklyHours} <span className="text-sm text-zinc-400 font-bold">hrs</span>
          </p>
          <p className="text-[10px] text-zinc-500 font-semibold">+4.2 hrs from last week</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
          <Clock className="h-6 w-6 text-blue-500" />
        </div>
      </div>

      {/* Curriculum Completion Metric */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs flex items-center justify-between group hover:border-indigo-500/20 transition-all duration-300">
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Average progress</p>
          <p className="text-2xl font-black text-zinc-900 dark:text-white group-hover:scale-102 transition-transform duration-300">
            68%
          </p>
          <div className="w-24 h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/60 overflow-hidden mt-1.5 border border-zinc-200/10">
            <div className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full" style={{ width: "68%" }} />
          </div>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
          <TrendingUp className="h-6 w-6 text-indigo-500" />
        </div>
      </div>

      {/* Earned Certificates Metric */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs flex items-center justify-between group hover:border-emerald-500/20 transition-all duration-300">
        <div className="space-y-2">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Credentials</p>
          <p className="text-2xl font-black text-zinc-900 dark:text-white group-hover:scale-102 transition-transform duration-300 flex items-baseline gap-1">
            2 <span className="text-sm text-zinc-400 font-bold">Certificates</span>
          </p>
          <p className="text-[10px] text-emerald-500 font-semibold">1 Verifiable Code Badge</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-300">
          <Award className="h-6 w-6 text-emerald-500" />
        </div>
      </div>
    </div>
  );
}
