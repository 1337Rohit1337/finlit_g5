import React, { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameProgress } from '../../../hooks/useGameProgress';
import XPNotification from '../../unlocks/XPNotification';
import TradingCharacter from "../../character/TradingCharacter";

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
  const { type, amount } = price;
  if (type === "gold") return amount * BRONZE_PER_GOLD;
  if (type === "silver") return amount * BRONZE_PER_SILVER;
  return amount;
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
   Game Data - Saving, Budgeting & Charity Theme
   ========================================================= */
const INITIAL_WALLET = { gold: 0, silver: 2, bronze: 15 };

const SHOP_ITEMS = [
  // Needs (Essential)
  { id: "bread", name: "🍞 Bread", price: { type: "bronze", amount: 8 }, stock: 5, category: "needs" },
  { id: "milk", name: "🥛 Milk", price: { type: "bronze", amount: 6 }, stock: 4, category: "needs" },
  { id: "apple", name: "🍎 Apple", price: { type: "bronze", amount: 5 }, stock: 6, category: "needs" },
  
  // Wants (Nice to have)
  { id: "toy", name: "🧸 Toy", price: { type: "silver", amount: 1 }, stock: 3, category: "wants" },
  { id: "candy", name: "🍭 Candy", price: { type: "bronze", amount: 12 }, stock: 4, category: "wants" },
  { id: "game", name: "🎮 Game", price: { type: "silver", amount: 2 }, stock: 2, category: "wants" },
  
  // Luxury (Expensive)
  { id: "bike", name: "🚲 Bike", price: { type: "gold", amount: 1 }, stock: 1, category: "luxury" },
  { id: "watch", name: "⌚ Watch", price: { type: "silver", amount: 3 }, stock: 2, category: "luxury" },
];

const BUDGET_LEVELS = [
  {
    level: 1,
    name: "Smart Spender",
    description: "Learn to distinguish between needs and wants",
    shoppingList: ["🍞 Bread", "🥛 Milk", "🍎 Apple"],
    budget: 25, // bronze coins
    timeLimit: 180000, // 3 minutes
    allowedCategories: ["needs"],
    savingsGoal: 5 // must save at least 5 bronze
  },
  {
    level: 2,
    name: "Budget Balancer", 
    description: "Balance needs, wants, and savings",
    shoppingList: ["🍞 Bread", "🥛 Milk", "🧸 Toy"],
    budget: 35,
    timeLimit: 240000, // 4 minutes
    allowedCategories: ["needs", "wants"],
    savingsGoal: 8,
    charityGoal: 5 // must donate to charity
  },
  {
    level: 3,
    name: "Savings Master",
    description: "Master budgeting with charity and savings",
    shoppingList: ["🍞 Bread", "🥛 Milk", "🧸 Toy", "🍭 Candy"],
    budget: 50,
    timeLimit: 300000, // 5 minutes
    allowedCategories: ["needs", "wants"],
    savingsGoal: 15,
    charityGoal: 10,
    mustEarnExtra: true // must complete tasks to afford everything
  }
];

const TASKS = [
  { 
    id: 1, 
    title: "Help Elderly Neighbor", 
    desc: "Carry groceries and earn some coins.", 
    reward: { bronze: 10 },
    difficulty: "easy",
    category: "community"
  },
  { 
    id: 2, 
    title: "Clean Community Park", 
    desc: "Pick up litter and make the park beautiful.", 
    reward: { silver: 1, bronze: 2 },
    difficulty: "medium",
    category: "environment"
  },
  { 
    id: 3, 
    title: "Tutor Younger Kids", 
    desc: "Help children with their homework.", 
    reward: { silver: 1, bronze: 5 },
    difficulty: "medium",
    category: "education"
  },
  { 
    id: 4, 
    title: "Organize Charity Drive", 
    desc: "Collect donations for those in need.", 
    reward: { gold: 1 },
    difficulty: "hard",
    category: "charity"
  },
];

const CHARITY_OPTIONS = [
  {
    id: "food_bank",
    name: "🍽️ Local Food Bank",
    description: "Help feed families in need",
    minDonation: 5,
    impact: "Provides 1 meal for a family"
  },
  {
    id: "animal_shelter", 
    name: "🐕 Animal Shelter",
    description: "Care for homeless pets",
    minDonation: 8,
    impact: "Feeds 2 animals for a day"
  },
  {
    id: "school_supplies",
    name: "📚 School Supplies Fund", 
    description: "Help kids get school materials",
    minDonation: 12,
    impact: "Buys notebooks for 3 students"
  }
];

