import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="wrap section">
      <h1>Page not found</h1>
      <Link to="/">Return to Home</Link>
    </main>
  );
}
