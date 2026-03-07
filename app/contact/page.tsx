"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTranslation } from "react-i18next";

export default function ContactPage() {
  const { t } = useTranslation();

  return (
    <main>
    <Header />
    <div className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-4xl mx-auto">

        {/* Titre */}
        <h1 className="text-5xl font-bold mb-6">
          {t("contact.title")} <span className="bg-orange-500 px-4 text-black">{t("contact.highlight")}</span>
        </h1>

        <p className="text-gray-600 mb-12 text-lg">
          {t("contact.subtitle")}
        </p>

        <div className="grid md:grid-cols-2 gap-12">

          {/* FORMULAIRE SIMPLE */}
          <form
            action="mailto:tonemail@example.com"
            method="POST"
            encType="text/plain"
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <input
              type="text"
              name="Nom"
              placeholder={t("contact.namePlaceholder")}
              required
              className="w-full mb-4 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="email"
              name="Email"
              placeholder={t("contact.emailPlaceholder")}
              required
              className="w-full mb-4 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <textarea
              name="Message"
              placeholder={t("contact.messagePlaceholder")}
              rows={5}
              required
              className="w-full mb-6 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 transition text-black font-semibold px-6 py-3 rounded-xl w-full"
            >
              {t("contact.submit")}
            </button>
          </form>

          {/* WHATSAPP */}
          <div className="flex flex-col justify-center">
            <a
              href="https://wa.me/33600000000"
              target="_blank"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-2xl shadow-md text-center font-semibold"
            >
              {t("contact.whatsapp")}
            </a>
          </div>

        </div>
      </div>
      
    </div>
    <Footer />
    </main>
    
    
  );
}
