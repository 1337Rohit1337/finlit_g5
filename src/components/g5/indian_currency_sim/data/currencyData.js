export const INDIAN_DENOMINATIONS = [
  { value: 1, type: 'coin', color: '#CD7F32' },
  { value: 2, type: 'coin', color: '#C0C0C0' },
  { value: 5, type: 'coin', color: '#FFD700' },
  { value: 10, type: 'coin', color: '#B87333' },
  { value: 20, type: 'note', color: '#FF6B6B' },
  { value: 50, type: 'note', color: '#4ECDC4' },
  { value: 100, type: 'note', color: '#45B7D1' },
  { value: 200, type: 'note', color: '#F39C12' },
  { value: 500, type: 'note', color: '#9B59B6' },
  { value: 2000, type: 'note', color: '#E74C3C' }
];

export const SECURITY_FEATURES = {
  20: ['Gandhi watermark', 'Windmill watermark', 'See-through register'],
  50: ['Gandhi watermark', 'Parliament House', 'Microlettering RBI'],
  100: ['Gandhi watermark', 'Red Fort', 'Color changing ink'],
  200: ['Gandhi watermark', 'Sanchi Stupa', 'Color changing ink'],
  500: ['Gandhi watermark', 'Red Fort', 'Bleed lines', 'Color changing ink'],
  2000: ['Gandhi watermark', 'Mangalyaan', 'Color changing ink', 'Windmill']
};

export const generateCurrency = (denomination, isAuthentic = true) => {
  const denomInfo = INDIAN_DENOMINATIONS.find(d => d.value === denomination);
  if (!denomInfo) throw new Error(`Invalid denomination: ${denomination}`);

  return {
    denomination,
    type: denomInfo.type,
    color: denomInfo.color,
    isAuthentic,
    securityFeatures: SECURITY_FEATURES[denomination] || []
  };
};

export const generateRandomPayment = (itemPrice) => {
  const currencies = [];

  // Find the smallest denomination that's larger than the item price
  const availableDenominations = INDIAN_DENOMINATIONS.filter(d => d.value > itemPrice);

  if (availableDenominations.length === 0) {
    // If no single denomination covers it, use the largest available
    const largest = INDIAN_DENOMINATIONS[INDIAN_DENOMINATIONS.length - 1];
    currencies.push(generateCurrency(largest.value));
    return currencies;
  }

  // Simulate realistic customer behavior
  const random = Math.random();
  let selectedDenomination;

  if (random < 0.7) {
    selectedDenomination = availableDenominations[0]; // smallest suitable
  } else if (random < 0.9) {
    const midIndex = Math.min(2, availableDenominations.length - 1);
    selectedDenomination = availableDenominations[midIndex]; // medium
  } else {
    const largeIndex = Math.min(4, availableDenominations.length - 1);
    selectedDenomination = availableDenominations[largeIndex]; // larger
  }

  // Chance for fake notes (10% for ≥ ₹20)
  const shouldIncludeFake = Math.random() < 0.1 && selectedDenomination.value >= 20;
  const isAuthentic = !shouldIncludeFake;

  currencies.push(generateCurrency(selectedDenomination.value, isAuthentic));

  return currencies;
};
