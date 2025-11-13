"use client";

import { cn } from "@/lib/utils";
import { Folder, HeartHandshakeIcon, SparklesIcon } from "lucide-react";
import { motion } from "motion/react";

interface DatabaseWithRestApiProps {
  className?: string;
  circleText?: string;
  badgeTexts?: {
    first: string;
    second: string;
    third: string;
    fourth: string;
  };
  buttonTexts?: {
    first: string;
    second: string;
  };
  title?: string;
  lightColor?: string;
}

const HowitWorkVisual = ({
  className,
  circleText,
  badgeTexts,
  buttonTexts,
  title,
  lightColor,
}: DatabaseWithRestApiProps) => {
  return (
    <>
      <style>{`
        @keyframes db-light-animation {
          0% {
            offset-distance: 0%;
          }
          100% {
            offset-distance: 100%;
          }
        }
        .db-light-1 {
          offset-path: path("M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 10");
          animation: db-light-animation 2s ease-in-out infinite;
        }
        .db-light-2 {
          offset-path: path("M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 10");
          animation: db-light-animation 2s ease-in-out infinite;
        }
        .db-light-3 {
          offset-path: path("M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 10");
          animation: db-light-animation 2s ease-in-out infinite;
        }
        .db-light-4 {
          offset-path: path("M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 10");
          animation: db-light-animation 2s ease-in-out infinite;
        }
      `}</style>
      <div
        className={cn(
          "relative flex h-[280px] w-full max-w-[450px] flex-col items-center justify-center sm:h-[320px] sm:max-w-[500px] md:h-[350px] md:max-w-[600px]",
          className
        )}
      >
        {/* SVG Paths  */}
        <svg
          className="h-full w-full text-muted"
          width="100%"
          height="100%"
          viewBox="0 0 200 100"
          preserveAspectRatio="xMidYMid meet"
        >
          <g
            stroke="currentColor"
            fill="none"
            strokeWidth="0.4"
            strokeDasharray="100 100"
            pathLength="100"
          >
            <path d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 10" />
            <path d="M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 10" />
            <path d="M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 10" />
            <path d="M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 10" />
            {/* Animation For Path Starting */}
            <animate
              attributeName="stroke-dashoffset"
              from="100"
              to="0"
              dur="1s"
              fill="freeze"
              calcMode="spline"
              keySplines="0.25,0.1,0.5,1"
              keyTimes="0; 1"
            />
          </g>
          {/* Blue Lights */}
          <g mask="url(#db-mask-1)">
            <circle
              className="database db-light-1"
              cx="0"
              cy="0"
              r="12"
              fill="url(#db-blue-grad)"
            />
          </g>
          <g mask="url(#db-mask-2)">
            <circle
              className="database db-light-2"
              cx="0"
              cy="0"
              r="12"
              fill="url(#db-blue-grad)"
            />
          </g>
          <g mask="url(#db-mask-3)">
            <circle
              className="database db-light-3"
              cx="0"
              cy="0"
              r="12"
              fill="url(#db-blue-grad)"
            />
          </g>
          <g mask="url(#db-mask-4)">
            <circle
              className="database db-light-4"
              cx="0"
              cy="0"
              r="12"
              fill="url(#db-blue-grad)"
            />
          </g>
          {/* Buttons */}
          <g stroke="currentColor" fill="none" strokeWidth="0.4">
            {/* First Button */}
            <g>
              <rect
                fill="#18181B"
                x="14"
                y="5"
                width="34"
                height="10"
                rx="5"
              ></rect>
              <DatabaseIcon x="18" y="7.5"></DatabaseIcon>
              <text
                x="31"
                y="12"
                fill="white"
                stroke="none"
                fontSize="5"
                fontWeight="500"
                textAnchor="middle"
              >
                {badgeTexts?.first || "বিলিং"}
              </text>
            </g>
            {/* Second Button */}
            <g>
              <rect
                fill="#18181B"
                x="60"
                y="5"
                width="34"
                height="10"
                rx="5"
              ></rect>
              <DatabaseIcon x="64" y="7.5"></DatabaseIcon>
              <text
                x="77"
                y="12"
                fill="white"
                stroke="none"
                fontSize="5"
                fontWeight="500"
                textAnchor="middle"
              >
                {badgeTexts?.second || "স্টক"}
              </text>
            </g>
            {/* Third Button */}
            <g>
              <rect
                fill="#18181B"
                x="108"
                y="5"
                width="34"
                height="10"
                rx="5"
              ></rect>
              <DatabaseIcon x="112" y="7.5"></DatabaseIcon>
              <text
                x="125"
                y="12"
                fill="white"
                stroke="none"
                fontSize="5"
                fontWeight="500"
                textAnchor="middle"
              >
                {badgeTexts?.third || "রিপোর্ট"}
              </text>
            </g>
            {/* Fourth Button */}
            <g>
              <rect
                fill="#18181B"
                x="150"
                y="5"
                width="40"
                height="10"
                rx="5"
              ></rect>
              <DatabaseIcon x="154" y="7.5"></DatabaseIcon>
              <text
                x="170"
                y="12"
                fill="white"
                stroke="none"
                fontSize="5"
                fontWeight="500"
                textAnchor="middle"
              >
                {badgeTexts?.fourth || "গ্রাহক"}
              </text>
            </g>
          </g>
          <defs>
            {/* 1 -  user list */}
            <mask id="db-mask-1">
              <path
                d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 10"
                strokeWidth="0.5"
                stroke="white"
              />
            </mask>
            {/* 2 - task list */}
            <mask id="db-mask-2">
              <path
                d="M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 10"
                strokeWidth="0.5"
                stroke="white"
              />
            </mask>
            {/* 3 - backlogs */}
            <mask id="db-mask-3">
              <path
                d="M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 10"
                strokeWidth="0.5"
                stroke="white"
              />
            </mask>
            {/* 4 - misc */}
            <mask id="db-mask-4">
              <path
                d="M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 10"
                strokeWidth="0.5"
                stroke="white"
              />
            </mask>
            {/* Blue White Grad */}
            <radialGradient id="db-blue-grad" fx="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor={lightColor || "#00A6F5"} />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
        </svg>
        {/* Main Box */}
        <div className="absolute bottom-8 flex w-full flex-col items-center sm:bottom-10">
          {/* bottom shadow */}
          <div className="absolute -bottom-3 h-[80px] w-[62%] rounded-lg bg-accent/30 sm:-bottom-4 sm:h-[100px]" />
          {/* box title */}
          <div className="absolute -top-2 z-20 flex items-center justify-center rounded-md border bg-[#101112] px-1.5 py-0.5 sm:-top-3 sm:rounded-lg sm:px-2 sm:py-1 md:-top-4 md:py-1.5">
            <SparklesIcon className="size-2.5 sm:size-3" color="white" />
            <span className="ml-1.5 text-[8px] text-white sm:ml-2 sm:text-[10px]">
              {title ? title : "ফার্মেসি_ডাটা"}
            </span>
          </div>
          {/* box outter circle */}
          <div className="absolute -bottom-6 z-30 grid h-[60px] w-[60px] place-items-center rounded-full border-t bg-[#141516] text-[10px] font-semibold text-white sm:-bottom-8 sm:h-[70px] sm:w-[70px] sm:text-xs md:h-[80px] md:w-[80px]">
            {circleText ? circleText : "MedixPOS"}
          </div>
          {/* box content */}
          <div className="relative z-10 flex h-[120px] w-full items-center justify-center overflow-hidden rounded-lg border bg-background shadow-md sm:h-[140px] md:h-[150px]">
            {/* Badges */}
            <div className="absolute bottom-6 left-2 z-10 flex h-6 items-center gap-1 rounded-full border bg-[#101112] px-1.5 text-[9px] sm:bottom-8 sm:left-4 sm:h-7 sm:gap-1.5 sm:px-2 sm:text-[10px] md:left-8 md:gap-2 md:px-3 md:text-xs lg:left-12">
              <HeartHandshakeIcon
                className="size-2.5 sm:size-3 md:size-4"
                color="white"
              />
              <span className="text-white">
                {buttonTexts?.first || "সুরক্ষিত ডাটা"}
              </span>
            </div>
            <div className="absolute bottom-6 right-2 z-10 flex h-6 items-center gap-1 rounded-full border bg-[#101112] px-1.5 text-[9px] sm:right-4 sm:h-7 sm:gap-1.5 sm:px-2 sm:text-[10px] md:right-8 md:gap-2 md:px-3 md:text-xs lg:right-16">
              <Folder className="size-2.5 sm:size-3 md:size-4" color="white" />
              <span className="text-white" color="white">
                {buttonTexts?.second || "অফলাইন সিস্টেম"}
              </span>
            </div>
            {/* Circles */}
            <motion.div
              className="absolute -bottom-11 h-[80px] w-[80px] rounded-full border-t bg-accent/5 sm:-bottom-14 sm:h-[100px] sm:w-[100px]"
              animate={{
                scale: [0.98, 1.02, 0.98, 1, 1, 1, 1, 1, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-16 h-[120px] w-[120px] rounded-full border-t bg-accent/5 sm:-bottom-20 sm:h-[145px] sm:w-[145px]"
              animate={{
                scale: [1, 1, 1, 0.98, 1.02, 0.98, 1, 1, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-20 h-[150px] w-[150px] rounded-full border-t bg-accent/5 sm:-bottom-[100px] sm:h-[190px] sm:w-[190px]"
              animate={{
                scale: [1, 1, 1, 1, 1, 0.98, 1.02, 0.98, 1, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-24 h-[185px] w-[185px] rounded-full border-t bg-accent/5 sm:-bottom-[120px] sm:h-[235px] sm:w-[235px]"
              animate={{
                scale: [1, 1, 1, 1, 1, 1, 0.98, 1.02, 0.98, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default HowitWorkVisual;

const DatabaseIcon = ({ x = "0", y = "0" }: { x: string; y: string }) => {
  return (
    <svg
      x={x}
      y={y}
      xmlns="http://www.w3.org/2000/svg"
      width="5"
      height="5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
};
