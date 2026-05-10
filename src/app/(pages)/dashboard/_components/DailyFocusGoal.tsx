"use client";

import React from "react";
import { CheckCircle, PartyPopper, Trophy, Check, Sparkles } from "lucide-react";

interface DailyFocusGoalProps {
  dailyMins: number;
  streakDays: number;
  onSimulateFocus: () => void;
  showGoalConfetti: boolean;
}

export default function DailyFocusGoal({
  dailyMins,
  streakDays,
  onSimulateFocus,
  showGoalConfetti,
}: DailyFocusGoalProps) {
  // Calculations for daily focus circle
  const circleRadius = 50;
  const circumference = 2 * Math.PI * circleRadius; // ~314.16
  const targetPercent = Math.min(100, (dailyMins / 60) * 100);
  const circleDashoffset = circumference - (targetPercent / 100) * circumference;

  return (
    <div className="p-6 bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden">
      {showGoalConfetti && (
        <div className="absolute inset-0 bg-radial-gradient(circle,rgba(16,185,129,0.1),transparent) animate-pulse flex items-center justify-center pointer-events-none z-10">
          <div className="animate-bounce">
            <PartyPopper className="h-10 w-10 text-emerald-500" />
          </div>
        </div>
      )}

      <div className="space-y-1.5 w-full pb-4 border-b border-zinc-100 dark:border-zinc-900 flex items-center justify-between">
        <div className="text-left">
          <h4 className="text-xs font-black uppercase tracking-wider text-zinc-400">Streak Target</h4>
          <p className="text-sm font-extrabold text-zinc-800 dark:text-zinc-200">Today&apos;s Focus Goal</p>
        </div>
        <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
          <CheckCircle className="h-4.5 w-4.5" />
        </div>
      </div>

      {/* SVG circular progress ring container */}
      <div className="relative w-40 h-40 my-6 flex items-center justify-center select-none">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={circleRadius}
            className="stroke-zinc-100 dark:stroke-zinc-800"
            strokeWidth="10"
            fill="transparent"
          />
          <circle
            cx="80"
            cy="80"
            r={circleRadius}
            className="stroke-blue-600 dark:stroke-blue-500 transition-all duration-700 ease-out"
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={circleDashoffset}
            strokeLinecap="round"
            style={{
              stroke: dailyMins === 60 ? "#10b981" : "#2563eb",
            }}
          />
        </svg>

        {/* Concentric text info in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-900 dark:text-white">
          {dailyMins === 60 ? (
            <div className="animate-bounce flex flex-col items-center">
              <Trophy className="h-7 w-7 text-amber-500" />
              <span className="text-[10px] font-black uppercase text-emerald-500 tracking-wider mt-1">
                Met!
              </span>
            </div>
          ) : (
            <>
              <span className="text-3xl font-black">{dailyMins}</span>
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 leading-none">
                / 60 mins
              </span>
            </>
          )}
        </div>
      </div>

      <div className="space-y-4 w-full">
        <div className="text-xs font-semibold leading-relaxed text-zinc-500 dark:text-zinc-400 px-3">
          {dailyMins === 60 ? (
            <span className="text-emerald-500 font-bold">
              Goal met! You secured your {streakDays} day habit streak!
            </span>
          ) : (
            <span>
              Spend{" "}
              <span className="font-black text-zinc-800 dark:text-zinc-200">15 more minutes</span>{" "}
              coding in the lab to secure your habit streak.
            </span>
          )}
        </div>

        {/* Simulate Focus Study Action button */}
        <button
          onClick={onSimulateFocus}
          disabled={dailyMins >= 60}
          className={`w-full py-3 px-4 rounded-xl text-xs font-extrabold cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 shadow-2xs active:scale-[0.98] ${
            dailyMins >= 60
              ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100/40 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-md"
          }`}
        >
          {dailyMins >= 60 ? (
            <>
              <Check className="h-4 w-4" />
              Goal Secured For Today
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-amber-300 fill-current" />
              Simulate 15m Focus Lab
            </>
          )}
        </button>
      </div>
    </div>
  );
}
