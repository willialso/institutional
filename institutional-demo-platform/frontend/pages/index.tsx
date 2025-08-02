import React, { useState } from "react";
import OptionChain from "../components/OptionChain";
import TradeTicket from "../components/TradeTicket";
import RiskDashboard from "../components/RiskDashboard";
import ExecutionMonitor from "../components/ExecutionMonitor";
import MultiAccountSwitcher from "../components/MultiAccountSwitcher";
import TuningPanel from "../components/TuningPanel";
import WhatIfReplay from "../components/WhatIfReplay";

// Dummy datasets for skeleton—replace with live hooks/integration
export default function IndexPage() {
  const [account, setAccount] = useState("inst1");
  const [riskParams, setRiskParams] = useState({max_delta: 100, max_gamma: 40});
  const fakeOptions = [{type:"ATM", strike:61000, expiry:2, premium:800, id:1}];
  const fakeGreeks = {netDelta: 11, netGamma: 3};
  const fakeExec = {venue:"Kraken", fillPrice:61100, latencyMs:32};
  return (
    <div>
      <h1>Institutional Same-Day Protection Demo</h1>
      <MultiAccountSwitcher accounts={[{account_id:"inst1"},{account_id:"inst2"}]} selected={account} onChange={setAccount}/>
      <TuningPanel riskParams={riskParams} setRiskParams={setRiskParams}/>
      <OptionChain options={fakeOptions}/>
      <TradeTicket onSubmit={o => alert(JSON.stringify(o))}/>
      <RiskDashboard greeks={fakeGreeks}/>
      <ExecutionMonitor execution={fakeExec}/>
      <WhatIfReplay onReplay={n=>{}}/>
    </div>
  );
}
