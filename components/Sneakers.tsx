import React from 'react'
import CardWrapper from './CardWrapper'

type ProductItem = {
  id: number;
  image: string;
  title: string;
  price: string | number;
  offerPrice?: string | number | null;
  rating: number;
  isInPromotion?: boolean;
};

type SneakersProps = {
  sneakers: ProductItem[];
  onClick: (item: ProductItem) => void;
};

const Sneakers = ({ sneakers , onClick }: SneakersProps) => {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4 items-start">
      {sneakers.map((item) => (
        <CardWrapper
          key={item.id}
          image={item.image}
          title={item.title}
          price={item.price}
          offerPrice={item.offerPrice}
          rating={item.rating}
          isInpromotion={item.isInPromotion}
          onClick={() => onClick(item)}
        />
      ))}
    </div>
  )
};

export default Sneakers
