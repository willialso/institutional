import React from "react";
export default function OptionChain({ options }) {
  return (
    <table>
      <thead><tr><th>Strike</th><th>Type</th><th>Expiry</th><th>Premium</th></tr></thead>
      <tbody>
      {options.map((opt, idx) => (
        <tr key={idx}>
          <td>{opt.strike}</td>
          <td>{opt.type}</td>
          <td>{opt.expiry}hr</td>
          <td>{opt.premium.toFixed(2)}</td>
        </tr>
      ))}
      </tbody>
    </table>
  );
}
