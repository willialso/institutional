import React from "react";
export default function WhatIfReplay({ onReplay }) {
  return (
    <div>
      <label>Replay Market Regime:</label>
      <input type="range" min="0" max="100" onChange={e=>onReplay(Number(e.target.value))} />
    </div>
  );
}
