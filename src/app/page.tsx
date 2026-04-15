"use client";

import { useState, useMemo } from "react";

type Category = "temperature" | "length" | "weight" | "volume";

interface UnitInfo {
  name: string;
  symbol: string;
}

const temperatureUnits: Record<string, UnitInfo> = {
  celsius: { name: "Celsius", symbol: "C" },
  fahrenheit: { name: "Fahrenheit", symbol: "F" },
  kelvin: { name: "Kelvin", symbol: "K" },
};

const lengthUnits: Record<string, UnitInfo> = {
  km: { name: "Kilometer", symbol: "km" },
  m: { name: "Meter", symbol: "m" },
  cm: { name: "Centimeter", symbol: "cm" },
  mm: { name: "Millimeter", symbol: "mm" },
  mi: { name: "Mile", symbol: "mi" },
  ft: { name: "Foot", symbol: "ft" },
  in: { name: "Inch", symbol: "in" },
  yd: { name: "Yard", symbol: "yd" },
};

const weightUnits: Record<string, UnitInfo> = {
  kg: { name: "Kilogram", symbol: "kg" },
  g: { name: "Gram", symbol: "g" },
  mg: { name: "Milligram", symbol: "mg" },
  lb: { name: "Pound", symbol: "lb" },
  oz: { name: "Ounce", symbol: "oz" },
  t: { name: "Metric Ton", symbol: "t" },
};

const volumeUnits: Record<string, UnitInfo> = {
  L: { name: "Liter", symbol: "L" },
  mL: { name: "Milliliter", symbol: "mL" },
  m3: { name: "Cubic Meter", symbol: "m3" },
  gal: { name: "Gallon (US)", symbol: "gal" },
  floz: { name: "Fluid Ounce (US)", symbol: "fl oz" },
  cup: { name: "Cup", symbol: "cup" },
};

// Conversion factors to base units
const lengthToMeter: Record<string, number> = {
  km: 1000,
  m: 1,
  cm: 0.01,
  mm: 0.001,
  mi: 1609.344,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144,
};

const weightToGram: Record<string, number> = {
  kg: 1000,
  g: 1,
  mg: 0.001,
  lb: 453.592,
  oz: 28.3495,
  t: 1000000,
};

const volumeToLiter: Record<string, number> = {
  L: 1,
  mL: 0.001,
  m3: 1000,
  gal: 3.78541,
  floz: 0.0295735,
  cup: 0.236588,
};

// Common conversions for each category
const commonConversions: Record<Category, Array<{ from: string; to: string; fromVal: number }>> = {
  temperature: [
    { from: "celsius", to: "fahrenheit", fromVal: 0 },
    { from: "celsius", to: "fahrenheit", fromVal: 100 },
    { from: "fahrenheit", to: "celsius", fromVal: 32 },
    { from: "fahrenheit", to: "celsius", fromVal: 98.6 },
    { from: "celsius", to: "kelvin", fromVal: 25 },
    { from: "kelvin", to: "celsius", fromVal: 273.15 },
  ],
  length: [
    { from: "km", to: "mi", fromVal: 1 },
    { from: "m", to: "ft", fromVal: 1 },
    { from: "cm", to: "in", fromVal: 1 },
    { from: "mi", to: "km", fromVal: 1 },
    { from: "ft", to: "m", fromVal: 1 },
    { from: "in", to: "cm", fromVal: 1 },
  ],
  weight: [
    { from: "kg", to: "lb", fromVal: 1 },
    { from: "lb", to: "kg", fromVal: 1 },
    { from: "g", to: "oz", fromVal: 100 },
    { from: "oz", to: "g", fromVal: 1 },
    { from: "kg", to: "g", fromVal: 1 },
    { from: "t", to: "kg", fromVal: 1 },
  ],
  volume: [
    { from: "L", to: "gal", fromVal: 1 },
    { from: "gal", to: "L", fromVal: 1 },
    { from: "mL", to: "floz", fromVal: 100 },
    { from: "floz", to: "mL", fromVal: 1 },
    { from: "L", to: "cup", fromVal: 1 },
    { from: "cup", to: "L", fromVal: 1 },
  ],
};

