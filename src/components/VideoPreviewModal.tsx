"use client";

import React, { useState, useRef, useEffect } from "react";
import { X, Play, Pause, Volume2, Maximize2 } from "lucide-react";

interface VideoPreviewModalProps {
  lesson: {
    title: string;
    duration?: string;
    courseTitle?: string;
  } | null;
  onClose: () => void;
}

export default function VideoPreviewModal({ lesson, onClose }: VideoPreviewModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Sync video play/pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!lesson) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md animate-fade-in cursor-pointer"
      />

      <div className="relative bg-zinc-950 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl border border-zinc-800/60 flex flex-col z-10 animate-fade-in">
        {/* Player Title header */}
        <div className="flex items-center justify-between px-5 py-3 bg-zinc-900/50 border-b border-zinc-800/40 text-white shrink-0">
          <div className="min-w-0">
            <span className="text-[9px] uppercase tracking-wider font-extrabold text-blue-500 block">
              {lesson.courseTitle || "Free Lecture Preview"}
            </span>
            <span className="text-xs font-extrabold block truncate">
              {lesson.title}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-all duration-200 cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Video Canvas Container */}
        <div className="relative aspect-video bg-black w-full flex items-center justify-center overflow-hidden select-none group">
          <video
            ref={videoRef}
            src="https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-38318-large.mp4"
            loop
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover opacity-90"
          />

          {/* Interactive Player controls overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 pointer-events-none">
            <div className="flex justify-end p-2">
              <span className="px-2.5 py-1 text-[8px] uppercase tracking-widest font-black text-white bg-red-600/80 rounded-md backdrop-blur-sm animate-pulse">
                Live Demo
              </span>
            </div>

            <div className="space-y-3 pointer-events-auto">
              <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer">
                <div className="w-[35%] h-full bg-blue-500 rounded-full" />
              </div>

              <div className="flex items-center justify-between text-white text-xs font-bold">
                <div className="flex items-center gap-4">
                  <button
                    onClick={togglePlay}
                    className="p-1 hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-white" />
                    ) : (
                      <Play className="h-4 w-4 fill-white animate-pulse" />
                    )}
                  </button>
                  <Volume2 className="h-4 w-4 text-zinc-300 hover:text-white" />
                  <span className="text-[10px] font-semibold text-zinc-300">
                    02:14 / {lesson.duration || "15m"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] bg-white/10 px-2 py-1 rounded font-bold">
                    1080p
                  </span>
                  <Maximize2 className="h-4 w-4 text-zinc-300" />
                </div>
              </div>
            </div>
          </div>

          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="absolute p-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-2xl transition-all scale-100 hover:scale-105 cursor-pointer z-20 flex items-center justify-center"
            >
              <Play className="h-6 w-6 fill-white ml-0.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
