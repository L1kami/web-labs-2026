export default function SearchField({ label, placeholder }) {
  return <label className="field">
    {label}
    <input type="search" placeholder={placeholder} disabled />
  </label>;
}
