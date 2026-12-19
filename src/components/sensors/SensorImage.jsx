import './sensorImage.css';

export default function SensorImage({ photo, label, zoom = false }) {
  return (
    <div
      className="sensor-image"
      data-photo={photo}
      data-zoom={zoom || undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
