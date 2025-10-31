// Analyze the quality of a trade for character reactions
export const analyzeTradeQuality = (trade, gameContext) => {
  if (!trade || !gameContext) return 'neutral'
  
  const { 
    currentInventory, 
    questGoal, 
    minimumTrades, 
    currentTradeCount,
    optimalPath 
  } = gameContext
  
  let score = 0
  let factors = []
  
  // Factor 1: Progress toward goal
  const progressValue = calculateProgressToGoal(trade, questGoal, currentInventory)
  if (progressValue > 0.8) {
    score += 40
    factors.push('Excellent progress toward goal!')
  } else if (progressValue > 0.5) {
    score += 25
    factors.push('Good progress toward goal')
  } else if (progressValue > 0.2) {
    score += 10
    factors.push('Some progress toward goal')
  } else {
    score -= 20
    factors.push('No clear progress toward goal')
  }
  
  // Factor 2: Efficiency (staying on optimal path)
  const isOnOptimalPath = checkIfOnOptimalPath(trade, optimalPath, currentTradeCount)
  if (isOnOptimalPath) {
    score += 30
    factors.push('Following optimal path!')
  } else {
    score -= 10
    factors.push('Deviating from optimal path')
  }
  
  // Factor 3: Resource efficiency
  const resourceEfficiency = calculateResourceEfficiency(trade, currentInventory)
  if (resourceEfficiency > 0.8) {
    score += 20
    factors.push('Efficient use of resources')
  } else if (resourceEfficiency < 0.3) {
    score -= 15
    factors.push('Inefficient resource usage')
  }
  
  // Factor 4: Trade count efficiency
  if (minimumTrades) {
    const remainingTrades = minimumTrades - currentTradeCount
    const remainingGoalItems = calculateRemainingGoalItems(questGoal, currentInventory)
    
    if (remainingTrades >= remainingGoalItems) {
      score += 15
      factors.push('Good pace for minimum trades')
    } else {
      score -= 25
      factors.push('May exceed minimum trades')
    }
  }
  
  // Convert score to quality rating
  if (score >= 70) return 'excellent'
  if (score >= 40) return 'good'
  if (score >= 0) return 'neutral'
  if (score >= -30) return 'poor'
  return 'terrible'
}

// Calculate how much this trade progresses toward the goal
const calculateProgressToGoal = (trade, questGoal, currentInventory) => {
  if (!questGoal || !trade.offers) return 0
  
  let progressScore = 0
  let totalGoalValue = 0
  
  Object.entries(questGoal).forEach(([item, neededQty]) => {
    totalGoalValue += neededQty
    const currentQty = currentInventory[item] || 0
    const tradeQty = trade.offers[item] || 0
    
    if (currentQty < neededQty) {
      const progressMade = Math.min(tradeQty, neededQty - currentQty)
      progressScore += progressMade
    }
  })
  
  return totalGoalValue > 0 ? progressScore / totalGoalValue : 0
}

// Check if this trade follows the optimal path
const checkIfOnOptimalPath = (trade, optimalPath, currentTradeCount) => {
  if (!optimalPath || !optimalPath[currentTradeCount]) return false
  
  const expectedTrade = optimalPath[currentTradeCount]
  
  // Simple comparison - you can make this more sophisticated
  return JSON.stringify(trade.wants) === JSON.stringify(expectedTrade.wants) &&
         JSON.stringify(trade.offers) === JSON.stringify(expectedTrade.offers)
}

// Calculate how efficiently this trade uses available resources
const calculateResourceEfficiency = (trade, currentInventory) => {
  if (!trade.wants) return 1
  
  let totalWanted = 0
  let totalAvailable = 0
  
  Object.entries(trade.wants).forEach(([item, qty]) => {
    totalWanted += qty
    totalAvailable += currentInventory[item] || 0
  })
  
  return totalAvailable > 0 ? Math.min(totalWanted / totalAvailable, 1) : 0
}

// Calculate how many goal items are still needed
const calculateRemainingGoalItems = (questGoal, currentInventory) => {
  if (!questGoal) return 0
  
  let remaining = 0
  Object.entries(questGoal).forEach(([item, neededQty]) => {
    const currentQty = currentInventory[item] || 0
    remaining += Math.max(0, neededQty - currentQty)
  })
  
  return remaining
}

