// Knapsack: select lowest cost basket for target protection risk
export function knapsackOptions(options, riskTargetUsd) {
  let sorted = options.sort((a, b) => a.premium - b.premium);
  let selected = [], covered = 0;
  for (let o of sorted) {
    selected.push(o);
    covered += o.premium * o.strike;
    if (covered >= riskTargetUsd) break;
  }
  return selected;
}

export function recommendStrategy(accountPosition, optionChain, riskToleranceUsd) {
  // Basic: pick min-cost options for buffer, future: add AI plugin
  return knapsackOptions(optionChain, riskToleranceUsd);
}
