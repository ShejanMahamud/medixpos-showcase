"use client";

import { GridPattern } from "@/components/ui/grid-pattern";
import { motion } from "motion/react";
import { HeadingText } from "./heading-text";

type Testimonial = {
  name: string;
  role: string;
  image: string;
  company: string;
  quote: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "MedixPOS ব্যবহার করে আমাদের ফার্মেসির কাজ অনেক সহজ হয়ে গেছে। স্টক ম্যানেজমেন্ট এবং বিলিং এখন মিনিটের মধ্যে হয়ে যায়।",
    name: "মোঃ রফিকুল ইসলাম",
    role: "স্বত্বাধিকারী",
    company: "সিটি মেডিকেল হল",
    image: "/user.png",
  },
  {
    quote:
      "অফলাইনে কাজ করে বলে ইন্টারনেট নিয়ে আর চিন্তা করতে হয় না। সফটওয়্যারটি খুবই দ্রুত এবং ব্যবহার করা সহজ।",
    name: "সাব্বির আহমেদ",
    role: "ফার্মাসিস্ট",
    company: "জনতা ফার্মেসি",
    image: "/user.png",
  },
  {
    quote:
      "মেয়াদ শেষ হওয়া ওষুধের ট্র্যাকিং অসাধারণ। আগে অনেক ক্ষতি হতো, এখন সেই সমস্যা নেই।",
    name: "কামাল হোসেন",
    role: "ম্যানেজার",
    company: "ঢাকা ফার্মা",
    image: "/user.png",
  },
  {
    quote:
      "একবার কিনলাম, এখন সারাজীবন ব্যবহার করতে পারব। কোন মাসিক ফি নেই, এটা সত্যিই ভালো লেগেছে।",
    name: "ফারহান হোসেন",
    role: "স্বত্বাধিকারী",
    company: "শান্তি ফার্মেসি",
    image: "/user.png",
  },
  {
    quote:
      "রিপোর্টিং সিস্টেম খুব ভালো। কোন পণ্য কত বিক্রি হলো, লাভ কত - সব এক নজরে দেখতে পারি।",
    name: "আল-আমিন শেখ",
    role: "হিসাবরক্ষক",
    company: "নিউ লাইফ ফার্মেসি",
    image: "/user.png",
  },
  {
    quote:
      "আমাদের তিনটা শাখা আছে। সব জায়গায় MedixPOS ব্যবহার করি, কোন সমস্যা হয়নি কখনো।",
    name: "নাজমুল হাসান",
    role: "পরিচালক",
    company: "কেয়ার ফার্মা চেইন",
    image: "/user.png",
  },
  {
    quote:
      "প্রেসক্রিপশন ম্যানেজমেন্ট ফিচার খুব কাজের। পুরাতন কাস্টমারদের রেকর্ড রাখা এখন অনেক সহজ।",
    name: "মাহমুদুল হক",
    role: "ফার্মাসিস্ট",
    company: "গ্রীন লাইফ ফার্মা",
    image: "/user.png",
  },
  {
    quote:
      "কাস্টমার লয়্যালটি পয়েন্ট সিস্টেম দারুণ। এখন আমাদের রেগুলার কাস্টমার অনেক বেড়েছে।",
    name: "তানভীর আহমেদ",
    role: "স্বত্বাধিকারী",
    company: "মেডিকেয়ার প্লাস",
    image: "/user.png",
  },
  {
    quote:
      "সাপোর্ট টিম খুব সাহায্য করে। যেকোনো সমস্যা হলে তাড়াতাড়ি সমাধান দেয়।",
    name: "রাকিব হোসেন",
    role: "ম্যানেজার",
    company: "হেলথ কেয়ার ফার্মেসি",
    image: "/user.png",
  },
  {
    quote:
      "বারকোড স্ক্যানার দিয়ে বিলিং করা অনেক দ্রুত হয়। আর কোন ভুল হয় না।",
    name: "জাহিদ হাসান",
    role: "বিক্রয় কর্মকর্তা",
    company: "মডার্ন ফার্মেসি",
    image: "/user.png",
  },
  {
    quote:
      "ইনভেন্টরি ম্যানেজমেন্ট অসাধারণ। কোন পণ্য কম আছে তা নোটিফিকেশন এসে যায়।",
    name: "শাহরিয়ার রহমান",
    role: "ফার্মাসিস্ট",
    company: "সেবা ফার্মা",
    image: "/user.png",
  },
  {
    quote:
      "অনেক সফটওয়্যার দেখেছি, কিন্তু MedixPOS এর মতো সহজ আর কোনটা না। কর্মচারীরাও সহজেই শিখে নিয়েছে।",
    name: "ইমরান হোসেন",
    role: "স্বত্বাধিকারী",
    company: "পপুলার ফার্মেসি",
    image: "/user.png",
  },
  {
    quote:
      "দামের তুলনায় ফিচার অনেক বেশি। বড় বড় সফটওয়্যারের চেয়েও ভালো কাজ করে।",
    name: "সুমন আহমেদ",
    role: "পরিচালক",
    company: "হেলথ প্লাস ফার্মেসি",
    image: "/user.png",
  },
  {
    quote: "ডেটা সিকিউরিটি খুব ভালো। সব তথ্য এনক্রিপ্টেড থাকে, কোন চিন্তা নেই।",
    name: "আবদুল কাদের",
    role: "স্বত্বাধিকারী",
    company: "ইউনিক ফার্মা",
    image: "/user.png",
  },
  {
    quote:
      "মাল্টিপল ইউজার দিয়ে কাজ করতে পারি। প্রত্যেকের আলাদা এক্সেস লেভেল দেওয়া যায়।",
    name: "নাসির উদ্দিন",
    role: "ম্যানেজার",
    company: "মেডিলাইফ ফার্মেসি",
    image: "/user.png",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative w-full pt-10 pb-10 px-4">
      <div className="mx-auto max-w-5xl space-y-8">
        <HeadingText
          title="যারা ব্যবহার করছেন, তাদের মতামত"
          description="সারাদেশের ফার্মেসি মালিকরা কীভাবে MedixPOS দিয়ে তাদের ব্যবসা সহজ
				করেছেন - তাদের নিজস্ব অভিজ্ঞতা।"
        />
        <div className="relative grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(({ name, role, company, quote, image }, index) => (
            <motion.div
              initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
              whileInView={{
                filter: "blur(0px)",
                translateY: 0,
                opacity: 1,
              }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index + 0.1, duration: 0.8 }}
              key={index}
              className="border-foreground/25 relative grid grid-cols-[auto_1fr] gap-x-3 overflow-hidden border border-dashed p-4"
            >
              <div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full [mask-image:linear-gradient(white,transparent)]">
                <div className="from-foreground/5 to-foreground/2 absolute inset-0 bg-gradient-to-r [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]">
                  <GridPattern
                    width={25}
                    height={25}
                    x={-12}
                    y={4}
                    strokeDasharray="3"
                    className="stroke-foreground/20 absolute inset-0 h-full w-full mix-blend-overlay"
                  />
                </div>
              </div>
              <img
                alt={name}
                src={image}
                loading="lazy"
                className="size-9 rounded-full"
              />
              <div>
                <div className="-mt-0.5 -space-y-0.5">
                  <p className="text-sm md:text-base">{name}</p>
                  <span className="text-muted-foreground block text-[11px] font-light tracking-tight">
                    {role} at {company}
                  </span>
                </div>
                <blockquote className="mt-3">
                  <p className="text-foreground text-sm font-light tracking-wide">
                    {quote}
                  </p>
                </blockquote>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
