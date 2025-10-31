// Story content for each chapter
export const STORY_CHAPTERS = {
  1: {
    id: 1,
    title: "The Ancient Village",
    subtitle: "Learn the Art of Bartering",
    gameId: "barterSystem",
    
    intro: {
      title: "Welcome to the Ancient Trading Village",
      content: [
        "Long ago, in a peaceful village nestled between rolling hills, people lived without money.",
        "Instead, they traded goods directly with each other - apples for bread, wood for cloth.",
        "You are a young traveler who has just arrived in this village, eager to learn the ancient art of bartering.",
        "The village elder approaches you with a warm smile..."
      ],
      characterSpeech: "Welcome, young one! I see the spark of a true trader in your eyes. Let me teach you how our ancestors conducted business - through the noble art of bartering!",
      character: "village_elder",
      background: "ancient_village",
      music: "peaceful_village"
    },

    outro: {
      title: "A Natural Born Trader",
      content: [
        "The villagers gather around, amazed by your trading prowess.",
        "In just a short time, you've mastered what takes others months to learn.",
        "The village elder nods approvingly as you complete your final trade.",
        "Your journey as a master trader has begun..."
      ],
      characterSpeech: "Remarkable! You have the instincts of a born trader. But this is just the beginning of your journey. Greater challenges and opportunities await!",
      character: "village_elder",
      background: "ancient_village",
      nextChapterHint: "The elder hands you a small pouch filled with different coins..."
    }
  },

  2: {
    id: 2,
    title: "The Merchant's Apprentice",
    subtitle: "Master Currency Values", 
    gameId: "coinTrading",
    
    intro: {
      title: "The Coin Market Beckons",
      content: [
        "Word of your bartering skills has spread throughout the village.",
        "A master merchant approaches you with a leather pouch jingling with coins.",
        "\"Bartering is valuable,\" he says, \"but understanding money is essential for any serious trader.\"",
        "He opens the pouch, revealing gold, silver, and bronze coins gleaming in the sunlight."
      ],
      characterSpeech: "Young trader, you've proven yourself with bartering. Now learn the language of commerce - coins! Each has its value, and understanding their worth will make you wealthy beyond measure.",
      character: "merchant_master",
      background: "coin_market",
      music: "bustling_market"
    },

    outro: {
      title: "The Merchant's Respect",
      content: [
        "The master merchant watches as you complete your final transaction.",
        "Your understanding of coin values is now as sharp as any seasoned trader.",
        "Other merchants nod with respect as you walk through the market.",
        "You've earned your place among the village's trading elite."
      ],
      characterSpeech: "Excellent work! You now understand the true value of money. But beware - not all coins are what they seem. Soon, you'll need to learn to spot the real from the fake...",
      character: "merchant_master", 
      background: "coin_market",
      nextChapterHint: "A worried-looking official approaches with urgent news about counterfeit money..."
    }
  },

  3: {
    id: 3,
    title: "The Currency Detective",
    subtitle: "Spot Authentic Money",
    gameId: "indianNotesLab",
    
    intro: {
      title: "The Counterfeit Crisis",
      content: [
        "Panic spreads through the village as reports of fake money surface.",
        "A security expert from the capital arrives, looking grave and determined.",
        "\"Counterfeiters are threatening our economy,\" she explains urgently.",
        "\"We need someone with sharp eyes and trading experience to help identify the fakes.\""
      ],
      characterSpeech: "Your reputation precedes you, young trader. The village's economic security depends on stopping these counterfeits. I'll teach you the secrets of authentic currency - every watermark, every security feature!",
      character: "security_expert",
      background: "currency_lab", 
      music: "mysterious_investigation"
    },

    outro: {
      title: "Guardian of Authentic Currency",
      content: [
        "Thanks to your keen detective work, the counterfeit threat is neutralized.",
        "The village's currency is now secure, and trade can continue safely.",
        "The security expert commends your exceptional attention to detail.",
        "Your reputation as a trustworthy trader grows even stronger."
      ],
      characterSpeech: "Outstanding work! You've saved our economy from chaos. Your skills in identifying authentic currency are unmatched. But the world is changing - digital payments are coming...",
      character: "security_expert",
      background: "currency_lab",
      nextChapterHint: "A tech innovator arrives with strange new devices and talks of 'digital wallets'..."
    }
  },

  4: {
    id: 4,
    title: "The Digital Revolution", 
    subtitle: "Embrace Modern Payments",
    gameId: "upiPayment",
    
    intro: {
      title: "The Future of Payments",
      content: [
        "A young tech innovator arrives in the village with revolutionary ideas.",
        "She carries a strange glowing device and speaks of payments without physical money.",
        "\"The future is digital,\" she declares, \"and those who adapt will thrive.\"",
        "The villagers look skeptical, but your trading instincts tell you this is important."
      ],
      characterSpeech: "Greetings, master trader! I've heard of your legendary skills. The world is going digital, and payments are leading the way. Let me show you how to trade in the digital age!",
      character: "tech_innovator",
      background: "digital_village",
      music: "futuristic_tech"
    },

    outro: {
      title: "Digital Payment Master",
      content: [
        "The villagers watch in amazement as you demonstrate digital payments.",
        "What once seemed like magic now feels natural in your capable hands.",
        "The tech innovator beams with pride at your quick adaptation.",
        "The village is now ready for the digital economy of the future."
      ],
      characterSpeech: "Incredible! You've mastered digital payments faster than anyone I've taught. But understanding individual transactions is just the beginning - soon you'll need to understand entire economies...",
      character: "tech_innovator",
      background: "digital_village", 
      nextChapterHint: "A distinguished economic advisor arrives, speaking of inflation, interest rates, and economic policy..."
    }
  },

  5: {
    id: 5,
    title: "The Economic Advisor",
    subtitle: "Manage the Village Economy",
    gameId: "rbiSimulation",
    
    intro: {
      title: "The Council's Greatest Challenge",
      content: [
        "The village council faces its greatest economic challenge yet.",
        "A distinguished economic advisor arrives to address the crisis.",
        "\"We need someone who understands both traditional and modern commerce,\" she announces.",
        "All eyes turn to you - the trader who has mastered every form of exchange."
      ],
      characterSpeech: "Master trader, your journey has prepared you for this moment. The village's entire economy now rests in your hands. You must balance money supply, control inflation, and ensure prosperity for all!",
      character: "economic_advisor",
      background: "council_chamber",
      music: "epic_responsibility"
    },

    outro: {
      title: "The Village's Economic Savior",
      content: [
        "Under your expert guidance, the village economy flourishes like never before.",
        "Inflation is controlled, employment is high, and prosperity spreads to every corner.",
        "The council unanimously declares you the village's greatest economic mind.",
        "But your ultimate test still awaits..."
      ],
      characterSpeech: "Phenomenal! You've proven yourself as an economic mastermind. The village prospers under your guidance. Now, for your final challenge - create your own business empire and show us true entrepreneurship!",
      character: "economic_advisor",
      background: "council_chamber",
      nextChapterHint: "The council grants you capital and land to start your own business venture..."
    }
  },

  6: {
    id: 6,
    title: "The Innovation Leader",
    subtitle: "Build Your Business Empire", 
    gameId: "startupTycoon",
    
    intro: {
      title: "The Ultimate Entrepreneurial Challenge",
      content: [
        "Your reputation as a master trader and economic genius is legendary.",
        "The village council has granted you capital and prime land for development.",
        "\"Show us what true entrepreneurship looks like,\" they challenge.",
        "This is your moment to build a business empire from the ground up."
      ],
      characterSpeech: "Legendary trader, your journey has led to this ultimate test. You have the knowledge, the skills, and the vision. Now build something magnificent - create a business that will inspire generations!",
      character: "business_tycoon",
      background: "business_district",
      music: "triumphant_ambition"
    },

    outro: {
      title: "The Ultimate Trading Master",
      content: [
        "Your business empire stands as a testament to your incredible journey.",
        "From humble bartering to digital innovation, you've mastered every aspect of commerce.",
        "The village has transformed into a thriving economic powerhouse under your influence.",
        "You are now recognized as the ultimate master of trade and entrepreneurship."
      ],
      characterSpeech: "Magnificent! Your journey from a simple traveler to the ultimate trading master is complete. You've not just learned commerce - you've revolutionized it. The village will prosper for generations thanks to your wisdom!",
      character: "business_tycoon",
      background: "business_district",
      finalMessage: "Congratulations! You have completed the ultimate trading journey and become a true master of commerce!"
    }
  }
};

