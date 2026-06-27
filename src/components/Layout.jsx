import { memo } from 'react';
import { Heart, Home, ShoppingCart } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const Layout = memo(function Layout({ children }) {
  const { cartCount, favouritesCount } = useShop();

  return (
    <div className="app-shell">
      <a className="skip-link" href="#content">
        К содержимому
      </a>
      <header className="site-header">
        <NavLink className="brand" to="/" aria-label="React Fiber Shop">
          <span className="brand-mark" aria-hidden="true">
            F
          </span>
          <span>React Fiber Shop</span>
        </NavLink>
        <nav className="main-nav" aria-label="Основная навигация">
          <NavLink to="/" end>
            <Home size={18} aria-hidden="true" />
            <span>Каталог</span>
          </NavLink>
          <NavLink to="/favourites">
            <Heart size={18} aria-hidden="true" />
            <span>Избранное</span>
            <b aria-label={`${favouritesCount} товаров в избранном`}>{favouritesCount}</b>
          </NavLink>
          <NavLink to="/cart">
            <ShoppingCart size={18} aria-hidden="true" />
            <span>Корзина</span>
            <b aria-label={`${cartCount} товаров в корзине`}>{cartCount}</b>
          </NavLink>
        </nav>
      </header>
      <main id="content" className="content">
        {children}
      </main>
    </div>
  );
});
