import Loader from '../../components/ui/Loader';
import RequestError from '../../components/ui/RequestError';
import { useSensorList } from '../../hooks/useSensorList';
import Hero from './Hero';
import Featured from './Featured';
import './home.css';

export default function HomePage() {
  const { data, loading, error, retry } = useSensorList();

  return (
    <main className="wrap">
      <Hero />
      {loading && <Loader />}
      {error && <RequestError message="Could not load featured sensors." retry={retry} />}
      {!loading && !error && <Featured sensors={data.items} />}
    </main>
  );
}
