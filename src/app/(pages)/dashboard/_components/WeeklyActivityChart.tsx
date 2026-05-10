"use client";

import React from "react";
import { Hourglass } from "lucide-react";

interface WeeklyActivityChartProps {
  dailyMins: number;
  hoveredBarIndex: number | null;
  onSetHoveredBarIndex: (index: number | null) => void;
}

export default function WeeklyActivityChart({
  dailyMins,
  hoveredBarIndex,
  onSetHoveredBarIndex,
}: WeeklyActivityChartProps) {
  const weeklyActivityData = [
    { day: "Mon", hrs: 3.5 },
    { day: "Tue", hrs: 4.8 },
    { day: "Wed", hrs: 2.1 },
    { day: "Thu", hrs: 5.6 },
    { day: "Fri", hrs: 3.8 },
    { day: "Sat", hrs: 1.5 },
    { day: "Sun", hrs: dailyMins / 60 }, // Dynamic Sunday hours matching progress
  ];

  const maxActivityHours = 6;

  return (
    <div className="p-6 bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs space-y-6">
      <div className="flex items-center justify-between pb-2">
        <div className="space-y-1">
          <h3 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">
            Weekly Learning Hours
          </h3>
          <p className="text-xs text-zinc-400 font-semibold">
            Active monitor of study focus time spent inside code sandboxes.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-bold">
          <span className="w-2.5 h-2.5 rounded-full bg-linear-to-t from-blue-600 to-indigo-600" />
          Code Practice
        </div>
      </div>

      {/* Graphic container */}
      <div className="relative">
        <svg
          viewBox="0 0 500 180"
          className="w-full overflow-visible font-sans text-[10px] text-zinc-400 dark:text-zinc-500 select-none"
        >
          {/* Grid Lines */}
          <line
            x1="30"
            y1="20"
            x2="490"
            y2="20"
            stroke="currentColor"
            strokeOpacity="0.05"
            strokeDasharray="3,3"
          />
          <line
            x1="30"
            y1="60"
            x2="490"
            y2="60"
            stroke="currentColor"
            strokeOpacity="0.05"
            strokeDasharray="3,3"
          />
          <line
            x1="30"
            y1="100"
            x2="490"
            y2="100"
            stroke="currentColor"
            strokeOpacity="0.05"
            strokeDasharray="3,3"
          />
          <line x1="30" y1="140" x2="490" y2="140" stroke="currentColor" strokeOpacity="0.1" />

          {/* Axis scale tags */}
          <text x="15" y="24" textAnchor="middle" className="font-extrabold fill-current opacity-70">
            6h
          </text>
          <text x="15" y="64" textAnchor="middle" className="font-extrabold fill-current opacity-70">
            4h
          </text>
          <text x="15" y="104" textAnchor="middle" className="font-extrabold fill-current opacity-70">
            2h
          </text>
          <text x="15" y="144" textAnchor="middle" className="font-extrabold fill-current opacity-70">
            0
          </text>

          {/* Rendering study activity bars */}
          {weeklyActivityData.map((data, index) => {
            const xSpace = 30 + index * 65 + 15;
            const barHeight = (data.hrs / maxActivityHours) * 120;
            const yPosition = 140 - barHeight;
            const barWidth = 26;
            const isHovered = hoveredBarIndex === index;

            return (
              <g
                key={data.day}
                onMouseEnter={() => onSetHoveredBarIndex(index)}
                onMouseLeave={() => onSetHoveredBarIndex(null)}
                className="cursor-pointer group"
              >
                {/* Dynamic Background hover column highlights */}
                <rect
                  x={xSpace - 6}
                  y="10"
                  width={barWidth + 12}
                  height="145"
                  rx="8"
                  fill="currentColor"
                  fillOpacity={isHovered ? "0.03" : "0"}
                  className="transition-all duration-200"
                />

                {/* Solid Bar */}
                <rect
                  x={xSpace}
                  y={yPosition}
                  width={barWidth}
                  height={Math.max(4, barHeight)}
                  rx="6"
                  className="transition-all duration-300 fill-blue-600 dark:fill-blue-500 group-hover:fill-indigo-600 dark:group-hover:fill-indigo-400"
                  style={{
                    fill: isHovered ? "url(#hoverGrad)" : "url(#activeGrad)",
                  }}
                />

                {/* Value overlay labels on top of bar */}
                {isHovered && (
                  <text
                    x={xSpace + barWidth / 2}
                    y={yPosition - 8}
                    textAnchor="middle"
                    className="font-extrabold fill-zinc-900 dark:fill-white text-[9px] transition-all"
                  >
                    {parseFloat(data.hrs.toFixed(1))}h
                  </text>
                )}

                {/* Day Text axis label */}
                <text
                  x={xSpace + barWidth / 2}
                  y="160"
                  textAnchor="middle"
                  className={`font-extrabold transition-colors duration-200 fill-current ${
                    isHovered ? "text-zinc-900 dark:text-zinc-50" : "opacity-80"
                  }`}
                >
                  {data.day}
                </text>
              </g>
            );
          })}

          {/* Gradients definitions */}
          <defs>
            <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <linearGradient id="hoverGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating dynamic analytics explanation card */}
        <div className="mt-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-150 dark:border-zinc-800/80 text-xs text-zinc-500 dark:text-zinc-400 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 shrink-0">
              <Hourglass className="h-4 w-4 animate-spin" style={{ animationDuration: "12s" }} />
            </div>
            <div>
              <p className="font-bold text-zinc-800 dark:text-zinc-200">Weekly Target Tracker</p>
              <p className="font-semibold text-[10px]">
                Your weekly target is 30 hours. You have locked 81% of your goals!
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 text-[9px] font-black text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/20 rounded-lg">
            Focus Score: 96%
          </span>
        </div>
      </div>
    </div>
  );
}
