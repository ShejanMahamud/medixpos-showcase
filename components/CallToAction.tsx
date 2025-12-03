import { PlusIcon } from "lucide-react";
import { RainbowButton } from "./ui/rainbow-button";

export function CallToAction() {
  return (
    <div
      id="contact"
      className="relative mx-auto flex w-full max-w-3xl flex-col justify-between gap-y-6 border-y px-4 py-16 mb-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/hero_bg.jpg')" }}
    >
      {/* <div className="absolute inset-0 bg-background/50" /> */}

      <PlusIcon
        className="absolute top-[-12.5px] left-[-11.5px] z-1 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute top-[-12.5px] right-[-11.5px] z-1 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute bottom-[-12.5px] left-[-11.5px] z-1 size-6"
        strokeWidth={1}
      />
      <PlusIcon
        className="absolute right-[-11.5px] bottom-[-12.5px] z-1 size-6"
        strokeWidth={1}
      />

      <div className="-inset-y-6 pointer-events-none absolute left-0 w-px border-l" />
      <div className="-inset-y-6 pointer-events-none absolute right-0 w-px border-r" />

      <div className="-z-10 absolute top-0 left-1/2 h-full border-l border-dashed" />

      <div className="space-y-1">
        <h2 className="text-center font-bold text-2xl text-white">
          আজই শুরু করুন আপনার ফার্মেসির ডিজিটাল যাত্রা
        </h2>
        <p className="text-center text-white/80">
          একবার কিনুন, সারাজীবন ব্যবহার করুন। কোনো মাসিক ফি নেই।
        </p>
      </div>

      <div className="flex lg:flex-row flex-col items-center justify-center gap-2">
        <RainbowButton
          className="text-sm sm:text-sm md:text-sm font-bangla p-3 sm:p-4 w-full sm:w-auto"
          size={"lg"}
          href="https://github.com/Johuniq/products/releases/download/v1.0.0/medixpos-1.0.0-setup.exe"
          variant={"outline"}
        >
          ডাউনলোড করুন
        </RainbowButton>
        <RainbowButton
          className="text-sm sm:text-sm md:text-sm font-bangla p-3 sm:p-4 w-full sm:w-auto"
          size={"lg"}
        >
          যোগাযোগ করুন
        </RainbowButton>
      </div>
    </div>
  );
}
