"use client";

import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const applyLanguageSideEffects = (lang: string) => {
      const isArabic = lang.startsWith("ar");
      document.documentElement.lang = isArabic ? "ar" : lang;
      document.documentElement.dir = isArabic ? "rtl" : "ltr";
      localStorage.setItem("lang", lang);
    };

    const savedLanguage = localStorage.getItem("lang");
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
    }

    applyLanguageSideEffects(i18n.language);
    i18n.on("languageChanged", applyLanguageSideEffects);

    return () => {
      i18n.off("languageChanged", applyLanguageSideEffects);
    };
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      {children}
      <Toaster position="top-right" />
    </I18nextProvider>
  );
}

// ce fichier sert uniquement pour importer le toaster dans mon layout.tsx pour eviter de l'importer dans chque composant et de modifier mon layout.tsx
