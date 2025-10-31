import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card,CardContent } from "@/components/ui/card";

/* =========================================================
   Small SVG note mockup generator (stylized; NOT real notes)
   ========================================================= */
function NoteSVG({ denom = 10, showFeatures = true, size = 320 }) {
  const colors = {
    10: ["#FDE68A", "#FCD34D"],
    20: ["#BFDBFE", "#60A5FA"],
    50: ["#FECACA", "#F87171"],
    100: ["#DCFCE7", "#34D399"],
    200: ["#E9D5FF", "#A78BFA"],
    500: ["#FDE68A", "#F59E0B"],
    2000: ["#FBCFE8", "#FB7185"],
  };
  const [c1, c2] = colors[denom] || ["#fff", "#eee"];

  return (
    <svg
      width={size}
      height={size / 2}
      viewBox="0 0 800 400"
      className="rounded-xl shadow-md"
    >
      <defs>
        <linearGradient id={`g-${denom}`} x1="0" x2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>

      {/* main rectangle */}
      <rect x="12" y="12" rx="20" ry="20" width="776" height="376" fill={`url(#g-${denom})`} stroke="#000" strokeOpacity="0.06" />

      {/* portrait circle */}
      <circle cx="140" cy="200" r="80" fill="#ffffffaa" />
      <text x="140" y="210" textAnchor="middle" fontSize="40" fontWeight="700" fill="#444">👤</text>

      {/* denomination big */}
      <text x="700" y="110" textAnchor="end" fontSize="72" fontWeight="800" fill="#ffffff" stroke="#00000022" strokeWidth="1">
        ₹{denom}
      </text>

      {/* fake 'RBI' badge */}
      <rect x="540" y="230" rx="10" ry="10" width="200" height="70" fill="#ffffff33" stroke="#fff" />
      <text x="640" y="275" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">RESERVE BANK</text>

      {/* security feature icons */}
      {showFeatures && (
        <>
          {/* watermark circle */}
          <circle cx="420" cy="200" r="40" fill="#ffffff66" />
          <text x="420" y="205" textAnchor="middle" fontSize="18" fill="#fff">WATERMARK</text>

          {/* security thread */}
          <rect x="280" y="40" width="8" height="320" rx="4" fill="#00000033" />
          <text x="300" y="380" fontSize="12" fill="#000">Security Thread</text>

          {/* microtext line */}
          <text x="160" y="360" fontSize="12" fill="#111">MICROTEXT: RBI INDIA</text>
        </>
      )}
    </svg>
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
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <SectionTitle>🔍 Spot the Real Note</SectionTitle>
        <Badge>Tip: Look for watermark and security thread</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {options.map((opt) => (
          <motion.div
            key={opt.id}
            whileHover={{ scale: 1.03 }}
            className={`p-3 rounded-2xl border ${picked === opt.id ? "border-indigo-500" : "border-gray-200"} bg-white shadow`}
          >
            {/* if fake -> hide some features */}
            <NoteSVG denom={opt.denom} showFeatures={!opt.fake} />
            <div className="mt-2 text-center">
              <button
                className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold"
                onClick={() => choose(opt)}
                aria-label={`Choose ${opt.id}`}
              >
                Choose
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {message && <div className="mt-2 p-2 rounded-md bg-indigo-50 text-indigo-800 font-semibold">{message}</div>}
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
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <SectionTitle>🧩 Match the Denomination</SectionTitle>
        <Badge>Which note shows ₹{picked}?</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {options.map((d) => (
          <motion.button
            key={d}
            onClick={() => choose(d)}
            whileHover={{ scale: 1.02 }}
            className={`p-3 rounded-2xl border ${selected === d ? "border-green-500" : "border-gray-200"} bg-white shadow`}
          >
            <NoteSVG denom={d} showFeatures={true} />
          </motion.button>
        ))}
      </div>

      {msg && <div className="mt-2 p-2 rounded-md bg-green-50 text-green-800 font-semibold">{msg}</div>}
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
    <div className="space-y-3">
      <SectionTitle>🔎 Note Scanner</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-4 items-start">
        <Card className="p-3">
          <div className="flex flex-col items-center gap-2">
            <NoteSVG denom={denom} showFeatures={true} />
            <div className="text-sm text-gray-600">Click a feature to learn about it</div>
          </div>
        </Card>

        <Card className="p-3">
          <div className="space-y-2">
            {features.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`w-full text-left px-3 py-2 rounded-lg border ${active === f.key ? "bg-indigo-50 border-indigo-300" : "bg-white border-gray-200"}`}
              >
                <div className="font-semibold">{f.label}</div>
                <div className="text-sm text-gray-600">{f.tip}</div>
              </button>
            ))}

            {active && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 p-3 rounded-lg bg-indigo-50 border">
                <div className="font-bold">Explainer</div>
                <div className="mt-1 text-sm text-gray-700">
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
