# Institutional Demo Platform

A full-stack institutional-grade PoC for same-day protection, built for DFINITY. Simulates live, multi-exchange options, hedging, and risk.

## Getting Started

1. Clone repo
2. `npm install` for both `/backend` and `/frontend`
3. Copy/adjust `/config/*.json` files for demo institutions, feeds, regime stats, etc.
4. To run demo: `npm run dev` in `frontend`, `npm start` in `backend`
   (or launch with DFINITY scripts if compiling canisters)

## Key Features

- Multi-feed aggregation, regime-based pricing
- Dynamic volatility, options and hedging engine
- Modular AI/ML plugin slot (ready for upgrades)
- Realistic, parameterized simulation for sales/demo
- All configs and quant params tunable live

## Integrating On-Chain/DFINITY

- Backend can call DFINITY canisters via JS agent (`@dfinity/agent`)
- Canisters: see `/backend/canisters/` for `.did` interfaces

## Structure

- `/backend`: market data, quant, DFINITY connectors
- `/frontend`: React/Next.js dashboard, all UI components
- `/config`: tuning, accounts, expiry, feed/hedge params

---

For integration instructions and API reference, see `docs/integration-guides.md`.
