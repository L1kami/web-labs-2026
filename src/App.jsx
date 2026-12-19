import { useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Home from './Home';
import Catalog from './Catalog';
import Item from './Item';
import originalSensors from './sensors.json';

export default function App() {
  const [sensors] = useState(originalSensors);

  return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <SiteHeader>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/catalog">Catalog</NavLink>
    </SiteHeader>
    <Routes>
      <Route path="/" element={<Home sensors={sensors} catalogAction={<Link className="button" to="/catalog">Browse catalog</Link>} />} />
      <Route path="/catalog" element={<Catalog sensors={sensors} />} />
      <Route path="/catalog/:id" element={<Item sensors={sensors} />} />
      <Route path="*" element={<main className="wrap section">
        <h1>Page not found</h1>
        <Link to="/">Return to Home</Link>
      </main>} />
    </Routes>
    <SiteFooter />
  </BrowserRouter>;
}
