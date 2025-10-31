import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TradingCharacter from "../../character/TradingCharacter";
import StuckModal from "@/components/modals/StuckModal";
import { analyzeTradeQuality } from "../../../utils/tradeAnalysis";
import { AnimationController } from "../../../utils/characterAnimation";
import { useGameProgress } from '../../../hooks/useGameProgress';
import XPNotification from '../../unlocks/XPNotification';

/* -------------------------------------------
 * Emoji/Icon mapping
 * ------------------------------------------ */

const compareTradeSequences = (path1, path2) => {
  // Simple comparison - you can make this more sophisticated
  return JSON.stringify(path1) === JSON.stringify(path2);
};

const checkPathValidity = (playerPath, finalGoal) => {
  // Simple validity check - you can enhance this
  return true;
};

const calculateCharacterBonus = (outfit) => {
  // Simple character bonus calculation
  return 25;
};

const setCelebrationData = (data) => {
  console.log('Celebration data:', data);
};

const playerTradeHistory = [];
const ITEM_EMOJI = {
  apples: "🍎",
  bread: "🍞",
  wood: "🪵",
  meat: "🥩",
  thread: "🧵",
  paint: "🎨",
  books: "📚",
  violin: "🎻",
  honey: "🍯",
  cloth: "🧶",
  fish: "🐟",
    sword: "⚔️", // Add this
  silk: "🎀", // Add this
  gold: "🥇", // Add this
  silver: "🥈", // Add this
  crown: "👑", // Add this
  scepter: "🪄", // Add this
  tools: "🔧" // Add this
};

const NPC_EMOJI = {
  "Baker Bina": "👩‍🍳",
  "Tailor Tara": "🧑‍🔧",
  "Butcher Basu": "🧔",
  "Woodcutter Vivek": "🪓",
  "Librarian Leela": "👩‍🏫",
  "Musician Manu": "🎸",
  "Beekeeper Bala": "🧑‍🌾",
  "Farmer Farah": "👩‍🌾",
  "Fisherman Faisal": "🧑‍✈️",
    "Weaver Will": "🧑‍🎨", // Add this
  "Blacksmith Bob": "🔨", // Add this
  "Jeweler Jana": "💎", // Add this
  "Royal Crafter": "👑" // Add this
};

/* -------------------------------------------
 * Quest Data (easy → hard)
 * Each quest contains its own NPCs and starting inventory.
 * ------------------------------------------ */




