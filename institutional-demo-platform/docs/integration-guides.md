# Integration Guide

## 1. DFINITY Canister Integration

- Place `.did` files in `/backend/canisters`
- Use `@dfinity/agent` (Node/TS SDK) to generate actors and connect to canisters
- See `/backend/dfinity_connect.ts` for sample usage

## 2. Adding New Data Feeds

- Edit `/config/feeds.json` to add new APIs
- Update `fetchFeed()` in `/backend/market_data_aggregator.ts` to parse/extract price/volume per new feed

## 3. Extending AI/Analytic Modules

- All modules exposed in `/backend/ai_plugin.ts`
- Plug in your ML/AI inference endpoint, replace the `aiEnhancedPricing()` stub.

## 4. Simulation, Replay, and Tuning

- Parameterize settings in `/config/*.json` and reload demo.
- Use the frontend `TuningPanel` to adjust risk/gamma/delta/etc in real time
- `/backend/historical_data_service.ts` manages event/replay for all demo actions.

## 5. Authentication/Login

- The frontend `/pages/login.tsx` is a demo stub—for production, wire to your auth/custody service.

## 6. Adding Option Strategies

- Add option types to `/config/expiry_types.json` and extend `/backend/option_pricing_engine.ts` for new logic.
- Strategy optimizer lives in `/backend/strategy_engine.ts`, ready for more complex algorithms.

---

For further help, see in-code comments. When ready for AI, plug API endpoint into `/backend/ai_plugin.ts`.
