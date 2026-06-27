import { useCallback } from 'react';
import { CartItem } from '../components/CartItem';
import { CartSummary } from '../components/CartSummary';
import { useShop } from '../context/ShopContext';

export default function CartPage() {
  const { cartCount, cartItems, cartTotal, addToCart, decreaseCartItem, removeCartItem } = useShop();

  const handleIncrease = useCallback((productId) => addToCart(productId), [addToCart]);
  const handleDecrease = useCallback((productId) => decreaseCartItem(productId), [decreaseCartItem]);
  const handleRemove = useCallback((productId) => removeCartItem(productId), [removeCartItem]);

  return (
    <section className="page-stack">
      <div className="page-title">
        <p className="eyebrow">Покупки</p>
        <h1>Корзина</h1>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty-state">Корзина пока пустая.</p>
      ) : (
        <div className="cart-layout">
          <div className="list-stack">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onDecrease={handleDecrease}
                onIncrease={handleIncrease}
                onRemove={handleRemove}
              />
            ))}
          </div>
          <CartSummary count={cartCount} total={cartTotal} />
        </div>
      )}
    </section>
  );
}
