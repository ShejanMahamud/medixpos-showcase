"use client";

import Link from "next/link";
import React from "react";
import { HeadingText } from "./ui/heading-text";
import { RainbowButton } from "./ui/rainbow-button";

const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const CalendarDay: React.FC<{ day: number | string; isHeader?: boolean }> = ({
  day,
  isHeader,
}) => {
  const randomBgWhite =
    !isHeader && Math.random() < 0.3
      ? "bg-blue-500 text-white "
      : "text-text-tertiary";

  return (
    <div
      className={`col-span-1 row-span-1 flex h-7 w-7 items-center justify-center sm:h-8 sm:w-8 md:h-9 md:w-9 ${
        isHeader ? "" : "rounded-lg sm:rounded-xl"
      } ${randomBgWhite}`}
    >
      <span
        className={`font-medium ${
          isHeader ? "text-[10px] sm:text-xs" : "text-xs sm:text-sm"
        }`}
      >
        {day}
      </span>
    </div>
  );
};

export function Calendar() {
  const currentDate = new Date();
  const currentMonth = currentDate.toLocaleString("default", { month: "long" });
  const currentYear = currentDate.getFullYear();
  const firstDayOfMonth = new Date(currentYear, currentDate.getMonth(), 1);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = new Date(
    currentYear,
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const bookingLink = `https://cal.com/johuniq`;

  const renderCalendarDays = () => {
    const days: React.ReactNode[] = [
      ...dayNames.map((day, i) => (
        <CalendarDay key={`header-${day}`} day={day} isHeader />
      )),
      ...Array(firstDayOfWeek).map((_, i) => (
        <div
          key={`empty-start-${i}`}
          className="col-span-1 row-span-1 h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9"
        />
      )),
      ...Array(daysInMonth)
        .fill(null)
        .map((_, i) => <CalendarDay key={`date-${i + 1}`} day={i + 1} />),
    ];

    return days;
  };

  return (
    <BentoCard
      height="h-auto w-full max-w-4xl mx-auto my-8 sm:my-12 md:my-16"
      linkTo={bookingLink}
    >
      <div className="grid h-full w-full items-center justify-center gap-4 sm:gap-5">
        <div className="mx-auto flex w-full flex-col items-center justify-center">
          <HeadingText
            title="কোন প্রশ্ন আছে?"
            description="আমাদের সাথে যোগাযোগ করুন! ৩০ মিনিটের ফ্রি পরামর্শ সেশন বুক করুন।"
          />
        </div>
        <div className="mx-auto flex w-full items-center justify-center transition-all duration-500 ease-out md:group-hover:-right-12 md:group-hover:top-5">
          <div className="w-full">
            <div className="mx-auto h-full w-full max-w-[320px] rounded-2xl border border-border-primary p-1.5 transition-colors duration-100 group-hover:border-blue-400 sm:max-w-[400px] sm:rounded-[24px] sm:p-2 md:max-w-[550px]">
              <div
                className="h-full rounded-xl border-2 border-[#A5AEB81F]/10 p-2 sm:rounded-2xl sm:p-3"
                style={{ boxShadow: "0px 2px 1.5px 0px #A5AEB852 inset" }}
              >
                <div className="flex items-center space-x-1.5 sm:space-x-2">
                  <p className="text-xs sm:text-sm">
                    <span className="font-medium">
                      {currentMonth}, {currentYear}
                    </span>
                  </p>
                  <span className="h-1 w-1 rounded-full">&nbsp;</span>
                  <p className="font-bangla text-[10px] text-text-tertiary sm:text-xs">
                    ৩০ মিনিট পরামর্শ
                  </p>
                </div>
                <div className="mt-3 grid w-full grid-cols-7 grid-rows-5 items-center justify-center gap-1.5 px-2 sm:mt-4 sm:gap-2 sm:px-4">
                  {renderCalendarDays()}
                </div>
              </div>
            </div>
            <div className="flex w-full items-center justify-center px-4 sm:px-0">
              <RainbowButton
                className="font-bangla mt-4 w-full p-3 text-base sm:mt-5 sm:w-auto sm:p-4 sm:text-lg md:text-xl"
                size={"default"}
                variant={"default"}
              >
                এখনই বুক করুন{" "}
              </RainbowButton>
            </div>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

interface BentoCardProps {
  children: React.ReactNode;
  height?: string;
  rowSpan?: number;
  colSpan?: number;
  className?: string;
  showHoverGradient?: boolean;
  hideOverflow?: boolean;
  linkTo?: string;
}

export function BentoCard({
  children,
  height = "h-auto",
  rowSpan = 8,
  colSpan = 7,
  className = "",
  showHoverGradient = true,
  hideOverflow = true,
  linkTo,
}: BentoCardProps) {
  const cardContent = (
    <div
      className={`group relative flex flex-col rounded-2xl bg-bg-primary p-4 hover:bg-blue-100/10 dark:hover:bg-blue-900/10 sm:p-5 md:p-6 ${
        hideOverflow && "overflow-hidden"
      } ${height} row-span-${rowSpan} col-span-${colSpan} ${className}`}
    >
      {/* {linkTo && (
        <div className="absolute bottom-4 right-6 z-[999] flex h-12 w-12 rotate-6 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-300 ease-in-out group-hover:translate-y-[-8px] group-hover:rotate-0 group-hover:opacity-100">
          <svg
            className="h-6 w-6 text-blue-600"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17.25 15.25V6.75H8.75"
            ></path>
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17 7L6.75 17.25"
            ></path>
          </svg>
        </div>
      )}
      {showHoverGradient && (
        <div className="user-select-none pointer-events-none absolute inset-0 z-30 bg-gradient-to-tl from-blue-400/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"></div>
      )} */}
      {children}
    </div>
  );

  if (linkTo) {
    return linkTo.startsWith("/") ? (
      <Link href={linkTo} className="block">
        {cardContent}
      </Link>
    ) : (
      <a
        href={linkTo}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {cardContent}
      </a>
    );
  }

  return cardContent;
}
