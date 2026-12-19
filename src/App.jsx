import { useEffect } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Home from './Home';
import Catalog from './Catalog';
import Item from './Item';

function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  return <>
    <SiteHeader>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/catalog">Catalog</NavLink>
    </SiteHeader>
    <Routes>
      <Route path="/" element={<Home catalogAction={<Link className="button" to="/catalog">Browse catalog</Link>} />} />
      <Route path="/catalog" element={<Catalog />} />
      <Route path="/catalog/:id" element={<Item />} />
      <Route path="*" element={<main className="wrap section">
        <h1>Page not found</h1>
        <Link to="/">Return to Home</Link>
      </main>} />
    </Routes>
    <SiteFooter />
  </>;
}

export default function App() {
  return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <AppRoutes />
  </BrowserRouter>;
}
