"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useUser, SignInButton } from "@clerk/nextjs";
import { LayoutDashboard, Flame, Award, TrendingUp, BookMarked, Compass, ArrowRight, UserCheck } from "lucide-react";
import { courses } from "../browse/courses-data";
import { generateDetailedCourseInfo, SyllabusLesson } from "../browse/course-outline-helper";

// Scoped Sub-components
import DashboardHeader from "./_components/DashboardHeader";
import DashboardMetrics from "./_components/DashboardMetrics";
import NextUpCard from "./_components/NextUpCard";
import EnrolledCoursesList from "./_components/EnrolledCoursesList";
import WeeklyActivityChart from "./_components/WeeklyActivityChart";
import DailyFocusGoal from "./_components/DailyFocusGoal";
import StudyCompanionTips, { STUDY_TIPS } from "./_components/StudyCompanionTips";
import AcademicLedger from "./_components/AcademicLedger";

// Global Components
import VideoPreviewModal from "@/components/VideoPreviewModal";

const getDefaultEnrollments = () => [
  { id: "1", progress: 78, completedLectures: 14, totalLectures: 18, lastActive: "2 hours ago" },
  { id: "2", progress: 42, completedLectures: 5, totalLectures: 12, lastActive: "Yesterday" },
  { id: "4", progress: 15, completedLectures: 3, totalLectures: 20, lastActive: "3 days ago" },
];

