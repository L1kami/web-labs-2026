import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import HomePage from '../pages/home/HomePage';
import CatalogPage from '../pages/catalog/CatalogPage';
import ItemPage from '../pages/item/ItemPage';
import CartPage from '../pages/cart/CartPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/catalog/:id" element={<ItemPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
