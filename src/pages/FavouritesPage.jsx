import { useCallback } from 'react';
import { FavouriteItem } from '../components/FavouriteItem';
import { useShop } from '../context/ShopContext';

export default function FavouritesPage() {
  const { favouriteItems, favouritesCount, removeFavourite } = useShop();
  const handleRemove = useCallback((productId) => removeFavourite(productId), [removeFavourite]);

  return (
    <section className="page-stack">
      <div className="page-title">
        <p className="eyebrow">Сохранённые товары</p>
        <h1>Избранное</h1>
        <span>{favouritesCount} шт.</span>
      </div>

      {favouriteItems.length === 0 ? (
        <p className="empty-state">Список пока пуст. Добавьте товар из каталога.</p>
      ) : (
        <div className="list-stack">
          {favouriteItems.map((item) => (
            <FavouriteItem key={item.id} item={item} onRemove={handleRemove} />
          ))}
        </div>
      )}
    </section>
  );
}