// Instead of simple goal, we'll have complex trading chains
const COMPLEX_QUESTS = [
  {
    id: 1,
    name: "The Merchant's First Deal",
    description: "Learn the art of chain trading to get a valuable sword",
    startingInventory: { wood: 2, apples: 3 },
    goal: { sword: 1 }, // Changed from finalGoal to goal
    minimumTrades: 3,
    timeLimit: 300,
    colorFrom: "from-purple-100", // Add missing color properties
    colorTo: "to-purple-50",
    
    // NPCs with allTrades property (not trades)
    npcs: [
      {
        name: "Tailor Tara",
        vibe: "I work with fabrics and threads!", // Add vibe for consistency
        allTrades: [ // Changed from trades to allTrades
          { wants: { wood: 1 }, offers: { thread: 1 } },
          { wants: { thread: 2, apples: 1 }, offers: { cloth: 1 } }
        ]
      },
      {
        name: "Weaver Will", 
        vibe: "I weave the finest materials!",
        allTrades: [ // Changed from trades to allTrades
          { wants: { thread: 1, apples: 2 }, offers: { cloth: 1 } },
          { wants: { thread: 1, honey: 1 }, offers: { silk: 1 } }
        ]
      },
      {
        name: "Blacksmith Bob",
        vibe: "I forge the strongest weapons!",
        allTrades: [ // Changed from trades to allTrades
          { wants: { cloth: 1, wood: 1 }, offers: { sword: 1 } },
          { wants: { silk: 1, wood: 1 }, offers: { sword: 1 } }
        ]
      },
      {
        name: "Beekeeper Bala",
        vibe: "Sweet honey for sweet deals!",
        allTrades: [ // Changed from trades to allTrades
          { wants: { apples: 2 }, offers: { honey: 1 } }
        ]
      }
    ]
  },
  
  // Add a second complex quest for progression
  {
    id: 2,
    name: "The Master Trader Challenge",
    description: "Complete a complex 4-step trading chain to get royal crown",
    startingInventory: { wood: 3, fish: 2, apples: 4 },
    goal: { crown: 1 },
    minimumTrades: 4,
    timeLimit: 400,
    colorFrom: "from-yellow-100",
    colorTo: "to-gold-50",
    
    npcs: [
      {
        name: "Fisherman Faisal",
        vibe: "Fresh fish for good trades!",
        allTrades: [
          { wants: { wood: 1 }, offers: { fish: 2 } },
          { wants: { apples: 3 }, offers: { fish: 1 } }
        ]
      },
      {
        name: "Tailor Tara",
        vibe: "Quality fabrics for discerning traders!",
        allTrades: [
          { wants: { fish: 2 }, offers: { thread: 3 } },
          { wants: { wood: 2 }, offers: { cloth: 1 } }
        ]
      },
      {
        name: "Jeweler Jana",
        vibe: "Precious gems and metals!",
        allTrades: [
          { wants: { thread: 3, apples: 1 }, offers: { gold: 1 } },
          { wants: { cloth: 1, fish: 1 }, offers: { silver: 1 } }
        ]
      },
      {
        name: "Royal Crafter",
        vibe: "I create items fit for royalty!",
        allTrades: [
          { wants: { gold: 1, wood: 1 }, offers: { crown: 1 } },
          { wants: { silver: 1, cloth: 1 }, offers: { scepter: 1 } }
        ]
      }
    ]
  }
]
const QUESTS = [
  // 1) Direct trade - Changed id from 1 to 3
  {
    id: 3, // Changed from 1
    name: "Snack Swap",
    description: "Trade your 🍎 for a warm, fresh 🍞.",
    startingInventory: { apples: 2, bread: 0 },
    goal: { bread: 1 },
    maxTrades: null,
    colorFrom: "from-amber-100",
    colorTo: "to-yellow-100",
    npcs: [
      {
        name: "Baker Bina",
        vibe: "Fresh bread! Apples welcome!",
        has: { bread: 1 },
        wants: { apples: 1 },
      },
      {
        name: "Tailor Tara",
        vibe: "I can stitch anything… for thread.",
        has: { cloth: 1 },
        wants: { thread: 1 },
      },
    ],
  },

  // 2) Two-step chain - Changed id from 2 to 4
  {
    id: 4, // Changed from 2
    name: "Dinner Plan",
    description: "Turn 🪵 wood into 🥩 meat through smart trades.",
    startingInventory: { wood: 2, meat: 0, thread: 0 },
    goal: { meat: 1 },
    maxTrades: null,
    colorFrom: "from-lime-100",
    colorTo: "to-emerald-100",
    npcs: [
      {
        name: "Tailor Tara",
        vibe: "Need wood for shelves. I can offer thread.",
        has: { thread: 1 },
        wants: { wood: 1 },
      },
      {
        name: "Butcher Basu",
        vibe: "Thread for tying roasts. Meat's on me.",
        has: { meat: 1 },
        wants: { thread: 1 },
      },
      {
        name: "Woodcutter Vivek",
        vibe: "I only trade wood for fish today.",
        has: { wood: 1 },
        wants: { fish: 1 },
      },
    ],
  },

  // 3) Multi-item goal - Changed id from 3 to 5
  {
    id: 5, // Changed from 3
    name: "Show & Tell",
    description: "Get 📚 a book for your report and 🎻 a violin for music class.",
    startingInventory: { paint: 1, honey: 1, books: 0, violin: 0 },
    goal: { books: 1, violin: 1 },
    maxTrades: null,
    colorFrom: "from-sky-100",
    colorTo: "to-cyan-100",
    npcs: [
      {
        name: "Librarian Leela",
        vibe: "Honey for late-night reading snacks.",
        has: { books: 1 },
        wants: { honey: 1 },
      },
      {
        name: "Musician Manu",
        vibe: "I love art! Paint for a violin.",
        has: { violin: 1 },
        wants: { paint: 1 },
      },
      {
        name: "Beekeeper Bala",
        vibe: "I'll give honey for apples.",
        has: { honey: 1 },
        wants: { apples: 2 },
      },
    ],
  },

  // 4) Harder multi-item - Changed id from 4 to 6
  {
  id: 6,
  name: "Picnic Prep (Limited Turns!)",
  description: "Collect 🥩 meat, 🧶 cloth, and 🍎 apples for the big picnic — you only have 6 trades!",
  startingInventory: { wood: 3, fish: 2, cloth: 0, apples: 0, meat: 0, bread: 2 }, // Added 1 more wood
  goal: { meat: 1, cloth: 1, apples: 2 },
  maxTrades: 6,
  colorFrom: "from-rose-100",
  colorTo: "to-pink-100",
  npcs: [
    {
      name: "Tailor Tara",
      vibe: "Fish for fabric swap!",
      has: { cloth: 1 },
      wants: { fish: 2 },
    },
    {
      name: "Farmer Farah",
      vibe: "Soft cloth for crunchy apples.",
      has: { apples: 2 },
      wants: {wood: 2 },
    },
    {
      name: "Butcher Basu",
      vibe: "Need wood for smoking meat.",
      has: { meat: 1 },
      wants: { bread: 2 },
    },
    {
      name: "Fisherman Faisal",
      vibe: "Fresh fish for bread!",
      has: { fish: 2 }, // Changed: gives more fish
      wants: { bread: 1 },
    },
    // Add one more NPC for flexibility
    {
      name: "Woodcutter Vivek",
      vibe: "I'll trade wood for bread.",
      has: { wood: 2 },
      wants: { bread: 1 },
    },
  ],
},
];





const analyzePlayerPath = (tradeHistory, questData) => {
  const optimalPath = questData.tradingChain.optimalPath
  const playerPath = tradeHistory.map(trade => ({
    from: trade.gave,
    to: trade.received,
    npc: trade.npcName
  }))
  
  // Check if player found optimal path
  const isOptimalPath = compareTradeSequences(playerPath, optimalPath)
  
  // Check if player found any valid alternative
  const alternativeMatch = questData.tradingChain.alternativePaths.find(path => 
    compareTradeSequences(playerPath, path)
  )
  
  return {
    pathType: isOptimalPath ? 'optimal' : alternativeMatch ? 'alternative' : 'custom',
    efficiency: optimalPath.length / playerPath.length,
    isValid: checkPathValidity(playerPath, questData.finalGoal)
  }
}

const calculateQuestScore = (questData) => {
  const { tradesUsed, timeElapsed, minimumTrades, timeLimit, pathType } = questData
  
  let baseScore = 100
  let bonuses = {
    efficiency: 0,
    speed: 0,
    perfectPath: 0,
    character: 0
  }
  
  // Efficiency bonus (more points for fewer trades)
  if (tradesUsed === minimumTrades) {
    bonuses.efficiency = 100 // Perfect efficiency
  } else if (tradesUsed === minimumTrades + 1) {
    bonuses.efficiency = 50  // Good efficiency
  }
  
  // Speed bonus
  const timeRatio = timeElapsed / timeLimit
  if (timeRatio < 0.5) bonuses.speed = 75      // Very fast
  else if (timeRatio < 0.75) bonuses.speed = 50 // Fast
  else if (timeRatio < 1.0) bonuses.speed = 25  // On time
  
  // Perfect path discovery bonus
  if (pathType === 'optimal') bonuses.perfectPath = 100
  
  // Character appearance bonus (based on outfit appropriateness)
  bonuses.character = calculateCharacterBonus(character.outfit)
  
  return {
    baseScore,
    bonuses,
    totalScore: baseScore + Object.values(bonuses).reduce((a, b) => a + b, 0)
  }
}



