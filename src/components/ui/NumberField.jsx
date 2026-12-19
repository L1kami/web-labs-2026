export default function NumberField({ label, value, onChange }) {
  return (
    <label className="field price-field">
      {label}
      <input type="number" min="0" step="0.01" value={value} onChange={onChange} />
    </label>
  );
}
