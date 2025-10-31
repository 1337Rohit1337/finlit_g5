import { UNLOCK_THRESHOLDS } from '../../utils/xpConstants';

// Define all unlockable items with their details
export const UNLOCKABLE_ITEMS = {
  // Starter tier (0-200 XP)
  basicHat: {
    id: 'basicHat',
    name: 'Basic Trading Hat',
    description: 'A simple hat for beginning traders',
    category: 'hat',
    tier: 'starter',
    xpRequired: UNLOCK_THRESHOLDS.basicHat,
    emoji: '🧢'
  },
  traderVest: {
    id: 'traderVest',
    name: 'Trader Vest',
    description: 'A practical vest for carrying trading goods',
    category: 'shirt',
    tier: 'starter',
    xpRequired: UNLOCK_THRESHOLDS.traderVest,
    emoji: '🦺'
  },
  merchantBadge: {
    id: 'merchantBadge',
    name: 'Merchant Badge',
    description: 'A badge showing your trading credentials',
    category: 'accessory',
    tier: 'starter',
    xpRequired: UNLOCK_THRESHOLDS.merchantBadge,
    emoji: '🏷️'
  },

  // Apprentice tier (200-500 XP)
  businessShirt: {
    id: 'businessShirt',
    name: 'Business Shirt',
    description: 'Professional attire for serious traders',
    category: 'shirt',
    tier: 'apprentice',
    xpRequired: UNLOCK_THRESHOLDS.businessShirt,
    emoji: '👔'
  },
  coinPouch: {
    id: 'coinPouch',
    name: 'Coin Pouch',
    description: 'A leather pouch for storing valuable coins',
    category: 'accessory',
    tier: 'apprentice',
    xpRequired: UNLOCK_THRESHOLDS.coinPouch,
    emoji: '💰'
  },
  tradingGlasses: {
    id: 'tradingGlasses',
    name: 'Trading Glasses',
    description: 'Sharp glasses for spotting good deals',
    category: 'glasses',
    tier: 'apprentice',
    xpRequired: UNLOCK_THRESHOLDS.tradingGlasses,
    emoji: '👓'
  },
  professionalPants: {
    id: 'professionalPants',
    name: 'Professional Pants',
    description: 'Smart pants for business meetings',
    category: 'pants',
    tier: 'apprentice',
    xpRequired: UNLOCK_THRESHOLDS.professionalPants,
    emoji: '👖'
  },

  // Expert tier (500-1000 XP)
  bankerSuit: {
    id: 'bankerSuit',
    name: 'Banker Suit',
    description: 'An elegant suit for financial experts',
    category: 'outfit',
    tier: 'expert',
    xpRequired: UNLOCK_THRESHOLDS.bankerSuit,
    emoji: '🤵'
  },
  goldWatch: {
    id: 'goldWatch',
    name: 'Gold Watch',
    description: 'A prestigious timepiece for successful traders',
    category: 'watch',
    tier: 'expert',
    xpRequired: UNLOCK_THRESHOLDS.goldWatch,
    emoji: '⌚'
  },
  governmentBadge: {
    id: 'governmentBadge',
    name: 'Government Badge',
    description: 'Official recognition of your economic expertise',
    category: 'accessory',
    tier: 'expert',
    xpRequired: UNLOCK_THRESHOLDS.governmentBadge,
    emoji: '🏛️'
  },
  premiumGlasses: {
    id: 'premiumGlasses',
    name: 'Premium Glasses',
    description: 'High-end glasses for currency detection',
    category: 'glasses',
    tier: 'expert',
    xpRequired: UNLOCK_THRESHOLDS.premiumGlasses,
    emoji: '🕶️'
  },

  // Master tier (1000+ XP)
  ceoOutfit: {
    id: 'ceoOutfit',
    name: 'CEO Outfit',
    description: 'The ultimate business attire for leaders',
    category: 'outfit',
    tier: 'master',
    xpRequired: UNLOCK_THRESHOLDS.ceoOutfit,
    emoji: '👨‍💼'
  },
  entrepreneurBriefcase: {
    id: 'entrepreneurBriefcase',
    name: 'Entrepreneur Briefcase',
    description: 'A briefcase filled with business opportunities',
    category: 'accessory',
    tier: 'master',
    xpRequired: UNLOCK_THRESHOLDS.entrepreneurBriefcase,
    emoji: '💼'
  },
  innovationCrown: {
    id: 'innovationCrown',
    name: 'Innovation Crown',
    description: 'A crown for the ultimate innovation leader',
    category: 'hat',
    tier: 'master',
    xpRequired: UNLOCK_THRESHOLDS.innovationCrown,
    emoji: '👑'
  },
  legendarySet: {
    id: 'legendarySet',
    name: 'Legendary Trader Set',
    description: 'The complete outfit of a legendary master trader',
    category: 'outfit',
    tier: 'legendary',
    xpRequired: UNLOCK_THRESHOLDS.legendarySet,
    emoji: '✨'
  }
};

// Helper functions
export const getItemsByTier = (tier) => {
  return Object.values(UNLOCKABLE_ITEMS).filter(item => item.tier === tier);
};

export const getItemById = (id) => {
  return UNLOCKABLE_ITEMS[id];
};

export const getUnlockedItems = (totalXP) => {
  return Object.values(UNLOCKABLE_ITEMS).filter(item => totalXP >= item.xpRequired);
};

export const getNextUnlockableItem = (totalXP) => {
  const lockedItems = Object.values(UNLOCKABLE_ITEMS)
    .filter(item => totalXP < item.xpRequired)
    .sort((a, b) => a.xpRequired - b.xpRequired);
  
  return lockedItems[0] || null;
};

export default UNLOCKABLE_ITEMS;