"use client";

import React from "react";
import { Award } from "lucide-react";

interface CertificateModalProps {
  selectedCertificate: {
    credentialId: string;
    grade: string;
    course: {
      title: string;
    };
  };
  fullName: string;
  onClose: () => void;
}

export default function CertificateModal({
  selectedCertificate,
  fullName,
  onClose,
}: CertificateModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in cursor-pointer"
      />

      <div className="relative bg-zinc-950 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-zinc-800/80 p-8 sm:p-12 text-center text-white z-10 animate-fade-in flex flex-col items-center">
        {/* Top gold certificate layout border frame */}
        <div className="absolute inset-4 border-2 border-dashed border-amber-500/30 rounded-2xl pointer-events-none" />
        <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-amber-500/60" />
        <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-amber-500/60" />
        <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-amber-500/60" />
        <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-amber-500/60" />

        {/* Emblem icon */}
        <div className="w-16 h-16 rounded-full bg-radial-gradient(circle_at_center,rgba(245,158,11,0.2),transparent) border border-amber-500/40 text-amber-400 flex items-center justify-center mb-6 relative">
          <Award className="h-9 w-9 animate-pulse" />
          <div
            className="absolute inset-0 w-full h-full rounded-full border-2 border-dotted border-amber-500/20 animate-spin"
            style={{ animationDuration: "12s" }}
          />
        </div>

        <div className="space-y-4 max-w-md">
          <h2 className="font-serif text-3xl font-extrabold tracking-tight text-amber-100">
            LMS Honor Certificate
          </h2>
          <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">
            This academic credential is proud to verify that
          </p>

          <p className="text-2xl font-black text-white font-serif tracking-wide border-b border-zinc-800 pb-3">
            {fullName}
          </p>

          <p className="text-sm text-zinc-300 leading-relaxed font-semibold">
            has successfully completed the complete academic syllabus requirements and excelled in all lab tests for the
            course:
          </p>

          <p className="text-base font-extrabold text-blue-400">{selectedCertificate.course.title}</p>

          <div className="pt-6 grid grid-cols-2 gap-6 border-t border-zinc-900 text-left text-xs font-bold text-zinc-500">
            <div className="space-y-1">
              <p className="text-[9px] text-zinc-500 uppercase tracking-wider">Verification ID</p>
              <p className="font-mono text-zinc-300 text-xs">{selectedCertificate.credentialId}</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-[9px] text-zinc-500 uppercase tracking-wider">Grade Score</p>
              <p className="text-emerald-400 font-extrabold text-sm">{selectedCertificate.grade} Excellent</p>
            </div>
          </div>

          <div className="pt-6 flex justify-center">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl text-xs font-black bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 transition-colors cursor-pointer"
            >
              Close Document View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
