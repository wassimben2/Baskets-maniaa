import React from 'react'
import Image from 'next/image';
import { useTranslation } from 'react-i18next';

type CardWrapperProps = {
    image: string;
    title: string;
    price: string | number;
    offerPrice?: string | number | null;
    rating: number;
    isInpromotion?: boolean;
    soldOutsizes?: number[];
  onClick: () => void;
};

const CardWrapper = ({ image, title, price, offerPrice, rating, isInpromotion, onClick }: CardWrapperProps) => {
     const { t } = useTranslation();
     const safeImage =
       typeof image === "string" && (image.startsWith("/") || image.startsWith("http://") || image.startsWith("https://"))
         ? image
         : "/1.webp";
     const rawPrice = Number(price);
     const rawOffer = offerPrice === null || offerPrice === undefined ? NaN : Number(offerPrice);
     const hasPromotionPrice = Boolean(
       isInpromotion &&
       !Number.isNaN(rawPrice) &&
       !Number.isNaN(rawOffer) &&
       rawOffer > 0 &&
       rawOffer < rawPrice
     );
     const finalPrice = hasPromotionPrice ? rawOffer : rawPrice;
  return (
 
    <div className="relative group bg-white rounded-lg shadow-md p-4 w-full hover:scale-105 transition-transform duration-300 hover:shadow-lg overflow-hidden">
      <div className="flex flex-col items-center">
        {isInpromotion && (
          <div className="absolute top-4 right-4 bg-orange-500 text-black text-xs font-bold px-4 py-2 rounded ">
            {t("bestsellers.promotion")}
          </div>
        )}
           <Image 
              src={safeImage}
              alt={title}
              width={400}
              height={400}
              className="object-contain h-48 w-full "
           />
           <h2 className="text-lg font-semibold mt-2">{title}</h2>
              {hasPromotionPrice ? (
                <div className="mt-1 flex items-center gap-2">
                  <p className="text-gray-400 line-through">{rawPrice} DA</p>
                  <p className="text-orange-600 font-bold">{finalPrice} DA</p>
                </div>
              ) : (
                <p className="text-gray-600 mt-1">{!Number.isNaN(rawPrice) ? `${rawPrice} DA` : `${price}`}</p>
              )}
                <p className="text-yellow-500 mt-1">{t("bestsellers.Rating")} {rating} / 5</p>
      </div>
       
      <div className="absolute inset-0 bg-white/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
        <button onClick={onClick} className="bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:scale-110 transition">
          {t("bestsellers.hoverText")}
        </button>
      </div>
    </div>
  )
}

export default CardWrapper
