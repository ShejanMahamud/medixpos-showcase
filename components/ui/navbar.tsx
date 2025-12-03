"use client";
import { cn } from "@/lib/utils";
import { IconBrandWindowsFilled } from "@tabler/icons-react";
import { Equal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { RainbowButton } from "./rainbow-button";

const menuItems = [
  { name: "ফিচার", href: "#features" },
  { name: "মূল্য", href: "#pricing" },
  { name: "ডাউনলোড", href: "#download" },
  { name: "যোগাযোগ", href: "#contact" },
];

export const Header = () => {
  const [menuState, setMenuState] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className="font-bangla">
      <nav
        data-state={menuState && "active"}
        className="fixed left-0 w-full z-50 top-10 px-2"
      >
        <div
          className={cn(
            "mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-12",
            isScrolled &&
              "bg-background/50 max-w-4xl rounded-2xl border backdrop-blur-lg lg:px-5"
          )}
        >
          <div className="relative flex flex-wrap items-center justify-between gap-6 lg:gap-0 py-2">
            <div className="flex w-full justify-between lg:w-auto">
              <Link
                href="/"
                aria-label="home"
                className="flex gap-2 items-center"
              >
                <Image
                  src="/drugs.png"
                  alt="MedixPOS Logo"
                  width={30}
                  height={30}
                />
                <p
                  className={cn(
                    "font-semibold text-xl tracking-tighter duration-150",
                    isScrolled ? "text-foreground" : "text-white"
                  )}
                >
                  {" "}
                  MedixPOS
                </p>
              </Link>

              <button
                onClick={() => setMenuState(!menuState)}
                aria-label={menuState == true ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Equal className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
              </button>
            </div>

            <div className="absolute inset-0 m-auto hidden size-fit lg:block">
              <ul className="flex gap-8 text-sm">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className={cn(
                        "block duration-150 px-3 py-2 rounded-lg hover:bg-black hover:text-white",
                        isScrolled ? "text-foreground" : "text-white"
                      )}
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-background in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className="text-muted-foreground hover:bg-black hover:text-muted-foreground block duration-150 text-xl"
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-2 sm:space-y-0 md:w-fit">
                <a
                  href="https://github.com/Johuniq/medixpos/releases/latest"
                  aria-label="Download MedixPOS"
                  target="_blank"
                  className="w-full sm:w-auto"
                >
                  <RainbowButton
                    className="text-sm  font-bangla p-3 sm:p-4 w-full sm:w-auto"
                    variant={"default"}
                    size={"sm"}
                    href="https://github.com/Johuniq/products/releases/download/v1.0.0/medixpos-1.0.0-setup.exe"
                  >
                    <IconBrandWindowsFilled className="w-5 h-5 sm:w-6 sm:h-6" />
                    ডাউনলোড করুন
                  </RainbowButton>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
