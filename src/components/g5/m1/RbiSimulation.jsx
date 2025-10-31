"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function FinLabEconomy() {
  // States
  const [moneySupply, setMoneySupply] = useState(1000);
  const [interestRate, setInterestRate] = useState(5);
  const [exchangeRate, setExchangeRate] = useState(75);
  const [inflation, setInflation] = useState(2);
  const [economicHealth, setEconomicHealth] = useState(70);
  const [importPrices, setImportPrices] = useState({ toy: 500, gadget: 800 });
  const [taxRate, setTaxRate] = useState(10);
  const [subsidyRate, setSubsidyRate] = useState(5);
  const [citizenSpending, setCitizenSpending] = useState(500);
  const [alerts, setAlerts] = useState([]);

  // Update economy on state change
  useEffect(() => {
    const importFactor = (importPrices.toy + importPrices.gadget) / 1300;

    const newInflation = Math.min(
      50,
      (moneySupply / 1000) * (10 / interestRate) + importFactor * 10
    );

    const newHealth =
      100 - newInflation + interestRate + subsidyRate - taxRate - importFactor * 10;

    const newSpending =
      500 + interestRate * 10 - newInflation * 5 - importFactor * 50;

    setInflation(Math.round(newInflation)); // round cleanly
    setEconomicHealth(Math.max(0, Math.min(100, Math.round(newHealth)))); // clamp + round
    setCitizenSpending(Math.max(100, Math.round(newSpending))); // no decimals

    const newAlerts = [];
    if (newInflation > 15) newAlerts.push("🔥 Prices are rising fast! Inflation is high!");
    if (newHealth < 50) newAlerts.push("🚨 The economy is feeling sick!");
    if (newAlerts.length === 0) newAlerts.push("🎉 Great job! Economy is healthy & happy!");
    setAlerts(newAlerts);
  }, [moneySupply, interestRate, importPrices, taxRate, subsidyRate]);

  // Handlers
  const handlePrintMoney = () => setMoneySupply(moneySupply + 500);
  const handleInterestUp = () => setInterestRate(interestRate + 1);
  const handleInterestDown = () => setInterestRate(Math.max(1, interestRate - 1));
  const handleExchangeRate = (e) => {
    const value = Number(e.target.value);
    setExchangeRate(value);
    setImportPrices({
      toy: Math.round(500 * (value / 75)),
      gadget: Math.round(800 * (value / 75)),
    });
  };
  const handleTaxUp = () => setTaxRate(Math.min(50, taxRate + 1));
  const handleTaxDown = () => setTaxRate(Math.max(0, taxRate - 1));
  const handleSubsidyUp = () => setSubsidyRate(Math.min(50, subsidyRate + 1));
  const handleSubsidyDown = () => setSubsidyRate(Math.max(0, subsidyRate - 1));

  return (
    <div className="p-6 min-h-screen bg-gradient-to-b from-rose-50 via-sky-50 to-emerald-50 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-indigo-600 mb-6 text-center drop-shadow-md">
        🪙 RBI & Economy Playground 🎠
      </h1>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 max-w-6xl w-full">
        {/* RBI Controls */}
        <motion.div
          className="bg-white p-5 rounded-3xl shadow-lg flex flex-col gap-3 border-2 border-yellow-200"
          whileHover={{ scale: 1.05 }}
        >
          <h2 className="text-xl font-bold">🏦 RBI Superpowers</h2>
          <p className="text-lg">💰 Money Supply: <b>₹{moneySupply}</b></p>
          <div className="flex gap-2 flex-wrap">
            <button
              className="bg-green-300 hover:bg-green-400 text-white px-4 py-2 rounded-2xl font-bold"
              onClick={handlePrintMoney}
            >
              💵 Print Money
            </button>
            <button
              className="bg-blue-300 hover:bg-blue-400 text-white px-4 py-2 rounded-2xl font-bold"
              onClick={handleInterestUp}
            >
              📈 Raise Interest
            </button>
            <button
              className="bg-red-300 hover:bg-red-400 text-white px-4 py-2 rounded-2xl font-bold"
              onClick={handleInterestDown}
            >
              📉 Lower Interest
            </button>
          </div>
          <p>🏦 Interest Rate: <b>{interestRate}%</b></p>
        </motion.div>

        {/* Exchange Rate */}
        <motion.div
          className="bg-white p-5 rounded-3xl shadow-lg flex flex-col gap-3 border-2 border-blue-200"
          whileHover={{ scale: 1.05 }}
        >
          <h2 className="text-xl font-bold">💱 Exchange & Imports</h2>
          <p>🌍 Rate: ₹{exchangeRate}/USD</p>
          <input
            type="range"
            min="60"
            max="90"
            value={exchangeRate}
            onChange={handleExchangeRate}
            className="w-full accent-blue-400"
          />
          <p>🧸 Toy: ₹{importPrices.toy}</p>
          <p>📱 Gadget: ₹{importPrices.gadget}</p>
        </motion.div>

        {/* Government Policies */}
        <motion.div
          className="bg-white p-5 rounded-3xl shadow-lg flex flex-col gap-3 border-2 border-pink-200"
          whileHover={{ scale: 1.05 }}
        >
          <h2 className="text-xl font-bold">📜 Gov. Policies</h2>
          <p>💰 Tax: {taxRate}%</p>
          <div className="flex gap-2">
            <button
              className="bg-red-300 hover:bg-red-400 text-white px-3 py-1 rounded-xl font-bold"
              onClick={handleTaxUp}
            >
              ➕ Tax
            </button>
            <button
              className="bg-green-300 hover:bg-green-400 text-white px-3 py-1 rounded-xl font-bold"
              onClick={handleTaxDown}
            >
              ➖ Tax
            </button>
          </div>
          <p>🎁 Subsidy: {subsidyRate}%</p>
          <div className="flex gap-2">
            <button
              className="bg-green-300 hover:bg-green-400 text-white px-3 py-1 rounded-xl font-bold"
              onClick={handleSubsidyUp}
            >
              ➕ Subsidy
            </button>
            <button
              className="bg-red-300 hover:bg-red-400 text-white px-3 py-1 rounded-xl font-bold"
              onClick={handleSubsidyDown}
            >
              ➖ Subsidy
            </button>
          </div>
        </motion.div>
      </div>

      {/* Economy Overview */}
      <motion.div
        className="bg-white p-6 rounded-3xl shadow-xl max-w-6xl w-full mb-6 border-2 border-purple-200"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-2xl font-bold mb-3">📊 Economy Health Check</h2>

        <p>🔥 Inflation: {inflation}%</p>
        <div className="bg-red-100 h-6 rounded-xl mb-3 overflow-hidden">
          <motion.div
            className="h-6 bg-red-400 rounded-xl"
            animate={{ width: `${inflation * 2}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <p>💖 Economic Health: {economicHealth}%</p>
        <div className="bg-yellow-100 h-6 rounded-xl mb-3 overflow-hidden">
          <motion.div
            className="h-6 bg-green-400 rounded-xl"
            animate={{ width: `${economicHealth}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <p>🛍️ Citizen Spending: ₹{citizenSpending}</p>
        <div className="bg-blue-100 h-6 rounded-xl mb-3 overflow-hidden">
          <motion.div
            className="h-6 bg-blue-400 rounded-xl"
            animate={{ width: `${Math.min(citizenSpending / 10, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      {/* Alerts */}
      <div className="bg-white p-5 rounded-2xl shadow-md max-w-3xl text-center border-2 border-green-200">
        {alerts.map((alert, idx) => (
          <motion.p
            key={idx}
            className={
              alert.includes("🎉")
                ? "text-green-600 font-bold text-lg"
                : "text-red-600 font-bold text-lg"
            }
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {alert}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
