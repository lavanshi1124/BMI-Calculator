import { useState } from "react"
import "./App.css"

function App(){
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const heightInMeter = Number(height) / 100;

  const healthyMin = 18.5 * heightInMeter * heightInMeter;

  const healthyMax = 24.9 * heightInMeter * heightInMeter;

  const bmiPrime = Number(bmi) / 25;

  const ponderalIndex = Number(weight) / (heightInMeter ** 3);

  const indicatorAngle = bmi !== null ? ((Math.min(40, Math.max(10, Number(bmi))) - 10) / 30) * 360 : 0;


  const calculateBMI=()=>{
    if(!weight || !height || Number(weight)<=0 || Number(height)<=0){
      alert("Please enter valid weight and height")
      return 
    }
     const heightinMeter = Number(height)/100;

     const result = Number(weight)/(heightinMeter * heightinMeter);

     setBmi(result.toFixed(2));

     if(result <18.5){
      setCategory("Under Weight");
     }
     else if(result<25 ){
      setCategory("Normal Weight");
     }
     else if(result <30){
      setCategory("Over Weight");
     }
     else{
      setCategory("Obese");
     }
  }

  const resetCalculator = ()=>{
    setWeight("");
    setHeight("");
    setBmi(null);
    setCategory("");
  }
  return (
    <div className="container">
      <h1>BMI CALCULATOR</h1>
      <div className={bmi !== null ? "content has-result" : "content"}>
        <div className="calculator">
          <label htmlFor="weight"> Weight (Kg) </label>
          <input id="weight" type="number" value={weight} onChange={(e)=>setWeight(e.target.value)} placeholder="Enter your Weight in Kg" />
          <label htmlFor="height">Height (cm) </label>
          <input id="height" type="number" value={height} onChange={(e)=>setHeight(e.target.value)} placeholder="Enter your Height in cm" />
          <button type="button" onClick={calculateBMI}>Calculate BMI</button>
          <button type="button" onClick={resetCalculator}>Reset</button>
        </div>

        
{bmi !== null && (
  <div className="result-card">

    <h3>Your Results</h3>

    <p className="description">
      Your BMI is {bmi}. Your current BMI category is {category}.
    </p>

    {/* BMI Circular Chart */}
    
<div className="chart-container">

  <div className="bmi-chart">

    {/* Rotating indicator */}
    <div
      className="indicator-track"
      style={{
        transform: `rotate(${indicatorAngle}deg)`
      }}
    >
      <div className="indicator-needle"></div>
      <div className="indicator-marker"></div>
    </div>

    {/* Center BMI value */}
    <div className="chart-center">
      <h2>BMI = {bmi}</h2>
      <p>{category}</p>
    </div>

  </div>

</div>


    {/* BMI Legend */}
    <div className="legend">
      <span>🔵 Underweight</span>
      <span>🟢 Normal weight</span>
      <span>🟠 Overweight</span>
      <span>🔴 Obese</span>
    </div>

    <div className="health-details">

      <p>
        <strong>Healthy BMI range:</strong>
        18.5 - 24.9 kg/m²
      </p>

      <p>
        <strong>Healthy weight for your height:</strong>
        {healthyMin.toFixed(1)} kg - {healthyMax.toFixed(1)} kg
      </p>

      <p>
        <strong>BMI Prime:</strong>
        {bmiPrime.toFixed(2)}
      </p>

      <p>
        <strong>Ponderal Index:</strong>
        {ponderalIndex.toFixed(1)} kg/m³
      </p>

    </div>

  </div>
)}
      </div>
    </div>
  )
}

export default App