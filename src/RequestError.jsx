import PrimaryButton from './PrimaryButton';

export default function RequestError({ message, retry }) {
  return <div className="request-error">
    <p role="alert">{message}</p>
    <PrimaryButton onClick={retry}>Try again</PrimaryButton>
  </div>;
}
