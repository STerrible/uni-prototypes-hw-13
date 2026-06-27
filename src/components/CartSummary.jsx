import { memo } from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export const CartSummary = memo(function CartSummary({ count, total }) {
  return (
    <aside className="summary" aria-label="Итоги корзины">
      <ShoppingBag size={24} aria-hidden="true" />
      <div>
        <p>Итого</p>
        <strong>{formatCurrency(total)}</strong>
        <span>{count} шт.</span>
      </div>
    </aside>
  );
});
