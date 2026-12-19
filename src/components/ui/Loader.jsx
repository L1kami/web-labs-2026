export default function Loader({ message = 'Loading sensors…' }) {
  return (
    <p className="loader" role="status">
      <span className="spinner" aria-hidden="true" />
      {message}
    </p>
  );
}
