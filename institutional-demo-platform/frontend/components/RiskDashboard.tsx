import React from "react";
export default function RiskDashboard({ greeks }) {
  return (
    <div>
      <div>Net Delta: {greeks.netDelta}</div>
      <div>Net Gamma: {greeks.netGamma}</div>
    </div>
  );
}