// Character data for story scenes
export const STORY_CHARACTERS = {
  village_elder: {
    name: "Elder Wisdom",
    emoji: "🧙‍♂️",
    description: "The wise village elder who teaches ancient trading ways",
    personality: "wise, patient, encouraging"
  },
  merchant_master: {
    name: "Master Merchant",
    emoji: "👨‍💼", 
    description: "An experienced trader who knows the value of every coin",
    personality: "shrewd, knowledgeable, respectful"
  },
  security_expert: {
    name: "Detective Sharp",
    emoji: "🕵️‍♀️",
    description: "A currency security expert with an eye for detail",
    personality: "focused, analytical, determined"
  },
  tech_innovator: {
    name: "Digital Pioneer",
    emoji: "👩‍💻",
    description: "A forward-thinking innovator bringing digital payments to the village",
    personality: "enthusiastic, visionary, patient"
  },
  economic_advisor: {
    name: "Professor Economy",
    emoji: "👩‍🎓",
    description: "A distinguished economic advisor who understands complex financial systems",
    personality: "intellectual, authoritative, supportive"
  },
  business_tycoon: {
    name: "Entrepreneur Elite",
    emoji: "🤵",
    description: "A successful business leader who recognizes true entrepreneurial talent",
    personality: "ambitious, inspiring, congratulatory"
  }
};

