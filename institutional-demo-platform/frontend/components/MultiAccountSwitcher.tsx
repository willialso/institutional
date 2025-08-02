import React from "react";
export default function MultiAccountSwitcher({ accounts, selected, onChange }) {
  return (
    <div>
      <label>Institution:</label>
      <select value={selected} onChange={e => onChange(e.target.value)}>
        {accounts.map(acc => (
          <option value={acc.account_id} key={acc.account_id}>{acc.account_id}</option>
        ))}
      </select>
    </div>
  );
}
