"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

// ---------- Game Data
const BUSINESSES = [
  {
    id: "lemonade",
    displayName: "Lemonade Stand",
    emoji: "🍋",
    supplierCost: 3,
    basePrice: 7,
    idealPrice: 6,
    startingStock: 0,
    baseDailyDemand: 30,
    color: "from-yellow-300 to-amber-200",
  },
  {
    id: "snack",
    displayName: "Snack Shop",
    emoji: "🍪",
    supplierCost: 10,
    basePrice: 20,
    idealPrice: 18,
    startingStock: 0,
    baseDailyDemand: 12,
    color: "from-orange-300 to-rose-200",
  },
  {
    id: "craft",
    displayName: "Craft Store",
    emoji: "🎨",
    supplierCost: 15,
    basePrice: 35,
    idealPrice: 30,
    startingStock: 0,
    baseDailyDemand: 8,
    color: "from-indigo-300 to-cyan-200",
  },
];

const MARKETING_OPTIONS = [
  { id: "none", label: "No Marketing", modifier: 1.0, cost: 0, emoji: "🚫" },
  { id: "poster", label: "Poster ₹10", modifier: 1.2, cost: 10, emoji: "📃" },
  { id: "discount", label: "Discount Day", modifier: 1.5, cost: 0, emoji: "🏷️" },
  { id: "flyers", label: "Flyers ₹20", modifier: 1.3, cost: 20, emoji: "📣" },
  { id: "social", label: "Social Media ₹50", modifier: 1.5, cost: 50, emoji: "📱" },
  { id: "tv", label: "TV Ad ₹100", modifier: 2.0, cost: 100, emoji: "📺" },
];

