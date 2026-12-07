# Stellar App Directory

A live directory of apps built on Stellar and Soroban, with real on-chain numbers — so you can see what's actually being used, not just what's been announced.

## About

The Stellar App Directory answers one question: what is actually built on Stellar, and is anyone using it? It lists 14 real apps — Blend, Aquarius, DeFindex, Sushi, Templar, the built-in Stellar DEX and AMM, Huma, Curve, Soroswap, Phoenix, the Varial wallet (formerly Freighter), LOBSTR, and MoneyGram Ramps — each with value locked, 24h trading volume, and 7-day movement. A live bar across the top shows the current ledger, network DeFi TVL, DEX volume, and USDC holders, refreshing from Horizon and DefiLlama when the page opens. Per-app figures are a clearly dated Dec 5, 2026 snapshot from the same sources. The registry behind the directory is a Soroban contract, `app-directory-registry`: the admin registers apps by name with their Soroban contract address and category, and anyone can look an app up or list them all. The contract is in this repo as source code; it has not been deployed, so there is no contract address yet.

<img src="frontend/assets/logo.jpg" alt="Tidepool logo" width="200">

Built by Tidepool.

## What it does

14 real apps — Blend, Aquarius, DeFindex, Sushi, Templar, the built-in Stellar DEX and AMM, Huma, Curve, Soroswap, Phoenix, the Varial wallet (formerly Freighter), LOBSTR, and MoneyGram Ramps — each with value locked, 24h trading volume, and 7-day movement.

A live bar at the top shows the current ledger, network DeFi TVL, DEX volume, and USDC holders, refreshing from Horizon and DefiLlama when the page opens. Per-app figures are a clearly dated Dec 5, 2026 snapshot from the same sources. Search, category filters, and sorting all work, and every card links out to the app itself.

## Figures

Figures were pulled live at build time from DefiLlama and the Stellar Horizon API (Stellar chain TVL $185.1M; ledger #65,834,132; USDC: 2,620,709 holder accounts, $264.7M supply). Wallet/ramp figures (LOBSTR 1M+ users, MoneyGram 480,000+ locations / 170+ countries) are the companies' own published numbers and are labelled as such on the cards.

## Layout

- `frontend/` — the website: `index.html`, `css/style.css`, `js/main.js`, `assets/logo.jpg`, `assets/logo-white.png`
- `contracts/` — the Soroban AppRegistry contract (`app-directory-registry`, soroban-sdk 30.0.0)
- `.env.example` — public config template; copy it to `.env` and never commit the real one
- `README.md` — this file

## Deploy

The site is a static site — no build step, no server — and the files a host needs are all in `frontend/`:

- **GitHub Pages:** the branch picker only offers the repo root or `/docs`, so use the Static HTML workflow instead — Pages → Build and deployment → GitHub Actions → Static HTML — and set the workflow's upload path to `frontend/`. The site then lives at `https://silver257-web.github.io/app-directory/`.
- **Vercel:** import the repo at [vercel.com/new](https://vercel.com/new) and set the Root Directory to `frontend/`. No framework preset or build command needed.
- **Netlify:** set the Publish directory to `frontend/`, or drag the `frontend/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

## Run it locally

```bash
git clone https://github.com/silver257-web/app-directory.git
cd app-directory/frontend
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. The live stats bar refreshes from Horizon and DefiLlama, so it needs an internet connection.

## Contracts (Rust)

`contracts/` holds the AppRegistry contract (`app-directory-registry`), the on-chain registry behind this directory: the admin registers apps by name with their Soroban contract address and category (e.g. "DeFi", "Payments", "Wallet"), and anyone can look an app up or list them all in registration order. Admin-only functions are `register_app`, `update_app`, and `remove_app`; `get_app` and `list_apps` are open reads, and `app_count` reports how many apps are registered. It also emits events when an app is registered, updated, or removed.

Test it with:

```bash
cd contracts && cargo test
stellar contract build    # WASM build (wasm32v1-none)
```

The contract is included as source only and is NOT yet deployed — there is no contract address for it anywhere in this repo. The registry stores real contract addresses supplied at registration time; the registry itself has no address until it is deployed.

## Environment

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

`.env` is gitignored and never committed. `CONTRACT_ID` stays empty until the contract is deployed.

## Part of the Stellar Soroban set

- Soroban Playground
- Soroban Starter Studio
- Stellar App Directory (this repo)
- Stellar Payments Demo
- Heirloom
- Stub
- Stronghold
- Raincover
- Encore
- Mutual
