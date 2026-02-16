import { useEffect, useState } from "react";
import { getModels, predict } from "./services/api";
import ModelSelector from "./components/ModelSelector";
import PredictionForm from "./components/PredictionForm";
import Results from "./components/Results";
import MetricsDisplay from "./components/MetricsDisplay";

function App() {
  const [models, setModels] = useState({});
  const [selectedModel, setSelectedModel] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getModels().then((data) => {
      setModels(data);
      setSelectedModel(Object.keys(data)[0]);
    });
  }, []);

  async function handlePredict(features) {
    setLoading(true);
    try {
      const response = await predict({
        model_name: selectedModel,
        features,
      });
      setResult(response);
    } catch (err) {
      alert("Prediction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">

      {/* Header */}
      <div className="header">
        <h1>Income Classification ML System</h1>
        <p>
          Compare machine learning models to predict whether annual income
          exceeds $50K.
        </p>
      </div>

      {/* Model Selector */}
      <div className="top-section">
        <div className="model-selector-wrapper">
          <ModelSelector
            models={models}
            selected={selectedModel}
            onChange={setSelectedModel}
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="main-grid">
        <div className="slide-up delay-1">
        <PredictionForm
          onSubmit={handlePredict}
          loading={loading}
        /></div>

        <div className="slide-up delay-2"> <Results result={result} /> </div>
      </div>

      {/* Metrics Section */}
      <div className="slide-up delay-3"> <MetricsDisplay models={models} /> </div>

    </div>
  );
}

export default App;
