export default function SelectField({ label, emptyLabel, options, value, onChange }) {
  return (
    <label className="field">
      {label}
      <select value={value} onChange={onChange}>
        <option value="">{emptyLabel}</option>
        {options.map(option => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