const TradeSelectionModal = ({ npc, trades, onSelect, onCancel }) => (
  <AnimatePresence>
    {trades && npc && (
      <motion.div 
        className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div 
          className="bg-white rounded-2xl p-6 max-w-md w-full"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
        >
          <h3 className="text-xl font-bold mb-4">Choose a trade with {npc.name}</h3>
          
          {trades.map((trade, index) => (
            <button
              key={index}
              onClick={() => {
                console.log('🎯 Modal trade button clicked:', trade);
                onSelect(trade);
              }}
              className="w-full p-4 mb-3 border rounded-lg hover:bg-gray-50 text-left transition-colors"
            >
              <div className="flex justify-between items-center">
                <div>
                  <strong>Give:</strong> {formatItems(trade.wants)}
                </div>
                <div>→</div>
                <div>
                  <strong>Get:</strong> {formatItems(trade.offers)}
                </div>
              </div>
            </button>
          ))}
          
          <button
            onClick={() => {
              console.log('❌ Modal cancel clicked');
              onCancel();
            }}
            className="w-full mt-4 p-2 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

// Helper function to format items for display
const formatItems = (items) => {
  return Object.entries(items)
    .map(([item, qty]) => `${qty}x ${item}`)
    .join(", ");
};


/* -------------------------------------------
 * Small UI helpers
 * ------------------------------------------ */
const Card = ({ children, className = "", whileHover = { scale: 1.02 } }) => (
  <motion.div
    whileHover={whileHover}
    className={`rounded-2xl shadow-lg border border-black/5 bg-white ${className}`}
  >
    {children}
  </motion.div>
);

const badgeTone = {
  emerald:
    "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200",
  amber:
    "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200",
  sky: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200",
  rose: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200",
};

const SectionTitle = ({ children }) => (
  <h3 className="text-xl sm:text-2xl font-extrabold text-emerald-700 flex items-center gap-2">
    {children}
  </h3>
);

/* -------------------------------------------
 * Celebration Modal
 * ------------------------------------------ */


function CelebrationModal({ open, title, subtitle, onNext, onClose, isFinal,isLastQuest }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Simple confetti-like emojis */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[..."🎉✨🎊⭐️💫"].map((em, i) => (
              <motion.div
                key={i}
                className="absolute text-3xl"
                initial={{
                  x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 300),
                  y: -50,
                  rotate: 0,
                  opacity: 0,
                }}
                animate={{
                  y: (typeof window !== "undefined" ? window.innerHeight : 600) + 50,
                  rotate: 360,
                  opacity: 1,
                }}
                transition={{
                  duration: 2.3 + Math.random() * 1.4,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                {em}
              </motion.div>
            ))}
          </div>

          <motion.div
            className="relative w-full max-w-md rounded-3xl bg-gradient-to-br from-emerald-50 to-sky-50 shadow-2xl border border-emerald-200 p-6 text-center"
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
              🏁
            </motion.div>
            <h2 className="text-2xl font-extrabold text-emerald-700">{title}</h2>
            <p className="text-emerald-900/80 mt-1">{subtitle}</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {!isFinal && (
                <button
                  onClick={onNext}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold shadow hover:bg-emerald-600 active:scale-95 transition"
                >
                  {isLastQuest ? "Continue Story ➡️" : "Next Quest ➡️"}
                </button>
              )}      
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-700 font-bold shadow hover:bg-emerald-50 active:scale-95 transition"
              >
                {isLastQuest ? "Continue Story ➡️" : "Next Quest ➡️"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------
 * Inventory Grid
 * ------------------------------------------ */
function InventoryGrid({ inventory }) {
  return (
    <Card className="p-4">
      <SectionTitle>📦 Your Inventory</SectionTitle>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {Object.entries(inventory).map(([item, qty]) => (
          <motion.div
            key={item}
            whileHover={{ scale: 1.04 }}
            className="rounded-xl border border-gray-200 bg-white p-3 text-center shadow-sm"
          >
            <div className="text-3xl">{ITEM_EMOJI[item] || "🧩"}</div>
            <div className="mt-1 font-semibold capitalize text-gray-700">{item}</div>
            <div className="mt-0.5 text-emerald-700 font-bold">{qty}</div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

/* -------------------------------------------
 * NPC Card
 * ------------------------------------------ */

function NpcCard({ npc, onTrade, onSelect, disabled, inventory, isSelected }) {
  // Move the function inside the component or define it here
  const findAvailableTradesForNPC = (npc, playerInventory) => {
    // Check if this is a complex quest NPC (has allTrades) or regular quest NPC (has wants/has)
    if (npc.allTrades) {
      return npc.allTrades.filter(trade => {
        // Check if player has required items
        return Object.entries(trade.wants).every(([item, qty]) => 
          (playerInventory[item] || 0) >= qty
        );
      });
    } else {
      // For regular quests, convert the simple wants/has to trade format
      const canTrade = Object.entries(npc.wants || {}).every(([item, qty]) => 
        (playerInventory[item] || 0) >= qty
      );
      
      if (canTrade && npc.wants && npc.has) {
        return [{
          wants: npc.wants,
          offers: npc.has
        }];
      } else {
        return [];
      }
    }
  };

  const formatItems = (items) => {
    return Object.entries(items)
      .map(([item, qty]) => `${qty}x ${ITEM_EMOJI[item] || "🧩"} ${item}`)
      .join(", ");
  };

  const availableTrades = findAvailableTradesForNPC(npc, inventory);
  
  return (
    <Card className={`p-4 bg-gradient-to-br from-yellow-50 to-amber-50 ${
      disabled ? "opacity-60" : ""
    } ${isSelected ? "ring-2 ring-blue-400 ring-opacity-75 shadow-lg" : ""} cursor-pointer transition-all duration-200`}>
      
      {/* Clickable NPC header for selection */}
      <div 
        className="flex items-center gap-3 hover:bg-amber-100/50 rounded-lg p-2 -m-2 transition-colors"
        onClick={() => onSelect && onSelect()}
      >
        <div className="text-4xl">{NPC_EMOJI[npc.name] || "🧑"}</div>
        <div className="flex-1">
          <div className="text-lg font-extrabold text-amber-700 flex items-center gap-2">
            {npc.name}
            {isSelected && <span className="text-blue-500">👁️</span>}
          </div>
          <div className={badgeTone.rose}>{npc.vibe}</div>
        </div>
      </div>

      <div className="mt-3 space-y-2 text-sm">
        <div className="font-bold text-amber-800">Available Trades:</div>
        {availableTrades.length > 0 ? (
          availableTrades.map((trade, index) => (
            <div key={index} className="p-2 bg-white rounded border hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-center">
                <span>Give: {formatItems(trade.wants)}</span>
                <span>→</span>
                <span>Get: {formatItems(trade.offers)}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-500 italic">No trades available with current items</div>
        )}
      </div>

      <div className="mt-3">
        <button
                    onClick={(e) => {
            e.stopPropagation(); // Prevent event bubbling
            console.log('🎯 Trade button clicked in NpcCard for:', npc.name);
            if (onTrade) {
              onTrade();
            } else {
              console.log('❌ onTrade prop is missing!');
            }
          }}
          disabled={disabled || availableTrades.length === 0}
          className={`w-full rounded-xl text-white font-extrabold py-2 shadow active:scale-95 transition ${
            disabled || availableTrades.length === 0
              ? "bg-gray-300 cursor-not-allowed" 
              : "bg-amber-400 hover:bg-amber-500"
          }`}
        >
          {availableTrades.length === 0 ? "No Trades Available" : "Trade 🤝"}
        </button>
      </div>
    </Card>
  );
}

/* -------------------------------------------
 * NPC Card
 * ------------------------------------------ */

//}

/* -------------------------------------------
 * Quest Card
 * ------------------------------------------ */
function QuestCard({ quest, onSelect }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={`text-left rounded-2xl border border-black/5 shadow-lg p-4 bg-gradient-to-br ${quest.colorFrom} ${quest.colorTo}`}
    >
      <div className="text-2xl font-extrabold text-emerald-800 flex items-center gap-2">
        🎯 {quest.name}
      </div>
      <div className="text-emerald-900/80 mt-1">{quest.description}</div>
      <div className="mt-3 font-semibold text-emerald-700">Goal:</div>
      <ul className="mt-1 space-y-1 text-sm">
        {Object.entries(quest.goal).map(([item, qty]) => (
          <li key={item} className="flex items-center gap-2">
            <span className="text-xl">{ITEM_EMOJI[item] || "🧩"}</span>
            <span className="capitalize">{item}</span>
            <span className={badgeTone.amber}>x{qty}</span>
          </li>
        ))}
      </ul>
      {quest.maxTrades && (
        <div className="mt-2">
          <span className={badgeTone.rose}>Max Trades: {quest.maxTrades}</span>
        </div>
      )}
    </motion.button>
  );
}
const recordTrade = (tradeData) => {
  // For now, just log it - you can implement proper tracking later
  console.log('Trade recorded:', tradeData);
};

const generateFeedback = (pathAnalysis, completionData) => {
  // Generate feedback based on performance
  return pathAnalysis.isOptimalPath ? 
    "Perfect! You found the optimal path!" : 
    "Good job! Try to find a more efficient path next time.";
};

// Add missing variables


/* -------------------------------------------
 * Main Component
 * ------------------------------------------ */
export default function BarterQuestProgressive({ onGameComplete, isStoryMode = false }) {
  const [tradeOptions, setTradeOptions] = useState(null);
  const [questIndex, setQuestIndex] = useState(0); 
  // XP System integration
  const [stuckModalOpen, setStuckModalOpen] = useState(false);
  const { reportCompletion, isCompleted, totalXP } = useGameProgress('barterSystem');
  const [showXPNotification, setShowXPNotification] = useState(false);
  const [xpNotificationData, setXpNotificationData] = useState(null);
  const [questStartTime] = useState(Date.now());// start at easiest quest
  //const { reportCompletion, isCompleted } = useGameProgress('barterSystem');
  const ALL_QUESTS = [
  ...COMPLEX_QUESTS,
  ...QUESTS,
   
];
  const quest = ALL_QUESTS[questIndex];
  
  
  const isLastQuest = questIndex === ALL_QUESTS.length - 1;
  const currentQuest = ALL_QUESTS[questIndex];
  const isQuestComplete = currentQuest?.id === 6; 



  // Character-related state
  
  const [tradeHistory, setTradeHistory] = useState([]);
  const [selectedNPC, setSelectedNPC] = useState(null);
  const [lastTradeResult, setLastTradeResult] = useState(null);
  const [isThinking, setIsThinking] = useState(false);
  const [animationController] = useState(() => new AnimationController());



  const [inventory, setInventory] = useState(() => {
    return quest?.startingInventory ? { ...quest.startingInventory } : {};
  });
  const [tradesUsed, setTradesUsed] = useState(0);
  const [toast, setToast] = useState("");
  const [celebrateOpen, setCelebrateOpen] = useState(false);

const getUnlockedItems = (totalXP) => {
  const unlocks = [];
  if (totalXP >= 50) unlocks.push('🎩 Basic Trading Hat');
  if (totalXP >= 100) unlocks.push('👔 Trader Vest');
  if (totalXP >= 200) unlocks.push('🏅 Merchant Badge');
  if (totalXP >= 300) unlocks.push('💼 Master Trader Briefcase');
  if (totalXP >= 500) unlocks.push('👑 Trading Crown');
  return unlocks;
};

// Add this function after your other functions
const checkIfStuck = () => {
  // If goal is met, not stuck
  if (isGoalMet()) {
    return false;
  }

  // Simple check: count total available trades across all NPCs
  let totalAvailableTrades = 0;

  quest.npcs.forEach(npc => {
    if (npc.allTrades) {
      // For complex quests (allTrades)
      npc.allTrades.forEach(trade => {
        const canTrade = Object.entries(trade.wants).every(([item, qty]) => 
          (inventory[item] || 0) >= qty
        );
        if (canTrade) totalAvailableTrades++;
      });
    } else if (npc.wants && npc.has) {
      // For simple quests (wants/has)
      const canTrade = Object.entries(npc.wants).every(([item, qty]) => 
        (inventory[item] || 0) >= qty
      );
      if (canTrade) totalAvailableTrades++;
    }
  });

  console.log(`🔍 Total available trades: ${totalAvailableTrades}`);
  return totalAvailableTrades === 0;
};

// Add this function
const resetCurrentQuest = () => {
  console.log('🔄 Resetting current quest:', quest.name);
  
  // Show warning about XP
  if (isCompleted) {
    setToast("🔄 Quest reset! Note: You won't earn XP again for this quest.");
  } else {
    setToast("🔄 Quest reset! Try a different trading strategy.");
  }
  
  // Reset to starting inventory
  if (quest?.startingInventory) {
    setInventory({ ...quest.startingInventory });
  }
  
  // Reset other quest state
  setTradesUsed(0);
  setTradeHistory([]);
  setSelectedNPC(null);
  setLastTradeResult(null);
  setIsThinking(false);
  setStuckModalOpen(false);
};

  // When quest changes, reset inventory/counters
React.useEffect(() => {

    console.log('🔄 tradeOptions changed:', tradeOptions);
  if (tradeOptions) {
    console.log('📋 Available trades in modal:', tradeOptions.trades);
    console.log('👤 NPC for modal:', tradeOptions.npc.name);
  } 
  console.log('=== NPC STRUCTURE CHECK ===');
    quest.npcs.forEach((npc, index) => {
      console.log(`NPC ${index}:`, npc.name);
      console.log('Has allTrades:', !!npc.allTrades);
      console.log('Has wants:', !!npc.wants);
      console.log('Has has:', !!npc.has);
      if (npc.allTrades) {
        console.log('AllTrades:', npc.allTrades);
      }
      if (npc.wants) {
        console.log('Wants:', npc.wants);
      }
      if (npc.has) {
        console.log('Has:', npc.has);
      }
      console.log('---');
    });

  console.log('Quest changed to:', questIndex, quest.name);
  if (quest?.startingInventory) {
    console.log('Resetting inventory to:', quest.startingInventory); 
    setInventory({ ...quest.startingInventory });
  }
  setTradesUsed(0);
  setTradeHistory([]);
  setSelectedNPC(null);
  setLastTradeResult(null); // Make sure this is reset
  setIsThinking(false);
  setToast("");
  setCelebrateOpen(false);
  setTradeOptions(null);
  
  
  // Clear any pending timeouts that might interfere
  setTimeout(() => {
    setLastTradeResult(null);
    setSelectedNPC(null);
  }, 100);

   console.log('Quest reset complete');
}, [questIndex,quest]);

useEffect(() => {
  
  if (celebrateOpen) {
    // Save completed quest count for character progression
    const completedQuests = parseInt(localStorage.getItem('completedQuests') || '0');
    localStorage.setItem('completedQuests', (completedQuests + 1).toString());
    
    // Trigger special celebration animation
    setLastTradeResult({ 
      quality: 'excellent', 
      trade: { 
        type: 'quest_complete',
        questId: quest.id,
        timestamp: Date.now() 
      } 
    });
  }
}, [celebrateOpen, quest.id]); // Removed isCompleted and isStoryMode from dependencies

  const canTradeWith = (npc) => {
    for (const item in npc.wants) {
      if ((inventory[item] || 0) < npc.wants[item]) return false;
    }
    return true;
  };

const isGoalMet = (inv = inventory) => {
  const goalToCheck = quest.finalGoal || quest.goal;
  console.log('Checking goal:', goalToCheck, 'against inventory:', inv); // Debug
  
  const result = Object.entries(goalToCheck).every(([item, qty]) => 
    (inv[item] || 0) >= qty
  );
  
  console.log('Goal met:', result); // Debug
  return result;
};

// Thinking timer - triggers when player is inactive
useEffect(() => {
  const thinkingTimer = setTimeout(() => {
    setIsThinking(true);
  }, 8000); // Start thinking after 8 seconds of inactivity

  return () => {
    clearTimeout(thinkingTimer);
    setIsThinking(false);
  };
}, [tradesUsed, inventory]); // Reset timer when player makes moves

// Add this after your other useEffect hooks
useEffect(() => {
  console.log('🔄 Quest index changed to:', questIndex);
  console.log('🎯 Current quest:', quest?.name);
  console.log('📦 Starting inventory:', quest?.startingInventory);
}, [questIndex, quest]);

const tradeWithNPC = (npc) => {

  console.log('=== TRADE ATTEMPT ===');
  console.log('tradeWithNPC called with:', npc.name);
  console.log('Current quest:', quest.name);
  console.log('Trades used:', tradesUsed, 'Max trades:', quest.maxTrades);
  console.log('Current inventory:', inventory);
  console.log('NPC data:', npc);

  if (quest.maxTrades && tradesUsed >= quest.maxTrades) {
    console.log('❌ Max trades reached!');
    setToast("⚠️ No trades left! Try a new strategy next time.");
    return;
  }

  // Simple function to find available trades
  const findAvailableTrades = (npc, playerInventory) => {
    console.log('Finding trades for NPC:', npc.name);
    console.log('NPC has allTrades:', !!npc.allTrades);
    console.log('NPC has wants/has:', !!npc.wants, !!npc.has);
    
    if (npc.allTrades) {
      const availableTrades = npc.allTrades.filter(trade => {
        console.log('Checking trade:', trade);
        const canTrade = Object.entries(trade.wants).every(([item, qty]) => {
          const hasEnough = (playerInventory[item] || 0) >= qty;
          console.log(`Need ${qty} ${item}, have ${playerInventory[item] || 0}, can trade: ${hasEnough}`);
          return hasEnough;
        });
        return canTrade;
      });
      console.log('Available trades from allTrades:', availableTrades);
      return availableTrades;
    } else {
      const canTrade = Object.entries(npc.wants || {}).every(([item, qty]) => {
        const hasEnough = (playerInventory[item] || 0) >= qty;
        console.log(`Need ${qty} ${item}, have ${playerInventory[item] || 0}, can trade: ${hasEnough}`);
        return hasEnough;
      });
      
      console.log('Can trade with simple NPC:', canTrade);
      
      if (canTrade && npc.wants && npc.has) {
        return [{
          wants: npc.wants,
          offers: npc.has
        }];
      } else {
        return [];
      }
    }
  };

  const availableTrades = findAvailableTrades(npc, inventory);
  
  if (availableTrades.length === 0) {
    console.log('❌ No valid trades available');
    setToast(`❌ No valid trades available with ${npc.name}`);
    return;
  }

  if (availableTrades.length > 1) {
        console.log('Multiple trades available, showing options');
    setTradeOptions({ npc, trades: availableTrades });
    return;
  }

  // Execute the single available trade
   console.log('✅ Executing single trade:', availableTrades[0]);
  const trade = availableTrades[0];
  executeTrade(npc, trade);
  const next = { ...inventory };

  // Remove items player is giving
  Object.entries(trade.wants).forEach(([item, qty]) => {
    next[item] = (next[item] || 0) - qty;
  });

  // Add items player is receiving
  Object.entries(trade.offers).forEach(([item, qty]) => {
    next[item] = (next[item] || 0) + qty;
  });

  setInventory(next);
  setTradesUsed(t => t + 1);
  setToast(`✅ Traded with ${npc.name}!`);

  if (isGoalMet(next)) {
    setTimeout(() => setCelebrateOpen(true), 300);
  }
  
};

// Helper function to find available trades
const findAvailableTradesForNPC = (npc, playerInventory) => {
  return npc.allTrades.filter(trade => {
    // Check if player has required items
    return Object.entries(trade.wants).every(([item, qty]) => 
      (playerInventory[item] || 0) >= qty
    );
  });
};

// Execute a specific trade
const executeTrade = (npc, trade) => {
  const next = { ...inventory };

  // Remove items player is giving
  Object.entries(trade.wants).forEach(([item, qty]) => {
    next[item] = (next[item] || 0) - qty;
  });

  // Add items player is receiving
  Object.entries(trade.offers).forEach(([item, qty]) => {
    next[item] = (next[item] || 0) + qty;
  });

  // Analyze trade quality for character reaction
  const gameContext = {
    currentInventory: inventory,
    questGoal: quest.goal || quest.finalGoal,
    minimumTrades: quest.minimumTrades,
    currentTradeCount: tradesUsed,
    optimalPath: quest.optimalPath // if you have this
  };

  const tradeQuality = analyzeTradeQuality({
    wants: trade.wants,
    offers: trade.offers
  }, gameContext);

  // Record trade with quality analysis
  const tradeRecord = {
    npc: npc.name,
    gave: trade.wants,
    received: trade.offers,
    quality: tradeQuality,
    timestamp: Date.now()
  };

  setTradeHistory(prev => [...prev, tradeRecord]);
    setLastTradeResult({ 
    quality: tradeQuality, 
    trade: tradeRecord,
    timestamp: Date.now() // Add timestamp to force re-render
  });
  setInventory(next);
  setTradesUsed(t => t + 1);
  setIsThinking(false); // Reset thinking state
  
  setToast(`✅ Traded with ${npc.name}! (${tradeQuality} trade)`);

  setTimeout(() => {
    setLastTradeResult(null);
  }, 4000);

 if (isGoalMet(next)) {
    // Calculate completion data for XP system
    const completionData = {
      questId: quest.id,
      questName: quest.name,
      tradesUsed: tradesUsed + 1, // +1 because we haven't updated the counter yet
      minimumTrades: quest.minimumTrades || (tradesUsed + 1),
      efficiency: quest.minimumTrades ? quest.minimumTrades / (tradesUsed + 1) : 1.0,
      timeElapsed: Date.now() - questStartTime,
      timeLimit: quest.timeLimit,
      questCompleted: true,
      tradeHistory: [...tradeHistory, tradeRecord]
    };
    window.lastCompletionData = completionData;
    setTimeout(() => setCelebrateOpen(true), 300);
  }else{
        setTimeout(() => {
      if (checkIfStuck()) {
        console.log('🚫 Player appears to be stuck!');
        setStuckModalOpen(true);
      }
    }, 1000);
  }
};

const handleNPCSelect = (npc) => {
  console.log('NPC selected:', npc.name);
  setSelectedNPC(npc);
  setIsThinking(false);
};

const analyzeQuestCompletion = () => {
  const completionData = {
    tradesUsed,
    timeElapsed: Date.now() - questStartTime,
    minimumTrades: quest.minimumTrades,
    timeLimit: quest.timeLimit,
    tradeHistory: playerTradeHistory
  };

  // Analyze the path taken
  const pathAnalysis = analyzePlayerPath(completionData);
  
  // Calculate score
  const scoreData = calculateQuestScore(completionData, pathAnalysis);
  
  // Show completion modal with detailed feedback
  setCelebrationData({
    ...scoreData,
    pathAnalysis,
    isComplete: true
  });
  
  setCelebrateOpen(true);
};

const DebugTradeAnalysis = ({ lastTradeResult }) => {
  if (!lastTradeResult) return null;
  
  return (
    <div className="fixed top-4 right-4 bg-black text-white p-2 rounded text-xs z-50">
      <div>Last Trade Quality: {lastTradeResult.quality}</div>
      <div>Timestamp: {lastTradeResult.timestamp}</div>
    </div>
  );
};

const analyzePlayerPath = (completionData) => {
  const { tradeHistory, minimumTrades } = completionData;
  
  // Check if player found optimal path
  const isOptimalPath = tradeHistory.length === minimumTrades;
  
  // Calculate efficiency
  const efficiency = minimumTrades / tradeHistory.length;
  
  return {
    isOptimalPath,
    efficiency,
    pathType: isOptimalPath ? 'optimal' : 'alternative',
    extraTrades: tradeHistory.length - minimumTrades
  };
};

const calculateQuestScore = (completionData, pathAnalysis) => {
  const { tradesUsed, timeElapsed, timeLimit } = completionData;
  
  let baseScore = 100;
  let bonuses = {
    efficiency: pathAnalysis.isOptimalPath ? 100 : Math.max(0, 50 - (pathAnalysis.extraTrades * 10)),
    speed: timeElapsed < timeLimit * 0.5 ? 75 : timeElapsed < timeLimit ? 25 : 0,
    perfectPath: pathAnalysis.isOptimalPath ? 100 : 0
  };
  
  return {
    baseScore,
    bonuses,
    totalScore: baseScore + Object.values(bonuses).reduce((a, b) => a + b, 0),
    feedback: generateFeedback(pathAnalysis, completionData)
  };
};

// Fix your nextQuest function
const nextQuest = () => {
  setCelebrateOpen(false);
  
  // Clear all character states
  setLastTradeResult(null);
  setSelectedNPC(null);
  setIsThinking(false);
  setTradeHistory([]);
  
  // Check if we've completed the final quest using questIndex
 
  
  if (isLastQuest) {
    // All barter quests completed - move to next simulation
    console.log('🎉 All barter quests completed! Moving to next simulation...');
    
    if (onGameComplete) {
      // Call the parent's completion handler to move to next simulation
      onGameComplete({
        gameId: 'barterSystem',
        completed: true,
        totalQuests: ALL_QUESTS.length,
        finalQuestId: quest?.id || questIndex,
        finalXP: totalXP
      });
    }
    return; // Don't continue with quest progression
  }
  
  // Move to next quest
  const nextQuestIndex = questIndex + 1;
  
  console.log('Moving from quest', questIndex, 'to quest', nextQuestIndex);
  
  setQuestIndex(nextQuestIndex);
  
  // Force reset inventory to new quest's starting inventory
  const nextQuest = ALL_QUESTS[nextQuestIndex];
  if (nextQuest?.startingInventory) {
    console.log('Setting new inventory:', nextQuest.startingInventory);
    setInventory({ ...nextQuest.startingInventory });
  }
  
  // Reset trades counter
  setTradesUsed(0);
  
  setToast("➡️ New quest unlocked! Let's go!");
};

  const keepExploring = () => setCelebrateOpen(false);

const resetAll = () => {
  setQuestIndex(0);
  const firstQuest = ALL_QUESTS[0]; // Change from QUESTS to ALL_QUESTS
  if (firstQuest?.startingInventory) {
    setInventory({ ...firstQuest.startingInventory });
  }
  setTradesUsed(0);
  setToast("");
  setCelebrateOpen(false);
};

    console.log('Current quest:', quest);
  console.log('Quest NPCs:', quest.npcs);
  console.log('Current inventory:', inventory);
  console.log('Trades used:', tradesUsed);



  console.log('Current quest:', currentQuest);
  console.log('Quest index:', questIndex);
  console.log('Is last quest:', isLastQuest);

  if (!quest || !ALL_QUESTS || questIndex >= ALL_QUESTS.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-emerald-100 p-6 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-emerald-700 mb-4">Loading Quest...</h2>
          <div className="text-emerald-600">
            Quest Index: {questIndex} | Total Quests: {ALL_QUESTS.length}
          </div>
          <button
            onClick={() => {
              setQuestIndex(0);
              setInventory(ALL_QUESTS[0]?.startingInventory || {});
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold shadow hover:bg-emerald-600"
          >
            Reset to First Quest
          </button>
        </div>
      </div>
    );
  }



  return (
    
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-sky-50 to-emerald-100 p-6">
      <DebugTradeAnalysis lastTradeResult={lastTradeResult} />
          <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
    >
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-800 flex items-center gap-3">
          🌾 Barter Quest — Easy to Hard
          <span className={badgeTone.sky}>Learn by Trading!</span>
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

      <div className="flex items-center gap-3">
        <button
          onClick={resetAll}
          className="px-4 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-700 font-bold shadow hover:bg-emerald-50 active:scale-95 transition"
        >
          Reset All 🔁
        </button>
      </div>
    </motion.header>

      <main className="max-w-6xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Quest panel + inventory + status */}
{/* Left: Quest panel + character + inventory */}
        <div className="space-y-4">
          {/* Quest Info */}
          <Card className={`p-4 bg-gradient-to-br ${quest.colorFrom} ${quest.colorTo}`}>
            <div className="flex items-center justify-between">
              <SectionTitle>🎯 Current Quest</SectionTitle>
              <div className={badgeTone.emerald}>#{quest.id} / {ALL_QUESTS.length}</div>
            </div>
            <div className="mt-2 text-emerald-900/80">{quest.description}</div>

              <button 
                onClick={() => {
                  const stuck = checkIfStuck();
                  console.log('Manual stuck check:', stuck);
                  if (stuck) {
                    setStuckModalOpen(true);
                  } else {
                    setToast("You still have trades available! Keep looking.");
                  }
                }}
                className="bg-yellow-500 text-white px-4 py-2 rounded mt-2 ml-2"
              >
                Am I Stuck? 🤔
              </button>

            <div className="mt-4 font-bold text-emerald-700">Goal:</div>
            <ul className="mt-1 space-y-1">
              {Object.entries(quest.finalGoal || quest.goal || {}).map(([item, qty]) => (
                <li
                  key={item}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 border ${
                    (inventory[item] || 0) >= qty
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{ITEM_EMOJI[item] || "🧩"}</span>
                    <span className="capitalize font-semibold">{item}</span>
                  </div>
                  <div className="font-bold text-emerald-700">
                    {(inventory[item] || 0)} / {qty}
                  </div>
                </li>
              ))}
            </ul>

            {quest.maxTrades && (
              <div className="mt-3">
                <span className={badgeTone.rose}>Trades Used: {tradesUsed} / {quest.maxTrades}</span>
              </div>
            )}
            
            {quest.minimumTrades && (
              <div className="mt-3">
                <span className={badgeTone.sky}>
                  Minimum Trades: {quest.minimumTrades} | Your Trades: {tradesUsed}
                </span>
              </div>
            )}
          </Card>

          {/* Trading Character Display */}
          <Card className="p-4">
            <SectionTitle>🧑‍💼 Your Trading Avatar</SectionTitle>
            <div className="mt-3">
              <TradingCharacter
                selectedNPC={selectedNPC}
                lastTradeResult={lastTradeResult}
                currentInventory={inventory}
                availableNPCs={quest.npcs}
                isThinking={isThinking}
                questIndex={questIndex}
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

          <InventoryGrid inventory={inventory} />

          {/* Toast */}
          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="rounded-xl border border-emerald-200 bg-white p-3 shadow text-emerald-800 font-semibold"
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: NPCs */}
        <div className="lg:col-span-2">
          <Card className="p-4">
            <SectionTitle>🤝 Villagers to Trade With</SectionTitle>
            <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {quest.npcs.map((npc) => {
                
                  const disabled = (quest.maxTrades && tradesUsed >= quest.maxTrades) || false;
                    console.log(`NPC ${npc.name} disabled:`, disabled, 'maxTrades:', quest.maxTrades, 'tradesUsed:', tradesUsed);
                return (
                  <motion.div
                    key={npc.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                  <NpcCard
                    npc={npc}
                    onTrade={() => {
                      console.log('Trade button clicked for:', npc.name); // Debug log
                      tradeWithNPC(npc);
                    }}
                    onSelect={() => {
                      console.log('Select button clicked for:', npc.name); // Debug log
                      handleNPCSelect(npc);
                    }}
                    disabled={disabled}
                    inventory={inventory}
                    isSelected={selectedNPC?.name === npc.name} // Add this
                  />
                  </motion.div>
                );
              })}
            </div>
            <div className="mt-3 text-xs text-gray-500">
              Tip: If someone won’t trade with you, try a different villager to
              get what they want first. That’s how **barter chains** work!
            </div>
          </Card>
        </div>
      </main>

      {/* Celebration */}

      
          <CelebrationModal
          
            open={celebrateOpen}
            title={isLastQuest ? "Barter System Complete!" : "Quest Complete!"}
            subtitle={
              isLastQuest
                ? "Amazing! You've mastered the barter system! Ready for the next challenge! 🚀"
                : "Great job! Ready for the next quest?"
            }
            isFinal={isLastQuest}
            isLastQuest={isLastQuest}
// In your CelebrationModal onNext function:
            onNext={() => {
              if (window.lastCompletionData) {
                console.log('🎉 Reporting quest completion from modal:', window.lastCompletionData);
                try {
                  const xpResult = reportCompletion(window.lastCompletionData);
                  console.log('📊 XP Result:', xpResult);
                  
                  if (xpResult.alreadyCompleted) {
                    // Show different message for repeat completions
                    setToast("Quest completed again! (No additional XP - already earned)");
                  } else if (xpResult && xpResult.xpEarned > 0) {
                    setXpNotificationData(xpResult);
                    setShowXPNotification(true);
                  }
                } catch (error) {
                  console.error('❌ Error reporting completion:', error);
                }
                window.lastCompletionData = null;
              }
              nextQuest();
            }}
            onClose={keepExploring}
          />
          <TradeSelectionModal
      npc={tradeOptions?.npc}
      trades={tradeOptions?.trades}
      onSelect={(trade) => {
        console.log('✅ Trade selected:', trade);
        if (tradeOptions?.npc) {
          executeTrade(tradeOptions.npc, trade);
        }
        setTradeOptions(null); // Close modal
      }}
      onCancel={() => {
        console.log('❌ Trade cancelled');
        setTradeOptions(null); // Close modal
      }}
    />
          <StuckModal
        open={stuckModalOpen}
        onTryAgain={resetCurrentQuest}
        onClose={() => setStuckModalOpen(false)}
      />
      <XPNotification
    isOpen={showXPNotification}
    xpEarned={xpNotificationData?.xpEarned}
    newUnlocks={xpNotificationData?.newUnlocks}
    onClose={() => setShowXPNotification(false)}
  />
    </div>
  
  );
}

