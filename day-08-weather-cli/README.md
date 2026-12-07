# Day 8 — Weather CLI (Python)

Prints the current weather for a city you type, from the terminal — no
API key, no sign-up.

## Run

```bash
python weather.py                 # Dhaka (default)
python weather.py London
python weather.py "New York"
python weather.py Tokyo --fahrenheit
```

## What it shows

- Conditions (clear, rain, thunderstorm, …) from the WMO weather code
- Temperature and "feels like", in °C by default (`--fahrenheit` for °F)
- Humidity, wind speed, and the local time at that place

## How it works

1. Looks the city up with the Open-Meteo geocoding API, so "London"
   becomes a latitude/longitude.
2. Asks the Open-Meteo forecast API for the current conditions there.
3. Maps the WMO weather code (0 = clear sky, 95 = thunderstorm, …)
   to a plain-English description.

Both APIs are free and need no key. If the city is not found, or the
network is down, it prints a clear error instead of crashing.
