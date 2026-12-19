import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { selectCartItemCount } from '../../store/cart/selectors';

export default function SiteHeader() {
  const cartCount = useSelector(selectCartItemCount);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <strong className="brand">Smart Sensors</strong>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/catalog">Catalog</NavLink>
          <NavLink to="/cart" className="cart-nav">
            Cart <span className="cart-count">{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
