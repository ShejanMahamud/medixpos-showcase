"use client";

import * as PricingCard from "@/components/ui/pricing-card";
import { cn } from "@/lib/utils";
import { Briefcase, Building, CheckCircle2, Users } from "lucide-react";
import { RainbowButton } from "./ui/rainbow-button";

function MultiCards() {
  const plans = [
    {
      icon: <Users />,
      description: "ছোট ফার্মেসির জন্য পারফেক্ট",
      name: "স্ট্যান্ডার্ড",
      price: "৳৫,৯৯৯",
      period: "একবার",
      variant: "outline",
      features: [
        "সম্পূর্ণ POS সিস্টেম",
        "স্টক ম্যানেজমেন্ট",
        "মেয়াদ ট্র্যাকিং",
        "কাস্টমার ম্যানেজমেন্ট",
        "বেসিক রিপোর্টিং",
        "লাইফটাইম লাইসেন্স",
        "১ কম্পিউটার",
        "ফ্রি আপডেট (১ বছর)",
        "ইমেইল সাপোর্ট",
      ],
    },
    {
      icon: <Briefcase />,
      description: "মাঝারি ফার্মেসির জন্য সেরা",
      name: "প্রফেশনাল",
      badge: "জনপ্রিয়",
      price: "৳৯,৯৯৯",
      original: "৳১২,৯৯৯",
      period: "একবার",
      variant: "default",
      features: [
        "সব স্ট্যান্ডার্ড ফিচার",
        "অ্যাডভান্সড রিপোর্টিং",
        "মাল্টিপল ইউজার রোল",
        "সাপ্লাইয়ার ম্যানেজমেন্ট",
        "প্রেসক্রিপশন ট্র্যাকিং",
        "লয়্যালটি পয়েন্ট সিস্টেম",
        "৩ কম্পিউটার পর্যন্ত",
        "ফ্রি আপডেট (২ বছর)",
        "প্রায়োরিটি সাপোর্ট",
      ],
    },
    {
      icon: <Building />,
      name: "এন্টারপ্রাইজ",
      description: "বড় চেইন ফার্মেসির জন্য",
      price: "৳১৯,৯৯৯",
      original: "৳২৪,৯৯৯",
      period: "একবার",
      variant: "outline",
      features: [
        "সব প্রফেশনাল ফিচার",
        "মাল্টি-ব্রাঞ্চ সাপোর্ট",
        "কাস্টম ইন্টিগ্রেশন",
        "ডেডিকেটেড সাপোর্ট",
        "অন-সাইট ট্রেনিং",
        "ডেটা মাইগ্রেশন সাপোর্ট",
        "আনলিমিটেড ইউজার",
        "লাইফটাইম ফ্রি আপডেট",
        "২৪/৭ ফোন সাপোর্ট",
      ],
    },
  ];

  const handleClick = (plan: string) => {
    alert(`Selected ${plan} plan!`);
  };

  return (
    <section
      id="#pricing"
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
          <PricingCard.Card className="md:min-w-[260px]" key={plan.name}>
            <PricingCard.Header>
              <PricingCard.Plan>
                <PricingCard.PlanName>
                  {plan.icon}
                  <span className="text-muted-foreground">{plan.name}</span>
                </PricingCard.PlanName>
                {plan.badge && (
                  <PricingCard.Badge>{plan.badge}</PricingCard.Badge>
                )}
              </PricingCard.Plan>
              <PricingCard.Price>
                <PricingCard.MainPrice>{plan.price}</PricingCard.MainPrice>
                <PricingCard.Period>/{plan.period}</PricingCard.Period>
                {plan.original && (
                  <PricingCard.OriginalPrice className="ml-auto">
                    {plan.original}
                  </PricingCard.OriginalPrice>
                )}
              </PricingCard.Price>

              <RainbowButton
                variant={plan.variant as "outline" | "default"}
                size={"default"}
                className="w-full"
                onClick={() => handleClick(plan.name)}
              >
                এখনই কিনুন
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
                      className="text-foreground h-4 w-4"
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
