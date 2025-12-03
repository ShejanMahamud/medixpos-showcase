"use client";

import * as PricingCard from "@/components/ui/pricing-card";
import { cn } from "@/lib/utils";
import { CheckCircle2, Globe, Monitor, Network } from "lucide-react";
import { RainbowButton } from "./ui/rainbow-button";

function MultiCards() {
  const plans = [
    {
      icon: <Monitor />,
      description: "অফলাইন ফার্মেসি ম্যানেজমেন্টের জন্য পারফেক্ট",
      name: "অফলাইন প্রো",
      price: "৳৯,৯৯৯",
      period: "একবার",
      variant: "default",
      badge: "এখনই কিনুন",
      comingSoon: false,
      features: [
        "সম্পূর্ণ POS সিস্টেম ও দ্রুত চেকআউট",
        "বারকোড স্ক্যানার ও প্রিন্টার সাপোর্ট",
        "স্টক ও ইনভেন্টরি ম্যানেজমেন্ট",
        "ব্যাচ ও মেয়াদ ট্র্যাকিং (FIFO/FEFO)",
        "কাস্টমার ও লয়্যালটি পয়েন্ট সিস্টেম",
        "সাপ্লাইয়ার লেজার ম্যানেজমেন্ট",
        "ক্রেডিট সেলস ও পেমেন্ট ট্র্যাকিং",
        "ড্যাশবোর্ড ও অ্যাডভান্সড রিপোর্টিং",
        "ব্যাকআপ ও রিস্টোর সিস্টেম",
        "রোল-বেইজড অ্যাক্সেস কন্ট্রোল",
        "১ কম্পিউটার লাইসেন্স",
        "লাইফটাইম ফ্রি আপডেট",
      ],
    },
    {
      icon: <Globe />,
      name: "অনলাইন প্রো",
      description: "ক্লাউড-বেইজড ফার্মেসি ম্যানেজমেন্ট",
      price: "৳১৯,৯৯৯",
      period: "একবার",
      variant: "outline",
      badge: "শীঘ্রই আসছে",
      comingSoon: true,
      features: [
        "সব অফলাইন প্রো ফিচার",
        "রিয়েল-টাইম ক্লাউড সিঙ্ক",
        "মাল্টি-ব্রাঞ্চ সাপোর্ট",
        "যেকোনো ডিভাইস থেকে অ্যাক্সেস",
        "মোবাইল অ্যাপ সাপোর্ট",
        "রিমোট মনিটরিং",
        "অটোমেটিক ক্লাউড ব্যাকআপ",
        "২৪/৭ সাপোর্ট",
      ],
    },
    {
      icon: <Network />,
      name: "কাস্টম সলিউশন",
      description: "আপনার প্রয়োজন অনুযায়ী কাস্টমাইজড",
      price: "যোগাযোগ করুন",
      period: "",
      variant: "outline",
      badge: "এন্টারপ্রাইজ",
      comingSoon: false,
      isCustom: true,
      features: [
        "কাস্টম ফিচার ডেভেলপমেন্ট",
        "API ইন্টিগ্রেশন",
        "হোয়াইট-লেবেল অপশন",
        "ডেডিকেটেড সার্ভার",
        "অন-সাইট ট্রেনিং",
        "ডেটা মাইগ্রেশন সাপোর্ট",
        "SLA গ্যারান্টি",
        "প্রায়োরিটি সাপোর্ট",
      ],
    },
  ];

  const handleClick = (plan: string) => {
    alert(`Selected ${plan} plan!`);
  };

  return (
    <section
      id="pricing"
      className="font-bangla pb-10 pt-10 bg-white dark:bg-gray-900"
    >
      <div className="max-w-4xl mx-auto text-center px-4">
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          style={{ fontFamily: "var(--font-hindi-siliguri)" }}
        >
          সঠিক প্যাকেজ বেছে নিন
        </h2>
        <p
          className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12"
          style={{ fontFamily: "var(--font-hindi-siliguri)" }}
        >
          একবার কিনুন, সারাজীবন ব্যবহার করুন। কোনো মাসিক ফি নেই, কোনো লুকানো খরচ
          নেই। ছোট দোকান থেকে বড় চেইন ফার্মেসি - সবার জন্য আলাদা প্যাকেজ
          রয়েছে।
        </p>
      </div>
      <section className="grid gap-10 p-6 md:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard.Card
            className={cn("md:min-w-[260px]", plan.comingSoon && "opacity-75")}
            key={plan.name}
          >
            <PricingCard.Header>
              <PricingCard.Plan>
                <PricingCard.PlanName>
                  {plan.icon}
                  <span className="text-muted-foreground">{plan.name}</span>
                </PricingCard.PlanName>
                {plan.badge && (
                  <PricingCard.Badge
                    className={cn(
                      plan.comingSoon &&
                        "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    )}
                  >
                    {plan.badge}
                  </PricingCard.Badge>
                )}
              </PricingCard.Plan>
              <PricingCard.Price>
                <PricingCard.MainPrice>{plan.price}</PricingCard.MainPrice>
                {plan.period && (
                  <PricingCard.Period>/{plan.period}</PricingCard.Period>
                )}
              </PricingCard.Price>

              <RainbowButton
                variant={plan.variant as "outline" | "default"}
                size={"default"}
                className="w-full"
                onClick={() => handleClick(plan.name)}
                disabled={plan.comingSoon}
              >
                {plan.comingSoon
                  ? "শীঘ্রই আসছে"
                  : plan.isCustom
                  ? "যোগাযোগ করুন"
                  : "এখনই কিনুন"}
              </RainbowButton>
            </PricingCard.Header>

            <PricingCard.Body>
              <PricingCard.Description>
                {plan.description}
              </PricingCard.Description>
              <PricingCard.List>
                {plan.features.map((item) => (
                  <PricingCard.ListItem key={item}>
                    <CheckCircle2
                      className={cn(
                        "h-4 w-4",
                        plan.comingSoon
                          ? "text-muted-foreground"
                          : "text-foreground"
                      )}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </PricingCard.ListItem>
                ))}
              </PricingCard.List>
            </PricingCard.Body>
          </PricingCard.Card>
        ))}
      </section>
    </section>
  );
}

export default function Pricing() {
  return (
    <main
      className={cn(
        "relative min-h-svh w-full overflow-hidden",
        "flex items-center justify-center p-4"
      )}
    >
      {/* Subtle dotted grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 0.8px, transparent 0.8px)",
          backgroundSize: "14px 14px",
          maskImage:
            "radial-gradient( circle at 50% 10%, rgba(0,0,0,1), rgba(0,0,0,0.2) 40%, rgba(0,0,0,0) 70% )",
        }}
      />

      {/* Left spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 isolate hidden opacity-65 contain-strict lg:block"
      >
        <div className="absolute top-0 left-0 h-320 w-140 -translate-y-87.5 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
        <div className="absolute top-0 left-0 h-320 w-60 [translate:5%_-50%] -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
        <div className="absolute top-0 left-0 h-320 w-60 -translate-y-87.5 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.04)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)]" />
      </div>
      <MultiCards />
    </main>
  );
}
