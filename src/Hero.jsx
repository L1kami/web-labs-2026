import PrimaryButton from './PrimaryButton';
import SensorImage from './SensorImage';

export default function Hero({ catalogAction }) {
  return <section className="hero">
    <div>
      <h1>Smart sensors for everyday spaces</h1>
      <p>Explore connected devices for indoor air, temperature, water leaks, motion and energy use.</p>
      {catalogAction ?? <PrimaryButton disabled>Browse catalog</PrimaryButton>}
    </div>
    <SensorImage photo="collection" label="Three smart sensors for the home" />
  </section>;
}
