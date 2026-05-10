"use client";

import React from "react";
import { Lightbulb, ChevronRight } from "lucide-react";

export const STUDY_TIPS = [
  "Take a 5-minute Pomodoro break every 25 minutes of coding to keep your brain fresh.",
  "Write clean code: explain your logic in comments. Future you will thank you!",
  "Stuck on a bug? Walk away, get a glass of water, and look at it again in 10 minutes.",
  "Tailwind CSS v4 customizes configurations directly in CSS files using standard @theme.",
  "A great design is not just how it looks, but how effortlessly a student can navigate it.",
  "TypeScript generics allow you to write reusable, type-safe data components.",
  "Next.js Server Components load data directly on the server to ensure blazing fast first paint.",
  "Don't just watch coding lectures: build projects along with the instructor!",
  "Make coding a daily habit. Even 15 minutes of learning keeps your momentum alive.",
  "Accredited certificates on Modern LMS are verifiable globally via secure digital cryptographic hashes."
];

interface StudyCompanionTipsProps {
  activeTipIndex: number;
  tipTransitioning: boolean;
  onRotateTip: () => void;
}

export default function StudyCompanionTips({
  activeTipIndex,
  tipTransitioning,
  onRotateTip,
}: StudyCompanionTipsProps) {
  return (
    <div className="p-6 bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
      <div className="absolute top-0 right-0 h-16 w-16 bg-blue-500/5 dark:bg-blue-500/10 rounded-bl-full pointer-events-none" />

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-500 fill-current animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
            Study Companion advice
          </span>
        </div>

        <p
          className={`text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-semibold transition-all duration-250 ${
            tipTransitioning ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
          }`}
        >
          &ldquo;{STUDY_TIPS[activeTipIndex]}&rdquo;
        </p>
      </div>

      <div className="border-t border-zinc-100 dark:border-zinc-900/60 pt-3 mt-4 flex items-center justify-between">
        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold">
          Tip {activeTipIndex + 1} of {STUDY_TIPS.length}
        </span>

        <button
          onClick={onRotateTip}
          className="text-[10px] font-black text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:underline transition-all cursor-pointer flex items-center gap-0.5"
        >
          Next Tip
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
