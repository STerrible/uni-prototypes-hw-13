import { memo } from 'react';
import { ProductCard } from './ProductCard';

export const ProductGrid = memo(function ProductGrid({
  products,
  favouritesById,
  cartById,
  onAddFavourite,
  onAddToCart,
}) {
  if (products.length === 0) {
    return <p className="empty-state">По этим параметрам товары не найдены.</p>;
  }

  return (
    <section className="product-grid" aria-label="Список товаров">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          favouriteQuantity={favouritesById[product.id]?.quantity ?? 0}
          cartQuantity={cartById[product.id]?.quantity ?? 0}
          onAddFavourite={onAddFavourite}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
});