/* =========================================================
   Quiz generator for financial literacy
   ========================================================= */
function createFinancialQuiz() {
  const quizTypes = [
    {
      prompt: "You have 30 bronze coins. You want to save 20% for emergencies. How many coins should you save?",
      answer: 6,
      explanation: "20% of 30 = 6 coins"
    },
    {
      prompt: "If you earn 15 bronze coins and spend 8 on needs, how much can you spend on wants while saving 3 coins?",
      answer: 4,
      explanation: "15 - 8 (needs) - 3 (savings) = 4 for wants"
    },
    {
      prompt: "You want to buy a toy for 16 bronze coins. You save 2 coins per week. How many weeks to save enough?",
      answer: 8,
      explanation: "16 ÷ 2 = 8 weeks"
    },
    {
      prompt: "If 1 silver = 8 bronze, and you donate 2 silver to charity, how many bronze coins did you donate?",
      answer: 16,
      explanation: "2 × 8 = 16 bronze coins"
    }
  ];
  
  return quizTypes[Math.floor(Math.random() * quizTypes.length)];
}

/* =========================================================
   UI Components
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

const ProgressBar = ({ current, max, label, color = "emerald" }) => (
  <div className="w-full">
    <div className="flex justify-between text-sm font-medium mb-1">
      <span>{label}</span>
      <span>{current}/{max}</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div 
        className={`bg-${color}-500 h-2 rounded-full transition-all duration-300`}
        style={{ width: `${Math.min((current / max) * 100, 100)}%` }}
      />
    </div>
  </div>
);

/* =========================================================
   Completion Modal
   ========================================================= */
