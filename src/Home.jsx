import Hero from './Hero';
import Featured from './Featured';
import Loader from './Loader';
import RequestError from './RequestError';
import { useSensorList } from './useApiRequest';

export default function Home({ catalogAction }) {
  const { data, loading, error, retry } = useSensorList();

  return <main className="wrap">
    <Hero catalogAction={catalogAction} />
    {loading && <Loader />}
    {error && <RequestError message="Could not load featured sensors." retry={retry} />}
    {!loading && !error && <Featured sensors={data.items} />}
  </main>;
}
