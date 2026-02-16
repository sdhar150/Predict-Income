export default function MetricsDisplay({ models }) {
  if (!models || Object.keys(models).length === 0) return null;

  return (
    <div className="card">
      <h2 className="section-title">Model Performance</h2>

      <div className="metric-grid">
        {Object.entries(models).map(([name, data]) => {
          const accuracy = (data.accuracy * 100).toFixed(1);
          const roc = (data.roc_auc * 100).toFixed(1);

          return (
            <div key={name} className="metric-card">
              <strong>{name.replace("_", " ")}</strong>

              {/* Accuracy Section */}
              <div>
                <small>Accuracy: {accuracy}%</small>
                <div className="metric-bar">
                  <div
                    className="metric-bar-fill"
                    style={{ width: `${accuracy}%` }}
                  />
                </div>
              </div>

              {/* ROC-AUC Section */}
              <div>
                <small className="tooltip">
                  ROC-AUC: {roc}%
                  <span className="tooltip-text">
                    <strong>
                      Receiver Operating Characteristic – Area Under the Curve
                    </strong>
                    <br /><br />
                    Measures how well the model separates income classes
                    across all classification thresholds.
                    <br /><br />
                    100% = perfect separation<br />
                    50% = random guessing
                  </span>
                </small>

                <div className="metric-bar">
                  <div
                    className="metric-bar-fill"
                    style={{ width: `${roc}%` }}
                  />
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
