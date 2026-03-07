'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from "next/navigation";
import Formm from '@/components/Formm';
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

const Page = () => {
  const params = useParams();
  const { t } = useTranslation();
  const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const sneakerId = Number(rawId);
  const [sneaker, setSneaker] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${sneakerId}`);
        if (!res.ok) {
          setSneaker(null);
          return;
        }
        const data = await res.json();
        setSneaker(data);
      } catch {
        setSneaker(null);
      } finally {
        setLoading(false);
      }
    };

    if (!Number.isNaN(sneakerId)) {
      loadProduct();
    } else {
      setSneaker(null);
      setLoading(false);
    }
  }, [sneakerId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-600">{t("productPage.loadingProduct")}</p>
      </div>
    );
  }

  if (!sneaker) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-600">{t("productPage.notFound")}</p>
      </div>
    );
  }

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffffff 0%, #fff7ed 35%, #ffedd5 65%, #fdba74 100%)",
      }}
    >
      <Formm sneaker={sneaker} />
    </main>
  );
};

export default Page;
