import { useState } from 'react';
import SensorImage from './SensorImage';

export default function SensorGallery({ sensor }) {
  const [zoom, setZoom] = useState(false);

  return <section className="gallery" aria-label="Sensor gallery">
    <div className="gallery-frame">
      <SensorImage photo={sensor.photo} label={`${sensor.name} — ${zoom ? 'detail' : 'overview'}`} zoom={zoom} />
      <button className="gallery-arrow previous" type="button" aria-label="Previous view"
        onClick={() => setZoom(!zoom)}>‹</button>
      <button className="gallery-arrow next" type="button" aria-label="Next view"
        onClick={() => setZoom(!zoom)}>›</button>
    </div>
    <div className="gallery-thumbs">
      <button type="button" aria-pressed={!zoom} onClick={() => setZoom(false)}>
        <span className="gallery-thumb"><SensorImage photo={sensor.photo} /></span>
        Overview
      </button>
      <button type="button" aria-pressed={zoom} onClick={() => setZoom(true)}>
        <span className="gallery-thumb"><SensorImage photo={sensor.photo} zoom /></span>
        Detail
      </button>
    </div>
  </section>;
}
