// Day 7 — unit converter (web). All maths is in pure functions so it can
// be tested without a browser; the DOM wiring at the bottom is thin.

// Factors are "how many base units one of these is".
// Length base: metre. Weight base: kilogram.
const UNITS = {
  length: {
    label: "Length",
    base: "m",
    units: {
      mm: { label: "Millimetres (mm)", factor: 0.001 },
      cm: { label: "Centimetres (cm)", factor: 0.01 },
      m: { label: "Metres (m)", factor: 1 },
      km: { label: "Kilometres (km)", factor: 1000 },
      in: { label: "Inches (in)", factor: 0.0254 },
      ft: { label: "Feet (ft)", factor: 0.3048 },
      yd: { label: "Yards (yd)", factor: 0.9144 },
      mi: { label: "Miles (mi)", factor: 1609.344 },
    },
  },
  weight: {
    label: "Weight",
    base: "kg",
    units: {
      g: { label: "Grams (g)", factor: 0.001 },
      kg: { label: "Kilograms (kg)", factor: 1 },
      oz: { label: "Ounces (oz)", factor: 0.028349523125 },
      lb: { label: "Pounds (lb)", factor: 0.45359237 },
    },
  },
  temperature: {
    label: "Temperature",
    units: {
      C: { label: "Celsius (°C)" },
      F: { label: "Fahrenheit (°F)" },
      K: { label: "Kelvin (K)" },
    },
  },
};

function convertLinear(value, fromFactor, toFactor) {
  return (value * fromFactor) / toFactor;
}

function convertTemperature(value, from, to) {
  let celsius;
  if (from === "C") celsius = value;
  else if (from === "F") celsius = ((value - 32) * 5) / 9;
  else celsius = value - 273.15; // K
  if (to === "C") return celsius;
  if (to === "F") return (celsius * 9) / 5 + 32;
  return celsius + 273.15; // K
}

function convert(value, category, from, to) {
  if (category === "temperature") return convertTemperature(value, from, to);
  const units = UNITS[category].units;
  return convertLinear(value, units[from].factor, units[to].factor);
}

function formatResult(value) {
  // Trim floating-point noise: 6 significant digits is plenty for a converter.
  return Number(value.toPrecision(6)).toString();
}

// Export the pure functions for testing in Node; harmless in a browser.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { convert, convertTemperature, convertLinear, formatResult, UNITS };
}

// --- DOM wiring (skipped when there is no document, e.g. Node tests) ---
if (typeof document !== "undefined") {
  const amountInput = document.getElementById("amount");
  const fromSelect = document.getElementById("from-unit");
  const toSelect = document.getElementById("to-unit");
  const resultEl = document.getElementById("result");
  const tabs = document.querySelectorAll(".tab");
  let category = "length";

  function fillUnits() {
    const units = UNITS[category].units;
    [fromSelect, toSelect].forEach((select) => {
      select.innerHTML = "";
      Object.entries(units).forEach(([key, unit]) => {
        const option = document.createElement("option");
        option.value = key;
        option.textContent = unit.label;
        select.appendChild(option);
      });
    });
    // Sensible defaults: metres -> kilometres, kg -> lb, C -> F.
    const defaults = { length: ["m", "km"], weight: ["kg", "lb"], temperature: ["C", "F"] };
    fromSelect.value = defaults[category][0];
    toSelect.value = defaults[category][1];
  }

  function update() {
    const amount = Number(amountInput.value);
    if (amountInput.value === "" || Number.isNaN(amount)) {
      resultEl.textContent = "Enter an amount to convert.";
      return;
    }
    const out = convert(amount, category, fromSelect.value, toSelect.value);
    resultEl.textContent = `${amount} ${fromSelect.value} = ${formatResult(out)} ${toSelect.value}`;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      category = tab.dataset.category;
      fillUnits();
      update();
    });
  });

  document.getElementById("swap").addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    update();
  });

  [amountInput, fromSelect, toSelect].forEach((el) => {
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  });

  fillUnits();
  update();
}
