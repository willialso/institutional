import { aggregateMarketData } from "./market_data_aggregator";
import { computeVolatility } from "./volatility_manager";
import expiryTypes from '../config/expiry_types.json';
import { getAdvancedOptionChainCanister } from './dfinity_connect';

export async function generateOptionChain(symbol: string, prices: number[]) {
  // Get underlying mid and volatility
  const priceData = await aggregateMarketData();
  const vol = await computeVolatility(symbol, prices);

  // Use DFINITY pricing canister if possible
  try {
    const chain = await getAdvancedOptionChainCanister(priceData.mid, expiryTypes[0], vol);
    // flatten chain output into [{type, strike, expiry, premium, ...}]
    return chain.calls.concat(chain.puts).map(o => ({
      type: o.option_type,
      strike: o.strike,
      expiry: o.expiry_hours,
      premium: o.premium_usd,
      delta: o.delta,
      gamma: o.gamma,
      //...add all derived metrics as you want to display
    }));
  } catch {
    // Fallback: Simple premium model
    const basePremium = priceData.mid * vol * 0.1;
    return expiryTypes.map(e => ({
      type: "ATM", strike: priceData.mid, expiry: e, premium: basePremium
    }));
  }
}
