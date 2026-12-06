# Day 7 — Unit converter (web)

Convert length, weight and temperature in the browser — no server, no
sign-up, everything runs locally.

## What it converts

- **Length:** mm, cm, m, km, in, ft, yd, mi
- **Weight:** g, kg, oz, lb
- **Temperature:** °C, °F, K

## Run

Open `index.html` in a browser. Pick a category, type an amount, choose
the units — the result updates as you type. The ⇄ button swaps the units.

## How it works

- Length and weight convert through a base unit (metres / kilograms) using
  exact factors — e.g. 1 mile = 1609.344 m, 1 lb = 0.45359237 kg.
- Temperature converts through Celsius, so °F and K never go through each
  other directly.
- Results are trimmed to 6 significant digits to hide floating-point noise
  (e.g. 1 km = 1000 m, not 1000.0000000001 m).

The conversion maths lives in pure functions (`convert`, `convertLinear`,
`convertTemperature`) in `script.js`, exported for Node so they can be
tested without a browser.