const faqData = [
  {
    question: "How do I convert Celsius to Fahrenheit?",
    answer: "To convert Celsius to Fahrenheit, multiply the Celsius temperature by 9/5 (or 1.8) and add 32. The formula is: F = (C x 9/5) + 32. For example, 25C = (25 x 1.8) + 32 = 77F.",
  },
  {
    question: "What is the difference between metric and imperial units?",
    answer: "Metric units (kilometers, meters, kilograms, liters) are based on the decimal system and used internationally. Imperial units (miles, feet, pounds, gallons) are primarily used in the United States and a few other countries. Our converter supports both systems.",
  },
  {
    question: "How accurate are the conversions?",
    answer: "Our unit converter uses precise conversion factors and provides results accurate to several decimal places. The conversions follow international standards for unit measurements.",
  },
  {
    question: "Can I convert between any units in a category?",
    answer: "Yes! Within each category (temperature, length, weight, volume), you can convert between any combination of units. Simply select your source unit and target unit from the dropdowns.",
  },
  {
    question: "Why is my conversion showing many decimal places?",
    answer: "Some conversions result in repeating or long decimal numbers. We display up to 6 decimal places for precision, but you can round the result as needed for practical use.",
  },
];

function convertTemperature(value: number, from: string, to: string): number {
  if (from === to) return value;

  // First convert to Celsius
  let celsius: number;
  if (from === "celsius") {
    celsius = value;
  } else if (from === "fahrenheit") {
    celsius = (value - 32) * (5 / 9);
  } else {
    // kelvin
    celsius = value - 273.15;
  }

  // Then convert from Celsius to target
  if (to === "celsius") {
    return celsius;
  } else if (to === "fahrenheit") {
    return celsius * (9 / 5) + 32;
  } else {
    // kelvin
    return celsius + 273.15;
  }
}

function convertLength(value: number, from: string, to: string): number {
  if (from === to) return value;
  const meters = value * lengthToMeter[from];
  return meters / lengthToMeter[to];
}

function convertWeight(value: number, from: string, to: string): number {
  if (from === to) return value;
  const grams = value * weightToGram[from];
  return grams / weightToGram[to];
}

function convertVolume(value: number, from: string, to: string): number {
  if (from === to) return value;
  const liters = value * volumeToLiter[from];
  return liters / volumeToLiter[to];
}

function convert(category: Category, value: number, from: string, to: string): number {
  switch (category) {
    case "temperature":
      return convertTemperature(value, from, to);
    case "length":
      return convertLength(value, from, to);
    case "weight":
      return convertWeight(value, from, to);
    case "volume":
      return convertVolume(value, from, to);
  }
}

function getUnits(category: Category): Record<string, UnitInfo> {
  switch (category) {
    case "temperature":
      return temperatureUnits;
    case "length":
      return lengthUnits;
    case "weight":
      return weightUnits;
    case "volume":
      return volumeUnits;
  }
}

function getDefaultUnits(category: Category): { from: string; to: string } {
  switch (category) {
    case "temperature":
      return { from: "celsius", to: "fahrenheit" };
    case "length":
      return { from: "km", to: "mi" };
    case "weight":
      return { from: "kg", to: "lb" };
    case "volume":
      return { from: "L", to: "gal" };
  }
}

function formatNumber(num: number): string {
  if (Number.isNaN(num) || !Number.isFinite(num)) return "---";
  // Round to 6 decimal places and remove trailing zeros
  const rounded = Math.round(num * 1000000) / 1000000;
  return rounded.toLocaleString("en-US", { maximumFractionDigits: 6 });
}

