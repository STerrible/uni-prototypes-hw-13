import { memo, useCallback } from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export const ProductCard = memo(function ProductCard({
  product,
  favouriteQuantity,
  cartQuantity,
  onAddFavourite,
  onAddToCart,
}) {
  const handleFavourite = useCallback(() => onAddFavourite(product.id), [onAddFavourite, product.id]);
  const handleCart = useCallback(() => onAddToCart(product.id), [onAddToCart, product.id]);

  return (
    <article className="product-card">
      <div className="product-art" style={{ background: product.cover }} aria-hidden="true">
        <span>{product.badge}</span>
      </div>
      <div className="product-copy">
        <div className="product-heading">
          <div>
            <p className="eyebrow">{product.category}</p>
            <h2>{product.title}</h2>
          </div>
          <span className="rating">
            <Star size={15} fill="currentColor" aria-hidden="true" />
            {product.rating}
          </span>
        </div>
        <p>{product.description}</p>
        <dl>
          <div>
            <dt>Наличие</dt>
            <dd>{product.stock} шт.</dd>
          </div>
          <div>
            <dt>Мета</dt>
            <dd>{product.meta}</dd>
          </div>
        </dl>
      </div>
      <div className="product-actions">
        <strong>{formatCurrency(product.price)}</strong>
        <div>
          <button
            className="icon-button"
            type="button"
            onClick={handleFavourite}
            aria-label={`Добавить ${product.title} в избранное`}
            title="В избранное"
          >
            <Heart size={19} fill={favouriteQuantity ? 'currentColor' : 'none'} aria-hidden="true" />
            <span>{favouriteQuantity}</span>
          </button>
          <button
            className="icon-button primary"
            type="button"
            onClick={handleCart}
            aria-label={`Добавить ${product.title} в корзину`}
            title="В корзину"
          >
            <ShoppingCart size={19} aria-hidden="true" />
            <span>{cartQuantity}</span>
          </button>
        </div>
      </div>
    </article>
  );
});
