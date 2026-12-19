import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { selectCartItems, selectCartTotalCents } from '../../store/cart/selectors';
import CartItem from './CartItem';
import './cart.css';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export default function CartPage() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotalCents);

  return (
    <main className="wrap section">
      <h1>Shopping cart</h1>
      <div className="cart-panel">
        <ol className="cart-steps" aria-label="Order progress">
          <li aria-current="step">Cart</li>
          <li>Checkout</li>
          <li>Shipping</li>
          <li>Done</li>
        </ol>
        {items.length ? (
          <ul className="cart-list" aria-label="Items in cart">
            {items.map(item => (
              <CartItem
                key={item.id}
                item={item}
                lineTotal={currency.format((item.quantity * item.unitPriceCents) / 100)}
              />
            ))}
          </ul>
        ) : (
          <div className="cart-empty">
            <h2>Your cart is empty</h2>
            <p>Choose a sensor in the catalog to add it to your cart.</p>
          </div>
        )}
        <p className="cart-total" aria-live="polite">
          <span>Total amount</span> <strong>{currency.format(total / 100)}</strong>
        </p>
        <div className="cart-actions">
          <Link className="button button-secondary" to="/catalog">
            Back to catalog
          </Link>
          <div className="cart-continue">
            <Button disabled>Continue</Button>
            <small>Checkout is available in Lab 11.</small>
          </div>
        </div>
      </div>
    </main>
  );
}
