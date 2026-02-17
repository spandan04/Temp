import React, { useState } from "react";
import "./App.css";

function App() {
  const [temperature, setTemperature] = useState("");
  const [unit, setUnit] = useState("C");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const convertTemperature = () => {
    const temp = parseFloat(temperature);

    if (temperature === "" || isNaN(temp)) {
      setError("Please enter a valid number");
      setResult("");
      return;
    }

    setError("");

    let convertedTemp;
    let convertedUnit;

    switch (unit) {
      case "C":
        convertedTemp = (temp * 9 / 5 + 32).toFixed(2);
        convertedUnit = "°F";
        break;

      case "F":
        convertedTemp = ((temp - 32) * 5 / 9).toFixed(2);
        convertedUnit = "°C";
        break;

      case "K":
        convertedTemp = (temp - 273.15).toFixed(2);
        convertedUnit = "°C";
        break;

      default:
        return;
    }

    setResult(`${convertedTemp} ${convertedUnit}`);
  };

  return (
    <div className="container">
      <h2>Temperature Converter</h2>

      <input
        type="text"
        placeholder="Enter temperature"
        value={temperature}
        onChange={(e) => setTemperature(e.target.value)}
        className="input"
      />

      <select
        value={unit}
        onChange={(e) => setUnit(e.target.value)}
        className="select"
      >
        <option value="C">Celsius → Fahrenheit</option>
        <option value="F">Fahrenheit → Celsius</option>
        <option value="K">Kelvin → Celsius</option>
      </select>

      <button onClick={convertTemperature} className="button">
        Convert
      </button>

      {error && <div className="error">{error}</div>}

      {result && (
        <div className="result">
          Converted Temperature: {result}
        </div>
      )}
    </div>
  );
}

export default App;
