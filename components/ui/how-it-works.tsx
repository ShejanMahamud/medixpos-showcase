"use client";

import { cn } from "@/lib/utils";
import { Layers, Search, Zap } from "lucide-react";
import type React from "react";
import { HeadingText } from "./heading-text";
import HowitWorkVisual from "./hiw-visuals";

// The main props for the HowItWorks component
interface HowItWorksProps extends React.HTMLAttributes<HTMLElement> {}

// The props for a single step card
interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
}

/**
 * A single step card within the "How It Works" section.
 * It displays an icon, title, description, and a list of benefits.
 */
const StepCard: React.FC<StepCardProps> = ({
  icon,
  title,
  description,
  benefits,
}) => (
  <div
    className={cn(
      "relative rounded-xl border bg-card p-4 text-card-foreground transition-all duration-300 ease-in-out sm:rounded-2xl sm:p-5 md:p-6",
      "hover:scale-105 hover:shadow-lg hover:border-primary/50 hover:bg-muted"
    )}
  >
    {/* Icon */}
    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-primary sm:mb-4 sm:h-12 sm:w-12">
      {icon}
    </div>
    {/* Title and Description */}
    <h3 className="mb-2 text-lg font-semibold sm:text-xl">{title}</h3>
    <p className="mb-4 text-sm text-muted-foreground sm:mb-6 sm:text-base">
      {description}
    </p>
    {/* Benefits List */}
    <ul className="space-y-2 sm:space-y-3">
      {benefits.map((benefit, index) => (
        <li key={index} className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-primary/20">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
          </div>
          <span className="text-sm text-muted-foreground sm:text-base">
            {benefit}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

/**
 * A responsive "How It Works" section that displays a 3-step process.
 * It is styled with shadcn/ui theme variables to support light and dark modes.
 */
export const HowItWorks: React.FC<HowItWorksProps> = ({
  className,
  ...props
}) => {
  const stepsData = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "ডাউনলোড ও ইনস্টল করুন",
      description:
        "আমাদের ওয়েবসাইট থেকে MedixPOS ডাউনলোড করুন এবং আপনার কম্পিউটারে ইনস্টল করুন। মাত্র ৫ মিনিটে সেটআপ সম্পন্ন।",
      benefits: [
        "Windows 10/11 এ চলবে",
        "কোনো ইন্টারনেট সংযোগ লাগবে না",
        "সহজ ইনস্টলেশন প্রক্রিয়া",
      ],
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "ঔষধের তথ্য যোগ করুন",
      description:
        "আপনার ফার্মেসির সকল ঔষধ, মূল্য এবং স্টক তথ্য সফটওয়্যারে যোগ করুন। বারকোড স্ক্যান করে দ্রুত যোগ করতে পারবেন।",
      benefits: [
        "বারকোড স্ক্যানার সাপোর্ট",
        "এক্সপায়ারি ডেট ট্র্যাকিং",
        "CSV/JSON ফাইল থেকে ইমপোর্ট",
      ],
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "বিক্রয় শুরু করুন",
      description:
        "দ্রুত বিলিং, স্টক ম্যানেজমেন্ট, এবং সম্পূর্ণ রিপোর্ট পান। আপনার ফার্মেসি পরিচালনা হবে সহজ ও দ্রুত।",
      benefits: [
        "দ্রুত বিল তৈরি করুন",
        "অটোমেটিক স্টক আপডেট",
        "দৈনিক বিক্রয় রিপোর্ট",
      ],
    },
  ];

  return (
    <section
      id="how-it-works"
      className={cn(
        "w-full bg-background py-12 sm:py-16 md:py-20 lg:py-24",
        className
      )}
      {...props}
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <HeadingText
          title="কিভাবে কাজ করে"
          description="মাত্র তিনটি সহজ ধাপে শুরু করুন আপনার ফার্মেসির ডিজিটাল ব্যবস্থাপনা"
        />
        {/* Step Indicators with Connecting Line */}
        <div className="relative mx-auto mb-6 w-full max-w-4xl sm:mb-8">
          <div
            aria-hidden="true"
            className="absolute left-[16.6667%] top-1/2 h-0.5 w-[66.6667%] -translate-y-1/2 bg-border"
          ></div>
          {/* Use grid to align numbers with the card grid below */}
          <div className="relative grid grid-cols-3 gap-2">
            {stepsData.map((_, index) => (
              <div
                key={index}
                // Center the number within its grid column
                className="flex h-7 w-7 items-center justify-center justify-self-center rounded-full bg-muted text-sm font-semibold text-foreground ring-2 ring-background sm:h-8 sm:w-8 sm:text-base sm:ring-4"
              >
                {index + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Steps Grid */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3 md:gap-8">
          {stepsData.map((step, index) => (
            <StepCard
              key={index}
              icon={step.icon}
              title={step.title}
              description={step.description}
              benefits={step.benefits}
            />
          ))}
        </div>
      </div>
      <section className="mt-8 flex w-full items-center justify-center px-4 sm:mt-12 md:mt-16">
        <HowitWorkVisual />
      </section>
    </section>
  );
};
