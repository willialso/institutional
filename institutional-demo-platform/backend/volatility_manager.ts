import { calculateVolatility } from './utils/quant';
import { getRegimeSkew } from './predictive_regime_module';
import { fetchVolatilityCanister } from './dfinity_connect';

// Combine on-chain comprehensive and local realized vol
export async function computeVolatility(symbol: string, prices: number[]) {
  const localVol = calculateVolatility(prices);
  let chainVol = localVol;

  try {
    const response = await fetchVolatilityCanister(symbol, "5s", prices);
    // Use weighted combination, for demo weight on local
    chainVol = (localVol + response.realized_vol)/2;
  } catch {}

  const skewAdj = getRegimeSkew();
  return chainVol * (1 + skewAdj);
}
