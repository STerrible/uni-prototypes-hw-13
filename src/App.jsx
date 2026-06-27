import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ShopProvider } from './context/ShopContext';

const HomePage = lazy(() => import('./pages/HomePage'));
const FavouritesPage = lazy(() => import('./pages/FavouritesPage'));
const CartPage = lazy(() => import('./pages/CartPage'));

export function AppContent() {
  return (
    <Layout>
      <Suspense
        fallback={
          <div className="loading" role="status">
            Загрузка страницы...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </BrowserRouter>
  );
}
