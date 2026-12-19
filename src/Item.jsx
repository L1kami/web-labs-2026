import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';
import SensorGallery from './SensorGallery';

function SensorDetails({ sensor }) {
  const [saved, setSaved] = useState(false);

  return <div className="item-card">
    <SensorGallery sensor={sensor} />
    <section className="item-details">
      <div className="item-top">
        <p className="brand-label">{sensor.brand}</p>
        <button type="button" className="favorite" aria-label="Save sensor" aria-pressed={saved}
          onClick={() => setSaved(!saved)}>{saved ? '♥' : '♡'}</button>
      </div>
      <h1>{sensor.name}</h1>
      <p className="item-rating"><span aria-hidden="true">★</span> {sensor.rating.toFixed(1)} / 5 demo rating</p>
      <p>{sensor.description}</p>
      <h2>Specifications</h2>
      <dl className="item-specs">
        <div><dt>Use</dt><dd>{sensor.type}</dd></div>
        <div><dt>Power use</dt><dd>{sensor.power_usage} W</dd></div>
        <div><dt>Finish</dt><dd><span className="finish-swatch" style={{ backgroundColor: sensor.swatch }} />{sensor.finish}</dd></div>
      </dl>
      <div className="item-actions">
        <strong>${sensor.price.toFixed(2)}</strong>
        <Link className="button" to="/catalog">Browse catalog</Link>
        <PrimaryButton disabled title="Available in Lab 10">Add to cart</PrimaryButton>
      </div>
    </section>
  </div>;
}

export default function Item({ sensors }) {
  const { id } = useParams();
  const sensor = sensors.find(entry => String(entry.id) === id);

  return <main className="wrap item section">
    <Link to="/catalog" className="back-link">← Catalog</Link>
    {sensor ? <SensorDetails key={sensor.id} sensor={sensor} /> : <>
      <h1>Sensor not found</h1>
      <p>Choose an available sensor in the catalog.</p>
    </>}
  </main>;
}
