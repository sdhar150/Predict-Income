import { useEffect, useState } from "react";

export default function ProbabilityBar({ probability }) {
  const [displayValue, setDisplayValue] = useState(0);
  const target = probability * 100;

  useEffect(() => {
    let start = 0;
    const duration = 600;
    const stepTime = 15;
    const increment = target / (duration / stepTime);

    const counter = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(counter);
      }
      setDisplayValue(start.toFixed(1));
    }, stepTime);

    return () => clearInterval(counter);
  }, [target]);

  const isPositive = probability >= 0.5;

  return (
    <div>
      <div>
        Probability &gt;50K: <strong>{displayValue}%</strong>
      </div>

      <div className="progress-bar">
        <div
          className={`progress-fill ${isPositive ? "positive" : "negative"}`}
          style={{ width: `${target}%` }}
        />
      </div>
    </div>
  );
}
