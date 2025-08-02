import React from "react";
export default function TuningPanel({ riskParams, setRiskParams }) {
  return (
    <div>
      <h4>Risk/Spread Parameters (For Demo Tuning)</h4>
      {Object.keys(riskParams).map(k => (
        <div key={k}>
          <label>{k}: </label>
          <input
            type="number"
            value={riskParams[k]}
            step="0.01"
            onChange={e=>setRiskParams({...riskParams, [k]: parseFloat(e.target.value)})}
          />
        </div>
      ))}
    </div>
  );
}
