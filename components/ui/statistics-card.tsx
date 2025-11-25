"use client";

import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { HeadingText } from "./heading-text";
import { Logos } from "./logos";

const data = {
  heading: "বাংলাদেশের বিশ্বস্ত ফার্মেসিগুলো ব্যবহার করছে",
  logos: [
    {
      id: "logo-1",
      description: "লাজিজ ফার্মেসি - ঢাকা",
      image: "/pharmacy-logos/laziz.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-2",
      description: "মেডিকেয়ার ফার্মেসি - চট্টগ্রাম",
      image: "/pharmacy-logos/medicare.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-3",
      description: "ফ্যামিলি ফার্মেসি - সিলেট",
      image: "/pharmacy-logos/family.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-4",
      description: "স্বাস্থ্য ফার্মেসি - খুলনা",
      image: "/pharmacy-logos/shastho.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-5",
      description: "জনতা ফার্মেসি - রাজশাহী",
      image: "/pharmacy-logos/jonota.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-6",
      description: "পপুলার ফার্মেসি - বরিশাল",
      image: "/pharmacy-logos/popular.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-7",
      description: "নিউ ফার্মেসি - রংপুর",
      image: "/pharmacy-logos/new.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-8",
      description: "সিটি ফার্মেসি - গাজীপুর",
      image: "/pharmacy-logos/city.svg",
      className: "h-12 w-auto",
    },
  ],
};

const css = `
.candy-bg {
    background-color: hsl(0 0% 96%, 2%);
    background-image: linear-gradient(
      135deg,
      hsl(0 0% 96%) 25%,
      transparent 25.5%,
      transparent 50%,
      hsl(0 0% 96%) 50.5%,
      hsl(0 0% 96%) 75%,
      transparent 75.5%,
      transparent
    );
    background-size: 10px 10px;
  }`;

const Stats = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24">
      <style>{css}</style>
      <div className="gradient w-full mx-auto px-4 sm:px-6">
        <HeadingText
          title="বাংলাদেশের ফার্মেসি মালিকদের বিশ্বাস"
          description="সারাদেশে ৫০০+ ফার্মেসি ব্যবহার করছে MedixPOS। আমাদের গ্রাহকদের সন্তুষ্টির হার দেখুন।"
        />
        <div className="relative mx-auto mt-8 flex h-64 max-w-4xl items-center justify-center gap-1.5 sm:mt-12 sm:h-80 sm:gap-2 md:mt-16 md:h-96 lg:mt-20 lg:h-112 lg:gap-3">
          {[
            { value: 65, label: "ম্যানুয়াল পদ্ধতি", delay: 0.2 },
            { value: 72, label: "সাধারণ সফটওয়্যার", delay: 0.4 },
            {
              value: 98,
              label: "MedixPOS",
              className: "bg-emerald-500",
              showToolTip: true,
              delay: 0.6,
            },
            { value: 68, label: "অন্যান্য POS", delay: 0.8 },
          ].map((props, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
                type: "spring",
                damping: 10,
              }}
              className="h-full w-full"
            >
              <BarChart {...props} />
            </motion.div>
          ))}
        </div>
      </div>
      <Logos {...data} />
    </section>
  );
};

export { Stats };

const BarChart = ({
  value,
  label,
  className = "",
  showToolTip = false,
  delay = 0,
}: {
  value: number;
  label: string;
  className?: string;
  showToolTip?: boolean;
  delay?: number;
}) => {
  return (
    <div className="group relative h-full w-full">
      <div className="candy-bg relative h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl lg:rounded-[40px]">
        <motion.div
          initial={{ opacity: 0, y: 100, height: 0 }}
          animate={{ opacity: 1, y: 0, height: `${value}%` }}
          transition={{ duration: 0.5, type: "spring", damping: 20, delay }}
          className={cn(
            "absolute bottom-0 mt-auto w-full rounded-2xl bg-primary/80 p-1.5 text-white sm:rounded-3xl sm:p-2 md:p-2.5 lg:rounded-[40px] lg:p-3",
            className
          )}
        >
          <div className="relative flex h-10 w-full items-center justify-center gap-1 rounded-full bg-muted/20 text-sm tracking-tighter sm:h-12 sm:gap-1.5 sm:text-base md:h-14 md:gap-2 lg:h-15 lg:text-lg">
            <NumberFlow value={value} suffix="%" />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 100, height: 0 }}
        animate={{ opacity: 1, y: 0, height: `${value}%` }}
        transition={{ duration: 0.5, type: "spring", damping: 15, delay }}
        className="absolute bottom-0 w-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: showToolTip ? 1 : 0, y: showToolTip ? 0 : 100 }}
          transition={{ duration: 0.5, type: "spring", damping: 15, delay }}
          className={cn(
            "absolute -top-6 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg px-1.5 py-0.5 text-xs text-white sm:-top-7 sm:rounded-xl sm:px-2 sm:py-1 sm:text-sm md:-top-8 md:text-base lg:-top-9",
            className.includes("bg-emerald-500")
              ? "bg-emerald-500"
              : "bg-muted-foreground"
          )}
        >
          <div
            className={cn(
              "absolute -bottom-6 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white transition-all duration-300 ease-in-out sm:-bottom-7 sm:size-3 sm:border-2 md:-bottom-8 md:size-3.5 lg:-bottom-9 lg:size-4",
              className.includes("bg-emerald-500")
                ? "bg-emerald-500"
                : "bg-muted-foreground"
            )}
          />
          <svg
            className={cn(
              "absolute -bottom-1.5 left-1/2 -translate-x-1/2 sm:-bottom-2",
              className.includes("bg-emerald-500")
                ? "text-emerald-500"
                : "text-muted-foreground"
            )}
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.83855 8.41381C4.43827 9.45255 5.93756 9.45255 6.53728 8.41381L9.65582 3.01233C10.2555 1.97359 9.50589 0.675159 8.30646 0.675159H2.06937C0.869935 0.675159 0.120287 1.97359 0.720006 3.01233L3.83855 8.41381Z"
              fill="currentColor"
            />
          </svg>
          সন্তুষ্টি
        </motion.div>
      </motion.div>
      <p className="mx-auto mt-1.5 w-fit text-xs tracking-tight text-muted-foreground/80 sm:mt-2 sm:text-sm md:text-base">
        {label}
      </p>
    </div>
  );
};