// Analyze NPC for hint system
export const analyzeNPCForHints = (npc, currentInventory, questGoal) => {
  if (!npc) return { quality: 'poor', reasons: [] }
  
  const reasons = []
  let score = 0
  
  // Check if NPC has trades available
  const availableTrades = getAvailableTradesForNPC(npc, currentInventory)
  
  if (availableTrades.length === 0) {
    return { quality: 'poor', reasons: ['No trades available with current items'] }
  }
  
  // Analyze each available trade
  availableTrades.forEach(trade => {
    const progressValue = calculateProgressToGoal(trade, questGoal, currentInventory)
    
    if (progressValue > 0.5) {
      score += 30
      reasons.push(`Offers items needed for goal`)
    }
    
    if (progressValue > 0.8) {
      score += 20
      reasons.push(`Excellent progress toward goal!`)
    }
  })
  
  // Multiple trade options bonus
  if (availableTrades.length > 1) {
    score += 15
    reasons.push(`Multiple trade options available`)
  }
  
  // Convert to quality
  let quality = 'poor'
  if (score >= 50) quality = 'excellent'
  else if (score >= 30) quality = 'good'
  else if (score >= 10) quality = 'neutral'
  
  return { quality, reasons, availableTrades }
}

// Helper function to get available trades for an NPC
const getAvailableTradesForNPC = (npc, inventory) => {
  if (npc.allTrades) {
    return npc.allTrades.filter(trade =>
      Object.entries(trade.wants).every(([item, qty]) =>
        (inventory[item] || 0) >= qty
      )
    )
  }
  
  if (npc.wants && npc.has) {
    const canTrade = Object.entries(npc.wants).every(([item, qty]) =>
      (inventory[item] || 0) >= qty
    )
    
    return canTrade ? [{ wants: npc.wants, offers: npc.has }] : []
  }
  
  return []
}

// Analyze overall trading session performance
export const analyzeSessionPerformance = (tradeHistory, questData) => {
  if (!tradeHistory || tradeHistory.length === 0) {
    return { 
      overallQuality: 'neutral', 
      efficiency: 0.5, 
      suggestions: ['Start making some trades!'] 
    }
  }
  
  const suggestions = []
  let efficiencyScore = 0
  
  // Check trade count efficiency
  if (questData.minimumTrades) {
    const efficiency = questData.minimumTrades / tradeHistory.length
    efficiencyScore = efficiency
    
    if (efficiency >= 1) {
      suggestions.push('Perfect efficiency! You found the optimal path!')
    } else if (efficiency >= 0.8) {
      suggestions.push('Great efficiency! Very close to optimal.')
    } else if (efficiency >= 0.6) {
      suggestions.push('Good trading, but try to find shorter paths.')
    } else {
      suggestions.push('Try to plan your trades more carefully.')
    }
  }
  
  // Analyze trade quality trend
  const recentTrades = tradeHistory.slice(-3)
  const recentQualities = recentTrades.map(trade => trade.quality || 'neutral')
  
  const excellentCount = recentQualities.filter(q => q === 'excellent').length
  const goodCount = recentQualities.filter(q => q === 'good').length
  const poorCount = recentQualities.filter(q => q === 'poor' || q === 'terrible').length
  
  if (excellentCount >= 2) {
    suggestions.push('Excellent trading streak! Keep it up!')
  } else if (poorCount >= 2) {
    suggestions.push('Consider planning your trades more carefully.')
  }
  
  // Overall quality assessment
  let overallQuality = 'neutral'
  if (efficiencyScore >= 0.8 && excellentCount >= 1) overallQuality = 'excellent'
  else if (efficiencyScore >= 0.6 && goodCount >= 1) overallQuality = 'good'
  else if (poorCount >= 2) overallQuality = 'poor'
  
  return {
    overallQuality,
    efficiency: efficiencyScore,
    suggestions,
    tradeCount: tradeHistory.length,
    optimalCount: questData.minimumTrades
  }
}