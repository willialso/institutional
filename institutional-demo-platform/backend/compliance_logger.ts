let log = [];
export function logTrade(trade) { log.push({time:Date.now(),...trade}); }
export function getLogs() { return log; }
