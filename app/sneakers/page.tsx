'use client';

import { useEffect, useMemo, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import Sneakers from '@/components/Sneakers';
import { useTranslation } from 'react-i18next';

type Product = {
  id: number;
  image: string;
  title: string;
  price: string | number;
  offerPrice?: string | number | null;
  rating: number;
  isInPromotion?: boolean;
};

const SneakersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        if (!res.ok) {
          setProducts([]);
          return;
        }
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredSneakers = useMemo(
    () => products.filter((item) => item.title.toLowerCase().includes(searchTerm.toLowerCase())),
    [products, searchTerm]
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm">
            <span className="font-semibold">{t("sneakersPage.results")}</span>{' '}
            <span className="text-gray-600">{loading ? "..." : filteredSneakers.length}</span>
          </div>
          <div className="relative w-full sm:w-[340px]">
            <input
              type="text"
              placeholder={t("sneakersPage.searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {loading ? (
          <p className="text-gray-500">{t("sneakersPage.loadingProducts")}</p>
        ) : (
          <Sneakers
            sneakers={filteredSneakers}
            onClick={(item) => {
              const id = Number(item.id);
              if (Number.isNaN(id)) return;
              router.push(`/sneakers/${id}`);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default SneakersPage;
