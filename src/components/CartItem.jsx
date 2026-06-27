import { memo, useCallback } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export const CartItem = memo(function CartItem({ item, onDecrease, onIncrease, onRemove }) {
  const handleDecrease = useCallback(() => onDecrease(item.id), [item.id, onDecrease]);
  const handleIncrease = useCallback(() => onIncrease(item.id), [item.id, onIncrease]);
  const handleRemove = useCallback(() => onRemove(item.id), [item.id, onRemove]);

  return (
    <article className="list-item">
      <div>
        <p className="item-title">{item.title}</p>
        <p className="item-meta">
          {item.category} · {item.meta}
        </p>
      </div>
      <div className="quantity-control" aria-label={`Количество ${item.title}`}>
        <button type="button" onClick={handleDecrease} aria-label={`Уменьшить ${item.title}`}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <span>{item.cartQuantity}</span>
        <button type="button" onClick={handleIncrease} aria-label={`Увеличить ${item.title}`}>
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
      <p className="item-price">{formatCurrency(item.price * item.cartQuantity)}</p>
      <button
        className="icon-button danger"
        type="button"
        onClick={handleRemove}
        aria-label={`Удалить ${item.title} из корзины`}
        title="Удалить"
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </article>
  );
});
