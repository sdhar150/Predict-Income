import ProbabilityBar from "./ProbabilityBar";

export default function Results({ result }) {
  if (!result) return null;

  const isPositive = result.prediction === 1;
  const confidence =
  result.probability > 0.8
    ? "High Confidence"
    : result.probability > 0.6
    ? "Moderate Confidence"
    : "Low Confidence";


  return (
    <div className="card fade-in">
      <h2 className="section-title">Prediction Result</h2>


      <div
  className={`result-highlight ${
    isPositive
      ? "result-positive pulse-success"
      : "result-negative pulse-danger"
  }`}
>

        {isPositive ? "> $50K" : "≤ $50K"}
      </div>

      <ProbabilityBar probability={result.probability} />

      <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#6b7280" }}>
        Model: {result.model_used.replace("_", " ")}
      </p>

      <p style={{ marginTop: "0.8rem", fontSize: "0.9rem", color: "#64748b" }}>
  {confidence}
</p>
      <div style={{
  marginTop: "1rem",
  padding: "0.8rem",
  background: "#f1f5f9",
  borderRadius: "10px",
  fontSize: "0.85rem"
}}>
  This prediction was generated using the selected model.
  The probability reflects the model's estimated likelihood
  that the annual income exceeds $50K.
</div>


    </div>
  );
}
