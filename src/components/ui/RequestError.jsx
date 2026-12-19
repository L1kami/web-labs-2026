import Button from './Button';

export default function RequestError({ message, retry }) {
  return (
    <div className="request-error">
      <p role="alert">{message}</p>
      <Button onClick={retry}>Try again</Button>
    </div>
  );
}
