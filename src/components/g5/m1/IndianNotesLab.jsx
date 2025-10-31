import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card,CardContent } from "@/components/ui/card";

/* =========================================================
   Real Indian currency note image component
   ========================================================= */
function NoteSVG({ denom = 10, showFeatures = true, size = 320, variant = "original" }) {
  // Map denominations to available images
  const availableDenoms = [20, 50, 100, 200, 500];
  const actualDenom = availableDenoms.includes(denom) ? denom : 100;
  
  // For fake notes in games, use numbered variants (1-4), otherwise use original
  const imageVariant = showFeatures ? variant : Math.floor(Math.random() * 4) + 1;
  
  // Handle the typo in ₹100 folder where it's 'orignal.jpg' instead of 'original.jpg'
  let imagePath;
  if (imageVariant === "original" && actualDenom === 100) {
    imagePath = `/images/indian_notes/${actualDenom}/orignal.jpg`;
  } else {
    imagePath = `/images/indian_notes/${actualDenom}/${imageVariant}.jpg`;
  }

  // Calculate dimensions - make it wider (2.5:1 ratio instead of 2:1)
  const width = size;
  const height = size / 2.5;

  return (
    <div className="relative rounded-xl shadow-md overflow-hidden" style={{ width: width, height: height }}>
      <img
        src={imagePath}
        alt={`Indian ₹${actualDenom} currency note`}
        className="w-full h-full object-cover rounded-xl"
        onError={(e) => {
          // Fallback handling for different denominations
          if (actualDenom === 100) {
            if (imageVariant !== "orignal") {
              e.target.src = `/images/indian_notes/${actualDenom}/orignal.jpg`;
            }
          } else {
            if (imageVariant !== "original") {
              e.target.src = `/images/indian_notes/${actualDenom}/original.jpg`;
            }
          }
        }}
      />
      
      {/* Security feature overlays for educational purposes */}
      {showFeatures && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Watermark indicator */}
          
          
          {/* Security thread indicator */}
          
          
          {/* Microtext indicator */}
          
        </div>
      )}
    </div>
  );
}

/* =========================================================
   Helper components
   ========================================================= */
const SectionTitle = ({ children }) => (
  <h3 className="text-xl sm:text-2xl font-extrabold text-indigo-800">{children}</h3>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full border text-sm font-semibold shadow-sm">
    {children}
  </span>
);

/* =========================================================
   Mini-game: Spot the Fake
   - shows one real note + two fakes with missing/altered features
   ========================================================= */
