import runStats from '../config/run_stats.json';

// State engine to drive regime-aware pricing adjustment and analytics
let lastState: "Up"|"Down"|"No Change" = "No Change";
let runUpLen = 0, runDownLen = 0;
export function updateState(latestMove: "Up"|"Down"|"No Change") {
  if(latestMove === "Up") runUpLen++; else runUpLen = 0;
  if(latestMove === "Down") runDownLen++; else runDownLen = 0;
  lastState = latestMove;
}

// Quant regime skew—use longer runs to expand premiums/risk buffers
export function getRegimeSkew() {
  if(runUpLen > runStats.average_length_up_run || runDownLen > runStats.average_length_down_run) return 0.02; // 2% extra buffer
  return 0;
}

// Predict next move probability (Markov-style, for sim/AI use)
export function predictNextMove() {
  if (lastState === "Up") return {Up: runStats.percent_up_if_preceding_up/100,Down: 1-runStats.percent_up_if_preceding_up/100-runStats.percent_no_change_if_preceding_up_or_down/100,NoChange: runStats.percent_no_change_if_preceding_up_or_down/100};
  if (lastState === "Down") return {Up: runStats.percent_up_if_preceding_down_or_no_change/100,Down: runStats.percent_down_if_preceding_down/100,NoChange: runStats.percent_no_change_if_preceding_up_or_down/100};
  return {Up: runStats.percent_up_if_preceding_down_or_no_change/100,Down: runStats.percent_down_if_preceding_up_or_no_change/100,NoChange: runStats.percent_no_change_if_preceding_no_change/100};
}
