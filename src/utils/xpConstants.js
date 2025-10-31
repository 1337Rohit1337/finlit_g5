// XP rewards for each game based on performance
export const GAME_XP_REWARDS = {
  barterSystem: {
    base: 50,
    excellent: 150,
    bonuses: {
      efficiency: 25,
      speed: 20,
      perfectPath: 30
    }
  },
  coinTrading: {
    base: 75,
    excellent: 200,
    bonuses: {
      allTasksCompleted: 60,
      firstTryQuizzes: 40,
      efficientSpending: 30
    }
  },
  indianNotesLab: {
    base: 100,
    excellent: 250,
    bonuses: {
      perfectAccuracy: 75,
      speedBonus: 50,
      noMistakes: 40
    }
  },
  upiPayment: {
    base: 125,
    excellent: 275,
    bonuses: {
      securityAwareness: 60,
      transactionSpeed: 45,
      errorFree: 35
    }
  },
  rbiSimulation: {
    base: 150,
    excellent: 300,
    bonuses: {
      economicStability: 80,
      crisisManagement: 70,
      policyExpert: 50
    }
  },
  startupTycoon: {
    base: 200,
    excellent: 400,
    bonuses: {
      highProfit: 100,
      allBusinesses: 75,
      marketingMaster: 50
    }
  }
};

// XP thresholds for outfit unlocks
export const UNLOCK_THRESHOLDS = {
  // Starter tier (0-200 XP)
  basicHat: 50,
  traderVest: 100,
  merchantBadge: 150,
  
  // Apprentice tier (200-500 XP)
  businessShirt: 200,
  coinPouch: 250,
  tradingGlasses: 300,
  professionalPants: 350,
  
  // Expert tier (500-1000 XP)
  bankerSuit: 500,
  goldWatch: 600,
  governmentBadge: 700,
  premiumGlasses: 800,
  
  // Master tier (1000+ XP)
  ceoOutfit: 1000,
  entrepreneurBriefcase: 1200,
  innovationCrown: 1400,
  legendarySet: 1575
};

// Story chapter unlock requirements
export const CHAPTER_REQUIREMENTS = {
  chapter1: 0,      // Barter System - Always available
  chapter2: 50,     // Coin Trading - After completing barter
  chapter3: 200,    // Indian Notes Lab - After coin trading
  chapter4: 400,    // UPI Payment - After notes lab
  chapter5: 700,    // RBI Simulation - After UPI
  chapter6: 1100    // Startup Tycoon - After RBI
};

// Game completion requirements
export const COMPLETION_REQUIREMENTS = {
  barterSystem: {
    goalMet: true,
    minimumTrades: null // No minimum for basic completion
  },
  coinTrading: {
    shoppingListComplete: true,
    minimumTasks: 1
  },
  indianNotesLab: {
    accuracyThreshold: 70, // 70% accuracy minimum
    levelsCompleted: 3
  },
  upiPayment: {
    transactionsCompleted: 5,
    securityQuizPassed: true
  },
  rbiSimulation: {
    economicHealthMaintained: 60, // 60% health for 2 minutes
    timeThreshold: 120000 // 2 minutes in milliseconds
  },
  startupTycoon: {
    profitAchieved: true, // Any profit counts as completion
    daysCompleted: 7
  }
};

export default {
  GAME_XP_REWARDS,
  UNLOCK_THRESHOLDS,
  CHAPTER_REQUIREMENTS,
  COMPLETION_REQUIREMENTS
};