import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import SensorImage from '../../components/sensors/SensorImage';
import Button from '../../components/ui/Button';
import { changeItemQuantity, removeItem } from '../../store/cart/actions';

export default function CartItem({ item, lineTotal }) {
  const dispatch = useDispatch();
  const { id, name, brand, finish, photo, quantity } = item;

  return (
    <li className="cart-row">
      <div className="cart-product">
        <SensorImage photo={photo} />
        <div>
          <p className="brand-label">{brand}</p>
          <h2>
            <Link to={`/catalog/${id}`}>{name}</Link>
          </h2>
          <p className="cart-finish">{finish}</p>
        </div>
      </div>
      <div className="cart-quantity" role="group" aria-label={`Quantity for ${name}`}>
        <Button
          className="quantity-button"
          aria-label={`Decrease quantity of ${name}`}
          onClick={() => dispatch(changeItemQuantity(id, -1))}
        >
          −
        </Button>
        <span>{quantity}</span>
        <Button
          className="quantity-button"
          aria-label={`Increase quantity of ${name}`}
          onClick={() => dispatch(changeItemQuantity(id, 1))}
        >
          +
        </Button>
      </div>
      <strong className="cart-line-total">{lineTotal}</strong>
      <Button
        className="cart-remove"
        aria-label={`Remove ${name}`}
        title={`Remove ${name}`}
        onClick={() => dispatch(removeItem(id))}
      >
        ×
      </Button>
    </li>
  );
}
