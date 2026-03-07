'use client';

import Header from '@/components/Header';
import { useTranslation } from 'react-i18next';

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  const sections = [
    {
      title: t("privacy.sections.collect.title"),
      paragraphs: [t("privacy.sections.collect.p1"), t("privacy.sections.collect.p2")],
    },
    {
      title: t("privacy.sections.share.title"),
      paragraphs: [t("privacy.sections.share.p1")],
      bullets: [
        t("privacy.sections.share.b1"),
        t("privacy.sections.share.b2"),
        t("privacy.sections.share.b3"),
      ],
    },
    {
      title: t("privacy.sections.rights.title"),
      paragraphs: [t("privacy.sections.rights.p1")],
      bullets: [
        t("privacy.sections.rights.b1"),
        t("privacy.sections.rights.b2"),
        t("privacy.sections.rights.b3"),
        t("privacy.sections.rights.b4"),
      ],
    },
    {
      title: t("privacy.sections.retention.title"),
      paragraphs: [t("privacy.sections.retention.p1")],
    },
    {
      title: t("privacy.sections.contact.title"),
      paragraphs: [t("privacy.sections.contact.p1")],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="space-y-8">
          <div className="pb-6">
            <h1 className="text-4xl font-bold mb-2">{t("privacy.title")}</h1>
            <p className="text-gray-600">
              <span className="font-semibold">{t("privacy.updatedLabel")}</span> {t("privacy.updatedDate")}
            </p>
          </div>

          <div className="text-gray-700 leading-relaxed space-y-4">
            <p>{t("privacy.intro")}</p>
          </div>

          <div className="border-t border-b border-gray-300 py-6">
            <h2 className="text-2xl font-bold mb-4">{t("privacy.tocTitle")}</h2>
            <ul className="space-y-2 text-gray-700">
              <li>{t("privacy.toc1")}</li>
              <li>{t("privacy.toc2")}</li>
              <li>{t("privacy.toc3")}</li>
              <li>{t("privacy.toc4")}</li>
              <li>{t("privacy.toc5")}</li>
            </ul>
          </div>

          {sections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h2 className="text-2xl font-bold">{section.title}</h2>
              {section.paragraphs.map((p, index) => (
                <p key={`${section.title}-${index}`} className="text-gray-700 leading-relaxed">{p}</p>
              ))}
              {section.bullets ? (
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  {section.bullets.map((bullet, index) => (
                    <li key={`${section.title}-bullet-${index}`}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}

          <div className="space-y-4 bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold">{t("privacy.sections.contactBox.title")}</h2>
            <p className="text-gray-700 leading-relaxed">{t("privacy.sections.contactBox.p1")}</p>
            <div className="text-gray-700 space-y-1">
              <p>
                <strong>{t("privacy.emailLabel")}</strong>{" "}
                <a href="mailto:basketsmania.shop@gmail.com" className="text-orange-500 hover:underline">
                  basketsmania.shop@gmail.com
                </a>
              </p>
              <p><strong>{t("privacy.addressLabel")}</strong> Dar El Beida, Algiers, Algeria</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
