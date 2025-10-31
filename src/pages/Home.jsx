// src/pages/Home.jsx
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCharacter } from "../components/character/CharacterContext"
import useGameProgressStore from "../store/gameProgressStore"

export function Home() {
  const { character, getTotalItemsOwned } = useCharacter()
  const hasCharacter = character && getTotalItemsOwned() > 0
  
  // Get XP and progress data
  const totalXP = useGameProgressStore(state => state.totalXP)
  const completedGames = useGameProgressStore(state => state.completedGames)
  const getAvailableChapters = useGameProgressStore(state => state.getAvailableChapters)
  const getNextUnlock = useGameProgressStore(state => state.getNextUnlock)
  
  const availableChapters = getAvailableChapters()
  const nextUnlock = getNextUnlock()

  const simulators = [
    {
      title: "Character Creator",
      emoji: "👤",
      description: "Create your trading avatar and customize your look!",
      path: "/",
      color: "from-purple-100 to-purple-50",
      isNew: true,
      chapterNumber: 0
    },
    {
      title: "Barter System",
      emoji: "🤝", 
      description: "Trade goods without using money, just like in ancient times!",
      path: "/barter-system",
      color: "from-green-100 to-green-50",
      chapterNumber: 1,
      gameId: "barterSystem"
    },
    {
      title: "Coin Trading Game",
      emoji: "🪙",
      description: "Learn coin values and trade smartly with friends.",
      path: "/coin-trading",
      color: "from-yellow-100 to-yellow-50",
      chapterNumber: 2,
      gameId: "coinTrading"
    },
    {
      title: "Indian Notes Lab",
      emoji: "💵",
      description: "Spot fake vs real Indian notes in this fun lab!",
      path: "/indian-notes",
      color: "from-blue-100 to-blue-50",
      chapterNumber: 3,
      gameId: "indianNotesLab"
    },
    {
      title: "UPI Payment",
      emoji: "📲",
      description: "Experience quick & fun payments using UPI.",
      path: "/upi-payment",
      color: "from-pink-100 to-pink-50",
      chapterNumber: 4,
      gameId: "upiPayment"
    },
    {
      title: "RBI Simulation",
      emoji: "🏦",
      description: "Be the RBI! Manage banks, loans, and the economy.",
      path: "/rbi-simulation",
      color: "from-purple-100 to-purple-50",
      chapterNumber: 5,
      gameId: "rbiSimulation"
    },
    {
      title: "Startup Tycoon Jr",
      emoji: "🚀",
      description: "Run your own startup and make it a success!",
      path: "/startup-tycoon-jr",
      color: "from-orange-100 to-orange-50",
      chapterNumber: 6,
      gameId: "startupTycoon"
    },
  ]

  const isGameUnlocked = (chapterNumber) => {
    return chapterNumber === 0 || availableChapters.includes(chapterNumber)
  }

  const isGameCompleted = (gameId) => {
    return gameId && completedGames.includes(gameId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50 flex flex-col items-center px-6 py-12">
      {/* Hero Section with XP Display */}
      <motion.div
        className="text-center max-w-2xl"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
          🎉 Welcome to FinLab Simulators!
        </h1>
        <p className="mt-4 text-gray-700 text-lg font-medium">
          Learn money, trade, and business through playful, interactive games.
        </p>
        
        {/* XP Progress Display */}
        {totalXP > 0 && (
          <motion.div
            className="mt-6 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{totalXP} XP</div>
                <div className="text-sm text-gray-600">Total Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{completedGames.length}/6</div>
                <div className="text-sm text-gray-600">Games Complete</div>
              </div>
              {nextUnlock && (
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-600">{nextUnlock.xpNeeded} XP</div>
                  <div className="text-xs text-gray-600">Until next unlock</div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Cards Section */}
      <motion.div
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        {simulators.map((sim, index) => {
          const isUnlocked = isGameUnlocked(sim.chapterNumber)
          const isCompleted = isGameCompleted(sim.gameId)
          
          return (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Card
                className={`rounded-2xl shadow-md hover:shadow-xl transition duration-300 border-2 border-white bg-gradient-to-br ${sim.color} ${
                  !isUnlocked ? "opacity-60" : ""
                }`}
              >
                <CardContent className="p-6 flex flex-col justify-between h-full">
                  <div className="flex items-center gap-2">
                    <div className="text-5xl">{sim.emoji}</div>
                    {sim.isNew && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        NEW!
                      </span>
                    )}
                    {isCompleted && (
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        ✓ DONE
                      </span>
                    )}
                    {sim.chapterNumber > 0 && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        Ch.{sim.chapterNumber}
                      </span>
                    )}
                  </div>
                  
                  <h2 className="mt-4 text-2xl font-bold text-purple-800">
                    {sim.title}
                  </h2>
                  <p className="mt-2 text-gray-700 text-sm">{sim.description}</p>
                  
                  {!isUnlocked && sim.chapterNumber > 0 && (
                    <p className="mt-2 text-orange-600 text-xs font-medium">
                      🔒 Complete previous chapters to unlock
                    </p>
                  )}
                  
                  <div className="mt-6">
                    <Link to={isUnlocked ? sim.path : "#"}>
                      <Button 
                        className={`w-full text-white rounded-xl ${
                          !isUnlocked 
                            ? "bg-gray-400 cursor-not-allowed" 
                            : isCompleted
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-purple-600 hover:bg-purple-700"
                        }`}
                        disabled={!isUnlocked}
                      >
                        {!isUnlocked ? "🔒 Locked" : 
                         isCompleted ? "🔄 Play Again" :
                         "🎮 Play Now"}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}