import { IconBrandWindowsFilled } from "@tabler/icons-react";
import Image from "next/image";
import { RainbowButton } from "./ui/rainbow-button";

export default function Hero() {
  return (
    <section
      id="download"
      className="w-full min-h-screen h-full lg:p-4 relative pb-32 sm:pb-40 md:pb-48"
      aria-label="Hero section"
      itemScope
      itemType="https://schema.org/WebPage"
    >
      <div className="w-full relative rounded-b-4xl lg:rounded-4xl overflow-visible h-full">
        {/* Background Container with rounded corners */}
        <div className="relative rounded-b-4xl lg:rounded-4xl overflow-visible pt-24 sm:pt-32 md:pt-40 pb-24 sm:pb-60 md:pb-72 h-full">
          {/* Background Image */}
          <Image
            src={"/hero_bg.jpg"}
            fill
            style={{
              borderRadius: "inherit",
              objectFit: "cover",
              objectPosition: "center",
            }}
            className="w-full h-full absolute top-0 left-0 z-0"
            alt="ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার বাংলাদেশ - MedixPOS স্টক ব্যবস্থাপনা এবং বিলিং সিস্টেম"
            priority
            quality={85}
            sizes="100vw"
            title="MedixPOS - বাংলাদেশের ফার্মেসি সফটওয়্যার"
          />
          <div className="relative z-20 pt-12 md:pt-20 lg:pt-28">
            <header className="text-center px-4 flex flex-col items-center justify-center space-y-2 max-w-6xl mx-auto">
              <h2
                style={{ fontFamily: "var(--font-hindi-siliguri)" }}
                className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight md:leading-snug lg:leading-20 tracking-wide"
                data-wow-duration="0.8s"
                data-wow-delay="0.2s"
                itemProp="headline"
              >
                আপনার ফার্মেসির লাভ দ্বিগুণ করুন স্মার্ট সফটওয়্যারে
              </h2>
              <p
                style={{ fontFamily: "var(--font-hindi-siliguri)" }}
                className="font-medium text-sm sm:text-base md:text-lg lg:text-xl text-white mt-3 md:mt-4 lg:mt-6 tracking-wide px-2"
                itemProp="description"
              >
                মেয়াদোত্তীর্ণ ওষুধের ক্ষতি, স্টক ঘাটতি, বিলিং ভুল - সব সমস্যার
                এক সমাধান। MedixPOS দিয়ে
                <br className="hidden sm:block" /> আপনার ফার্মেসির বিক্রয়
                বাড়ান ৪০% পর্যন্ত, সম্পূর্ণ স্বয়ংক্রিয় ব্যবস্থাপনায়।
              </p>
            </header>
            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-12 mb-12 sm:mb-16 md:mb-20 px-4">
              <a
                href="https://github.com/Johuniq/medixpos/releases/latest"
                aria-label="Download MedixPOS Pharmacy Software for Windows"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <RainbowButton
                  href="https://github.com/Johuniq/products/releases/download/v1.0.0/medixpos-1.0.0-setup.exe"
                  className="text-base sm:text-lg md:text-xl font-bangla p-3 sm:p-4 w-full sm:w-auto"
                  variant={"outline"}
                  size={"lg"}
                >
                  <IconBrandWindowsFilled className="w-5 h-5 sm:w-6 sm:h-6" />
                  ডাউনলোড করুন
                </RainbowButton>
              </a>
              <RainbowButton
                className="text-base sm:text-lg md:text-xl font-bangla p-3 sm:p-4 w-full sm:w-auto"
                size={"lg"}
                aria-label="Get MedixPOS License"
              >
                লাইসেন্স নিন
              </RainbowButton>
            </div>

            {/* Showcase Image - Inside but over the background */}
            <figure className="w-full flex items-center justify-center px-4 absolute z-50">
              <div className="relative w-full max-w-5xl rounded-3xl">
                <Image
                  src="/showcase.png"
                  alt="MedixPOS ফার্মেসি সফটওয়্যার ইন্টারফেস - পস বিলিং, স্টক ম্যানেজমেন্ট, ইনভেন্টরি ট্র্যাকিং সিস্টেম বাংলাদেশ"
                  width={1902}
                  height={978}
                  loading="eager"
                  quality={90}
                  className="w-full h-auto object-contain drop-shadow-2xl rounded-3xl"
                  itemProp="image"
                  title="MedixPOS সফটওয়্যার ড্যাশবোর্ড ইন্টারফেস"
                />

                {/* Fade Effect with Feature Grid */}

                <figcaption className="sr-only">
                  MedixPOS ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার ইন্টারফেস - স্টক
                  ব্যবস্থাপনা, বিলিং সিস্টেম এবং ইনভেন্টরি ট্র্যাকিং
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
