"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useUser, SignInButton } from "@clerk/nextjs";
import { User, LogIn, ArrowRight, Check, X } from "lucide-react";
import { courses } from "../browse/courses-data";

// Scoped Sub-components
import ProfileHeader from "./_components/ProfileHeader";
import ProfileCard from "./_components/ProfileCard";
import ClassroomTab from "./_components/ClassroomTab";
import EditProfileTab from "./_components/EditProfileTab";
import CredentialsTab from "./_components/CredentialsTab";
import RemindersTab from "./_components/RemindersTab";
import CertificateModal from "./_components/CertificateModal";

export default function RedesignedProfilePage() {
  const { user, isSignedIn, isLoaded } = useUser();
  const [activeTab, setActiveTab] = useState<"classroom" | "edit-profile" | "credentials" | "settings">("classroom");
  const [selectedCertificate, setSelectedCertificate] = useState<any | null>(null);

  // Profile Edit States
  const [fullName, setFullName] = useState("");
  const [displayEmail, setDisplayEmail] = useState("");
  const [isUpdatingInfo, setIsUpdatingInfo] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Toast feedback states
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync Clerk profile data to local state on load/change
  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setDisplayEmail(user.primaryEmailAddress?.emailAddress || "");
    }
  }, [user]);

  // Enrolled courses state (sync with LocalStorage)
  const [mockEnrolled, setMockEnrolled] = useState<any[]>([]);

  const handleUnenroll = (courseId: string) => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("modern_lms_enrollments");
      if (saved) {
        try {
          const list = JSON.parse(saved);
          const courseToUnenroll = list.find((item: any) => item.id === courseId);
          
          if (courseToUnenroll && courseToUnenroll.progress > 0) {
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
          setMockEnrolled(mapped);
          triggerToast("Successfully unenrolled from course.", "success");
        } catch (e) {
          console.error(e);
          triggerToast("Failed to unenroll from course.", "error");
        }
      }
    }
  };

  useEffect(() => {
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

      // If no saved, seed default list
      if (list.length === 0) {
        list = [
          { id: "1", progress: 78, completedLectures: 14, totalLectures: 18, lastActive: "2 hours ago" },
          { id: "2", progress: 42, completedLectures: 5, totalLectures: 12, lastActive: "Yesterday" },
          { id: "4", progress: 15, completedLectures: 3, totalLectures: 20, lastActive: "3 days ago" },
        ];
        localStorage.setItem("modern_lms_enrollments", JSON.stringify(list));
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

      setMockEnrolled(mapped);
    }
  }, []);

  // Fallback if Clerk isn't loaded yet
  if (!isLoaded) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400">Loading academic details...</p>
        </div>
      </div>
    );
  }

  // Non-signed-in state
  if (!isSignedIn) {
    return (
      <div className="flex-1 w-full bg-linear-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900/10 dark:to-zinc-950 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden min-h-screen">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-md w-full p-8 md:p-10 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/60 dark:border-zinc-800/60 shadow-xl space-y-6">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-inner relative">
            <User className="h-8 w-8" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-blue-600 dark:bg-blue-500 border-2 border-white dark:border-zinc-950 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
              Unlock Your Student Dashboard
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
              Sign in to track your course progress, view earned certificates, customize your study settings, and continue where you left off.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <SignInButton mode="modal">
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-extrabold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 shadow-md shadow-blue-500/15 hover:shadow-lg active:scale-[0.98] transition-all duration-300 cursor-pointer">
                <LogIn className="h-4.5 w-4.5" />
                Sign In to LMS Account
              </button>
            </SignInButton>

            <Link
              href="/browse"
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all cursor-pointer"
            >
              Explore Course Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Trigger feedback toasts
  const triggerToast = (msg: string, type: "success" | "error" = "success") => {
    setToastMsg(msg);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Profile Information Update handler
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      setIsUpdatingInfo(true);

      const parts = fullName.trim().split(/\s+/);
      const first = parts[0] || "";
      const last = parts.slice(1).join(" ") || "";

      await user.update({
        firstName: first,
        lastName: last,
      });
      triggerToast("Profile details updated successfully!", "success");
    } catch (err: any) {
      console.error(err);
      triggerToast(err.message || "Failed to update profile info.", "error");
    } finally {
      setIsUpdatingInfo(false);
    }
  };

  // Image Upload handler
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    try {
      setIsUploadingImage(true);
      await user.setProfileImage({ file });
      triggerToast("Avatar photo updated successfully!", "success");
    } catch (err: any) {
      console.error(err);
      triggerToast(err.message || "Failed to upload profile picture.", "error");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const userInitials = user.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
    : "ST";

  const joinDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long" })
    : "May 2026";

  // Completed courses mockup
  const mockCompleted = [
    {
      course: courses[2] || {
        id: "3",
        title: "TypeScript Bootcamp",
        image: "https://images.unsplash.com/photo-1516116211223-5c359a36298a",
        category: "Web Development",
      },
      completedDate: "May 8, 2026",
      credentialId: "LMS-TS-2026-9810",
      grade: "96%",
    },
    {
      course: courses[4] || {
        id: "5",
        title: "Next.js App Router Deep Dive",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12",
        category: "Web Development",
      },
      completedDate: "April 29, 2026",
      credentialId: "LMS-NX-2026-5541",
      grade: "92%",
    },
  ];

  return (
    <div className="flex-1 w-full bg-linear-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900/10 dark:to-zinc-950 transition-colors duration-500 overflow-y-auto overflow-x-hidden min-h-screen pb-16">
      {/* Decorative Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-15 animate-pulse" style={{ animationDuration: "10s" }}>
        <div className="absolute top-[-10%] right-[10%] w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[15%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 md:pt-12 w-full space-y-10 relative">
        {/* Dynamic Greeting Header */}
        <ProfileHeader fullName={user.fullName || "Student"} joinDate={joinDate} />

        {/* Dashboard Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (4/12 width) - Visual User ID Card */}
          <div className="lg:col-span-4">
            <ProfileCard
              user={{
                imageUrl: user.imageUrl,
                fullName: user.fullName || "Scholar",
                primaryEmailAddress: {
                  emailAddress: user.primaryEmailAddress?.emailAddress || "",
                },
              }}
              onTriggerFileSelect={triggerFileSelect}
              fileInputRef={fileInputRef}
              onImageUpload={handleImageUpload}
              isUploadingImage={isUploadingImage}
              userInitials={userInitials}
              enrolledCount={mockEnrolled.length}
              completedCount={mockCompleted.length}
            />
          </div>

          {/* Right Column (8/12 width) - Detailed Dashboard Tabs */}
          <div className="lg:col-span-8 space-y-8">
            {/* Tab Switcher Menu */}
            <div className="flex border-b border-zinc-200/60 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-950/20 rounded-2xl p-1.5 backdrop-blur-md">
              <button
                onClick={() => setActiveTab("classroom")}
                className={`flex-1 py-3 text-center text-xs sm:text-sm font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
                  activeTab === "classroom"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                My Classroom
              </button>
              <button
                onClick={() => setActiveTab("edit-profile")}
                className={`flex-1 py-3 text-center text-xs sm:text-sm font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
                  activeTab === "edit-profile"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Manage Profile
              </button>
              <button
                onClick={() => setActiveTab("credentials")}
                className={`flex-1 py-3 text-center text-xs sm:text-sm font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
                  activeTab === "credentials"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Certificates
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`flex-1 py-3 text-center text-xs sm:text-sm font-extrabold rounded-xl transition-all duration-300 cursor-pointer ${
                  activeTab === "settings"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/15"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                Reminders
              </button>
            </div>

            {/* TAB PANELS RENDERING */}
            {activeTab === "classroom" && <ClassroomTab mockEnrolled={mockEnrolled} onUnenroll={handleUnenroll} />}

            {activeTab === "edit-profile" && (
              <EditProfileTab
                fullName={fullName}
                onFullNameChange={setFullName}
                displayEmail={displayEmail}
                onUpdateProfile={handleUpdateProfile}
                isUpdatingInfo={isUpdatingInfo}
              />
            )}

            {activeTab === "credentials" && (
              <CredentialsTab mockCompleted={mockCompleted} onVerify={(cert) => setSelectedCertificate(cert)} />
            )}

            {activeTab === "settings" && <RemindersTab />}
          </div>
        </div>
      </div>

      {/* Floating feedback toast */}
      {showToast && (
        <div
          className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-extrabold animate-fade-in border ${
            toastType === "success"
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-800 dark:border-zinc-200"
              : "bg-red-50 text-red-600 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-900/40"
          }`}
        >
          {toastType === "success" ? (
            <Check className="h-4 w-4 text-emerald-500 shrink-0" />
          ) : (
            <X className="h-4 w-4 text-red-500 shrink-0" />
          )}
          {toastMsg}
        </div>
      )}

      {/* Certificate Credentials Pop-up Detail HUD */}
      {selectedCertificate && (
        <CertificateModal
          selectedCertificate={selectedCertificate}
          fullName={user.fullName || "Student"}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </div>
  );
}
