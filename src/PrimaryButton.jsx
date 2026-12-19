export default function PrimaryButton({ children, ...props }) {
  return <button className="button" type="button" {...props}>{children}</button>;
}
