import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* =========================================================
   Inline SVG Coin Icon (no external images needed)
   ========================================================= */
function Coin({ kind = "gold", size = 20, className = "" }) {
  const fill =
    kind === "gold" ? "#F4C430" : kind === "silver" ? "#C0C0C0" : "#CD7F32";
  const stroke =
    kind === "gold" ? "#B58900" : kind === "silver" ? "#8E8E8E" : "#8A4F2B";
  return (
    <svg
      width={size}
      height={size}
      className={className}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`rg-${kind}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="60%" stopColor={fill} stopOpacity="1" />
          <stop offset="100%" stopColor={stroke} stopOpacity="1" />
        </radialGradient>
      </defs>
      <circle
        cx="24"
        cy="24"
        r="20"
        fill={`url(#rg-${kind})`}
        stroke={stroke}
        strokeWidth="2"
      />
      <circle
        cx="24"
        cy="24"
        r="14"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        opacity="0.6"
      />
    </svg>
  );
}

/* =========================================================
   Currency math helpers
   ========================================================= */
const BRONZE_PER_SILVER = 8;
const SILVER_PER_GOLD = 5;
const BRONZE_PER_GOLD = BRONZE_PER_SILVER * SILVER_PER_GOLD; // 40

const toBronze = (wallet) =>
  (wallet.gold || 0) * BRONZE_PER_GOLD +
  (wallet.silver || 0) * BRONZE_PER_SILVER +
  (wallet.bronze || 0);

const fromBronze = (bronzeTotal) => {
  const gold = Math.floor(bronzeTotal / BRONZE_PER_GOLD);
  const remAfterGold = bronzeTotal % BRONZE_PER_GOLD;
  const silver = Math.floor(remAfterGold / BRONZE_PER_SILVER);
  const bronze = remAfterGold % BRONZE_PER_SILVER;
  return { gold, silver, bronze };
};

const priceToBronze = (price) => {
  if (!price) return 0;
  const { type, amount } = price; // type: 'gold' | 'silver' | 'bronze'
  if (type === "gold") return amount * BRONZE_PER_GOLD;
  if (type === "silver") return amount * BRONZE_PER_SILVER;
  return amount; // bronze
};

const formatPrice = (price) => {
  if (!price) return "";
  const { type, amount } = price;
  return (
    <span className="inline-flex items-center gap-1 font-bold">
      <Coin kind={type} /> <span>{amount}</span>
      <span className="text-xs text-gray-500">
        ({priceToBronze(price)} bronze)
      </span>
    </span>
  );
};

/* =========================================================
   Sample shop, tasks, and initial wallet
   ========================================================= */
const INITIAL_WALLET = { gold: 0, silver: 3, bronze: 10 };

const SHOP_ITEMS = [
  { id: "apple", name: "🍎 Apple", price: { type: "bronze", amount: 6 }, stock: 6 },
  { id: "kite", name: "🪁 Kite", price: { type: "silver", amount: 2 }, stock: 3 },
  { id: "book", name: "📚 Book", price: { type: "gold", amount: 1 }, stock: 2 },
  { id: "milk", name: "🥛 Milk", price: { type: "bronze", amount: 5 }, stock: 5 },
  { id: "hat", name: "🎩 Hat", price: { type: "silver", amount: 1 }, stock: 4 },
];

const SHOPPING_LIST = ["🍎 Apple", "🪁 Kite", "🥛 Milk"];

const TASKS = [
  { id: 1, title: "Help the Farmer", desc: "Carry baskets to the cart.", reward: { silver: 1, bronze: 2 } },
  { id: 2, title: "Clean the Library", desc: "Dust the shelves and arrange books.", reward: { gold: 1 } },
  { id: 3, title: "Sweep the Square", desc: "Keep the ground tidy for the market.", reward: { bronze: 6 } },
];

/* =========================================================
   Quiz generator (now used for tasks, not purchases)
   ========================================================= */
function createQuiz() {
  const kind = Math.floor(Math.random() * 3); // 0,1,2
  if (kind === 0) {
    const s = 1 + Math.floor(Math.random() * 3); // 1..3
    return {
      prompt: `How many bronze coins equal ${s} silver coin${s > 1 ? "s" : ""}?`,
      answer: s * BRONZE_PER_SILVER,
    };
  } else if (kind === 1) {
    const g = 1 + Math.floor(Math.random() * 2); // 1..2
    return {
      prompt: `How many silver coins equal ${g} gold coin${g > 1 ? "s" : ""}?`,
      answer: g * SILVER_PER_GOLD,
    };
  } else {
    const g = 1 + Math.floor(Math.random() * 2);
    return {
      prompt: `How many bronze coins equal ${g} gold coin${g > 1 ? "s" : ""}?`,
      answer: g * BRONZE_PER_GOLD,
    };
  }
}

/* =========================================================
   Fancy Card + Badge helpers
   ========================================================= */
const Card = ({ className = "", children }) => (
  <motion.div
    className={`rounded-2xl border border-black/5 bg-white shadow-lg ${className}`}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ children }) => (
  <h2 className="text-2xl font-extrabold text-emerald-800 flex items-center gap-2">
    {children}
  </h2>
);

