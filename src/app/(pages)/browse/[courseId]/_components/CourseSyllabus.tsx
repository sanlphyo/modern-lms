"use client";

import React from "react";
import {
  BookOpen,
  Clock,
  ChevronUp,
  ChevronDown,
  Lock,
  ExternalLink,
  PlayCircle,
  FileText,
  Code,
  HelpCircle,
} from "lucide-react";
import { SyllabusChapter, SyllabusLesson } from "../../course-outline-helper";

interface CourseSyllabusProps {
  syllabus: SyllabusChapter[];
  courseDuration: string;
  expandedChapters: Record<string, boolean>;
  onToggleChapter: (chapterId: string) => void;
  onToggleAllChapters: (expand: boolean) => void;
  onSetPreviewLesson: (lesson: SyllabusLesson) => void;
}

export default function CourseSyllabus({
  syllabus,
  courseDuration,
  expandedChapters,
  onToggleChapter,
  onToggleAllChapters,
  onSetPreviewLesson,
}: CourseSyllabusProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Curriculum Summary Panel */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-1">
        <div className="flex items-center gap-4 text-xs font-bold text-zinc-500 dark:text-zinc-400">
          <span className="flex items-center gap-1.5 shrink-0">
            <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-500" />
            {syllabus.length} Modules
          </span>
          <span className="flex items-center gap-1.5 shrink-0">
            <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-500" />
            {courseDuration} Total Duration
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onToggleAllChapters(true)}
            className="px-3.5 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/20 rounded-xl transition-colors cursor-pointer"
          >
            Expand All
          </button>
          <button
            onClick={() => onToggleAllChapters(false)}
            className="px-3.5 py-1.5 text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/40 rounded-xl transition-colors cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Chapters Accordion list */}
      <div className="space-y-4">
        {syllabus.map((chapter) => {
          const isExpanded = !!expandedChapters[chapter.id];
          return (
            <div
              key={chapter.id}
              className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300"
            >
              {/* Accordion Chapter Header */}
              <div
                onClick={() => onToggleChapter(chapter.id)}
                className="flex items-center justify-between p-5 cursor-pointer hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-all duration-250 select-none"
              >
                <div className="flex items-start gap-4 pr-4">
                  <div className="mt-0.5 flex-shrink-0 p-1 rounded-xl bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 font-black text-xs w-7 h-7 flex items-center justify-center">
                    {chapter.id.split("-")[1]}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-sm sm:text-base text-zinc-800 dark:text-zinc-100 leading-snug">
                      {chapter.title}
                    </h4>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 font-semibold mt-1">
                      {chapter.lessons.length} lectures • {chapter.duration}
                    </p>
                  </div>
                </div>
                <div className="text-zinc-400 shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </div>
              </div>

              {/* Collapsible Lessons list */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isExpanded ? "max-h-[1000px] border-t border-zinc-100 dark:border-zinc-900/80" : "max-h-0"
                }`}
              >
                <div className="divide-y divide-zinc-100 dark:divide-zinc-900 bg-zinc-50/20 dark:bg-zinc-900/10">
                  {chapter.lessons.map((lesson) => {
                    let LessonIcon = PlayCircle;
                    if (lesson.type === "reading") LessonIcon = FileText;
                    if (lesson.type === "coding") LessonIcon = Code;
                    if (lesson.type === "quiz") LessonIcon = HelpCircle;

                    return (
                      <div
                        key={lesson.id}
                        className="group flex items-center justify-between px-6 py-4.5 hover:bg-white dark:hover:bg-zinc-900/50 transition-all duration-200"
                      >
                        <div className="flex items-start gap-3.5 min-w-0 pr-4">
                          <LessonIcon className="mt-0.5 h-4.5 w-4.5 text-zinc-400 dark:text-zinc-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 shrink-0 transition-colors" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300 leading-relaxed group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors truncate">
                              {lesson.title}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold capitalize">
                                {lesson.type}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          {lesson.isPreviewable ? (
                            <button
                              onClick={() => onSetPreviewLesson(lesson)}
                              className="px-3 py-1.5 text-[10px] font-extrabold text-blue-600 bg-blue-50 hover:bg-blue-100 dark:text-blue-400 dark:bg-blue-950/40 dark:hover:bg-blue-950/80 border border-blue-200/40 dark:border-blue-800/40 rounded-lg transition-all cursor-pointer flex items-center gap-1"
                            >
                              <span>Preview</span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </button>
                          ) : (
                            <Lock className="h-3.5 w-3.5 text-zinc-300 dark:text-zinc-600 shrink-0" />
                          )}
                          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500">
                            {lesson.duration}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
