export default function SelectField({ label, options }) {
  return <label className="field">
    {label}
    <select disabled defaultValue="">
      <option value="">All brands</option>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </label>;
}
