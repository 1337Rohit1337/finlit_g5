import { GAME_XP_REWARDS } from './xpConstants';

// Main XP calculation function for each game
export const calculateXP = (gameId, completionData) => {
  const calculator = XP_CALCULATORS[gameId];
  if (!calculator) {
    console.warn(`No XP calculator found for game: ${gameId}`);
    return { baseXP: 0, bonusXP: 0, totalXP: 0, breakdown: [] };
  }
  
  return calculator(completionData);
};

// Individual game XP calculators
const XP_CALCULATORS = {
  barterSystem: (data) => {
    const rewards = GAME_XP_REWARDS.barterSystem;
    let baseXP = rewards.base;
    let bonusXP = 0;
    const breakdown = ['Base completion: +' + baseXP + ' XP'];

    if (!data) return { baseXP, bonusXP, totalXP: baseXP, breakdown };

    // Efficiency bonus (fewer trades = better)
    if (data.tradesUsed && data.minimumTrades) {
      const efficiency = data.minimumTrades / data.tradesUsed;
      if (efficiency >= 1.0) {
        bonusXP += rewards.bonuses.efficiency;
        breakdown.push('Perfect efficiency: +' + rewards.bonuses.efficiency + ' XP');
      } else if (efficiency >= 0.8) {
        const partialBonus = Math.round(rewards.bonuses.efficiency * 0.6);
        bonusXP += partialBonus;
        breakdown.push('Good efficiency: +' + partialBonus + ' XP');
      }
    }

    // Speed bonus (quick completion)
    if (data.timeElapsed && data.timeLimit) {
      const speedRatio = data.timeElapsed / data.timeLimit;
      if (speedRatio <= 0.5) {
        bonusXP += rewards.bonuses.speed;
        breakdown.push('Speed bonus: +' + rewards.bonuses.speed + ' XP');
      } else if (speedRatio <= 0.75) {
        const partialBonus = Math.round(rewards.bonuses.speed * 0.5);
        bonusXP += partialBonus;
        breakdown.push('Quick completion: +' + partialBonus + ' XP');
      }
    }

    // Perfect path bonus
    if (data.foundOptimalPath) {
      bonusXP += rewards.bonuses.perfectPath;
      breakdown.push('Optimal path discovered: +' + rewards.bonuses.perfectPath + ' XP');
    }

    return {
      baseXP,
      bonusXP,
      totalXP: Math.min(baseXP + bonusXP, rewards.excellent),
      breakdown
    };
  },

  coinTrading: (data) => {
    const rewards = GAME_XP_REWARDS.coinTrading;
    let baseXP = rewards.base;
    let bonusXP = 0;
    const breakdown = ['Base completion: +' + baseXP + ' XP'];

    if (!data) return { baseXP, bonusXP, totalXP: baseXP, breakdown };

    // All tasks completed bonus
    if (data.completedTasks >= 3) {
      bonusXP += rewards.bonuses.allTasksCompleted;
      breakdown.push('All tasks completed: +' + rewards.bonuses.allTasksCompleted + ' XP');
    } else if (data.completedTasks >= 2) {
      const partialBonus = Math.round(rewards.bonuses.allTasksCompleted * 0.6);
      bonusXP += partialBonus;
      breakdown.push('Most tasks completed: +' + partialBonus + ' XP');
    }

    // Quiz performance bonus
    if (data.quizAccuracy >= 0.9) {
      bonusXP += rewards.bonuses.firstTryQuizzes;
      breakdown.push('Excellent quiz performance: +' + rewards.bonuses.firstTryQuizzes + ' XP');
    } else if (data.quizAccuracy >= 0.7) {
      const partialBonus = Math.round(rewards.bonuses.firstTryQuizzes * 0.5);
      bonusXP += partialBonus;
      breakdown.push('Good quiz performance: +' + partialBonus + ' XP');
    }

    // Efficient spending bonus
    if (data.finalCapital > data.initialCapital) {
      bonusXP += rewards.bonuses.efficientSpending;
      breakdown.push('Smart money management: +' + rewards.bonuses.efficientSpending + ' XP');
    }

    return {
      baseXP,
      bonusXP,
      totalXP: Math.min(baseXP + bonusXP, rewards.excellent),
      breakdown
    };
  },

  indianNotesLab: (data) => {
    const rewards = GAME_XP_REWARDS.indianNotesLab;
    let baseXP = rewards.base;
    let bonusXP = 0;
    const breakdown = ['Base completion: +' + baseXP + ' XP'];

    if (!data) return { baseXP, bonusXP, totalXP: baseXP, breakdown };

    // Perfect accuracy bonus
    if (data.accuracy >= 0.95) {
      bonusXP += rewards.bonuses.perfectAccuracy;
      breakdown.push('Perfect accuracy: +' + rewards.bonuses.perfectAccuracy + ' XP');
    } else if (data.accuracy >= 0.85) {
      const partialBonus = Math.round(rewards.bonuses.perfectAccuracy * 0.6);
      bonusXP += partialBonus;
      breakdown.push('High accuracy: +' + partialBonus + ' XP');
    }

    // Speed bonus
    if (data.averageTimePerNote <= 5000) { // 5 seconds per note
      bonusXP += rewards.bonuses.speedBonus;
      breakdown.push('Lightning fast: +' + rewards.bonuses.speedBonus + ' XP');
    } else if (data.averageTimePerNote <= 8000) {
      const partialBonus = Math.round(rewards.bonuses.speedBonus * 0.5);
      bonusXP += partialBonus;
      breakdown.push('Quick identification: +' + partialBonus + ' XP');
    }

    // No mistakes bonus
    if (data.mistakes === 0) {
      bonusXP += rewards.bonuses.noMistakes;
      breakdown.push('Flawless performance: +' + rewards.bonuses.noMistakes + ' XP');
    }

    return {
      baseXP,
      bonusXP,
      totalXP: Math.min(baseXP + bonusXP, rewards.excellent),
      breakdown
    };
  },

  upiPayment: (data) => {
    const rewards = GAME_XP_REWARDS.upiPayment;
    let baseXP = rewards.base;
    let bonusXP = 0;
    const breakdown = ['Base completion: +' + baseXP + ' XP'];

    if (!data) return { baseXP, bonusXP, totalXP: baseXP, breakdown };

    // Security awareness bonus
    if (data.securityQuizScore >= 0.9) {
      bonusXP += rewards.bonuses.securityAwareness;
      breakdown.push('Security expert: +' + rewards.bonuses.securityAwareness + ' XP');
    } else if (data.securityQuizScore >= 0.7) {
      const partialBonus = Math.round(rewards.bonuses.securityAwareness * 0.6);
      bonusXP += partialBonus;
      breakdown.push('Security aware: +' + partialBonus + ' XP');
    }

    // Transaction speed bonus
    if (data.averageTransactionTime <= 30000) { // 30 seconds
      bonusXP += rewards.bonuses.transactionSpeed;
      breakdown.push('Fast transactions: +' + rewards.bonuses.transactionSpeed + ' XP');
    }

    // Error-free bonus
    if (data.transactionErrors === 0) {
      bonusXP += rewards.bonuses.errorFree;
      breakdown.push('Error-free transactions: +' + rewards.bonuses.errorFree + ' XP');
    }

    return {
      baseXP,
      bonusXP,
      totalXP: Math.min(baseXP + bonusXP, rewards.excellent),
      breakdown
    };
  },

  rbiSimulation: (data) => {
    const rewards = GAME_XP_REWARDS.rbiSimulation;
    let baseXP = rewards.base;
    let bonusXP = 0;
    const breakdown = ['Base completion: +' + baseXP + ' XP'];

    if (!data) return { baseXP, bonusXP, totalXP: baseXP, breakdown };

    // Economic stability bonus
    if (data.averageEconomicHealth >= 80) {
      bonusXP += rewards.bonuses.economicStability;
      breakdown.push('Excellent economic management: +' + rewards.bonuses.economicStability + ' XP');
    } else if (data.averageEconomicHealth >= 70) {
      const partialBonus = Math.round(rewards.bonuses.economicStability * 0.6);
      bonusXP += partialBonus;
      breakdown.push('Good economic management: +' + partialBonus + ' XP');
    }

    // Crisis management bonus
    if (data.recoveredFromCrisis) {
      bonusXP += rewards.bonuses.crisisManagement;
      breakdown.push('Crisis recovery expert: +' + rewards.bonuses.crisisManagement + ' XP');
    }

    // Policy expert bonus (used all tools)
    if (data.usedAllPolicyTools) {
      bonusXP += rewards.bonuses.policyExpert;
      breakdown.push('Policy tool master: +' + rewards.bonuses.policyExpert + ' XP');
    }

    return {
      baseXP,
      bonusXP,
      totalXP: Math.min(baseXP + bonusXP, rewards.excellent),
      breakdown
    };
  },

  startupTycoon: (data) => {
    const rewards = GAME_XP_REWARDS.startupTycoon;
    let baseXP = rewards.base;
    let bonusXP = 0;
    const breakdown = ['Base completion: +' + baseXP + ' XP'];

    if (!data) return { baseXP, bonusXP, totalXP: baseXP, breakdown };

    // High profit bonus
    if (data.finalProfit >= 2000) {
      bonusXP += rewards.bonuses.highProfit;
      breakdown.push('Exceptional profit: +' + rewards.bonuses.highProfit + ' XP');
    } else if (data.finalProfit >= 1000) {
      const partialBonus = Math.round(rewards.bonuses.highProfit * 0.6);
      bonusXP += partialBonus;
      breakdown.push('Good profit: +' + partialBonus + ' XP');
    } else if (data.finalProfit >= 500) {
      const partialBonus = Math.round(rewards.bonuses.highProfit * 0.3);
      bonusXP += partialBonus;
      breakdown.push('Decent profit: +' + partialBonus + ' XP');
    }

    // All businesses bonus
    if (data.businessesCompleted >= 3) {
      bonusXP += rewards.bonuses.allBusinesses;
      breakdown.push('Multi-business tycoon: +' + rewards.bonuses.allBusinesses + ' XP');
    }

    // Marketing master bonus
    if (data.effectiveMarketingUsage >= 0.8) {
      bonusXP += rewards.bonuses.marketingMaster;
      breakdown.push('Marketing expert: +' + rewards.bonuses.marketingMaster + ' XP');
    }

    return {
      baseXP,
      bonusXP,
      totalXP: Math.min(baseXP + bonusXP, rewards.excellent),
      breakdown
    };
  }
};

