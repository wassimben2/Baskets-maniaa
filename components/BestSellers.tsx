import Image from "next/image";
import { Flame, Star } from "lucide-react";

type ProductItem = {
  id: number;
  image: string;
  title: string;
  price: string | number;
  offerPrice?: string | number | null;
  rating: number;
  isInPromotion?: boolean;
};

type BestSellersProps = {
  items: ProductItem[];
  onClick: (item: { id: number }) => void;
};

const rankBadgeStyle = [
  "bg-amber-400 text-stone-900",
  "bg-slate-300 text-stone-900",
  "bg-orange-200 text-stone-900",
  "bg-stone-200 text-stone-900",
];

const BestSellers = ({ onClick, items }: BestSellersProps) => {
  if (items.length === 0) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6">
        <div className="rounded-2xl border border-dashed border-orange-200 bg-white/90 p-6 text-center text-sm text-stone-500">
          No best sellers selected yet. Mark products as <strong>Best Seller</strong> in the admin panel.
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
      <div className="mx-auto max-w-7xl grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {items.slice(0, 4).map((item, index) => {
          const basePrice = Number(item.price);
          const promoPrice = item.offerPrice === null || item.offerPrice === undefined ? NaN : Number(item.offerPrice);
          const hasPromotionPrice = Boolean(
            item.isInPromotion &&
            !Number.isNaN(basePrice) &&
            !Number.isNaN(promoPrice) &&
            promoPrice > 0 &&
            promoPrice < basePrice
          );

          return (
            <article
              key={item.id}
              onClick={() => onClick(item)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-orange-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white via-orange-50/40 to-orange-100/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10 flex items-center justify-between">
                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${rankBadgeStyle[index] ?? rankBadgeStyle[3]}`}>
                  TOP #{index + 1}
                </span>
                {item.isInPromotion ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-1 text-xs font-semibold text-white">
                    <Flame className="h-3.5 w-3.5" />
                    HOT
                  </span>
                ) : null}
              </div>

              <div className="relative z-10 mt-4 rounded-2xl bg-gradient-to-br from-white to-orange-50 p-3">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={520}
                  height={520}
                  className="mx-auto h-44 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 mt-4">
                <h3 className="line-clamp-2 min-h-[3rem] text-base font-extrabold text-stone-900">{item.title}</h3>
                <div className="mt-2 flex items-center gap-1 text-amber-500">
                  <Star className="h-4 w-4 fill-amber-400" />
                  <span className="text-sm font-semibold text-stone-700">{item.rating} / 5</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {hasPromotionPrice ? (
                    <>
                      <span className="text-sm font-medium text-stone-400 line-through">{basePrice} DA</span>
                      <span className="text-xl font-black text-orange-600">{promoPrice} DA</span>
                    </>
                  ) : (
                    <span className="text-xl font-black text-stone-900">{basePrice} DA</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default BestSellers;
