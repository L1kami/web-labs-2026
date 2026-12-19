import { useState } from 'react';
import SensorImage from '../../components/sensors/SensorImage';
import Button from '../../components/ui/Button';

export default function SensorGallery({ sensor }) {
  const [zoom, setZoom] = useState(false);

  return (
    <section className="gallery" aria-label="Sensor gallery">
      <div className="gallery-frame">
        <SensorImage
          photo={sensor.photo}
          label={`${sensor.name} — ${zoom ? 'detail' : 'overview'}`}
          zoom={zoom}
        />
        <Button
          className="gallery-arrow previous"
          aria-label="Previous view"
          onClick={() => setZoom(!zoom)}
        >
          ‹
        </Button>
        <Button
          className="gallery-arrow next"
          aria-label="Next view"
          onClick={() => setZoom(!zoom)}
        >
          ›
        </Button>
      </div>
      <div className="gallery-thumbs">
        <Button className="gallery-thumbnail" aria-pressed={!zoom} onClick={() => setZoom(false)}>
          <span className="gallery-thumb">
            <SensorImage photo={sensor.photo} />
          </span>
          Overview
        </Button>
        <Button className="gallery-thumbnail" aria-pressed={zoom} onClick={() => setZoom(true)}>
          <span className="gallery-thumb">
            <SensorImage photo={sensor.photo} zoom />
          </span>
          Detail
        </Button>
      </div>
    </section>
  );
}
