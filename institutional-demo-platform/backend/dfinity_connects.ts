import { Actor, HttpAgent } from '@dfinity/agent';
import { idlFactory as btcPricingIdl } from './canisters/btc_pricing.did';
import { idlFactory as volatilityIdl } from './canisters/volatility_engine.did';
import { idlFactory as pricingIdl } from './canisters/pricing_engine.did';

const agent = new HttpAgent({ host: "https://icp0.io" });

const btcActor = Actor.createActor(btcPricingIdl, { agent, canisterId: 'btcCanisterId' });
const volatilityActor = Actor.createActor(volatilityIdl, { agent, canisterId: 'volatilityCanisterId' });
const pricingActor = Actor.createActor(pricingIdl, { agent, canisterId: 'optionPricingCanisterId' });

export async function fetchMultiExchangePrice() { return await btcActor.get_multi_exchange_price(); }
export async function fetchVolatilityCanister(symbol, timeframe, series) { return await volatilityActor.calculate_comprehensive_volatility(symbol, timeframe, series); }
export async function getAdvancedOptionChainCanister(mid, expiry, volOverride) {
  return await pricingActor.generate_advanced_option_chain({
    underlying_price: mid,
    expiry_hours: expiry,
    volatility_override: [volOverride],
    strategy_type: "standard"
  });
}
