#!/usr/bin/env python3
"""Day 8 — Weather CLI.

Prints the current weather for a city, using the free Open-Meteo APIs
(no API key, no sign-up).

Usage:
    python weather.py                # weather in Dhaka (default)
    python weather.py London
    python weather.py "New York"
    python weather.py Tokyo --fahrenheit
"""
import argparse
import json
import sys
import urllib.error
import urllib.parse
import urllib.request

GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

# WMO weather codes: https://open-meteo.com/en/docs#weathervariables
WEATHER_CODES = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail",
}


def fetch_json(url):
    request = urllib.request.Request(url, headers={"User-Agent": "30-day-projects/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            return json.load(response)
    except urllib.error.HTTPError as exc:
        raise SystemExit(f"Error: weather service returned HTTP {exc.code}") from exc
    except urllib.error.URLError as exc:
        raise SystemExit(f"Error: could not reach the weather service ({exc.reason})") from exc


def find_place(city):
    params = urllib.parse.urlencode({"name": city, "count": 1, "language": "en", "format": "json"})
    data = fetch_json(f"{GEOCODING_URL}?{params}")
    results = data.get("results") or []
    if not results:
        raise SystemExit(f"Error: no place found for '{city}' — check the spelling.")
    place = results[0]
    return place


def current_weather(place):
    params = urllib.parse.urlencode({
        "latitude": place["latitude"],
        "longitude": place["longitude"],
        "current": "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
        "timezone": "auto",
    })
    data = fetch_json(f"{FORECAST_URL}?{params}")
    return data["current"]


def describe(code):
    return WEATHER_CODES.get(code, f"Unknown conditions (code {code})")


def main(argv=None):
    parser = argparse.ArgumentParser(description="Show the current weather for a city.")
    parser.add_argument("city", nargs="?", default="Dhaka",
                        help="city name (default: Dhaka)")
    parser.add_argument("--fahrenheit", "-f", action="store_true",
                        help="show temperatures in Fahrenheit instead of Celsius")
    args = parser.parse_args(argv)

    place = find_place(args.city)
    current = current_weather(place)

    temp = current["temperature_2m"]
    feels = current["apparent_temperature"]
    unit = "°C"
    if args.fahrenheit:
        temp = temp * 9 / 5 + 32
        feels = feels * 9 / 5 + 32
        unit = "°F"

    label = place["name"]
    if place.get("country"):
        label += f", {place['country']}"

    print(f"Weather in {label}")
    print(f"  {describe(current['weather_code'])}")
    print(f"  Temperature: {temp:.1f}{unit} (feels like {feels:.1f}{unit})")
    print(f"  Humidity:    {current['relative_humidity_2m']}%")
    print(f"  Wind:        {current['wind_speed_10m']} km/h")
    print(f"  Local time:  {current['time']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