export default function StudentDashboardPage() {
  const { user, isSignedIn, isLoaded } = useUser();
  const [mounted, setMounted] = useState(false);

  // Core enrolled courses state
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "progress" | "completed">("all");

  // Interaction States
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);
  const [activeTipIndex, setActiveTipIndex] = useState(0);
  const [tipTransitioning, setTipTransitioning] = useState(false);

  // Daily focus goal simulation states
  const [dailyMins, setDailyMins] = useState(45);
  const [weeklyHours, setWeeklyHours] = useState(24.5);
  const [streakDays, setStreakDays] = useState(3);
  const [showGoalConfetti, setShowGoalConfetti] = useState(false);

  // Next up lecture state
  const [nextUpCourse, setNextUpCourse] = useState<any | null>(null);
  const [nextUpLesson, setNextUpLesson] = useState<SyllabusLesson | null>(null);
  const [nextUpChapterTitle, setNextUpChapterTitle] = useState("");

  // Video modal player states
  const [previewLesson, setPreviewLesson] = useState<any | null>(null);

  const handleUnenroll = (courseId: string) => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("modern_lms_enrollments");
      if (saved) {
        try {
          const list = JSON.parse(saved);
          const courseToUnenroll = list.find((item: any) => item.id === courseId);
          
          if (courseToUnenroll && courseToUnenroll.progress > 0) {
            // This should be blocked by the UI, but for safety:
            return;
          }

          const newList = list.filter((item: any) => item.id !== courseId);
          localStorage.setItem("modern_lms_enrollments", JSON.stringify(newList));
          
          // Re-map and update state
          const mapped = newList.map((item: any) => {
            const courseObj = courses.find((c) => c.id === item.id);
            return {
              ...item,
              course: courseObj || {
                id: item.id,
                title: "Introductory Syllabus Course",
                image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
                category: "Web Development",
                duration: "20 hours",
              },
            };
          });
          setEnrolledCourses(mapped);
        } catch (e) {
          console.error(e);
        }
      }
    }
  };

  // Load from local storage on mount
  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("modern_lms_enrollments");
      let list = [];
      if (saved) {
        try {
          list = JSON.parse(saved);
        } catch (e) {
          list = [];
        }
      }

      // Seed defaults if list is empty
      if (list.length === 0) {
        const defaults = getDefaultEnrollments();
        localStorage.setItem("modern_lms_enrollments", JSON.stringify(defaults));
        list = defaults;
      }

      const mapped = list.map((item: any) => {
        const courseObj = courses.find((c) => c.id === item.id);
        return {
          ...item,
          course: courseObj || {
            id: item.id,
            title: "Introductory Syllabus Course",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
            category: "Web Development",
            duration: "20 hours",
          },
        };
      });

      setEnrolledCourses(mapped);

      // Determine "Next Up" course
      const inProgress = mapped
        .filter((c: any) => c.progress < 100)
        .sort((a: any, b: any) => b.progress - a.progress);

      const activeCourse = inProgress[0] || mapped[0];
      if (activeCourse && activeCourse.course) {
        setNextUpCourse(activeCourse);

        const detailed = generateDetailedCourseInfo(activeCourse.course);
        const allLessons: SyllabusLesson[] = [];
        const lessonChapterMap: Record<string, string> = {};

        detailed.syllabus.forEach((ch) => {
          ch.lessons.forEach((l) => {
            allLessons.push(l);
            lessonChapterMap[l.id] = ch.title;
          });
        });

        const nextIndex = Math.min(activeCourse.completedLectures, allLessons.length - 1);
        const nextL = allLessons[nextIndex] || null;

        setNextUpLesson(nextL);
        if (nextL) {
          setNextUpChapterTitle(lessonChapterMap[nextL.id] || "Active Modules");
        }
      }
    }
  }, []);

  // Safe SSR check
  if (!isLoaded || !mounted) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400">Loading your learning workspace...</p>
        </div>
      </div>
    );
  }

  // Not logged in screen
  if (!isSignedIn) {
    return (
      <div className="flex-1 w-full bg-linear-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900/10 dark:to-zinc-950 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden min-h-screen">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-lg w-full p-8 md:p-12 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/60 dark:border-zinc-800/60 shadow-xl space-y-8">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-inner relative animate-bounce" style={{ animationDuration: "3s" }}>
            <LayoutDashboard className="h-8 w-8" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-blue-600 dark:bg-blue-500 border-2 border-white dark:border-zinc-950 animate-pulse" />
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight">
              Unlock Your Student Dashboard
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium max-w-md mx-auto">
              Welcome to the Modern LMS Student Hub. Create an account or sign in to track study metrics, maintain active streaks, review progress timelines, and unlock accredited certifications.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left max-w-md mx-auto py-2">
            <div className="flex gap-2.5 items-start">
              <div className="p-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                <Flame className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black text-zinc-800 dark:text-zinc-200">Habit Tracking</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold leading-tight">Streaks, stats, and hour counters.</p>
              </div>
            </div>

            <div className="flex gap-2.5 items-start">
              <div className="p-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                <Award className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black text-zinc-800 dark:text-zinc-200">Accredited Degrees</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold leading-tight">Verifiable credentials and badges.</p>
              </div>
            </div>

            <div className="flex gap-2.5 items-start">
              <div className="p-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black text-zinc-800 dark:text-zinc-200">Focus Graphing</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold leading-tight">Handcrafted SVG learning activity chart.</p>
              </div>
            </div>

            <div className="flex gap-2.5 items-start">
              <div className="p-1 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5">
                <BookMarked className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black text-zinc-800 dark:text-zinc-200">Syllabus Resume</p>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold leading-tight">Instant play and curriculum resume.</p>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 pt-2">
            <SignInButton mode="modal">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-extrabold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 shadow-md shadow-blue-500/15 hover:shadow-lg active:scale-[0.98] transition-all duration-300 cursor-pointer">
                <UserCheck className="h-4.5 w-4.5" />
                Sign In to Scholar Dashboard
              </button>
            </SignInButton>

            <Link
              href="/browse"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-bold text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
            >
              Explore Free Lectures
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Tip transitions
  const rotateTip = () => {
    setTipTransitioning(true);
    setTimeout(() => {
      setActiveTipIndex((prev) => (prev + 1) % STUDY_TIPS.length);
      setTipTransitioning(false);
    }, 250);
  };

  // Simulate Focus Study sequences (+15 mins)
  const handleSimulateFocus = () => {
    if (dailyMins >= 60) return;

    setDailyMins((prev) => {
      const updated = Math.min(60, prev + 15);
      if (updated === 60) {
        setShowGoalConfetti(true);
        setStreakDays((s) => s + 1);
        setWeeklyHours((h) => parseFloat((h + 0.25).toFixed(2)));
        setTimeout(() => setShowGoalConfetti(false), 4000);
      } else {
        setWeeklyHours((h) => parseFloat((h + 0.25).toFixed(2)));
      }
      return updated;
    });
  };

  return (
    <div className="flex-1 w-full bg-linear-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900/10 dark:to-zinc-950 transition-colors duration-500 overflow-y-auto overflow-x-hidden min-h-screen pb-16 relative">
      {/* Decorative Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-35 dark:opacity-15 animate-pulse" style={{ animationDuration: "12s" }}>
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] right-[-5%] w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 md:pt-12 w-full space-y-8 relative">
        {/* Dynamic Greeting Header */}
        <DashboardHeader firstName={user.firstName || "Scholar"} streakDays={streakDays} />

        {/* METRICS QUICK GRID */}
        <DashboardMetrics streakDays={streakDays} weeklyHours={weeklyHours} />

        {/* CORE DUAL COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 8/12 COLUMN */}
          <div className="lg:col-span-8 space-y-8">
            {/* NEXT UP LESSON RECOMMENDATION */}
            {nextUpCourse && nextUpLesson && (
              <NextUpCard
                nextUpCourse={nextUpCourse}
                nextUpLesson={nextUpLesson}
                nextUpChapterTitle={nextUpChapterTitle}
                onPlayLesson={(lesson) => setPreviewLesson(lesson)}
              />
            )}

            {/* ENROLLED ACTIVE CATALOG */}
            <EnrolledCoursesList
              enrolledCourses={enrolledCourses}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              onUnenroll={handleUnenroll}
            />

            {/* HANDCRAFTED WEEKLY SVG ACTIVITY CHART */}
            <WeeklyActivityChart
              dailyMins={dailyMins}
              hoveredBarIndex={hoveredBarIndex}
              onSetHoveredBarIndex={setHoveredBarIndex}
            />
          </div>

          {/* RIGHT 4/12 COLUMN: Side details */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* DAILY FOCUS CIRCLE */}
            <DailyFocusGoal
              dailyMins={dailyMins}
              streakDays={streakDays}
              onSimulateFocus={handleSimulateFocus}
              showGoalConfetti={showGoalConfetti}
            />

            {/* INTERACTIVE STUDY COMPANION TIPS */}
            <StudyCompanionTips
              activeTipIndex={activeTipIndex}
              tipTransitioning={tipTransitioning}
              onRotateTip={rotateTip}
            />

            {/* VERIFIED ACCOMPLISHMENTS TIMELINE */}
            <AcademicLedger />
          </div>
        </div>
      </div>

      {/* Global Preview Modal overlay */}
      {previewLesson && (
        <VideoPreviewModal
          lesson={{
            title: previewLesson.title,
            duration: previewLesson.duration || "18m",
            courseTitle: previewLesson.courseTitle || "Active Syllabus Course",
          }}
          onClose={() => setPreviewLesson(null)}
        />
      )}
    </div>
  );
}
