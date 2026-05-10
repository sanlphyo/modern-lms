"use client";

import React from "react";
import { Settings } from "lucide-react";

export default function RemindersTab() {
  return (
    <div className="space-y-6 animate-fade-in bg-white dark:bg-zinc-950 p-6 md:p-8 rounded-3xl border border-zinc-200/60 dark:border-zinc-800/60 shadow-xl">
      <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
          <Settings className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">LMS Study Reminders</h3>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold">
            Configure automated email reminder settings.
          </p>
        </div>
      </div>

      <div className="space-y-6 divide-y divide-zinc-100 dark:divide-zinc-900">
        {/* Study Preferences */}
        <div className="space-y-4 pt-1">
          <h4 className="text-sm font-extrabold text-zinc-800 dark:text-zinc-200">Platform Notifications</h4>

          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer group">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Daily Study Reminders</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold">
                  Get emailed daily goals to maintain your study streak.
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500/20 h-4 w-4"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer group">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Course Release Updates</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold">
                  Announce weekly lectures in AI, Web Dev, and Mobile.
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500/20 h-4 w-4"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
