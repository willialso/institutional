import React from "react";
export default function ExecutionMonitor({ execution }) {
  return (
    <div>
      Venue: {execution.venue} <br/>
      Fill Price: {execution.fillPrice}<br/>
      Latency: {execution.latencyMs}ms
    </div>
  );
}
