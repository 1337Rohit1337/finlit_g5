import { INDIAN_DENOMINATIONS } from "./data/currencyData";

export const calculateTotalAmount = (currencies) => {
  return currencies.reduce((total, currency) => total + currency.denomination, 0);
};

export const calculateChange = (paid, price) => {
  return Math.max(0, paid - price);
};

export const generateOptimalChange = (changeAmount) => {
  const change = [];
  let remaining = changeAmount;

  // Sort denominations in descending order
  const sortedDenoms = [...INDIAN_DENOMINATIONS].sort((a, b) => b.value - a.value);

  for (const denom of sortedDenoms) {
    while (remaining >= denom.value) {
      change.push({
        denomination: denom.value,
        type: denom.type,
        color: denom.color,
        isAuthentic: true,
        securityFeatures: []
      });
      remaining -= denom.value;
    }
  }

  return change;
};

export const validateChange = (givenChange, expectedAmount) => {
  const actualAmount = calculateTotalAmount(givenChange);
  return actualAmount === expectedAmount;
};

export const calculateXP = (correct, timeBonus, level) => {
  if (!correct) return 0;

  const baseXP = 10 + level * 2;
  const bonusXP = Math.floor(timeBonus * 5);

  return baseXP + bonusXP;
};

export const calculateCSP = (correct, speed, customerPatience) => {
  if (!correct) return -5;

  const baseCSP = 5;
  const speedBonus = speed > 0.8 ? 3 : speed > 0.5 ? 1 : 0;
  const patienceBonus = customerPatience > 0.7 ? 2 : customerPatience > 0.4 ? 1 : 0;

  return baseCSP + speedBonus + patienceBonus;
};
