"use client";

import React from "react";

export default function AcademicLedger() {
  return (
    <div className="p-6 bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs space-y-5">
      <div className="space-y-1">
        <h4 className="text-xs font-black uppercase tracking-wider text-zinc-400">Academic Ledger</h4>
        <p className="text-sm font-extrabold text-zinc-800 dark:text-zinc-200">Recent Achievements</p>
      </div>

      {/* Vertical timeline */}
      <div className="relative pl-5 space-y-5 border-l border-zinc-200 dark:border-zinc-800/80 ml-2.5">
        {/* Achievement 1 */}
        <div className="relative">
          <span className="absolute -left-[27px] top-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-4 border-white dark:border-zinc-950 shadow-xs" />
          <div className="space-y-0.5">
            <p className="text-xs font-extrabold text-zinc-800 dark:text-zinc-100 leading-none">
              TypeScript Degree Earned
            </p>
            <p className="text-[9px] text-zinc-400 font-bold">Yesterday • Verifiable Honor Document</p>
          </div>
        </div>

        {/* Achievement 2 */}
        <div className="relative">
          <span className="absolute -left-[27px] top-0.5 w-3.5 h-3.5 rounded-full bg-blue-500 border-4 border-white dark:border-zinc-950 shadow-xs" />
          <div className="space-y-0.5">
            <p className="text-xs font-extrabold text-zinc-800 dark:text-zinc-100 leading-none">
              Assessment Ace: Module 3
            </p>
            <p className="text-[9px] text-zinc-400 font-bold">3 days ago • Passed with 96% Grade</p>
          </div>
        </div>

        {/* Achievement 3 */}
        <div className="relative">
          <span className="absolute -left-[27px] top-0.5 w-3.5 h-3.5 rounded-full bg-indigo-500 border-4 border-white dark:border-zinc-950 shadow-xs" />
          <div className="space-y-0.5">
            <p className="text-xs font-extrabold text-zinc-800 dark:text-zinc-100 leading-none">
              Joined Next-Gen LMS
            </p>
            <p className="text-[9px] text-zinc-400 font-bold">1 week ago • Active student verified</p>
          </div>
        </div>
      </div>
    </div>
  );
}