/* =========================================================
   Main Component
   ========================================================= */
export default function CoinMarketAdventure() {
  const [wallet, setWallet] = useState(INITIAL_WALLET);
  const [shop, setShop] = useState(SHOP_ITEMS);
  const [inventory, setInventory] = useState([]); // [{id, name, price}]
  const [completedTasks, setCompletedTasks] = useState([]);
  const [toast, setToast] = useState("");

  // Quiz modal state (now for tasks)
  const [quizOpen, setQuizOpen] = useState(false);
  const [quiz, setQuiz] = useState(createQuiz());
  const [quizInput, setQuizInput] = useState("");
  const [pendingTask, setPendingTask] = useState(null); // hold task while quiz is answered

  const totalBronze = useMemo(() => toBronze(wallet), [wallet]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const canAfford = (price) => totalBronze >= priceToBronze(price);

  // ===== SHOP: buy directly (no quiz) =====
  const buyItem = (item) => {
    if (item.stock <= 0) {
      showToast("⛔ Out of stock!");
      return;
    }
    if (!canAfford(item.price)) {
      showToast("💸 Not enough coins. Try a task or sell something!");
      return;
    }

    const newBronze = totalBronze - priceToBronze(item.price);
    setWallet(fromBronze(newBronze));

    setShop((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, stock: p.stock - 1 } : p))
    );

    setInventory((inv) => [...inv, item]);

    showToast(`✅ Purchased ${item.name}!`);
  };

  const sellItem = (idx) => {
    const item = inventory[idx];
    if (!item) return;

    const newBronze = totalBronze + priceToBronze(item.price);
    setWallet(fromBronze(newBronze));

    setInventory((inv) => inv.filter((_, i) => i !== idx));

    setShop((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, stock: p.stock + 1 } : p))
    );
    showToast(`♻️ Sold ${item.name} for coins back!`);
  };

  // ===== TASKS: require quiz before earning =====
  const startTaskQuiz = (task) => {
    if (completedTasks.includes(task.id)) return;
    setPendingTask(task);
    setQuiz(createQuiz());
    setQuizInput("");
    setQuizOpen(true);
  };

  const confirmTaskAfterQuiz = () => {
    if (String(quiz.answer) !== String(quizInput).trim()) {
      showToast("❌ Oops! Wrong answer. Try again.");
      return;
    }
    const task = pendingTask;
    if (!task) return;

    const addedBronze =
      (task.reward.gold || 0) * BRONZE_PER_GOLD +
      (task.reward.silver || 0) * BRONZE_PER_SILVER +
      (task.reward.bronze || 0);

    setWallet((w) => fromBronze(toBronze(w) + addedBronze));
    setCompletedTasks((c) => [...c, task.id]);

    setQuizOpen(false);
    setPendingTask(null);
    showToast("🪙 Task complete! You earned coins.");
  };

  const hasCompletedList = useMemo(() => {
    return SHOPPING_LIST.every((targetName) =>
      inventory.some((it) => it.name === targetName)
    );
  }, [inventory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-emerald-100 p-6">
      {/* Header */}
      <motion.header
        className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-800 flex items-center gap-3">
          🪙 Coin Market Adventure
          <span className="text-sm font-bold px-2 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700">
            1 Gold = 5 Silver • 1 Silver = 8 Bronze
          </span>
        </h1>

        <Card className="px-4 py-2">
          <div className="flex items-center gap-4 font-extrabold text-emerald-800">
            <span className="flex items-center gap-1">
              <Coin kind="gold" /> {wallet.gold}
            </span>
            <span className="flex items-center gap-1">
              <Coin kind="silver" /> {wallet.silver}
            </span>
            <span className="flex items-center gap-1">
              <Coin kind="bronze" /> {wallet.bronze}
            </span>
            <span className="text-sm text-gray-500">
              ({totalBronze} bronze total)
            </span>
          </div>
        </Card>
      </motion.header>

      <main className="max-w-6xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Tasks */}
        <Card className="p-4">
          <SectionTitle>📜 Earn Coins (Mini Tasks)</SectionTitle>
          <div className="mt-3 space-y-3">
            {TASKS.map((t) => (
              <motion.div
                key={t.id}
                className={`p-3 rounded-xl border ${
                  completedTasks.includes(t.id)
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-white border-gray-200"
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="font-bold text-emerald-800">{t.title}</div>
                <div className="text-sm text-gray-600">{t.desc}</div>
                <div className="mt-2 text-sm">
                  Reward:
                  <span className="inline-flex items-center gap-1 ml-2">
                    {t.reward.gold ? (
                      <>
                        <Coin kind="gold" /> {t.reward.gold}
                      </>
                    ) : null}
                    {t.reward.silver ? (
                      <>
                        <span className="ml-2" />
                        <Coin kind="silver" /> {t.reward.silver}
                      </>
                    ) : null}
                    {t.reward.bronze ? (
                      <>
                        <span className="ml-2" />
                        <Coin kind="bronze" /> {t.reward.bronze}
                      </>
                    ) : null}
                  </span>
                </div>
                {!completedTasks.includes(t.id) ? (
                  <button
                    onClick={() => startTaskQuiz(t)}
                    className="mt-3 px-3 py-1 rounded-lg bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-95 transition"
                  >
                    Do Task ✅
                  </button>
                ) : (
                  <div className="mt-3 text-emerald-700 font-bold">
                    Completed ✔️
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Middle: Shop */}
        <Card className="p-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <SectionTitle>🏪 Shop (Buy Items)</SectionTitle>
            <div className="text-xs text-gray-500">
              Prices shown in a single coin type with bronze equivalent.
            </div>
          </div>

          <div className="mt-3 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {shop.map((item) => (
              <motion.div
                key={item.id}
                className="rounded-xl border border-gray-200 p-4 bg-gradient-to-br from-white to-emerald-50"
                whileHover={{ scale: 1.03 }}
              >
                <div className="text-lg font-extrabold text-emerald-800">
                  {item.name}
                </div>
                <div className="mt-1 text-sm text-gray-700">
                  Price: {formatPrice(item.price)}
                </div>
                <div className="mt-1 text-sm text-gray-500">
                  Stock: {item.stock}
                </div>
                <button
                  onClick={() => buyItem(item)}
                  className={`mt-3 w-full px-3 py-2 rounded-lg text-white font-bold shadow active:scale-95 transition ${
                    item.stock <= 0 || !canAfford(item.price)
                      ? "bg-gray-300 cursor-not-allowed"
                      : "bg-emerald-500 hover:bg-emerald-600"
                  }`}
                  disabled={item.stock <= 0 || !canAfford(item.price)}
                >
                  {item.stock <= 0 ? "Out of Stock" : "Buy"}
                </button>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Inventory + Shopping List */}
        <Card className="p-4">
          <SectionTitle>🎒 Your Inventory</SectionTitle>
          {inventory.length === 0 ? (
            <div className="mt-2 text-gray-600">
              No items yet. Buy from the shop!
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-1 gap-3">
              {inventory.map((it, idx) => (
                <motion.div
                  key={`${it.id}-${idx}`}
                  className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="font-semibold text-emerald-800">
                    {it.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    Value: {formatPrice(it.price)}
                  </div>
                  <button
                    onClick={() => sellItem(idx)}
                    className="px-3 py-1 rounded-lg bg-rose-500 text-white font-bold hover:bg-rose-600 active:scale-95 transition"
                  >
                    Sell
                  </button>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-6 border-t pt-4">
            <SectionTitle>🎯 Shopping List</SectionTitle>
            <ul className="mt-2 space-y-1">
              {SHOPPING_LIST.map((goal) => {
                const has = inventory.some((i) => i.name === goal);
                return (
                  <li
                    key={goal}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 border ${
                      has
                        ? "bg-emerald-50 border-emerald-200"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <span className="font-semibold">{goal}</span>
                    <span
                      className={`text-sm ${
                        has ? "text-emerald-700" : "text-gray-500"
                      }`}
                    >
                      {has ? "Got it ✔️" : "Need it"}
                    </span>
                  </li>
                );
              })}
            </ul>

            {hasCompletedList && (
              <motion.div
                className="mt-4 rounded-xl bg-emerald-500 text-white font-extrabold text-center px-4 py-3"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                🎉 You completed the list! Great money sense!
              </motion.div>
            )}
          </div>
        </Card>
      </main>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-white border border-emerald-200 px-4 py-2 shadow-lg font-bold text-emerald-800"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiz Modal (for tasks) */}
      <AnimatePresence>
        {quizOpen && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
              initial={{ scale: 0.9, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="text-2xl font-extrabold text-emerald-800">
                🧠 Task Coin Check
              </div>
              <p className="mt-2 text-gray-700">{quiz.prompt}</p>

              <div className="mt-4 flex items-center gap-2">
                <input
                  type="number"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Your answer"
                  value={quizInput}
                  onChange={(e) => setQuizInput(e.target.value)}
                />
                <button
                  onClick={confirmTaskAfterQuiz}
                  className="px-4 py-2 rounded-lg bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-95 transition"
                >
                  Confirm
                </button>
              </div>

              <div className="mt-4 text-sm text-gray-500">
                Hint:
                <span className="ml-2 inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-1">
                    <Coin kind="gold" />= 5 <Coin kind="silver" />
                  </span>
                  <span className="inline-flex items-center gap-1">
                    • <Coin kind="silver" />= 8 <Coin kind="bronze" />
                  </span>
                </span>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => {
                    setQuizOpen(false);
                    setPendingTask(null);
                  }}
                  className="px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
