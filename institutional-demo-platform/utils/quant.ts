export function calculateVolatility(prices: number[]) {
  let logReturns = [];
  for(let i=1; i<prices.length; i++) logReturns.push(Math.log(prices[i]/prices[i-1]));
  const mean = logReturns.reduce((a,b)=>a+b,0)/logReturns.length;
  const variance = logReturns.reduce((a,b)=>a+(b-mean)**2,0)/logReturns.length;
  return Math.sqrt(variance) * Math.sqrt(365*24*12); // annualized (5m intervals)
}
