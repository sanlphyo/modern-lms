"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  PlayCircle, 
  FileText, 
  Code, 
  HelpCircle, 
  CheckCircle,
  Menu,
  ChevronRight,
  Trophy,
  ArrowRight
} from "lucide-react";
import { courses } from "@/app/(pages)/browse/courses-data";
import { generateDetailedCourseInfo, SyllabusLesson, SyllabusChapter } from "@/app/(pages)/browse/course-outline-helper";

export default function StudyPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params?.courseId as string;
  const course = courses.find((c) => c.id === courseId);

  const [activeLesson, setActiveLesson] = useState<SyllabusLesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && courseId) {
      // Verify enrollment
      const saved = localStorage.getItem("modern_lms_enrollments");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const enrollment = parsed.find((item: any) => item.id === courseId);
          if (!enrollment) {
            // Redirect to detail page if not enrolled
            router.push(`/browse/${courseId}`);
            return;
          }
        } catch (e) {
          console.error(e);
        }
      } else {
        router.push(`/browse/${courseId}`);
        return;
      }

      // Load progress
      const progressKey = `modern_lms_progress_${courseId}`;
      const savedProgress = localStorage.getItem(progressKey);
      if (savedProgress) {
        try {
          setCompletedLessons(new Set(JSON.parse(savedProgress)));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, [courseId, router]);

  const detailedInfo = course ? generateDetailedCourseInfo(course) : null;

  // Set initial active lesson
  useEffect(() => {
    if (detailedInfo && !activeLesson) {
      setActiveLesson(detailedInfo.syllabus[0].lessons[0]);
    }
  }, [detailedInfo, activeLesson]);

  if (!mounted || !course || !detailedInfo) return null;

  const totalLessons = detailedInfo.syllabus.reduce((acc, ch) => acc + ch.lessons.length, 0);
  const progressPercentage = Math.round((completedLessons.size / totalLessons) * 100);

  const handleLessonToggle = (lessonId: string) => {
    const newCompleted = new Set(completedLessons);
    if (newCompleted.has(lessonId)) {
      newCompleted.delete(lessonId);
    } else {
      newCompleted.add(lessonId);
    }
    setCompletedLessons(newCompleted);
    localStorage.setItem(`modern_lms_progress_${courseId}`, JSON.stringify(Array.from(newCompleted)));

    // Update global enrollment progress
    const saved = localStorage.getItem("modern_lms_enrollments");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const index = parsed.findIndex((item: any) => item.id === courseId);
        if (index !== -1) {
          parsed[index].completedLectures = newCompleted.size;
          parsed[index].progress = Math.round((newCompleted.size / totalLessons) * 100);
          parsed[index].lastActive = "Just now";
          localStorage.setItem("modern_lms_enrollments", JSON.stringify(parsed));
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case "reading": return FileText;
      case "coding": return Code;
      case "quiz": return HelpCircle;
      default: return PlayCircle;
    }
  };

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
      {/* Sidebar: Course Content */}
      <aside 
        className={`${
          isSidebarOpen ? "w-80" : "w-0"
        } flex-shrink-0 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
          <button 
            onClick={() => router.push(`/browse/${courseId}`)}
            className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mb-4 group"
          >
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Details
          </button>
          <h2 className="font-black text-zinc-900 dark:text-white text-lg line-clamp-2 leading-tight">
            {course.title}
          </h2>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-zinc-500 dark:text-zinc-400">Course Progress</span>
              <span className="text-blue-600 dark:text-blue-400">{progressPercentage}%</span>
            </div>
            <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-500" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-2 custom-scrollbar">
          {detailedInfo.syllabus.map((chapter) => (
            <div key={chapter.id} className="mb-6">
              <h3 className="px-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3 flex items-center justify-between">
                {chapter.title}
                <span className="normal-case tracking-normal">{chapter.duration}</span>
              </h3>
              <div className="space-y-0.5">
                {chapter.lessons.map((lesson) => {
                  const Icon = getLessonIcon(lesson.type);
                  const isActive = activeLesson?.id === lesson.id;
                  const isCompleted = completedLessons.has(lesson.id);

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setActiveLesson(lesson)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl transition-all duration-200 group relative text-left ${
                        isActive 
                          ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
                          : "hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      <div className="mt-0.5 shrink-0 relative">
                        <Icon className={`h-4.5 w-4.5 ${isActive ? "text-blue-600" : "text-zinc-400"}`} />
                        {isCompleted && (
                          <div className="absolute -top-1 -right-1 bg-white dark:bg-zinc-900 rounded-full">
                            <CheckCircle className="h-2.5 w-2.5 text-emerald-500 fill-emerald-500/20" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={`text-xs font-bold leading-snug line-clamp-2 ${isActive ? "text-blue-700 dark:text-blue-300" : ""}`}>
                          {lesson.title}
                        </p>
                        <p className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 mt-1">
                          {lesson.duration} • {lesson.type}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-white dark:bg-zinc-950">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-xl shrink-0 relative z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500"
              title={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block h-4 w-px bg-zinc-200 dark:border-zinc-800" />
            <h1 className="hidden sm:block text-sm font-bold text-zinc-900 dark:text-white truncate max-w-md">
              {activeLesson?.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => activeLesson && handleLessonToggle(activeLesson.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 cursor-pointer ${
                activeLesson && completedLessons.has(activeLesson.id)
                  ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20"
              }`}
            >
              {activeLesson && completedLessons.has(activeLesson.id) ? (
                <>
                  <CheckCircle className="h-3.5 w-3.5" />
                  Completed
                </>
              ) : (
                "Mark as Complete"
              )}
            </button>
          </div>
        </header>

        {/* Content Section */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10">
          <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
            {/* Media Player Container */}
            <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-zinc-900 shadow-2xl group">
              {activeLesson?.type === "video" ? (
                <>
                  <img 
                    src={course.image} 
                    alt="Video Thumbnail" 
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-6 rounded-full bg-blue-600 text-white shadow-xl scale-90 group-hover:scale-100 transition-transform duration-300">
                      <PlayCircle className="h-12 w-12" />
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white/90">
                    <div className="flex items-center gap-4 text-xs font-bold bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl">
                      <span className="flex items-center gap-1.5"><PlayCircle className="h-4 w-4" /> 00:00 / {activeLesson.duration}</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-4">
                  <div className="p-5 rounded-3xl bg-blue-600/10 text-blue-600">
                    {activeLesson && React.createElement(getLessonIcon(activeLesson.type), { className: "h-12 w-12" })}
                  </div>
                  <h2 className="text-2xl font-black text-white">This is a {activeLesson?.type} module</h2>
                  <p className="text-zinc-400 max-w-md font-medium">
                    This lesson requires interactive engagement. Complete the reading or task described in the documentation below to proceed.
                  </p>
                </div>
              )}
            </div>

            {/* Lesson Info */}
            <div className="space-y-6 pb-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-[10px] font-extrabold uppercase tracking-widest border border-blue-200/40 dark:border-blue-800/40">
                    {activeLesson?.type} module
                  </span>
                  <h1 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
                    {activeLesson?.title}
                  </h1>
                </div>
              </div>

              <div className="prose prose-zinc dark:prose-invert max-w-none">
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                  In this module, we will explore the core concepts of {activeLesson?.title}. We&apos;ll deep dive into industry-standard practices, 
                  looking at how to implement robust architectures while maintaining high visual fidelity and performance benchmarks.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60">
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white mb-3 flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-amber-500" />
                      Key Learning Points
                    </h3>
                    <ul className="space-y-2">
                      {["Structural integrity & composition", "Optimized data fetching cycles", "Secure state management", "Visual polish & interactive feedback"].map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-bold">
                          <CheckCircle className="h-3.5 w-3.5 text-blue-500 shrink-0 mt-0.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60">
                    <h3 className="text-sm font-black text-zinc-900 dark:text-white mb-3 flex items-center gap-2">
                      <Code className="h-4 w-4 text-blue-500" />
                      Recommended Resources
                    </h3>
                    <div className="space-y-2">
                      <a href="#" className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-800/40 hover:border-blue-500/50 transition-all group">
                        <span className="text-[10px] font-bold text-zinc-500 group-hover:text-blue-500 transition-colors">Lecture documentation.pdf</span>
                        <ChevronRight className="h-3 w-3" />
                      </a>
                      <a href="#" className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-800/40 hover:border-blue-500/50 transition-all group">
                        <span className="text-[10px] font-bold text-zinc-500 group-hover:text-blue-500 transition-colors">GitHub project repository</span>
                        <ChevronRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom navigation */}
        <footer className="h-20 shrink-0 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 hidden sm:inline">
              Viewing module {activeLesson?.id.split("-").slice(1).join(".")}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all cursor-pointer border border-zinc-200 dark:border-zinc-800">
              <ChevronLeft className="h-4 w-4" />
              Previous Module
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/15 transition-all cursor-pointer">
              Next Module
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

