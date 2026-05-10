"use client";

import React from "react";
import { ShieldCheck, RefreshCw, Check, UploadCloud } from "lucide-react";

interface EditProfileTabProps {
  fullName: string;
  onFullNameChange: (val: string) => void;
  displayEmail: string;
  onUpdateProfile: (e: React.FormEvent) => void;
  isUpdatingInfo: boolean;
}

export default function EditProfileTab({
  fullName,
  onFullNameChange,
  displayEmail,
  onUpdateProfile,
  isUpdatingInfo,
}: EditProfileTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">Personal Information Manager</h3>
        <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Syncs Instantly</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Form (8 Columns) */}
        <form
          onSubmit={onUpdateProfile}
          className="md:col-span-8 p-6 md:p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/60 dark:border-zinc-800/60 shadow-xl space-y-6"
        >
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => onFullNameChange(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full px-4 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-zinc-800 dark:text-zinc-100 font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
              Account Gmail (Primary)
            </label>
            <div className="relative">
              <input
                type="email"
                disabled
                value={displayEmail}
                className="w-full pl-4 pr-12 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-900/10 text-sm text-zinc-400 cursor-not-allowed font-medium"
              />
              <ShieldCheck className="absolute right-4 top-3.5 h-5 w-5 text-emerald-500" />
            </div>
            <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold leading-relaxed">
              Gmail cannot be changed once it was created.
            </p>
          </div>

          <div className="h-px bg-zinc-100 dark:bg-zinc-800/50 pt-2" />

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isUpdatingInfo}
              className="flex-1 py-3.5 px-5 text-sm font-extrabold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-2xl shadow-md shadow-blue-500/10 hover:shadow-lg active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isUpdatingInfo ? (
                <span className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Updating Details...
                </span>
              ) : (
                <>
                  <Check className="h-4.5 w-4.5" />
                  Save Information
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right Help Info (4 Columns) */}
        <div className="md:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-900/60 shadow-inner space-y-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <UploadCloud className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-extrabold text-zinc-800 dark:text-zinc-100 text-xs uppercase tracking-wider">
                Fast Photo Update
              </h4>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-semibold">
                Simply **click on your current avatar picture** in the visual ID card on the left to upload a brand new
                avatar file instantly.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-900/60 shadow-inner space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-extrabold text-zinc-800 dark:text-zinc-100 text-xs uppercase tracking-wider">
                Verified Secure
              </h4>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-semibold">
                Your records are encrypted and protected by Clerk Auth protocols.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
