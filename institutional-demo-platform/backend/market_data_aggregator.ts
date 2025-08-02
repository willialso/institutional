import feeds from '../config/feeds.json';
import { zScoreFilter } from './utils/math';
import { getRegimeSkew } from './predictive_regime_module';
import { fetchMultiExchangePrice } from './dfinity_connect';

/**
 * Fetch all real or simulated feeds and aggregate using volume-weighted price, with regime skew.
 */
export async function aggregateMarketData() {
  // Use on-chain DFINITY canister when possible, fallback to simulation
  try {
    const dfinityPrice = await fetchMultiExchangePrice();
    const vwap = dfinityPrice.average_price;
    const regimeSkew = getRegimeSkew();
    return { mid: vwap * (1 + regimeSkew), prices: Object.values(dfinityPrice).filter(Number), volumes: [], timestamp: Date.now() };
  } catch (e) {
    // Fallback: Simulate local feeds for testing/demo
    const data = await Promise.all(
      feeds.map(async (feed) => {
        const rnd = Math.random() * 0.01 - 0.005;
        return { price: 60000 * (1 + rnd), volume: 1 + Math.random()*9, source: feed.name };
      })
    );
    const prices = data.map(d => d.price);
    const volumes = data.map(d => d.volume);
    const filtered = zScoreFilter(prices);
    const vwap = filtered.reduce((sum, p, i) => sum + p * volumes[i], 0) / volumes.reduce((a, b) => a + b, 0);
    const regimeSkew = getRegimeSkew();
    return { mid: vwap * (1 + regimeSkew), prices, volumes, timestamp: Date.now() };
  }
}
