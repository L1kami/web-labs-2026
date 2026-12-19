import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { addItem } from '../../store/cart/actions';
import { selectCartQuantity } from '../../store/cart/selectors';
import SensorGallery from './SensorGallery';

export default function SensorDetails({ sensor }) {
  const [saved, setSaved] = useState(false);
  const dispatch = useDispatch();
  const quantity = useSelector(state => selectCartQuantity(state, sensor.id));

  return (
    <div className="item-card">
      <SensorGallery sensor={sensor} />
      <section className="item-details">
        <div className="item-top">
          <p className="brand-label">{sensor.brand}</p>
          <Button
            className="favorite"
            aria-label="Save sensor"
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
          >
            {saved ? '♥' : '♡'}
          </Button>
        </div>
        <h1>{sensor.name}</h1>
        <p className="item-rating">
          <span aria-hidden="true">★</span> {sensor.rating.toFixed(1)} / 5 demo rating
        </p>
        <p>{sensor.description}</p>
        <h2>Specifications</h2>
        <dl className="item-specs">
          <div>
            <dt>Use</dt>
            <dd>{sensor.type}</dd>
          </div>
          <div>
            <dt>Power use</dt>
            <dd>{sensor.power_usage} W</dd>
          </div>
          <div>
            <dt>Finish</dt>
            <dd>
              <span className="finish-swatch" style={{ backgroundColor: sensor.swatch }} />
              {sensor.finish}
            </dd>
          </div>
        </dl>
        <div className="item-actions">
          <strong>${sensor.price.toFixed(2)}</strong>
          <Link className="button button-secondary" to="/catalog">
            Browse catalog
          </Link>
          <Button onClick={() => dispatch(addItem(sensor))}>Add to cart</Button>
        </div>
        <p className="item-cart-status" role="status">
          {quantity > 0 && `${quantity} in your cart.`}
        </p>
      </section>
    </div>
  );
}
