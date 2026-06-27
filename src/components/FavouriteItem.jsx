import { memo, useCallback } from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/format';

export const FavouriteItem = memo(function FavouriteItem({ item, onRemove }) {
  const handleRemove = useCallback(() => onRemove(item.id), [item.id, onRemove]);

  return (
    <article className="list-item favourite-line">
      <div className="thumb" style={{ background: item.cover }} aria-hidden="true">
        <Heart size={26} fill="currentColor" />
      </div>
      <div>
        <h2 className="item-title">{item.title}</h2>
        <p className="item-meta">
          Количество: {item.favouriteQuantity} · {item.category}
        </p>
        <p className="item-meta">
          {item.meta} · добавлено {formatDate(item.addedAt)}
        </p>
      </div>
      <button
        className="icon-button danger"
        type="button"
        onClick={handleRemove}
        aria-label={`Удалить ${item.title} из избранного`}
        title="Удалить"
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </article>
  );
});
