"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { BookOpen, ChevronLeft, Share2, ChevronRight, Check } from "lucide-react";
import { courses } from "../courses-data";
import { generateDetailedCourseInfo, SyllabusLesson } from "../course-outline-helper";
import { useAuth } from "@clerk/nextjs";

// Scoped Sub-components
import CourseHero from "./_components/CourseHero";
import CourseSyllabus from "./_components/CourseSyllabus";
import CourseOverview from "./_components/CourseOverview";
import CourseEnrollmentCard from "./_components/CourseEnrollmentCard";

// Global Components
import VideoPreviewModal from "@/components/VideoPreviewModal";

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isSignedIn } = useAuth();

  const courseId = params?.courseId as string;
  const course = courses.find((c) => c.id === courseId);

  const [activeTab, setActiveTab] = useState<"syllabus" | "overview">("syllabus");
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [showToast, setShowToast] = useState(false);
  const [previewLesson, setPreviewLesson] = useState<SyllabusLesson | null>(null);
  const [isEnrolledSuccess, setIsEnrolledSuccess] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);

  // Set default expanded chapter
  useEffect(() => {
    if (course) {
      setExpandedChapters({ "ch-1": true });
    }
  }, [course]);

  // Check if user is already enrolled on page load
  useEffect(() => {
    if (typeof window !== "undefined" && courseId) {
      const saved = localStorage.getItem("modern_lms_enrollments");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.some((item: any) => item.id === courseId)) {
            setIsEnrolledSuccess(true);
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, [courseId]);

  if (!course) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 px-4 bg-zinc-50 dark:bg-zinc-950 text-center">
        <div className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400 mb-4">
          <BookOpen className="h-12 w-12" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
          Course Not Found
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mb-6">
          We couldn&apos;t find the course you were looking for. It may have been relocated or renamed.
        </p>
        <Link
          href="/browse"
          className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-md cursor-pointer"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const detailedInfo = generateDetailedCourseInfo(course);

  // Toggle chapter expansion
  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  // Expand or collapse all chapters
  const toggleAllChapters = (expand: boolean) => {
    const chaptersState: Record<string, boolean> = {};
    detailedInfo.syllabus.forEach((ch) => {
      chaptersState[ch.id] = expand;
    });
    setExpandedChapters(chaptersState);
  };

  // Handle sharing link
  const handleShare = () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    navigator.clipboard.writeText(shareUrl).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    });
  };

  // Handle enrollment
  const handleEnroll = () => {
    setIsEnrolling(true);
    setTimeout(() => {
      setIsEnrolling(false);
      setIsEnrolledSuccess(true);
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
        if (!list.some((item: any) => item.id === courseId)) {
          const totalLects = detailedInfo.syllabus.reduce(
            (acc, ch) => acc + ch.lessons.length,
            0
          );
          list.push({
            id: courseId,
            progress: 0,
            completedLectures: 0,
            totalLectures: totalLects,
            lastActive: "Just now"
          });
          localStorage.setItem("modern_lms_enrollments", JSON.stringify(list));
        }
      }
    }, 1500);
  };

  const totalLessonsCount = detailedInfo.syllabus.reduce(
    (acc, ch) => acc + ch.lessons.length,
    0
  );

  return (
    <div className="flex-1 w-full bg-linear-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900/30 dark:to-zinc-950 transition-colors duration-500 overflow-x-hidden min-h-screen pb-16">
      {/* Decorative Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-15">
        <div className="absolute top-[-10%] right-[5%] w-[600px] h-[600px] rounded-full bg-blue-500/5 dark:bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-[20%] left-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 dark:bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Header breadcrumb bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 shrink-0">
        <button
          onClick={() => router.push("/browse")}
          className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors cursor-pointer group mb-6"
        >
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back to Catalog
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
        {/* Course Core Header Hero Component */}
        <CourseHero course={course} totalLessonsCount={totalLessonsCount} />

        {/* Dynamic Dual Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Area: Syllabus & Tabs (8 Columns) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Tab Controls */}
            <div className="flex border-b border-zinc-200/60 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-950/20 rounded-2xl p-1.5 backdrop-blur-md">
              <button
                onClick={() => setActiveTab("syllabus")}
                className={`flex-1 py-3 text-center text-sm font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
                  activeTab === "syllabus"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Syllabus & Course Curriculum
              </button>
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex-1 py-3 text-center text-sm font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
                  activeTab === "overview"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Overview & Requirements
              </button>
            </div>

            {/* Displaying active tab details */}
            {activeTab === "syllabus" ? (
              <CourseSyllabus
                syllabus={detailedInfo.syllabus}
                courseDuration={course.duration}
                expandedChapters={expandedChapters}
                onToggleChapter={toggleChapter}
                onToggleAllChapters={toggleAllChapters}
                onSetPreviewLesson={(lesson) => setPreviewLesson(lesson)}
              />
            ) : (
              <CourseOverview
                courseAuthor={course.author}
                detailedInfo={{
                  description: course.description,
                  whatYouWillLearn: detailedInfo.objectives,
                  skillsAcquired: detailedInfo.skillsGained,
                  prerequisites: detailedInfo.requirements,
                  instructor: {
                    bio: `With over 12 years of core development experience scaling modern web architectures, ${course.author} has trained over 150k engineers globally. Focusing on clean code structures and visually elite systems design.`,
                    avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80`
                  }
                }}
              />
            )}
          </div>

          {/* Right Area: Sticky Checkout Card Component (4 Columns) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <CourseEnrollmentCard
              course={course}
              isEnrolled={isEnrolledSuccess}
              isEnrollTransitioning={isEnrolling}
              isSignedIn={!!isSignedIn}
              onEnroll={handleEnroll}
              totalLessonsCount={totalLessonsCount}
            />

            {/* Quick Share Trigger */}
            <button
              onClick={handleShare}
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer bg-white dark:bg-zinc-950"
            >
              <Share2 className="h-4.5 w-4.5" />
              Share with Friends
            </button>
          </div>
        </div>
      </div>

      {/* Copy notification link toast */}
      {showToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-4.5 py-3 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg flex items-center gap-2 text-xs font-bold animate-fade-in">
          <Check className="h-4 w-4 text-emerald-500 shrink-0" />
          Course link copied to clipboard!
        </div>
      )}

      {/* Global Video Lecture Preview Modal */}
      {previewLesson && (
        <VideoPreviewModal
          lesson={{
            title: previewLesson.title,
            duration: previewLesson.duration,
            courseTitle: course.title,
          }}
          onClose={() => setPreviewLesson(null)}
        />
      )}
    </div>
  );
}
