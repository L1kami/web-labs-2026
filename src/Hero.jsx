import PrimaryButton from './PrimaryButton';

export default function Hero({ catalogAction }) {
  return <section className="hero">
    <div>
      <h1>Smart sensors for everyday spaces</h1>
      <p>Explore connected devices for indoor air, temperature, water leaks, motion and energy use.</p>
      {catalogAction ?? <PrimaryButton disabled>Browse catalog</PrimaryButton>}
    </div>
    <div className="sensor-display" aria-hidden="true"><span /><span /><span /></div>
  </section>;
}