export default function Home() {
  const [category, setCategory] = useState<Category>("temperature");
  const [inputValue, setInputValue] = useState<string>("1");
  const [fromUnit, setFromUnit] = useState<string>("celsius");
  const [toUnit, setToUnit] = useState<string>("fahrenheit");

  const units = useMemo(() => getUnits(category), [category]);

  const result = useMemo(() => {
    const num = parseFloat(inputValue);
    if (isNaN(num)) return null;
    return convert(category, num, fromUnit, toUnit);
  }, [category, inputValue, fromUnit, toUnit]);

  const handleCategoryChange = (newCategory: Category) => {
    setCategory(newCategory);
    const defaults = getDefaultUnits(newCategory);
    setFromUnit(defaults.from);
    setToUnit(defaults.to);
    setInputValue("1");
  };

  const handleSwapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const categories: { key: Category; label: string }[] = [
    { key: "temperature", label: "Temperature" },
    { key: "length", label: "Length" },
    { key: "weight", label: "Weight" },
    { key: "volume", label: "Volume" },
  ];

  const currentCommonConversions = commonConversions[category];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Free Unit Converter
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Convert temperature, length, weight, and volume units instantly.
            Fast, accurate, and completely free.
          </p>
        </div>
      </section>

      {/* Converter Section */}
      <section className="py-12 px-4 -mt-8">
        <div className="max-w-2xl mx-auto">
          {/* Category Tabs */}
          <div className="bg-white rounded-t-xl shadow-lg">
            <div className="flex border-b border-gray-200">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => handleCategoryChange(cat.key)}
                  className={`flex-1 py-4 px-2 text-sm md:text-base font-medium transition-colors ${
                    category === cat.key
                      ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Converter Card */}
          <div className="bg-white rounded-b-xl shadow-lg p-6 md:p-8">
            {/* Input Section */}
            <div className="space-y-6">
              {/* From Unit */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From
                </label>
                <div className="flex gap-4">
                  <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Enter value"
                  />
                  <select
                    value={fromUnit}
                    onChange={(e) => setFromUnit(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white min-w-[140px]"
                  >
                    {Object.entries(units).map(([key, unit]) => (
                      <option key={key} value={key}>
                        {unit.name} ({unit.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Swap Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleSwapUnits}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                  aria-label="Swap units"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                    />
                  </svg>
                </button>
              </div>

              {/* To Unit */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To
                </label>
                <div className="flex gap-4">
                  <div className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-lg font-semibold text-blue-600">
                    {result !== null ? formatNumber(result) : "---"}
                  </div>
                  <select
                    value={toUnit}
                    onChange={(e) => setToUnit(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white min-w-[140px]"
                  >
                    {Object.entries(units).map(([key, unit]) => (
                      <option key={key} value={key}>
                        {unit.name} ({unit.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Result Display */}
              {result !== null && inputValue && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg text-center">
                  <p className="text-lg">
                    <span className="font-semibold">{inputValue}</span>{" "}
                    {units[fromUnit]?.name} ={" "}
                    <span className="font-bold text-blue-600">
                      {formatNumber(result)}
                    </span>{" "}
                    {units[toUnit]?.name}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Common Conversions Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Common {categories.find((c) => c.key === category)?.label} Conversions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentCommonConversions.map((conv, idx) => {
              const fromUnitInfo = units[conv.from];
              const toUnitInfo = units[conv.to];
              const convertedValue = convert(category, conv.fromVal, conv.from, conv.to);
              return (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <p className="text-gray-600 text-sm mb-1">
                    {fromUnitInfo?.name} to {toUnitInfo?.name}
                  </p>
                  <p className="font-semibold">
                    {conv.fromVal} {fromUnitInfo?.symbol} ={" "}
                    <span className="text-blue-600">
                      {formatNumber(convertedValue)} {toUnitInfo?.symbol}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">
            Why Use Our Unit Converter?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">100% Free</h3>
              <p className="text-gray-600">
                No registration, no fees. Convert unlimited units at no cost.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Results</h3>
              <p className="text-gray-600">
                Real-time conversion as you type. No waiting, no page reloads.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">All Units</h3>
              <p className="text-gray-600">
                Temperature, length, weight, and volume - all in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqData.map((faq, idx) => (
              <div key={idx} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400">
        <div className="max-w-4xl mx-auto text-center">
          <p className="mb-2">Unit Converter - Free Online Conversion Tool</p>
          <p className="text-sm">
            Convert temperature, length, weight, and volume units instantly.
          </p>
        </div>
      </footer>
    </main>
  );
}
