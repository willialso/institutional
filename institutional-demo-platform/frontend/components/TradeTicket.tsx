import React, { useState } from "react";
export default function TradeTicket({ onSubmit }) {
  const [symbol, setSymbol] = useState("BTC-FUT");
  const [qty, setQty] = useState(1);
  return (
    <form onSubmit={e=>{e.preventDefault();onSubmit({symbol,qty});}}>
      <input value={symbol} onChange={e=>setSymbol(e.target.value)} />
      <input type="number" value={qty} onChange={e=>setQty(Number(e.target.value))}/>
      <button type="submit">Protect Now</button>
    </form>
  );
}
