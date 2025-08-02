export function calculateDelta(portfolio, optionChain) {
  // Portfolio: [{qty, side, ...}], optionChain: [{delta, qty, side, ...}]
  let delta = 0;
  for(let pos of portfolio) delta += pos.qty * (pos.side==="long"?1:-1);
  for(let o of optionChain) delta += (o.qty || 1) * (o.delta||0);
  return delta;
}

export function calculateGamma(portfolio, optionChain) {
  let gamma = 0;
  for(let o of optionChain) gamma += (o.qty || 1) * (o.gamma||0);
  return gamma;
}

// Trigger hedge if out of risk bounds
export function autoHedge(netDelta, netGamma, riskParams) {
  const hedges = [];
  if(Math.abs(netDelta) > riskParams.max_delta) hedges.push({action:"delta_hedge", amt: -netDelta});
  if(Math.abs(netGamma) > riskParams.max_gamma) hedges.push({action:"gamma_hedge", amt: -netGamma});
  return hedges;
}
