export default function SearchField({ label, placeholder, value, onChange }) {
  return (
    <label className="field search-field">
      {label}
      <input type="search" placeholder={placeholder} value={value} onChange={onChange} />
    </label>
  );
}
