import Hero from './Hero';
import Featured from './Featured';

export default function Home({ sensors, catalogAction }) {
  return <main className="wrap">
    <Hero catalogAction={catalogAction} />
    <Featured sensors={sensors} />
  </main>;
}
