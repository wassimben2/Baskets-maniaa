'use client';

import React, { useMemo, useState } from 'react';
import SneakerGallery from './SneakersProps';
import { ShoppingCart, Phone, Minus, Plus } from "lucide-react";
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

type Product = {
  id: number;
  title: string;
  price: number;
  offerPrice?: number | null;
  isInPromotion?: boolean;
  images: string[];
  sizes: number[];
  soldOutsizes?: number[];
};

type Props = {
  sneaker: Product;
};

const Formm = ({ sneaker }: Props) => {
  const { t } = useTranslation();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [city, setCity] = useState("");
  const [commune, setCommune] = useState("");
  const galleryImages = useMemo(
    () => (sneaker.images || []).filter((img) => typeof img === "string" && img.trim().startsWith("/")),
    [sneaker.images]
  );
  const [mobileMainImage, setMobileMainImage] = useState(galleryImages[0] || "");

  const basePrice = Number(sneaker.price);
  const promoPrice = sneaker.offerPrice === null || sneaker.offerPrice === undefined ? NaN : Number(sneaker.offerPrice);
  const hasPromotionPrice = Boolean(
    sneaker.isInPromotion &&
    !Number.isNaN(basePrice) &&
    !Number.isNaN(promoPrice) &&
    promoPrice > 0 &&
    promoPrice < basePrice
  );
  const unitPrice = hasPromotionPrice ? promoPrice : basePrice;
  const totalPrice = unitPrice * quantity;

  const handleQuantityChange = (change: number) => {
    setQuantity((prevQuantity) => Math.max(1, prevQuantity + change));
  };

  const handleWhatsAppClick = () => {
    const phone = "213775446582";
    const message = t("productForm.whatsappMessage", {
      title: sneaker.title,
      quantity,
      size: selectedSize ?? "-",
      totalPrice,
    });
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, "_blank");
    toast.success(t("productForm.whatsappSuccess"), { duration: 4000, position: "top-center" });
  };

  const handleSubmit = async () => {
    if (!name || !phoneNumber || !city || !commune || !selectedSize) {
      toast.error(t("productForm.requiredFields"), {
        duration: 4000,
        position: "top-center",
        style: { borderRadius: '10px', minWidth: "300px" },
      });
      return;
    }

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_Name: name,
        phone_Number: phoneNumber,
        city,
        commune,
        basket_name: sneaker.title,
        price_basket: unitPrice,
        quantity_basket: quantity,
        size: selectedSize,
      }),
    });

    if (!res.ok) {
      toast.error(t("productForm.orderFailed"));
      return;
    }

    toast.success(t("productForm.orderSuccess"), {
      duration: 4000,
      position: "top-center",
      style: { borderRadius: '10px', minWidth: "300px" },
    });
  };

  return (
    <>
      <div className="mx-auto w-full max-w-3xl px-4 py-6 lg:hidden">
        <div className="rounded-3xl border border-orange-100 bg-white/80 p-5 shadow-sm">
          <h1 className="text-2xl font-black text-stone-900">{sneaker.title}</h1>
          {hasPromotionPrice ? (
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-stone-400 line-through">{basePrice} DA</span>
              <span className="text-2xl font-black text-orange-600">{unitPrice} DA</span>
            </div>
          ) : (
            <p className="mt-2 text-2xl font-black text-orange-600">{basePrice} DA</p>
          )}

          {mobileMainImage ? (
            <div className="mt-4 space-y-3">
              <img src={mobileMainImage} alt={sneaker.title} className="h-64 w-full rounded-2xl object-contain bg-white" />
              <div className="grid grid-cols-5 gap-2">
                {galleryImages.map((img, idx) => (
                  <button key={`${img}-${idx}`} onClick={() => setMobileMainImage(img)} className={`overflow-hidden rounded-lg border ${mobileMainImage === img ? "border-orange-500" : "border-stone-200"}`}>
                    <img src={img} alt={`${sneaker.title} ${idx + 1}`} className="h-14 w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <h3 className="mb-3 mt-5 text-xs font-bold uppercase tracking-[0.2em] text-stone-400">{t("productForm.chooseSize")}</h3>
          <div className="grid grid-cols-3 gap-3">
            {sneaker.sizes.map((size) => (
              <button
                key={size}
                onClick={() => {
                  if (!sneaker.soldOutsizes?.includes(size)) setSelectedSize(size);
                }}
                className={`rounded-xl px-3 py-3 text-sm font-bold ${sneaker.soldOutsizes?.includes(size) ? "cursor-not-allowed opacity-50" : ""}`}
                style={selectedSize === size ? { background: "linear-gradient(135deg,#f97316,#ea580c)", color: "white" } : { background: "#fff7ed", border: "2px solid #fed7aa", color: "#c2410c" }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-3xl border border-orange-100 bg-white/80 p-5 shadow-sm">
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("productForm.namePlaceholder")} className="mb-3 w-full rounded-xl border-2 border-orange-200 px-4 py-3" />
          <input type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder={t("productForm.phonePlaceholder")} className="mb-3 w-full rounded-xl border-2 border-orange-200 px-4 py-3" />
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder={t("productForm.cityPlaceholder")} className="mb-3 w-full rounded-xl border-2 border-orange-200 px-4 py-3" />
          <input type="text" value={commune} onChange={(e) => setCommune(e.target.value)} placeholder={t("productForm.communePlaceholder")} className="mb-4 w-full rounded-xl border-2 border-orange-200 px-4 py-3" />

          <div className="mb-4 flex items-center justify-center gap-4">
            <button onClick={() => handleQuantityChange(-1)} className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-orange-200 bg-orange-50 text-orange-600"><Minus className="h-4 w-4" /></button>
            <div className="rounded-xl border-2 border-orange-200 px-6 py-2 text-xl font-black text-stone-900">{quantity}</div>
            <button onClick={() => handleQuantityChange(1)} className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-orange-200 bg-orange-50 text-orange-600"><Plus className="h-4 w-4" /></button>
          </div>

          <button onClick={handleSubmit} className="mb-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-4 text-sm font-black uppercase tracking-wider text-white">
            <ShoppingCart className="h-4 w-4" />
            {t("productForm.orderNow")}
          </button>
          <button onClick={handleWhatsAppClick} className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#25D366] bg-white px-4 py-4 text-sm font-black uppercase tracking-wider text-[#25D366]">
            <Phone className="h-4 w-4" />
            {t("productForm.orderWhatsapp")}
          </button>
        </div>
      </div>

      <div className="hidden min-h-screen w-full relative lg:flex" style={{ background: "transparent", position: "relative" }}>
        <div
          className="p-8 rounded-3xl w-150 h-280 absolute top-10 left-40"
          style={{
            background: "rgba(255,255,255,0.75)",
            backdropFilter: "blur(16px)",
            border: "1.5px solid rgba(251,146,60,0.25)",
            boxShadow: "0 8px 40px 0 rgba(251,146,60,0.18), 0 2px 8px 0 rgba(0,0,0,0.05)",
          }}
        >
          <h2 className="text-orange-400 text-xs font-bold tracking-[0.35em] uppercase">Baskets Mania</h2>
          <h1 className="text-5xl font-black mt-1 leading-tight" style={{ color: "#1c1917" }}>{sneaker.title}</h1>
          {hasPromotionPrice ? (
            <div className="mt-2 flex items-baseline gap-3">
              <p className="text-lg font-semibold text-stone-400 line-through">{basePrice} DA</p>
              <p className="text-xl font-black" style={{ color: "#ea580c" }}>
                {unitPrice} <span className="text-base font-semibold text-orange-400">DA</span>
              </p>
            </div>
          ) : (
            <p className="text-xl font-black mt-2" style={{ color: "#ea580c" }}>
              {basePrice} <span className="text-base font-semibold text-orange-400">DA</span>
            </p>
          )}

          <h3 className="text-xs font-bold text-stone-400 mt-5 mb-3 uppercase tracking-[0.2em]">{t("productForm.chooseSize")}</h3>
          <div className="grid grid-cols-3 gap-4">
            {sneaker?.sizes.map((size) => (
              <button
                key={size}
                onClick={() => {
                  if (!sneaker.soldOutsizes?.includes(size)) setSelectedSize(size);
                }}
                className={`relative px-8 py-4 rounded-xl transition-all duration-300 font-bold text-sm tracking-wider hover:cursor-pointer ${sneaker.soldOutsizes?.includes(size) ? "opacity-50 cursor-not-allowed" : ""}`}
                style={selectedSize === size ? { background: "linear-gradient(135deg,#f97316,#ea580c)", color: "white" } : { background: "#fff7ed", border: "2px solid #fed7aa", color: "#c2410c" }}
              >
                {size}
              </button>
            ))}
            <div className="absolute top-100 right-[-70] w-200">
              <SneakerGallery images={sneaker.images} name={sneaker.title} />
            </div>
          </div>
        </div>

        <div
          className="p-8 rounded-3xl w-150 h-280 absolute top-10 left-200"
          style={{
            background: "rgba(255,255,255,0.75)",
            backdropFilter: "blur(16px)",
            border: "1.5px solid rgba(251,146,60,0.25)",
            boxShadow: "0 8px 40px 0 rgba(251,146,60,0.18), 0 2px 8px 0 rgba(0,0,0,0.05)",
          }}
        >
          <div className="flex flex-col gap-4">
            <div
              className="rounded-2xl p-4"
              style={{
                background: "linear-gradient(135deg,#fff7ed 0%,#ffffff 100%)",
                border: "2px solid #fed7aa",
                boxShadow: "0 2px 12px 0 rgba(251,146,60,0.10)",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <ShoppingCart className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-orange-500">{t("productForm.cart")}</span>
              </div>
              <div className="flex items-center gap-4">
                {sneaker?.images?.[0] && (
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0" style={{ border: "2px solid #fed7aa", background: "#fff7ed" }}>
                    <img src={sneaker.images[0]} alt={sneaker.title} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <p className="font-black text-stone-800 text-sm truncate">{sneaker.title}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                    {hasPromotionPrice ? (
                      <span className="text-xs text-stone-400 font-medium">
                        {t("productForm.price")} <span className="text-stone-300 line-through">{basePrice} DA</span>{" "}
                        <span className="font-bold text-orange-500">{unitPrice} DA</span>
                      </span>
                    ) : (
                      <span className="text-xs text-stone-400 font-medium">{t("productForm.price")} <span className="font-bold text-orange-500">{unitPrice} DA</span></span>
                    )}
                    <span className="text-xs text-stone-400 font-medium">{t("productForm.size")} <span className={`font-bold ${selectedSize ? "text-orange-500" : "text-stone-300"}`}>{selectedSize ?? "-"}</span></span>
                    <span className="text-xs text-stone-400 font-medium">{t("productForm.quantity")} <span className="font-bold text-orange-500">{quantity}</span></span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-orange-100 flex items-center justify-between">
                    <span className="text-xs text-stone-400 font-semibold uppercase tracking-wider">{t("productForm.total")}</span>
                    <span className="text-base font-black text-orange-600">{totalPrice} DA</span>
                  </div>
                </div>
              </div>
            </div>

            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("productForm.namePlaceholder")} className="w-full px-5 py-4 bg-white border-2 border-orange-200 rounded-xl" />
            <input type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder={t("productForm.phonePlaceholder")} className="w-full px-5 py-4 bg-white border-2 border-orange-200 rounded-xl" />
            <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder={t("productForm.cityPlaceholder")} className="w-full px-5 py-4 bg-white border-2 border-orange-200 rounded-xl" />
            <input type="text" value={commune} onChange={(e) => setCommune(e.target.value)} placeholder={t("productForm.communePlaceholder")} className="w-full px-5 py-4 bg-white border-2 border-orange-200 rounded-xl" />

            <div className="flex items-center justify-center gap-5 my-2">
              <button onClick={() => handleQuantityChange(-1)} className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#fff7ed", border: "2px solid #fed7aa", color: "#ea580c" }}><Minus className="w-4 h-4" /></button>
              <div className="bg-white border-2 border-orange-200 px-8 py-3 rounded-xl shadow-sm"><span className="text-2xl font-black text-stone-800">{quantity}</span></div>
              <button onClick={() => handleQuantityChange(1)} className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#fff7ed", border: "2px solid #fed7aa", color: "#ea580c" }}><Plus className="w-4 h-4" /></button>
            </div>

            <button onClick={handleSubmit} className="group w-full text-white py-5 rounded-2xl font-black text-sm tracking-[0.15em] uppercase flex items-center justify-center gap-3" style={{ background: "linear-gradient(135deg,#f97316 0%,#ea580c 100%)" }}>
              <ShoppingCart className="w-5 h-5" />
              {t("productForm.orderNow")}
            </button>
            <button onClick={handleWhatsAppClick} className="group w-full bg-white border-2 border-[#25D366] text-[#25D366] py-5 rounded-2xl font-black text-sm tracking-[0.15em] uppercase flex items-center justify-center gap-3">
              <Phone className="w-5 h-5" />
              {t("productForm.orderWhatsapp")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Formm;
