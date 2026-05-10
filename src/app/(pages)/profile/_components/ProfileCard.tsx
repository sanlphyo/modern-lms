"use client";

import React from "react";
import { Camera, Mail, Sparkles, BookOpen, Award, Clock, Activity } from "lucide-react";

interface ProfileCardProps {
  user: {
    imageUrl: string;
    fullName: string;
    primaryEmailAddress?: {
      emailAddress: string;
    };
  };
  onTriggerFileSelect: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isUploadingImage: boolean;
  userInitials: string;
  enrolledCount: number;
  completedCount: number;
}

export default function ProfileCard({
  user,
  onTriggerFileSelect,
  fileInputRef,
  onImageUpload,
  isUploadingImage,
  userInitials,
  enrolledCount,
  completedCount,
}: ProfileCardProps) {
  return (
    <div className="space-y-6 lg:sticky lg:top-24">
      {/* Visual User ID Card */}
      <div className="rounded-3xl border border-zinc-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 p-6 shadow-xl relative overflow-hidden flex flex-col items-center text-center group">
        <div className="absolute top-0 inset-x-0 h-28 bg-linear-to-r from-blue-600 to-indigo-600 pointer-events-none" />
        <div className="absolute top-28 left-0 right-0 h-px bg-zinc-200/40 dark:bg-zinc-800/40" />

        {/* User Avatar with Hover Upload Action */}
        <div
          onClick={onTriggerFileSelect}
          className="relative mt-12 mb-4 shrink-0 cursor-pointer group/avatar rounded-2xl overflow-hidden shadow-lg border-4 border-white dark:border-zinc-950 hover:scale-102 transition-transform duration-300 animate-fade-in"
          title="Click to change profile picture"
        >
          {user.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.imageUrl}
              alt={user.fullName || "User Avatar"}
              className="w-24 h-24 object-cover"
            />
          ) : (
            <div className="w-24 h-24 bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-3xl font-black">
              {userInitials}
            </div>
          )}

          {/* Image Upload Overlay trigger */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-300 gap-1 select-none">
            <Camera className="h-5 w-5 text-blue-400" />
            <span className="text-[8px] font-black uppercase tracking-widest">Update Photo</span>
          </div>

          {/* Upload Spinner Overlay */}
          {isUploadingImage && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
              <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        {/* Hidden file picker input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={onImageUpload}
          className="hidden"
        />

        {/* User Details */}
        <div className="space-y-1 z-10">
          <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white leading-tight">
            {user.fullName}
          </h3>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 font-bold flex items-center justify-center gap-1.5">
            <Mail className="h-3.5 w-3.5 text-blue-500" />
            {user.primaryEmailAddress?.emailAddress}
          </p>
        </div>

        {/* Skill Profile Badge */}
        <div className="mt-5 px-4 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 w-full flex items-center justify-between text-xs font-bold text-zinc-600 dark:text-zinc-400">
          <span>Account Role</span>
          <span className="text-blue-600 dark:text-blue-400 font-extrabold flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-amber-500 fill-current" />
            Active Student
          </span>
        </div>
      </div>

      {/* Quick Summary Numbers Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Enrolled</p>
            <p className="text-xl font-black text-zinc-900 dark:text-white">{enrolledCount} Courses</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Completed</p>
            <p className="text-xl font-black text-zinc-900 dark:text-white">{completedCount} Degrees</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Study Hours</p>
            <p className="text-xl font-black text-zinc-900 dark:text-white">64.5 hrs</p>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Study Grade</p>
            <p className="text-xl font-black text-zinc-900 dark:text-white">Excel (94%)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
