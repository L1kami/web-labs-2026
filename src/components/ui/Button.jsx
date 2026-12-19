export default function Button({ type = 'button', className = 'button', children, ...props }) {
  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  );
}
