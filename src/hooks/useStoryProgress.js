import { useState, useCallback, useEffect } from 'react';
import useGameProgressStore from '../store/gameProgressStore';

export const useStoryProgress = () => {
  const storyProgress = useGameProgressStore(state => state.storyProgress);
  const totalXP = useGameProgressStore(state => state.totalXP);
  const getAvailableChapters = useGameProgressStore(state => state.getAvailableChapters);
  
  const [showChapterIntro, setShowChapterIntro] = useState(false);
  const [showChapterOutro, setShowChapterOutro] = useState(false);
  const [currentChapterData, setCurrentChapterData] = useState(null);

  // Get available chapters
  const availableChapters = getAvailableChapters();

  const startChapter = useCallback((chapterNumber, gameId) => {
    const chapterData = getChapterData(chapterNumber, gameId);
    setCurrentChapterData(chapterData);
    setShowChapterIntro(true);
  }, []);

  const completeChapter = useCallback((chapterNumber, gameId, completionData) => {
    const chapterData = getChapterData(chapterNumber, gameId);
    setCurrentChapterData({
      ...chapterData,
      completionData
    });
    setShowChapterOutro(true);
  }, []);

  const hideChapterIntro = useCallback(() => {
    setShowChapterIntro(false);
  }, []);

  const hideChapterOutro = useCallback(() => {
    setShowChapterOutro(false);
  }, []);

  const isChapterUnlocked = useCallback((chapterNumber) => {
    return availableChapters.includes(chapterNumber);
  }, [availableChapters]);

  const getNextChapter = useCallback(() => {
    const maxUnlocked = Math.max(...availableChapters);
    return maxUnlocked < 6 ? maxUnlocked + 1 : null;
  }, [availableChapters]);

  return {
    // State
    storyProgress,
    availableChapters,
    showChapterIntro,
    showChapterOutro,
    currentChapterData,
    totalXP,

    // Actions
    startChapter,
    completeChapter,
    hideChapterIntro,
    hideChapterOutro,
    isChapterUnlocked,
    getNextChapter
  };
};

// Helper function to get chapter data
const getChapterData = (chapterNumber, gameId) => {
  const chapterMap = {
    1: {
      title: "The Ancient Village",
      subtitle: "Learn the Art of Bartering",
      gameId: "barterSystem",
      intro: "Welcome to the ancient trading village! Here, people exchange goods without using money. Your journey as a trader begins now.",
      outro: "Excellent! You've mastered the art of bartering. The villagers are impressed with your trading skills.",
      character: "village_elder",
      background: "ancient_village"
    },
    2: {
      title: "The Merchant's Apprentice", 
      subtitle: "Master Currency Values",
      gameId: "coinTrading",
      intro: "The village elder hands you a pouch of mixed coins. 'Learn the value of each coin, young trader. This knowledge will serve you well!'",
      outro: "Well done! You understand coin values perfectly. The merchants now respect you as one of their own.",
      character: "merchant_master",
      background: "coin_market"
    },
    3: {
      title: "The Currency Detective",
      subtitle: "Spot Authentic Money",
      gameId: "indianNotesLab", 
      intro: "Counterfeit money threatens the village economy! As a trusted trader, you must learn to identify real currency from fake.",
      outro: "Outstanding! Your keen eye for authentic currency has saved the village from counterfeit chaos.",
      character: "security_expert",
      background: "currency_lab"
    },
    4: {
      title: "The Digital Revolution",
      subtitle: "Embrace Modern Payments", 
      gameId: "upiPayment",
      intro: "The village is modernizing! Digital payments are arriving. Learn this new technology to stay ahead in the trading world.",
      outro: "Fantastic! You've embraced the digital future. The village's payment system is now secure and efficient thanks to you.",
      character: "tech_innovator",
      background: "digital_village"
    },
    5: {
      title: "The Economic Advisor",
      subtitle: "Manage the Village Economy",
      gameId: "rbiSimulation",
      intro: "The village council appoints you as their economic advisor! Balance money supply, control inflation, and keep the economy healthy.",
      outro: "Incredible! Under your guidance, the village economy thrives. You're truly a master of economic management.",
      character: "economic_advisor", 
      background: "council_chamber"
    },
    6: {
      title: "The Innovation Leader",
      subtitle: "Build Your Business Empire",
      gameId: "startupTycoon",
      intro: "Your reputation as a trader and economic expert is legendary! Now, create your own business and show the village what true entrepreneurship looks like.",
      outro: "Phenomenal! You've built a thriving business empire. The village prospers under your entrepreneurial leadership. You are now the ultimate trading master!",
      character: "business_tycoon",
      background: "business_district"
    }
  };

  return chapterMap[chapterNumber] || null;
};

export default useStoryProgress;