function SpotFakeGame({ onSuccess }) {
  const denoms = [10, 20, 50, 100, 200, 500, 2000];
  const chosen = denoms[Math.floor(Math.random() * denoms.length)];

  // create three options: one real, two fakes
  const options = useMemo(() => {
    const real = { id: "real", denom: chosen, fake: false };
    const fake1 = { id: "fake1", denom: chosen, fake: true, missing: "security thread" };
    const fake2 = { id: "fake2", denom: chosen, fake: true, missing: "watermark" };
    // shuffle
    const arr = [real, fake1, fake2].sort(() => Math.random() - 0.5);
    return arr;
  }, [chosen]);

  const [picked, setPicked] = useState(null);
  const [message, setMessage] = useState("");

  const choose = (opt) => {
    setPicked(opt.id);
    if (!opt.fake) {
      setMessage("✅ Correct! You found the real note.");
      onSuccess && onSuccess(true);
    } else {
      setMessage("❌ That one is fake — check its security features!");
      onSuccess && onSuccess(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionTitle>🔍 Spot the Real Note</SectionTitle>
        <Badge>Tip: Look for watermark and security thread</Badge>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        {options.map((opt) => (
          <motion.div
            key={opt.id}
            whileHover={{ scale: 1.01 }}
            className={`p-8 rounded-2xl border ${picked === opt.id ? "border-indigo-500 bg-indigo-50" : "border-gray-200 bg-white"} shadow-lg`}
          >
            {/* if fake -> hide some features */}
            <div className="flex justify-center mb-6">
              <NoteSVG denom={opt.denom} showFeatures={!opt.fake} size={400} />
            </div>
            <div className="text-center">
              <button
                className="px-8 py-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors text-lg"
                onClick={() => choose(opt)}
                aria-label={`Choose ${opt.id}`}
              >
                Choose
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {message && <div className="mt-6 p-4 rounded-md bg-indigo-50 text-indigo-800 font-semibold text-center text-lg">{message}</div>}
    </div>
  );
}

/* =========================================================
   Mini-game: Denomination Match (click target)
   ========================================================= */
function DenominationMatch({ onSuccess }) {
  const denoms = [10, 20, 50, 100, 200, 500, 2000];
  const picked = denoms[Math.floor(Math.random() * denoms.length)];
  const options = useMemo(() => {
    const wrong = denoms
      .filter((d) => d !== picked)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const arr = [picked, ...wrong].sort(() => Math.random() - 0.5);
    return arr;
  }, [picked]);

  const [selected, setSelected] = useState(null);
  const [msg, setMsg] = useState("");

  const choose = (d) => {
    setSelected(d);
    if (d === picked) {
      setMsg("🎉 Correct! That's the right denomination.");
      onSuccess && onSuccess(true);
    } else {
      setMsg("😅 Not quite — try learning the note designs again.");
      onSuccess && onSuccess(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <SectionTitle>🧩 Match the Denomination</SectionTitle>
        <Badge>Which note shows ₹{picked}?</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {options.map((d) => (
          <motion.button
            key={d}
            onClick={() => choose(d)}
            whileHover={{ scale: 1.02 }}
            className={`p-4 rounded-2xl border ${selected === d ? "border-green-500 bg-green-50" : "border-gray-200 bg-white"} shadow-lg transition-all`}
          >
            <div className="flex justify-center">
              <NoteSVG denom={d} showFeatures={true} size={240} />
            </div>
          </motion.button>
        ))}
      </div>

      {msg && <div className="mt-4 p-3 rounded-md bg-green-50 text-green-800 font-semibold text-center">{msg}</div>}
    </div>
  );
}

/* =========================================================
   RBI mini-simulation: pick simple policy and see conceptual effects
   ========================================================= */
function RbiSimulator() {
  const [policy, setPolicy] = useState(null);
  const [result, setResult] = useState(null);

  const applyPolicy = (choice) => {
    setPolicy(choice);
    // simple conceptual mapping
    if (choice === "raise") {
      setResult({
        prices: "⬇️ (prices fall slowly)",
        savings: "⬆️ (savers earn more)",
        note: "Raising rates encourages saving and cools inflation."
      });
    } else if (choice === "cut") {
      setResult({
        prices: "⬆️ (prices may rise)",
        savings: "⬇️ (savers earn less)",
        note: "Cutting rates encourages spending and can boost the economy."
      });
    } else {
      setResult({
        prices: "➡️ (stable)",
        savings: "➡️ (stable)",
        note: "Holding steady keeps things stable but may not solve problems."
      });
    }
  };

  return (
    <div className="space-y-3">
      <SectionTitle>🏛️ Play as RBI Governor</SectionTitle>
      <div className="text-sm text-gray-600">Choose a simple policy for the economy:</div>

      <div className="flex gap-3 mt-3">
        <button onClick={() => applyPolicy("raise")} className="px-3 py-2 rounded-lg bg-indigo-600 text-white font-bold">Raise Interest Rate</button>
        <button onClick={() => applyPolicy("cut")} className="px-3 py-2 rounded-lg bg-emerald-600 text-white font-bold">Cut Interest Rate</button>
        <button onClick={() => applyPolicy("hold")} className="px-3 py-2 rounded-lg bg-gray-200 text-gray-800 font-bold">Hold / Keep Stable</button>
      </div>

      {result && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 p-3 rounded-lg bg-white border">
          <div className="font-bold">Simple Effects</div>
          <ul className="mt-2 list-inside">
            <li><strong>Prices:</strong> {result.prices}</li>
            <li><strong>Savings:</strong> {result.savings}</li>
          </ul>
          <div className="mt-2 text-sm text-gray-600">{result.note}</div>
        </motion.div>
      )}
    </div>
  );
}

/* =========================================================
   Exchange Rate Calculator (user-controlled for learning)
   ========================================================= */
function ExchangeCalculator() {
  const [rate, setRate] = useState(83.5); // INR per USD
  const [usd, setUsd] = useState(10);
  const inr = useMemo(() => (parseFloat(rate || 0) * parseFloat(usd || 0)).toFixed(2), [rate, usd]);

  return (
    <div className="space-y-3">
      <SectionTitle>🌏 Exchange Rate Explorer</SectionTitle>
      <div className="text-sm text-gray-600">Enter an exchange rate (₹ per $) and money in USD to see price in INR.</div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-sm font-semibold">Exchange Rate (₹ = $1)</label>
          <input type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-semibold">Amount (USD)</label>
          <input type="number" value={usd} onChange={(e) => setUsd(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div className="flex flex-col justify-end">
          <div className="text-sm font-bold">Result</div>
          <div className="text-xl font-extrabold mt-1">₹ {inr}</div>
        </div>
      </div>

      <div className="text-sm text-gray-500 mt-2">
        Try changing the exchange rate to see how imported item prices change — higher rate → imported goods cost more in INR.
      </div>
    </div>
  );
}

/* =========================================================
   Note Scanner: click different features to highlight them
   ========================================================= */
function NoteScanner({ denom = 100 }) {
  const features = [
    { key: "watermark", label: "Watermark", tip: "Look for a portrait watermark visible when held to light." },
    { key: "thread", label: "Security Thread", tip: "A thin strip runs through the note; it often shows colors or microtext." },
    { key: "microtext", label: "Microtext", tip: "Tiny printed text readable with a magnifier — 'RBI' or denomination." },
  ];

  const [active, setActive] = useState(null);

  return (
    <div className="space-y-4">
      <SectionTitle>🔎 Note Scanner</SectionTitle>
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Card className="p-4">
          <div className="flex flex-col items-center gap-3">
            <NoteSVG denom={denom} showFeatures={true} size={280} />
            <div className="text-sm text-gray-600 text-center">Click a feature to learn about it</div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="space-y-3">
            {features.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${active === f.key ? "bg-indigo-50 border-indigo-300" : "bg-white border-gray-200 hover:bg-gray-50"}`}
              >
                <div className="font-semibold">{f.label}</div>
                <div className="text-sm text-gray-600 mt-1">{f.tip}</div>
              </button>
            ))}

            {active && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 rounded-lg bg-indigo-50 border border-indigo-200">
                <div className="font-bold text-indigo-800">Explainer</div>
                <div className="mt-2 text-sm text-indigo-700">
                  {features.find((x) => x.key === active)?.tip}
                </div>
              </motion.div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* =========================================================
   Main Indian Notes Lab Component
   ========================================================= */
export default function IndianNotesLab() {
  const [fakeScore, setFakeScore] = useState(0);
  const [matchScore, setMatchScore] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-emerald-50 p-6">
      <header className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-indigo-900">🇮🇳 Indian Notes — Fin Lab</h1>
          <p className="text-gray-700 mt-1">Explore how Indian banknotes work, learn security features, and practice fun mini-games.</p>
        </div>

        <div className="flex gap-3 items-center">
          <div className="text-sm text-gray-600">Progress</div>
          <div className="text-sm font-bold px-3 py-1 rounded-full bg-white border">Spot-Fake: {fakeScore} • Match: {matchScore}</div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto mt-6 space-y-6">
        {/* Scanner + Spot Fake side-by-side */}
        <section className="grid lg:grid-cols-2 gap-6">
          <div>
            <NoteScanner denom={100} />
          </div>

          <div>
            <SpotFakeGame onSuccess={(ok) => setFakeScore((s) => s + (ok ? 1 : 0))} />
          </div>
        </section>

        {/* Denomination match */}
        <section>
          <DenominationMatch onSuccess={(ok) => setMatchScore((s) => s + (ok ? 1 : 0))} />
        </section>

        {/* RBI Simulator & Exchange */}
        {/* <section className="grid lg:grid-cols-2 gap-6">
          <div>
            <RbiSimulator />
          </div>
          <div>
            <ExchangeCalculator />
          </div>
        </section> */}

        {/* Summary + teaching note */}
        <section>
          <Card className="p-4">
            <h3 className="text-xl font-extrabold text-indigo-800">📝 Quick Teaching Notes</h3>
            <ul className="mt-3 list-disc list-inside text-gray-700 space-y-1">
              <li><strong>Watermark:</strong> A faint image made during paper-making — hard to fake.</li>
              <li><strong>Security thread:</strong> A thread embedded into the note—often metallic or color-changing.</li>
              <li><strong>Microtext & raised ink:</strong> Tiny text and textured ink help verify notes.</li>
              <li><strong>RBI role:</strong> The Reserve Bank issues currency, controls money supply, and manages policies to keep prices stable.</li>
              <li><strong>Exchange rates:</strong> If the rupee weakens, imported goods cost more (higher INR per USD).</li>
            </ul>
          </Card>
        </section>
      </main>
    </div>
  );
}
