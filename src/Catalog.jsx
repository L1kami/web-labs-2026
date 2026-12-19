import sensors from './sensors.json';
import SearchField from './SearchField';
import SelectField from './SelectField';
import PrimaryButton from './PrimaryButton';
import SensorCard from './SensorCard';

export default function Catalog() {
  return <main className="wrap catalog">
    <h1>Catalog</h1>
    <p>Browse the Smart Sensors collection.</p>
    <section className="controls" aria-label="Catalog controls">
      <SearchField label="Search by name" placeholder="e.g. Air Quality Sensor" />
      <SelectField label="Brand" options={[...new Set(sensors.map(sensor => sensor.brand))]} />
      <PrimaryButton disabled>Apply filters</PrimaryButton>
    </section>
    <section className="section" aria-labelledby="catalog-title">
      <h2 id="catalog-title">All sensors</h2>
      <ul className="grid">
        {sensors.map(sensor => <SensorCard key={sensor.id} sensor={sensor}
          action={<PrimaryButton disabled>View more</PrimaryButton>} />)}
      </ul>
    </section>
  </main>;
}
