"use client";

import { cn } from "@/lib/utils";
import { BarChart3, Package, ShieldCheck, Zap } from "lucide-react";

export interface SystemItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  status?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  colSpan?: number;
  hasPersistentHover?: boolean;
}

interface SystemProps {
  items?: SystemItem[];
}

const itemsSample: SystemItem[] = [
  {
    title: "বিক্রয় ও ক্রয় ব্যবস্থাপনা",
    meta: "সম্পূর্ণ ট্র্যাকিং",
    description:
      "বিক্রয় হিস্ট্রি, ইনভয়েস জেনারেশন, রিটার্ন প্রসেসিং এবং সাপ্লায়ার পেমেন্ট ম্যানেজমেন্ট",
    icon: <BarChart3 className="w-4 h-4 text-blue-500" />,
    status: "সক্রিয়",
    tags: ["বিক্রয়", "ক্রয়", "ইনভয়েস"],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "গ্রাহক ম্যানেজমেন্ট",
    meta: "লয়্যালটি পয়েন্ট",
    description:
      "গ্রাহক প্রোফাইল, ক্রয় হিস্ট্রি, লয়্যালটি পয়েন্ট সিস্টেম এবং প্রেসক্রিপশন ম্যানেজমেন্ট",
    icon: <Package className="w-4 h-4 text-emerald-500" />,
    status: "আপডেটেড",
    tags: ["গ্রাহক", "লয়্যালটি"],
  },
  {
    title: "স্টাফ ম্যানেজমেন্ট",
    meta: "৫ পারমিশন লেভেল",
    description:
      "রোল-বেসড এক্সেস কন্ট্রোল, উপস্থিতি ট্র্যাকিং, বেতন কনফিগারেশন এবং এক্টিভিটি অডিট লগ",
    icon: <Zap className="w-4 h-4 text-purple-500" />,
    tags: ["স্টাফ", "পারমিশন"],
    colSpan: 2,
  },
  {
    title: "আর্থিক ব্যবস্থাপনা",
    meta: "মাল্টিপল একাউন্ট",
    description:
      "ক্যাশ, ব্যাংক, মোবাইল ব্যাংকিং একাউন্ট ম্যানেজমেন্ট, খরচ ট্র্যাকিং এবং প্রফিট-লস রিপোর্ট",
    icon: <ShieldCheck className="w-4 h-4 text-sky-500" />,
    status: "সম্পূর্ণ",
    tags: ["একাউন্টিং", "রিপোর্ট"],
  },
];

function SupportingFeatures({ items = itemsSample }: SystemProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 max-w-4xl w-full mx-auto">
      {items.map((item, index) => (
        <div
          key={index}
          className={cn(
            "group relative p-4 rounded-xl overflow-hidden transition-all duration-300",
            "border border-gray-100/80 dark:border-white/10 bg-white dark:bg-black",
            "hover:shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:hover:shadow-[0_2px_12px_rgba(255,255,255,0.03)]",
            "hover:-translate-y-0.5 will-change-transform",
            item.colSpan || "col-span-1",
            item.colSpan === 2 ? "md:col-span-2" : "",
            {
              "shadow-[0_2px_12px_rgba(0,0,0,0.03)] -translate-y-0.5":
                item.hasPersistentHover,
              "dark:shadow-[0_2px_12px_rgba(255,255,255,0.03)]":
                item.hasPersistentHover,
            }
          )}
        >
          <div
            className={`absolute inset-0 ${
              item.hasPersistentHover
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            } transition-opacity duration-300`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:4px_4px]" />
          </div>

          <div className="relative flex flex-col space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 group-hover:bg-gradient-to-br transition-all duration-300">
                {item.icon}
              </div>
              <span
                className={cn(
                  "text-xs font-medium px-2 py-1 rounded-lg backdrop-blur-sm",
                  "bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300",
                  "transition-colors duration-300 group-hover:bg-black/10 dark:group-hover:bg-white/20"
                )}
              >
                {item.status || "সক্রিয়"}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-gray-900 dark:text-gray-100 tracking-tight text-[15px]">
                {item.title}
                <span className="ml-2 text-xs text-gray-500 dark:text-gray-400 font-normal">
                  {item.meta}
                </span>
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-snug font-[425]">
                {item.description}
              </p>
            </div>

            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                {item.tags?.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 rounded-md bg-black/5 dark:bg-white/10 backdrop-blur-sm transition-all duration-200 hover:bg-black/10 dark:hover:bg-white/20"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              {/* <span className="text-xs text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {item.cta || "Explore →"}
              </span> */}
            </div>
          </div>

          <div
            className={`absolute inset-0 -z-10 rounded-xl p-px bg-gradient-to-br from-transparent via-gray-100/50 to-transparent dark:via-white/10 ${
              item.hasPersistentHover
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            } transition-opacity duration-300`}
          />
        </div>
      ))}
    </div>
  );
}

export { SupportingFeatures };
