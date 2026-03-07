'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

type Slide = {
  src: string;
  isRtl?: boolean;
};

export default function MainPageImages({ slides, isRTL }: { slides: Slide[]; isRTL?: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className={`mx-auto flex h-full w-full max-w-7xl items-start ${isRTL ? "justify-start" : "justify-end"} px-4 pt-12 sm:px-6 md:pt-16`}>
            <div className={`relative h-[24vh] w-[62vw] sm:h-[32vh] sm:w-[52vw] md:h-[56vh] md:w-[48vw] ${isRTL ? "-translate-x-2" : "translate-x-6 md:translate-x-8"}`}>
              <Image
                src={slide.src}
                alt={`slide ${index}`}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 900px"
                className="object-contain opacity-95"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