// Utility function to format XP breakdown for display
export const formatXPBreakdown = (xpResult) => {
  return {
    summary: `${xpResult.totalXP} XP (${xpResult.baseXP} base + ${xpResult.bonusXP} bonus)`,
    details: xpResult.breakdown,
    isMaxReward: xpResult.totalXP === GAME_XP_REWARDS[Object.keys(GAME_XP_REWARDS).find(key => 
      GAME_XP_REWARDS[key].excellent === xpResult.totalXP
    )]?.excellent
  };
};

// Function to get XP preview (what player could earn)
export const getXPPreview = (gameId) => {
  const rewards = GAME_XP_REWARDS[gameId];
  if (!rewards) return null;

  return {
    minimum: rewards.base,
    maximum: rewards.excellent,
    bonuses: Object.entries(rewards.bonuses).map(([key, value]) => ({
      name: key,
      xp: value,
      description: getBonusDescription(gameId, key)
    }))
  };
};

// Helper function to get bonus descriptions
const getBonusDescription = (gameId, bonusKey) => {
  const descriptions = {
    barterSystem: {
      efficiency: 'Complete with minimum trades',
      speed: 'Finish quickly',
      perfectPath: 'Find the optimal trading path'
    },
    coinTrading: {
      allTasksCompleted: 'Complete all earning tasks',
      firstTryQuizzes: 'Excel at currency conversion quizzes',
      efficientSpending: 'End with profit'
    },
    indianNotesLab: {
      perfectAccuracy: 'Identify all notes correctly',
      speedBonus: 'Quick identification',
      noMistakes: 'Zero mistakes'
    },
    upiPayment: {
      securityAwareness: 'Excel at security quiz',
      transactionSpeed: 'Fast transaction completion',
      errorFree: 'No transaction errors'
    },
    rbiSimulation: {
      economicStability: 'Maintain high economic health',
      crisisManagement: 'Recover from economic crisis',
      policyExpert: 'Use all policy tools effectively'
    },
    startupTycoon: {
      highProfit: 'Achieve exceptional profits',
      allBusinesses: 'Try all business types',
      marketingMaster: 'Use marketing effectively'
    }
  };

  return descriptions[gameId]?.[bonusKey] || 'Special achievement bonus';
};

export default {
  calculateXP,
  formatXPBreakdown,
  getXPPreview
};