// Background themes for different chapters
export const STORY_BACKGROUNDS = {
  ancient_village: {
    gradient: "from-amber-100 via-orange-50 to-yellow-100",
    description: "A peaceful ancient village with traditional architecture"
  },
  coin_market: {
    gradient: "from-yellow-100 via-amber-50 to-orange-100", 
    description: "A bustling marketplace filled with merchants and coins"
  },
  currency_lab: {
    gradient: "from-blue-100 via-indigo-50 to-purple-100",
    description: "A high-tech laboratory for currency analysis"
  },
  digital_village: {
    gradient: "from-cyan-100 via-blue-50 to-indigo-100",
    description: "A modernized village with digital infrastructure"
  },
  council_chamber: {
    gradient: "from-purple-100 via-indigo-50 to-blue-100",
    description: "An elegant council chamber where important decisions are made"
  },
  business_district: {
    gradient: "from-emerald-100 via-green-50 to-teal-100",
    description: "A thriving business district with modern buildings and opportunities"
  }
};

// Helper functions
export const getChapterData = (chapterId) => {
  return STORY_CHAPTERS[chapterId] || null;
};

export const getCharacterData = (characterId) => {
  return STORY_CHARACTERS[characterId] || null;
};

export const getBackgroundData = (backgroundId) => {
  return STORY_BACKGROUNDS[backgroundId] || null;
};

export const getAllChapters = () => {
  return Object.values(STORY_CHAPTERS);
};

export const getChapterByGameId = (gameId) => {
  return Object.values(STORY_CHAPTERS).find(chapter => chapter.gameId === gameId);
};

export default {
  STORY_CHAPTERS,
  STORY_CHARACTERS, 
  STORY_BACKGROUNDS,
  getChapterData,
  getCharacterData,
  getBackgroundData,
  getAllChapters,
  getChapterByGameId
};