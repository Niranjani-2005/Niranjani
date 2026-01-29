import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState("");
  const [bgColor, setBgColor] = useState("transparent");

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const hCm = parseFloat(height);

    if (!w || !hCm || w <= 0 || hCm <= 0) {
      setResult("Enter valid weight and height.");
      setBgColor("red");
      return;
    }

    const hM = hCm / 100;
    const bmi = w / (hM * hM);

    let category = "";
    let resultColor = "";

    if (bmi < 18.5) {
      category = "Underweight";
      resultColor = "#ADD8E6"; // light blue
    } else if (bmi < 25) {
      category = "Normal";
      resultColor = "#D8BFD8"; // light purple
    } else if (bmi < 30) {
      category = "Overweight";
      resultColor = "#FFA500"; // orange
    } else {
      category = "Obese";
      resultColor = "#00008B"; // dark blue
    }

    setResult(`BMI: ${bmi.toFixed(1)} (${category})`);
    setBgColor(resultColor);
  };

  return (
    <div style={{ maxWidth: "300px", margin: "2rem auto", textAlign: "center" }}>
      <h2>BMI Calculator</h2>
      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        style={{ margin: "8px", padding: "6px", width: "100%" }}
      />
      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        style={{ margin: "8px", padding: "6px", width: "100%" }}
      />
      <button
        onClick={calculateBMI}
        style={{ marginTop: "12px", padding: "8px 12px" }}
      >
        Calculate
      </button>
      <p
        style={{
          marginTop: "16px",
          fontWeight: "bold",
          backgroundColor: bgColor,
          padding: "10px",
          borderRadius: "8px",
          color: "#fff",
        }}
      >
        {result}
      </p>
    </div>
  );
}

export default App;
