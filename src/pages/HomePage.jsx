import { useCallback, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductGrid } from '../components/ProductGrid';
import { useShop } from '../context/ShopContext';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Популярные' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
];

export default function HomePage() {
  const { products, favouritesById, cartById, addFavourite, addToCart } = useShop();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('popular');

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(products.map((product) => product.category)))],
    [products]
  );

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesQuery =
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });

    return [...filtered].sort((first, second) => {
      if (sort === 'price-asc') {
        return first.price - second.price;
      }

      if (sort === 'price-desc') {
        return second.price - first.price;
      }

      return second.rating - first.rating;
    });
  }, [category, products, query, sort]);

  const handleQueryChange = useCallback((event) => setQuery(event.target.value), []);
  const handleCategoryChange = useCallback((event) => setCategory(event.target.value), []);
  const handleSortChange = useCallback((event) => setSort(event.target.value), []);
  const handleAddFavourite = useCallback((productId) => addFavourite(productId), [addFavourite]);
  const handleAddToCart = useCallback((productId) => addToCart(productId), [addToCart]);

  return (
    <section className="page-stack">
      <div className="catalog-head">
        <div className="page-title">
          <p className="eyebrow">Оптимизированный React-прототип</p>
          <h1>Каталог</h1>
        </div>
        <div className="toolbar" aria-label="Фильтры каталога">
          <label className="search-field">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Поиск товаров</span>
            <input value={query} onChange={handleQueryChange} placeholder="Поиск" />
          </label>
          <label>
            <span className="sr-only">Категория</span>
            <select value={category} onChange={handleCategoryChange}>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === 'all' ? 'Все категории' : item}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Сортировка</span>
            <select value={sort} onChange={handleSortChange}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <ProductGrid
        products={visibleProducts}
        favouritesById={favouritesById}
        cartById={cartById}
        onAddFavourite={handleAddFavourite}
        onAddToCart={handleAddToCart}
      />
    </section>
  );
}
