# Ribhay Singh · Portfolio

[Visit the portfolio](https://ribhaysingh.vercel.app/)

My work in data science and software engineering, including electricity demand forecasting, [e-commerce product analytics](https://github.com/Ribhay27/purchasepath-analytics), credit risk modeling, and hospital quality analysis. Each project has an expandable overview and a link to its source.

## Run locally

Open `index.html` directly in a browser. The page includes its fonts, styling, scripts, and illustrations. There is no build step.

For a local server, run this command from the repository root.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). Sunset opens every time. Use **Themes** to try Graphite, Folio, or Obsidian for the current visit. Reloading the page or returning through browser history restores Sunset.

[Open PurchasePath directly](http://localhost:8000/#purchasepath) to see the BigQuery and Tableau project.

## Checks

Run the built-in Node.js test runner from the repository root.

```sh
node --test tests/portfolio.test.cjs
```

The checks cover internal navigation, project links, and SVG references for desktop and mobile artwork. They also guard against duplicate IDs that can cause a gradient to disappear when switching themes.

For a visual check, switch through all four themes on a phone and a desktop, refresh to verify that Sunset returns, and open the project summaries using the keyboard. Check Graphite's pause control with motion enabled.
