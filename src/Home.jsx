import Hero from './Hero';
import Featured from './Featured';

export default function Home({ catalogAction }) {
  return <main className="wrap">
    <Hero catalogAction={catalogAction} />
    <Featured />
  </main>;
}
