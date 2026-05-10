"use client";

import React from "react";
import { Award, ExternalLink } from "lucide-react";

interface CompletedItem {
  completedDate: string;
  credentialId: string;
  grade: string;
  course: {
    title: string;
    image: string;
    category: string;
  };
}

interface CredentialsTabProps {
  mockCompleted: CompletedItem[];
  onVerify: (cert: CompletedItem) => void;
}

export default function CredentialsTab({ mockCompleted, onVerify }: CredentialsTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">Earned Degree Credentials</h3>
        <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Verifiable Academic Records</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockCompleted.map((cert, index) => (
          <div
            key={index}
            className="p-6 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs hover:shadow-md transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
          >
            {/* Top border decoration line */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-linear-to-r from-emerald-500 to-teal-500" />

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Award className="h-6 w-6" />
                </div>
                <span className="text-[10px] font-black uppercase bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 px-2.5 py-1 rounded-lg">
                  Grade: {cert.grade}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="font-extrabold text-sm sm:text-base text-zinc-800 dark:text-zinc-100 leading-snug line-clamp-1">
                  {cert.course.title}
                </h4>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold">
                  Completed on {cert.completedDate}
                </p>
              </div>
            </div>

            <div className="border-t border-zinc-100 dark:border-zinc-900/80 pt-4 mt-5 flex items-center justify-between text-[11px] font-bold text-zinc-500">
              <div className="space-y-0.5">
                <p className="text-[9px] text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">ID Code</p>
                <p className="font-mono text-zinc-700 dark:text-zinc-300">{cert.credentialId}</p>
              </div>

              <button
                onClick={() => onVerify(cert)}
                className="px-3.5 py-2 rounded-xl bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/40 dark:border-zinc-800/40 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>Verify</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