// ---------- Component
export default function StartupTycoonJr() {
  const initialCapital = 1000;

  // State (keep hook order stable)
  const [day, setDay] = useState(1);
  const [capital, setCapital] = useState(initialCapital);

  const [selectedBusiness, setSelectedBusiness] = useState(null);

  const [stock, setStock] = useState(0);
  const [buyQuantity, setBuyQuantity] = useState(0);
  const [price, setPrice] = useState(0);

  const [marketing, setMarketing] = useState(MARKETING_OPTIONS[0]);

  const [salesHistory, setSalesHistory] = useState([]);
  const [salesReport, setSalesReport] = useState(null);
  const [tips, setTips] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [eventMessage, setEventMessage] = useState("");

  // Track current supplier cost as state (so events can change it without mutating constants)
  const [supplierCost, setSupplierCost] = useState(0);

  // Init stock, price, supplierCost when business changes
  useEffect(() => {
    if (selectedBusiness) {
      setStock(selectedBusiness.startingStock);
      setPrice(selectedBusiness.basePrice);
      setBuyQuantity(0);
      setSupplierCost(selectedBusiness.supplierCost);
    }
  }, [selectedBusiness]);

  // Charts (safe to compute even if no data yet)
  const charts = useMemo(() => {
    if (!selectedBusiness || salesHistory.length === 0) return null;
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-5xl mb-6">
        <BarChartCard
          title="Units Sold"
          dataKey="sold"
          data={salesHistory}
          color="#8884d8"
        />
        <LineChartCard
          title="Revenue ₹"
          dataKey="revenue"
          data={salesHistory}
          color="#82ca9d"
        />
        <LineChartCard
          title="Gross Profit ₹"
          dataKey="grossProfit"
          data={salesHistory}
          color="#ffc658"
        />
      </div>
    );
  }, [salesHistory, selectedBusiness]);

  // Random daily event (may change demand or supplier cost)
  const generateRandomEvent = () => {
    if (!selectedBusiness) return 1.0;
    const rand = Math.random();
    let modifier = 1.0;
    let message = "";

    if (rand < 0.25 && selectedBusiness.id === "lemonade") {
      modifier = 0.6;
      message = "🌧️ Rainy day! Lemonade sales dropped.";
    } else if (rand < 0.4) {
      modifier = 1.8;
      message = "🎉 School festival! More customers today!";
    } else if (rand < 0.5) {
      // Supplier price increase (don’t mutate selectedBusiness)
      setSupplierCost((prev) => Math.round(prev * 1.2));
      message = "📈 Supplier price increased today!";
    }

    setEventMessage(message);
    return modifier;
  };

  // Buy stock
  const buyStock = () => {
    if (!selectedBusiness) return;
    const cost = buyQuantity * supplierCost;
    if (cost > capital) {
      alert("Not enough capital!");
      return;
    }
    setCapital((prev) => prev - cost);
    setStock((prev) => prev + buyQuantity);
    setBuyQuantity(0);
  };

  // Open shop (one day)
  const openShop = () => {
    if (!selectedBusiness || stock === 0) {
      alert("You must buy stock before opening the shop!");
      return;
    }
    if (marketing.cost > capital) {
      alert("Not enough capital for selected marketing!");
      return;
    }

    const marketingModifier = marketing.modifier;
    const eventModifier = generateRandomEvent();

    // Price-demand curve
    const priceDiff = price - selectedBusiness.idealPrice;
    const k = 0.35;
    const demandFactor =
      price > selectedBusiness.idealPrice
        ? Math.exp(-k * priceDiff)
        : 1 + Math.min(0.1, (selectedBusiness.idealPrice - price) * 0.02);

    const expected = Math.round(
      selectedBusiness.baseDailyDemand *
        demandFactor *
        marketingModifier *
        eventModifier
    );
    const actualSales = Math.min(expected, stock);

    const revenue = actualSales * price;
    const cogs = actualSales * supplierCost;

    // Gross Profit (EXCLUDES marketing by design)
    const grossProfit = revenue - cogs;

    // Apply net change to capital: profit minus marketing spend
    const netChange = grossProfit - marketing.cost;
    setCapital((prev) => prev + netChange);

    // Build report (also show net profit for clarity)
    const report = {
      day,
      sold: actualSales,
      revenue,
      cogs,
      grossProfit,
      marketingCost: marketing.cost,
      netProfit: grossProfit - marketing.cost,
      remainingStock: stock - actualSales,
      expected,
      marketing: marketing.label,
    };

    const newTips = [];
    if (price > selectedBusiness.idealPrice && actualSales < expected * 0.7) {
      newTips.push(
        `💡 Try lowering price closer to ₹${selectedBusiness.idealPrice} to sell more.`
      );
    }
    if (stock - actualSales < selectedBusiness.baseDailyDemand * 0.5) {
      newTips.push("💡 Consider buying more stock early to avoid missed sales.");
    }
    if (report.netProfit < 0) {
      newTips.push(
        "💡 Net profit is negative! Review supplier costs, pricing, or marketing spend."
      );
    }

    setSalesReport(report);
    setSalesHistory((prev) => [...prev, report]);
    setStock((prev) => prev - actualSales);
    setTips(newTips);
    setAlerts(eventMessage ? [eventMessage] : []);
  };

  const nextDay = () => {
    setDay((d) => d + 1);
    setSalesReport(null);
    setMarketing(MARKETING_OPTIONS[0]);
    setEventMessage("");
  };

  // ---------- Business Selection (Card Grid)
  if (!selectedBusiness) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 flex flex-col items-center py-10 font-sans">
        <h1 className="text-4xl md:text-5xl font-extrabold text-orange-700 mb-4 text-center">
          🚀 Startup Tycoon Jr.
        </h1>
        <p className="text-orange-700/70 mb-8 text-center max-w-xl">
          Pick a business card to begin your adventure. Buy stock, set prices, and
          learn how profit works—kid style! ✨
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl px-6">
          {BUSINESSES.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBusiness(b)}
              className={`group relative rounded-2xl p-5 text-left bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-orange-300`}
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${b.color} opacity-60 blur-2xl -z-10`}
              />
              <div className="flex items-center gap-3 mb-3">
                <div className="text-4xl drop-shadow-sm">{b.emoji}</div>
                <div>
                  <h3 className="text-xl font-extrabold text-orange-700">
                    {b.displayName}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Tap to start this business!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <InfoPill label="Supplier Cost" value={`₹${b.supplierCost}`} />
                <InfoPill label="Ideal Price" value={`₹${b.idealPrice}`} />
                <InfoPill label="Daily Demand" value={`${b.baseDailyDemand} ppl`} />
                <InfoPill label="Start Stock" value={`${b.startingStock}`} />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Best for:&nbsp;
                  <b className="text-orange-700">
                    {b.id === "lemonade"
                      ? "Hot days"
                      : b.id === "snack"
                      ? "Hungry crowds"
                      : "Art lovers"}
                  </b>
                </span>
                <span className="text-2xl group-hover:animate-bounce">👉</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ---------- Main UI
  const profitValue = capital - initialCapital;
  const profitColor =
    profitValue > 0 ? "text-green-700" : profitValue < 0 ? "text-red-700" : "text-gray-700";
  const profitWord = profitValue >= 0 ? "Profit" : "Loss";

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 flex flex-col items-center font-sans">
      <h1 className="text-3xl md:text-4xl font-extrabold text-orange-700 mb-4 text-center">
        🚀 Startup Tycoon Jr.
      </h1>

      <div className="bg-white p-4 rounded-2xl shadow-lg w-full max-w-5xl mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{selectedBusiness.emoji}</span>
          <p className="font-bold text-orange-700">{selectedBusiness.displayName}</p>
        </div>
        <div className="flex items-center gap-4">
          <p>💰 Capital: <b>₹{capital}</b></p>
          <p>📅 Day <b>{day}</b>/7</p>
        </div>
      </div>

      {/* Charts */}
      {charts}

      {/* Panels */}
      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-5xl mb-6">
        <StockPanel
          stock={stock}
          buyQuantity={buyQuantity}
          setBuyQuantity={setBuyQuantity}
          supplierCost={supplierCost}
          buyStock={buyStock}
        />
        <PricePanel price={price} setPrice={setPrice} selectedBusiness={selectedBusiness} />
        <MarketingPanel marketing={marketing} setMarketing={setMarketing} capital={capital} />
      </div>

      {/* Alerts / Events */}
      {alerts.length > 0 && (
        <div className="bg-red-200 p-3 rounded-xl mb-4 w-full max-w-5xl text-center">
          {alerts.map((a, i) => (
            <p key={i} className="text-red-700 font-bold">{a}</p>
          ))}
        </div>
      )}

      {/* Open Shop */}
      {!salesReport && (
        <button
          onClick={openShop}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-extrabold mb-6 mt-2 shadow-md"
        >
          Open Shop for Day {day} 🏪
        </button>
      )}

      {/* Sales Report + Next Day */}
      {salesReport && (
        <div className="w-full max-w-5xl mb-6 flex flex-col gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-lg">
            <h2 className="text-xl font-extrabold mb-2">📈 Day {day} Report</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-1 text-sm">
              <p>Marketing Used: {salesReport.marketing} (₹{salesReport.marketingCost})</p>
              <p>Expected Sales: {salesReport.expected}</p>
              <p>Items Sold: {salesReport.sold}</p>
              <p>Revenue: ₹{salesReport.revenue}</p>
              <p>COGS: ₹{salesReport.cogs}</p>
              <p>Gross Profit (before marketing): ₹{salesReport.grossProfit}</p>
              <p className="font-semibold">
                Net Profit (after marketing): ₹{salesReport.netProfit}
              </p>
              <p>Remaining Stock: {salesReport.remainingStock}</p>
            </div>

            {tips.length > 0 && (
              <div className="bg-yellow-100 p-2 rounded-xl mt-3">
                {tips.map((tip, i) => (
                  <p key={i}>{tip}</p>
                ))}
              </div>
            )}
          </div>

          {day < 7 ? (
            <button
              onClick={nextDay}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-2xl font-extrabold mt-2 shadow-md"
            >
              Next Day ➡️
            </button>
          ) : (
            <div className="text-center mt-2 bg-white p-4 rounded-2xl shadow-lg">
              <p className="font-extrabold text-lg text-indigo-700">
                🎉 Week Complete! Final Capital: ₹{capital}
              </p>
              <p className={`text-lg font-bold mt-2 ${profitColor}`}>
                Total Invested: ₹{initialCapital} | {profitWord}: ₹{Math.abs(profitValue)}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- Small UI helpers
function InfoPill({ label, value }) {
  return (
    <div className="bg-white/70 border border-orange-200 rounded-xl px-3 py-2">
      <div className="text-[10px] uppercase tracking-wide text-gray-500">{label}</div>
      <div className="text-sm font-bold text-orange-700">{value}</div>
    </div>
  );
}

// ---------- Panels
function StockPanel({ stock, buyQuantity, setBuyQuantity, supplierCost, buyStock }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg flex-1 border-2 border-orange-100">
      <h2 className="text-xl font-extrabold mb-2">🧺 Buy Stock</h2>
      <p>Current Stock: <b>{stock}</b></p>
      <p>Supplier Cost: <b>₹{supplierCost}</b></p>
      <input
        type="number"
        min="0"
        value={buyQuantity}
        onChange={(e) => setBuyQuantity(Number(e.target.value))}
        className="border rounded-xl p-2 w-full mb-2 focus:outline-none focus:ring-2 focus:ring-orange-300"
      />
      <p>Total Cost: <b>₹{buyQuantity * supplierCost}</b></p>
      <button
        onClick={buyStock}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl font-extrabold w-full mt-2"
      >
        Buy Stock ✅
      </button>
    </div>
  );
}

function PricePanel({ price, setPrice, selectedBusiness }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg flex-1 border-2 border-orange-100">
      <h2 className="text-xl font-extrabold mb-2">💲 Set Price</h2>
      <input
        type="range"
        min={Math.max(1, selectedBusiness.idealPrice - 5)}
        max={selectedBusiness.idealPrice + 10}
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        className="w-full mb-2 accent-orange-500"
      />
      <p>Price per unit: <b>₹{price}</b></p>
      <p className="text-xs text-gray-500">
        (Ideal: ₹{selectedBusiness.idealPrice} — Higher price may reduce demand)
      </p>
    </div>
  );
}

function MarketingPanel({ marketing, setMarketing, capital }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg flex-1 border-2 border-orange-100">
      <h2 className="text-xl font-extrabold mb-2">📣 Marketing</h2>
      <div className="grid grid-cols-2 gap-2">
        {MARKETING_OPTIONS.map((option) => {
          const active = marketing.id === option.id;
          const disabled = option.cost > capital;
          return (
            <button
              key={option.id}
              onClick={() => setMarketing(option)}
              disabled={disabled}
              className={`px-3 py-2 rounded-xl font-bold border transition-all
                ${active ? "bg-green-500 text-white border-green-600" : "bg-gray-100 text-gray-700 border-gray-200"}
                ${disabled ? "opacity-50 cursor-not-allowed" : "hover:shadow"}
              `}
              title={disabled ? "Not enough capital" : "Select"}
            >
              <span className="mr-1">{option.emoji}</span>
              {option.label}
            </button>
          );
        })}
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Gross profit chart excludes marketing. Marketing cost is subtracted from capital after each day.
      </p>
    </div>
  );
}

// ---------- Chart Cards
function LineChartCard({ title, dataKey, data, color }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg">
      <h3 className="text-lg font-extrabold mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function BarChartCard({ title, dataKey, data, color }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg">
      <h3 className="text-lg font-extrabold mb-2">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey={dataKey} fill={color} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
