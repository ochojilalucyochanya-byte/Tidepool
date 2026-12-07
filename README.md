# Stellar App Directory

A live directory of apps built on Stellar and Soroban, with real on-chain stats so people can see what's actually being used.

## About

This repo is the Stellar App Directory website — a live directory of what's actually built and used on Stellar and Soroban: 14 real apps with value locked, trading volume and 7-day movement, plus a live bar of network stats (ledger, DeFi TVL, DEX volume, USDC holders).

<img src="assets/logo.jpg" alt="Tidepool logo" width="200">

Built by Tidepool.

## What it does

14 real apps — Blend, Aquarius, DeFindex, Sushi, Templar, the built-in Stellar DEX and AMM, Huma, Curve, Soroswap, Phoenix, the Varial wallet (formerly Freighter), LOBSTR, and MoneyGram Ramps — each with value locked, 24h trading volume, and 7-day movement.

A live bar at the top shows the current ledger, network DeFi TVL, DEX volume, and USDC holders, refreshing from Horizon and DefiLlama when the page opens. Per-app figures are a clearly dated Dec 5, 2026 snapshot from the same sources. Search, category filters, and sorting all work, and every card links out to the app itself.

## Figures

Figures were pulled live at build time from DefiLlama and the Stellar Horizon API (Stellar chain TVL $185.1M; ledger #65,834,132; USDC: 2,620,709 holder accounts, $264.7M supply). Wallet/ramp figures (LOBSTR 1M+ users, MoneyGram 480,000+ locations / 170+ countries) are the companies' own published numbers and are labelled as such on the cards.

## Deploy

This site is a single static file, so any static host works — no build step, no server.

### GitHub Pages (free)

1. On GitHub, open this repo → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then **Save**.
4. After a minute or two, the site is live at `https://silver257-web.github.io/app-directory/`.

### Vercel (free)

Import this repo at [vercel.com/new](https://vercel.com/new) — no framework preset or build command needed. Vercel gives it a live URL automatically.

### Netlify (free)

Drag the repo folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or import the repo — no build command needed.

## Run it locally

Open `index.html` in any modern browser, or serve it with:

```bash
git clone https://github.com/silver257-web/app-directory.git
cd app-directory
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. The live stats bar refreshes from Horizon and DefiLlama, so it needs an internet connection.

## Part of the Stellar Soroban Hub set

- Soroban Playground
- Soroban Starter Studio
- Stellar App Directory (this repo)
- Stellar Payments Demo

## Contracts (Rust)

`contracts/` holds the AppRegistry contract (`app-directory-registry`), the on-chain registry behind this directory: the admin registers apps by name with their Soroban contract address and category (e.g. "DeFi", "Payments", "Wallet"), and anyone can look an app up or list them all in registration order. Admin-only functions are `register_app`, `update_app`, and `remove_app`; `get_app` and `list_apps` are open reads, and `app_count` reports how many apps are registered. It also emits events when an app is registered, updated, or removed.

Test it with:

```bash
cd contracts && cargo test
```

The contract is included as source only and is NOT yet deployed — there is no contract address for it anywhere in this repo. The registry stores real contract addresses supplied at registration time; the registry itself has no address until it is deployed.

## Environment

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

`.env` is gitignored and never committed. `CONTRACT_ID` stays empty until the contract is deployed.
