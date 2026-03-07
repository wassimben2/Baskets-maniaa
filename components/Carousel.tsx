'use client';

import { FaShoppingBasket, FaArrowRight } from "react-icons/fa";
import React, { useState, useEffect } from 'react';
import MainPageImages from './MainPageImages';
import { slides } from '@/lib/data';
import { useTranslation } from "react-i18next";

const Carousel = () => {
  const fonts = [
    'font-inter font-bold',
    'font-bebas tracking-wider',
    'font-playfair italic',
    'font-roboto-mono',
    'font-oswald tracking-widest',
    'font-inter font-black',
    'font-bebas',
    'font-playfair font-bold'
  ];

  const { t, i18n } = useTranslation();
  const [currentFont, setCurrentFont] = useState(0);
  const isRTL = i18n.language.startsWith("ar");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFont((prev) => (prev + 1) % fonts.length);
    }, 1000);

    return () => clearInterval(interval);
  }, [fonts.length]);

  return (
    <section className="relative overflow-hidden">
      <MainPageImages slides={slides} isRTL={isRTL} />

      <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl flex-col justify-start px-4 pb-10 pt-10 sm:px-6 md:min-h-[700px] md:pt-16">
        <div className={`max-w-xl ${isRTL ? "md:ml-auto text-right" : "text-left"}`}>
          <h1 className="text-3xl font-semibold text-black sm:text-5xl">{t("hero.line1")}</h1>
          <h1 className="mt-2 text-3xl font-semibold text-black sm:text-5xl">{t("hero.line2")}</h1>
          <h1 className={`mt-3 inline-block bg-orange-500 px-3 text-5xl text-black sm:text-7xl ${fonts[currentFont]}`}>
            {t("hero.sneakers")}
          </h1>
          <h1 className="mt-2 text-3xl font-semibold text-black sm:text-5xl">{t("hero.line4")}</h1>

          <div className={`mt-8 flex flex-col gap-3 sm:w-[360px] ${isRTL ? "sm:ml-auto" : ""}`}>
            <button
              onClick={() => window.location.href = '/sneakers'}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-base font-semibold text-black transition hover:scale-[1.02]"
            >
              <FaShoppingBasket />
              {t("hero.shopNow")}
            </button>
            <button
              onClick={() => window.location.href = '/sneakers'}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white/70 px-5 py-3 text-base font-semibold text-stone-900 transition hover:scale-[1.02]"
            >
              <FaArrowRight />
              {t("hero.seeCollection")}
            </button>
          </div>
        </div>

        <h2 className={`mt-16 text-3xl font-bold text-black sm:text-5xl ${isRTL ? "text-right" : "text-left"}`}>
          {t("hero.bestSeller")}
        </h2>
      </div>
    </section>
  );
};

export default Carousel;