function CompletionModal({ open, level, onNext, onClose, success, message }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className={`relative w-full max-w-md rounded-3xl shadow-2xl border p-6 text-center ${
              success 
                ? 'bg-gradient-to-br from-emerald-50 to-sky-50 border-emerald-200'
                : 'bg-gradient-to-br from-red-50 to-orange-50 border-red-200'
            }`}
            initial={{ scale: 0.85, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="text-6xl mb-2"
            >
              {success ? "🎉" : "😅"}
            </motion.div>
            <h2 className={`text-2xl font-extrabold ${success ? 'text-emerald-700' : 'text-red-700'}`}>
              {success ? "Level Complete!" : "Try Again!"}
            </h2>
            <p className={`mt-1 ${success ? 'text-emerald-900/80' : 'text-red-900/80'}`}>
              {message}
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {success && level < BUDGET_LEVELS.length - 1 && (
                <button
                  onClick={onNext}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold shadow hover:bg-emerald-600 active:scale-95 transition"
                >
                  Next Level ➡️
                </button>
              )}
              {success && level >= BUDGET_LEVELS.length - 1 && (
                <button
                  onClick={onNext}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold shadow hover:bg-emerald-600 active:scale-95 transition"
                >
                  Continue Story ➡️
                </button>
              )}
              <button
                onClick={onClose}
                className={`px-4 py-2 rounded-xl font-bold shadow active:scale-95 transition ${
                  success 
                    ? 'bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-50'
                    : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              >
                {success ? "Keep Exploring 🌟" : "Try Again 🔄"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   Main Component
   ========================================================= */
export default function CoinMarketAdventure({ onGameComplete, isStoryMode = false }) {
  // XP System integration
  const { reportCompletion, isCompleted, totalXP } = useGameProgress('coinTrading');
  const [showXPNotification, setShowXPNotification] = useState(false);
  const [xpNotificationData, setXpNotificationData] = useState(null);
  const [gameStartTime] = useState(Date.now());

  // Game state
  const [currentLevel, setCurrentLevel] = useState(0);
  const [wallet, setWallet] = useState(INITIAL_WALLET);
  const [savings, setSavings] = useState(0);
  const [totalDonated, setTotalDonated] = useState(0);
  const [shop, setShop] = useState(SHOP_ITEMS);
    const [inventory, setInventory] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [toast, setToast] = useState("");
  const [timeLeft, setTimeLeft] = useState(null);

  // Character state for avatar
  const [selectedShopItem, setSelectedShopItem] = useState(null);
  const [lastPurchase, setLastPurchase] = useState(null);
  const [isThinking, setIsThinking] = useState(false);

  // Modal states
  const [quizOpen, setQuizOpen] = useState(false);
  const [quiz, setQuiz] = useState(createFinancialQuiz());
  const [quizInput, setQuizInput] = useState("");
  const [pendingTask, setPendingTask] = useState(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [levelSuccess, setLevelSuccess] = useState(false);
  const [completionMessage, setCompletionMessage] = useState("");
  const [charityModalOpen, setCharityModalOpen] = useState(false);
  const [savingsModalOpen, setSavingsModalOpen] = useState(false);

  const currentLevelData = BUDGET_LEVELS[currentLevel];
  const totalBronze = useMemo(() => toBronze(wallet), [wallet]);
  const totalWealth = totalBronze + savings;

  // Timer effect
  useEffect(() => {
    if (currentLevelData?.timeLimit && timeLeft === null) {
      setTimeLeft(currentLevelData.timeLimit);
    }
  }, [currentLevel, currentLevelData]);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1000), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      checkLevelCompletion(true); // Time's up!
    }
  }, [timeLeft]);

  const getUnlockedItems = (totalXP) => {
    const unlocks = [];
    if (totalXP >= 50) unlocks.push('🎩 Basic Trading Hat');
    if (totalXP >= 100) unlocks.push('👔 Trader Vest');
    if (totalXP >= 200) unlocks.push('🏅 Merchant Badge');
    if (totalXP >= 300) unlocks.push('💼 Master Trader Briefcase');
    if (totalXP >= 500) unlocks.push('👑 Trading Crown');
    return unlocks;
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const canAfford = (price) => totalBronze >= priceToBronze(price);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // ===== SHOP FUNCTIONS =====
  const buyItem = (item) => {
    if (item.stock <= 0) {
      showToast("⛔ Out of stock!");
      return;
    }
    
    if (!canAfford(item.price)) {
      showToast("💸 Not enough coins. Try earning more or check your budget!");
      return;
    }

    // Check if item category is allowed for current level
    if (currentLevelData.allowedCategories && !currentLevelData.allowedCategories.includes(item.category)) {
      showToast(`🚫 Focus on ${currentLevelData.allowedCategories.join(' and ')} for this level!`);
      return;
    }

    const cost = priceToBronze(item.price);
    const newBronze = totalBronze - cost;
    setWallet(fromBronze(newBronze));

    setShop((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, stock: p.stock - 1 } : p))
    );

    setInventory((inv) => [...inv, item]);

    // Character interaction
    setSelectedShopItem(item);
    setLastPurchase({
      item: item.name,
      price: item.price,
      category: item.category,
      timestamp: Date.now()
    });

    showToast(`✅ Purchased ${item.name}! ${item.category === 'needs' ? 'Smart choice!' : item.category === 'wants' ? 'Nice treat!' : 'Luxury item!'}`);
  };

  const sellItem = (idx) => {
    const item = inventory[idx];
    if (!item) return;

    const sellPrice = Math.floor(priceToBronze(item.price) * 0.7); // Sell for 70% of original price
    const newBronze = totalBronze + sellPrice;
    setWallet(fromBronze(newBronze));

    setInventory((inv) => inv.filter((_, i) => i !== idx));

    setShop((prev) =>
      prev.map((p) => (p.id === item.id ? { ...p, stock: p.stock + 1 } : p))
    );
    showToast(`♻️ Sold ${item.name} for ${sellPrice} bronze coins!`);
  };

  // ===== TASK FUNCTIONS =====
  const startTaskQuiz = (task) => {
    if (completedTasks.includes(task.id)) return;
    setPendingTask(task);
    setQuiz(createFinancialQuiz());
    setQuizInput("");
    setQuizOpen(true);
  };

const confirmTaskAfterQuiz = () => {
  if (String(quiz.answer) !== String(quizInput).trim()) {
    showToast("❌ Not quite right! Think about the math again.");
    return;
  }
  
  const task = pendingTask;
  if (!task) return;

  // Add rewards directly to the wallet without auto-conversion
  setWallet(prevWallet => ({
    gold: prevWallet.gold + (task.reward.gold || 0),
    silver: prevWallet.silver + (task.reward.silver || 0),
    bronze: prevWallet.bronze + (task.reward.bronze || 0)
  }));

  setCompletedTasks((c) => [...c, task.id]);

  setQuizOpen(false);
  setPendingTask(null);
  
  // Show what was earned
  const rewardText = Object.entries(task.reward)
    .map(([type, amount]) => `${amount} ${type}`)
    .join(', ');
  
  showToast(`🪙 Great job! You earned ${rewardText} coins and helped the community!`);
};

// Add this function for manual conversion
const convertCoins = (fromType, toType, amount) => {
  let conversionRate;
  let canConvert = false;
  
  if (fromType === 'bronze' && toType === 'silver') {
    conversionRate = BRONZE_PER_SILVER; // 8 bronze = 1 silver
    canConvert = wallet.bronze >= amount * conversionRate;
  } else if (fromType === 'silver' && toType === 'gold') {
    conversionRate = SILVER_PER_GOLD; // 5 silver = 1 gold
    canConvert = wallet.silver >= amount * conversionRate;
  } else if (fromType === 'bronze' && toType === 'gold') {
    conversionRate = BRONZE_PER_GOLD; // 40 bronze = 1 gold
    canConvert = wallet.bronze >= amount * conversionRate;
  }
  
  if (!canConvert) {
    showToast(`❌ You don't have enough ${fromType} coins to convert!`);
    return;
  }
  
  setWallet(prevWallet => {
    const newWallet = { ...prevWallet };
    newWallet[fromType] -= amount * conversionRate;
    newWallet[toType] += amount;
    return newWallet;
  });
  
  showToast(`✅ Converted ${amount * conversionRate} ${fromType} to ${amount} ${toType}!`);
};

// Add this component for manual conversion
const CoinConverter = () => (
  <Card className="p-4 mt-4">
    <SectionTitle>🔄 Coin Exchange</SectionTitle>
    <div className="mt-3 space-y-2">
      <div className="text-sm text-gray-600">Convert your coins manually:</div>
      
      <div className="flex gap-2">
        <button
          onClick={() => convertCoins('bronze', 'silver', 1)}
          disabled={wallet.bronze < 8}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
            wallet.bronze >= 8 
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          8 Bronze → 1 Silver
        </button>
        
        <button
          onClick={() => convertCoins('silver', 'gold', 1)}
          disabled={wallet.silver < 5}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
            wallet.silver >= 5 
              ? 'bg-yellow-500 text-white hover:bg-yellow-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          5 Silver → 1 Gold
        </button>
        
        <button
          onClick={() => convertCoins('bronze', 'gold', 1)}
          disabled={wallet.bronze < 40}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
            wallet.bronze >= 40 
              ? 'bg-yellow-600 text-white hover:bg-yellow-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          40 Bronze → 1 Gold
        </button>
      </div>
    </div>
  </Card>
);


  // ===== SAVINGS FUNCTIONS =====
  const saveCoins = (amount) => {
    if (amount > totalBronze) {
      showToast("💸 You don't have enough coins to save that much!");
      return;
    }
    
    const newBronze = totalBronze - amount;
    setWallet(fromBronze(newBronze));
    setSavings(prev => prev + amount);
    showToast(`💰 Saved ${amount} bronze coins! Great job planning for the future!`);
    setSavingsModalOpen(false);
  };

  const withdrawSavings = (amount) => {
    if (amount > savings) {
      showToast("🏦 You don't have that much in savings!");
      return;
    }
    
    setSavings(prev => prev - amount);
    const newBronze = totalBronze + amount;
    setWallet(fromBronze(newBronze));
    showToast(`🏦 Withdrew ${amount} bronze coins from savings.`);
    setSavingsModalOpen(false);
  };

  // ===== CHARITY FUNCTIONS =====
  const donateToCharity = (charity, amount) => {
    if (amount < charity.minDonation) {
      showToast(`❤️ Minimum donation for ${charity.name} is ${charity.minDonation} bronze coins.`);
      return;
    }
    
    if (amount > totalBronze) {
      showToast("💸 You don't have enough coins to donate that much!");
      return;
    }

    const newBronze = totalBronze - amount;
    setWallet(fromBronze(newBronze));
    setTotalDonated(prev => prev + amount);
    showToast(`❤️ Donated ${amount} coins to ${charity.name}! ${charity.impact}`);
    setCharityModalOpen(false);
  };

  // ===== LEVEL COMPLETION =====
  const checkLevelCompletion = (timeUp = false) => {
    const level = currentLevelData;
    const hasAllItems = level.shoppingList.every(targetName =>
      inventory.some(item => item.name === targetName)
    );
    
    const spentAmount = (toBronze(INITIAL_WALLET) + completedTasks.reduce((sum, taskId) => {
      const task = TASKS.find(t => t.id === taskId);
      return sum + (task ? toBronze(task.reward) : 0);
    }, 0)) - totalWealth;
    
    const withinBudget = spentAmount <= level.budget;
    const metSavingsGoal = savings >= (level.savingsGoal || 0);
    const metCharityGoal = totalDonated >= (level.charityGoal || 0);
    const earnedEnough = !level.mustEarnExtra || completedTasks.length >= 2;

    let success = hasAllItems && withinBudget && metSavingsGoal && metCharityGoal && earnedEnough && !timeUp;
    let message = "";

    if (timeUp) {
      message = "⏰ Time's up! Try to be faster next time.";
      success = false;
    } else if (!hasAllItems) {
      message = "📝 You haven't bought all required items yet!";
    } else if (!withinBudget) {
      message = `💸 You spent ${spentAmount} but budget was ${level.budget} bronze coins!`;
    } else if (!metSavingsGoal) {
      message = `💰 You need to save at least ${level.savingsGoal} bronze coins!`;
    } else if (!metCharityGoal) {
      message = `❤️ You need to donate at least ${level.charityGoal} bronze coins to charity!`;
    } else if (!earnedEnough) {
      message = "💼 Complete more tasks to earn enough coins!";
    } else {
      message = success ? 
        `🎉 Perfect! You completed level ${currentLevel + 1} with great money management!` :
        "🤔 Something's not quite right. Check your goals!";
    }

    setLevelSuccess(success);
    setCompletionMessage(message);
    setShowCompletionModal(true);
  };

 const nextLevel = () => {
  if (currentLevel >= BUDGET_LEVELS.length - 1) {
    // Game complete - report to XP system ONLY HERE
    handleGameComplete();
  } else {
    // Just move to next level, no XP yet
    setCurrentLevel(prev => prev + 1);
    resetLevel();
  }
  setShowCompletionModal(false);
};

  const resetLevel = () => {
    setWallet(INITIAL_WALLET);
    setSavings(0);
    setTotalDonated(0);
    setInventory([]);
    setCompletedTasks([]);
    setShop(SHOP_ITEMS);
    setTimeLeft(null);
    setSelectedShopItem(null);
    setLastPurchase(null);
  };

const handleGameComplete = () => {
  const completionData = {
    gameId: 'coinTrading',
    completed: true,
    levelsCompleted: BUDGET_LEVELS.length, // All levels completed
    totalLevels: BUDGET_LEVELS.length,
    finalSavings: savings,
    totalDonated: totalDonated,
    tasksCompleted: completedTasks.length,
    timeElapsed: Date.now() - gameStartTime,
    efficiency: 1.0, // Perfect efficiency since all levels completed
    baseXP: 200 // Specify exactly 200 XP
  };

  console.log('🎉 Reporting coin trading completion:', completionData);
  const xpResult = reportCompletion(completionData);
  
  if (xpResult && xpResult.xpEarned > 0) {
    setXpNotificationData(xpResult);
    setShowXPNotification(true);
  }

  if (onGameComplete) {
    onGameComplete({
      gameId: 'coinTrading',
      completed: true,
      finalXP: totalXP + (xpResult?.xpEarned || 0)
    });
  }
};

  const keepExploring = () => {
    setShowCompletionModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-emerald-100 p-6">
      {/* Header */}
      <motion.header
        className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-800 flex items-center gap-3">
            💰 Smart Money Adventure
            <span className="text-sm font-bold px-2 py-1 rounded-full bg-white border border-emerald-200 text-emerald-700">
              Save • Budget • Give
            </span>
          </h1>
          
          {/* XP Display */}
          <div className="flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-xl border border-purple-200">
            <span className="text-2xl">⭐</span>
            <div className="text-sm">
              <div className="font-bold text-purple-700">Total XP: {totalXP}</div>
              <div className="text-purple-600 text-xs">Cross-Game Progress</div>
            </div>
          </div>
        </div>

        {/* Level Info & Timer */}
        <div className="flex flex-col items-end gap-2">
          <Card className="px-4 py-2">
            <div className="text-center">
              <div className="font-bold text-emerald-800">Level {currentLevel + 1}: {currentLevelData.name}</div>
              {timeLeft !== null && (
                <div className={`text-lg font-bold ${timeLeft < 30000 ? 'text-red-600' : 'text-emerald-600'}`}>
                  ⏰ {formatTime(timeLeft)}
                </div>
              )}
            </div>
          </Card>
          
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
                (💰 {savings} saved)
              </span>
            </div>
          </Card>
        </div>
      </motion.header>
    <main className="max-w-6xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column: Character + Level Goals */}
        <div className="space-y-4">
          {/* Character Avatar */}
          <Card className="p-4">
            <SectionTitle>🧑‍💼 Your Money Manager</SectionTitle>
            <div className="mt-3">
              <TradingCharacter
                selectedNPC={selectedShopItem ? { name: "Shop Keeper" } : null}
                lastTradeResult={lastPurchase ? { 
                  quality: lastPurchase.category === 'needs' ? 'excellent' : 
                           lastPurchase.category === 'wants' ? 'good' : 'fair', 
                  trade: { 
                    type: 'purchase',
                    item: lastPurchase.item,
                    timestamp: lastPurchase.timestamp 
                  } 
                } : null}
                currentInventory={inventory}
                availableNPCs={[{ name: "Shop Keeper" }, { name: "Bank Teller" }, { name: "Charity Worker" }]}
                isThinking={isThinking}
                questIndex={currentLevel}
              />
            </div>

            {totalXP > 0 && (
              <div className="mt-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                <div className="text-sm font-bold text-purple-700 mb-2">🔓 Unlocked Items:</div>
                <div className="flex flex-wrap gap-1">
                  {getUnlockedItems(totalXP).map((item, index) => (
                    <span key={index} className="text-xs bg-white px-2 py-1 rounded-full border border-purple-200">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Level Goals */}
          <Card className="p-4">
            <SectionTitle>🎯 Level Goals</SectionTitle>
            <div className="mt-3 space-y-3">
              <div className="text-sm text-gray-600">{currentLevelData.description}</div>
              
              {/* Shopping List Progress */}
              <div>
                <div className="font-semibold text-emerald-800 mb-2">Shopping List:</div>
                {currentLevelData.shoppingList.map((item, idx) => {
                  const hasItem = inventory.some(inv => inv.name === item);
                  return (
                    <div key={idx} className={`flex items-center justify-between p-2 rounded border ${
                      hasItem ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-gray-200'
                    }`}>
                      <span>{item}</span>
                      <span>{hasItem ? '✅' : '⏳'}</span>
                    </div>
                  );
                })}
              </div>

              {/* Budget Progress */}
              <div>
                <ProgressBar 
                  current={currentLevelData.budget - (totalBronze + savings - toBronze(INITIAL_WALLET))} 
                  max={currentLevelData.budget} 
                  label="Budget Remaining" 
                  color="blue"
                />
              </div>

              {/* Savings Goal */}
              {currentLevelData.savingsGoal && (
                <div>
                  <ProgressBar 
                    current={savings} 
                    max={currentLevelData.savingsGoal} 
                    label="Savings Goal" 
                    color="green"
                  />
                </div>
              )}

              {/* Charity Goal */}
              {currentLevelData.charityGoal && (
                <div>
                  <ProgressBar 
                    current={totalDonated} 
                    max={currentLevelData.charityGoal} 
                    label="Charity Goal" 
                    color="pink"
                  />
                </div>
              )}

              <button
                onClick={() => checkLevelCompletion()}
                className="w-full mt-4 px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold shadow hover:bg-emerald-600 active:scale-95 transition"
              >
                Check Progress 📊
              </button>
            </div>
          </Card>

          {/* Savings & Charity */}
          <Card className="p-4">
            <SectionTitle>💰 Money Management</SectionTitle>
            <div className="mt-3 space-y-3">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <div className="font-bold text-green-800">Savings Account</div>
                  <div className="text-sm text-green-600">{savings} bronze coins</div>
                </div>
                <button
                  onClick={() => setSavingsModalOpen(true)}
                  className="px-3 py-1 rounded-lg bg-green-500 text-white font-bold hover:bg-green-600 active:scale-95 transition"
                >
                  💰 Manage
                </button>
              </div>

              <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg border border-pink-200">
                <div>
                  <div className="font-bold text-pink-800">Charity Donations</div>
                  <div className="text-sm text-pink-600">{totalDonated} bronze coins given</div>
                </div>
                <button
                  onClick={() => setCharityModalOpen(true)}
                  className="px-3 py-1 rounded-lg bg-pink-500 text-white font-bold hover:bg-pink-600 active:scale-95 transition"
                >
                  ❤️ Donate
                </button>
              </div>
            </div>
          </Card>

          <CoinConverter />
        </div>

        {/* Middle: Shop */}
        <Card className="p-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <SectionTitle>🏪 Smart Shopping</SectionTitle>
            <div className="text-xs text-gray-500">
              💡 Focus on needs first, then wants!
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-3 flex gap-2 mb-4">
            {['needs', 'wants', 'luxury'].map(category => (
              <div key={category} className={`px-3 py-1 rounded-full text-xs font-bold border ${
                currentLevelData.allowedCategories?.includes(category) 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-gray-50 text-gray-400 border-gray-200'
              }`}>
                {category === 'needs' ? '🍞 Needs' : category === 'wants' ? '🧸 Wants' : '💎 Luxury'}
                {!currentLevelData.allowedCategories?.includes(category) && ' (Locked)'}
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {shop.map((item) => {
              const isAllowed = !currentLevelData.allowedCategories || currentLevelData.allowedCategories.includes(item.category);
              const categoryColor = item.category === 'needs' ? 'emerald' : item.category === 'wants' ? 'blue' : 'purple';
              
              return (
                <motion.div
                  key={item.id}
                  className={`rounded-xl border p-4 ${
                    isAllowed 
                      ? `bg-gradient-to-br from-white to-${categoryColor}-50 border-${categoryColor}-200`
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  }`}
                  whileHover={isAllowed ? { scale: 1.03 } : {}}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-lg font-extrabold text-emerald-800">{item.name}</div>
                    <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                      item.category === 'needs' ? 'bg-emerald-100 text-emerald-700' :
                      item.category === 'wants' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {item.category}
                    </span>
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
                      !isAllowed || item.stock <= 0 || !canAfford(item.price)
                        ? "bg-gray-300 cursor-not-allowed"
                        : `bg-${categoryColor}-500 hover:bg-${categoryColor}-600`
                    }`}
                    disabled={!isAllowed || item.stock <= 0 || !canAfford(item.price)}
                  >
                    {!isAllowed ? "Not Available" : 
                     item.stock <= 0 ? "Out of Stock" : 
                     !canAfford(item.price) ? "Can't Afford" : "Buy"}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </Card>

        {/* Right: Tasks + Inventory */}
        <div className="space-y-4">
          {/* Tasks */}
          <Card className="p-4">
            <SectionTitle>💼 Earn Money (Tasks)</SectionTitle>
            <div className="mt-3 space-y-3">
              {TASKS.map((task) => (
                <motion.div
                  key={task.id}
                  className={`p-3 rounded-xl border ${
                    completedTasks.includes(task.id)
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-white border-gray-200"
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="font-bold text-emerald-800">{task.title}</div>
                  <div className="text-sm text-gray-600">{task.desc}</div>
                  <div className="mt-2 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      task.category === 'community' ? 'bg-blue-100 text-blue-700' :
                      task.category === 'environment' ? 'bg-green-100 text-green-700' :
                      task.category === 'education' ? 'bg-purple-100 text-purple-700' :
                      'bg-pink-100 text-pink-700'
                    }`}>
                      {task.category}
                    </span>
                  </div>
                  <div className="mt-2 text-sm">
                    Reward: {formatPrice({ type: 'bronze', amount: toBronze(task.reward) })}
                  </div>
                  {!completedTasks.includes(task.id) ? (
                    <button
                      onClick={() => startTaskQuiz(task)}
                      className="mt-3 px-3 py-1 rounded-lg bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-95 transition"
                    >
                      Start Task ✅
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

          {/* Inventory */}
          <Card className="p-4">
            <SectionTitle>🎒 Your Items</SectionTitle>
            {inventory.length === 0 ? (
              <div className="mt-2 text-gray-600">
                No items yet. Start shopping wisely!
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                {inventory.map((item, idx) => (
                  <motion.div
                    key={`${item.id}-${idx}`}
                    className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3"
                    whileHover={{ scale: 1.01 }}
                  >
                    <div>
                      <div className="font-semibold text-emerald-800">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.category}</div>
                    </div>
                    <button
                      onClick={() => sellItem(idx)}
                      className="px-2 py-1 rounded-lg bg-rose-500 text-white text-xs font-bold hover:bg-rose-600 active:scale-95 transition"
                    >
                      Sell
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </div>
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

      {/* Quiz Modal */}
{/* Quiz Modal */}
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
          🧠 Financial Quiz
        </div>
        <p className="mt-2 text-gray-700">{quiz.prompt}</p>

        <div className="mt-4 flex items-center gap-2">
          <input
            type="number"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            placeholder="Your answer"
            value={quizInput}
            onChange={(e) => setQuizInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && confirmTaskAfterQuiz()}
          />
          <button
            onClick={confirmTaskAfterQuiz}
            className="px-4 py-2 rounded-lg bg-emerald-500 text-white font-bold hover:bg-emerald-600 active:scale-95 transition"
          >
            Submit
          </button>
        </div>

              {quiz.explanation && (
                <div className="mt-3 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                  💡 <strong>Hint:</strong> {quiz.explanation}
                </div>
              )}

              <div className="mt-4 text-sm text-gray-500">
                Remember: 1 Gold = 5 Silver = 40 Bronze • 1 Silver = 8 Bronze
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

      {/* Savings Modal */}
      <AnimatePresence>
        {savingsModalOpen && (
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
              <div className="text-2xl font-extrabold text-green-800">
                💰 Savings Account
              </div>
              <p className="mt-2 text-gray-700">
                Current savings: <strong>{savings} bronze coins</strong>
              </p>
              <p className="text-sm text-gray-600">
                Available to save: <strong>{totalBronze} bronze coins</strong>
              </p>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Save coins for the future:
                  </label>
                  <div className="flex gap-2">
                    {[5, 10, 15].map(amount => (
                      <button
                        key={amount}
                        onClick={() => saveCoins(amount)}
                        disabled={amount > totalBronze}
                        className={`px-3 py-2 rounded-lg font-bold text-sm transition ${
                          amount > totalBronze 
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            : 'bg-green-500 text-white hover:bg-green-600 active:scale-95'
                        }`}
                      >
                        Save {amount}
                      </button>
                    ))}
                  </div>
                </div>

                {savings > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Withdraw from savings:
                    </label>
                    <div className="flex gap-2">
                      {[5, 10, Math.min(savings, 15)].map(amount => (
                        <button
                          key={amount}
                          onClick={() => withdrawSavings(amount)}
                          disabled={amount > savings}
                          className={`px-3 py-2 rounded-lg font-bold text-sm transition ${
                            amount > savings 
                              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                              : 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95'
                          }`}
                        >
                          Withdraw {amount}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <div className="text-sm text-green-800">
                  💡 <strong>Why save?</strong> Savings help you prepare for unexpected expenses and reach bigger goals!
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setSavingsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-500 text-white font-bold hover:bg-gray-600"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Charity Modal */}
      <AnimatePresence>
        {charityModalOpen && (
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
              <div className="text-2xl font-extrabold text-pink-800">
                ❤️ Donate to Charity
              </div>
              <p className="mt-2 text-gray-700">
                You have <strong>{totalBronze} bronze coins</strong> available to donate.
              </p>
              <p className="text-sm text-gray-600">
                Total donated so far: <strong>{totalDonated} bronze coins</strong>
              </p>

              <div className="mt-4 space-y-3">
                {CHARITY_OPTIONS.map(charity => (
                  <div key={charity.id} className="border border-pink-200 rounded-lg p-3">
                    <div className="font-bold text-pink-800">{charity.name}</div>
                    <div className="text-sm text-gray-600">{charity.description}</div>
                    <div className="text-xs text-pink-600 mt-1">
                      Min donation: {charity.minDonation} bronze • {charity.impact}
                    </div>
                    <div className="mt-2 flex gap-2">
                      {[charity.minDonation, charity.minDonation + 5, charity.minDonation + 10].map(amount => (
                        <button
                          key={amount}
                          onClick={() => donateToCharity(charity, amount)}
                          disabled={amount > totalBronze}
                          className={`px-3 py-1 rounded-lg font-bold text-xs transition ${
                            amount > totalBronze 
                              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                              : 'bg-pink-500 text-white hover:bg-pink-600 active:scale-95'
                          }`}
                        >
                          Donate {amount}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-pink-50 rounded-lg">
                <div className="text-sm text-pink-800">
                  💝 <strong>Why donate?</strong> Helping others makes our community stronger and feels great!
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setCharityModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-500 text-white font-bold hover:bg-gray-600"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Modal */}
      <CompletionModal
        open={showCompletionModal}
        level={currentLevel}
        success={levelSuccess}
        message={completionMessage}
        onNext={nextLevel}
        onClose={keepExploring}
      />

      {/* XP Notification */}
      <XPNotification
        isOpen={showXPNotification}
        xpEarned={xpNotificationData?.xpEarned}
        newUnlocks={xpNotificationData?.newUnlocks}
        onClose={() => setShowXPNotification(false)}
      />
    </div>
  );
}