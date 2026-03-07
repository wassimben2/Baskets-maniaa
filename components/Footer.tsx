import { useTranslation } from "react-i18next";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();
  return (
    <footer className="mt-20 w-full bg-gray-100 text-black">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">    
          <div>
            <h3 className="text-3xl font-bold mb-4">
              <span className="text-orange-500">Baskets</span> Mania
            </h3>
            <p className="text-gray-400 mb-6">
              {t("Footer.description")}
            </p>
            <p className="text-sm text-gray-500">
             {t("Footer.copyright", { year: currentYear })} </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-4">{t("Footer.NeedHelp")}</h4>
            <p className="text-gray-400 text-sm mb-4">{t("Footer.Contact")}</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input 
                type="email" 
                placeholder={t("Footer.Email")}
                className="flex-1 px-4 py-3 bg-white text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button className="bg-orange-500 text-black font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition duration-300">
                {t("Footer.SendButton")}
              </button>
            </div>
          </div>
        </div>

     
        <div className="border-t border-gray-800 mb-8"></div>


        <ul className="flex flex-wrap justify-center gap-4 text-sm sm:gap-8">
          <li>
            <a href="/privacy-policy" className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
              {t("Footer.privacy")}
            </a>
          </li>
          <li>
            <a href="/refund-policy" className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
              {t("Footer.Refund")}
            </a>
          </li>
          <li>
            <a href="/terms-of-use" className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
              {t("Footer.terms")}
            </a>
          </li>
          <li>
            <a href="/shipping-policy" className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
              {t("Footer.Shipping")}
            </a>
          </li>
        </ul>

      </div>
    </footer>
  );
};

export default Footer;
