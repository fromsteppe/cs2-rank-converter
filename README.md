# CS2 Rank Converter

Convert a CS2 Premier rating to FACEIT Elo and back, see roughly where that puts you in the player base, and get a few concrete things to work on at your level.

- Premier rating ⇄ FACEIT Elo, updating live as you type, drag the slider or pick a preset
- Premier colour tier (Grey → Gold) and FACEIT level (1–10)
- Approximate percentile with a distribution bar weighted by how many players sit in each tier
- Tips specific to each Premier tier

## How the conversion works

There is no official formula. Valve and FACEIT use different matchmaking systems, different player pools and different rating scales, so any conversion is an estimate.

This project uses a **piecewise linear curve** of anchor points (Premier rating → FACEIT Elo) calibrated from community comparisons of players who are active on both platforms. Between anchor points the value is interpolated linearly, and the same curve is inverted for FACEIT → Premier, so a round trip returns the value you started with (within rounding).

| Premier | FACEIT Elo | FACEIT level |
| ------: | ---------: | -----------: |
|       0 |        100 |            1 |
|   5,000 |        500 |            1 |
|  10,000 |        800 |            3 |
|  15,000 |      1,100 |            5 |
|  20,000 |      1,500 |            7 |
|  25,000 |      2,000 |            9 |
|  30,000 |      2,500 |           10 |
|  35,000 |      3,100 |           10 |

Inputs are clamped to 0–40,000 Premier and 100–3,500 Elo.

### Percentile

The percentile comes from a second curve: Premier rating → share of active Premier players below that rating. It is a rough approximation of the public leaderboard and rank distribution data the community tracks, not live data. FACEIT inputs are converted to Premier first, so both modes use the same distribution.

### Tuning the numbers

Everything lives in [`src/data/rankMapping.ts`](src/data/rankMapping.ts): tier thresholds, FACEIT level boundaries, both curves and the tips. Curves must have strictly increasing x values and non-decreasing y values; `npm test` checks this. If you have better data, open a pull request with the source.

## Tech stack

- [Vite](https://vite.dev) and TypeScript, no UI framework
- Plain CSS
- Tests use the built-in `node:test` runner (Node 22.18+)

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # conversion logic tests
npm run build     # typecheck + production build into dist/
```

## Deploying to GitHub Pages

The repository includes a workflow at `.github/workflows/deploy.yml`. Push to `main`, then in **Settings → Pages** set the source to **GitHub Actions**. The site is published at `https://<user>.github.io/<repo>/`.

## License

[MIT](LICENSE)
