'use client';

import Carousel from '@/components/Carousel';
import BestSellers from '@/components/BestSellers';
import Footer from '@/components/Footer';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

type Product = {
  id: number;
  title: string;
  image: string;
  price: string | number;
  offerPrice?: string | number | null;
  rating: number;
  isInPromotion?: boolean;
  isBestSeller?: boolean;
};

const Page = () => {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) return;
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch {
        setProducts([]);
      }
    };

    loadProducts();
  }, []);

  const bestSellerItems = useMemo(
    () => products.filter((item) => item.isBestSeller).slice(0, 4),
    [products]
  );

  return (
    <div>
      <Carousel />
      <BestSellers
        items={bestSellerItems}
        onClick={(item) => router.push(`/sneakers/${item.id}`)}
      />
      <Footer />
    </div>
  );
};

export default Page;
