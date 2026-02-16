export default function ModelSelector({ models, selected, onChange }) {
  return (
    <div className="card">
      <label className="label">Select Model</label>
      <select value={selected} onChange={(e) => onChange(e.target.value)}>
        {Object.keys(models).map((model) => (
          <option key={model} value={model}>
            {model.replace("_", " ")}
          </option>
        ))}
      </select>
    </div>
  );
}
