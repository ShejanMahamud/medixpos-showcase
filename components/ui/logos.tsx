"use client";

import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
}

interface LogosProps {
  heading?: string;
  logos?: Logo[];
  className?: string;
}

const Logos = ({ heading, logos }: LogosProps) => {
  return (
    <section className="py-5">
      <div className="pt-10 md:pt-16 lg:pt-20">
        <div className="relative mx-auto flex items-center justify-center px-4 sm:px-6 lg:max-w-5xl lg:px-8">
          <Carousel
            opts={{ loop: true, align: "start" }}
            plugins={[AutoScroll({ playOnInit: true, speed: 1 })]}
            className="w-full"
          >
            <CarouselContent className="ml-0 flex items-center">
              {logos!.map((logo) => (
                <CarouselItem
                  key={logo.id}
                  className="flex basis-1/2 justify-center pl-0 xs:basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <div className="mx-4 flex shrink-0 items-center justify-center sm:mx-6 md:mx-8 lg:mx-10">
                    <div className="flex h-12 w-20 items-center justify-center sm:h-14 sm:w-24 md:h-16 md:w-28">
                      <img
                        src={logo.image}
                        alt={logo.description}
                        className={`max-h-full w-auto object-contain ${
                          logo.className || ""
                        }`}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          {/* Gradient fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-linear-to-r from-background to-transparent sm:w-12 md:w-16"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-linear-to-l from-background to-transparent sm:w-12 md:w-16"></div>
        </div>
      </div>
    </section>
  );
};

export { Logos };
