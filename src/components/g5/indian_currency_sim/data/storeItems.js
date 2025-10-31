export const STORE_ITEMS = [
  { id: '1', name: 'Pencil', price: 5, icon: '✏️' },
  { id: '2', name: 'Notebook', price: 25, icon: '📓' },
  { id: '3', name: 'Eraser', price: 3, icon: '🗑️' },
  { id: '4', name: 'Candy', price: 2, icon: '🍬' },
  { id: '5', name: 'Biscuits', price: 10, icon: '🍪' },
  { id: '6', name: 'Water Bottle', price: 15, icon: '💧' },
  { id: '7', name: 'Chips', price: 20, icon: '🍟' },
  { id: '8', name: 'Ice Cream', price: 30, icon: '🍦' },
  { id: '9', name: 'Juice Box', price: 35, icon: '🧃' },
  { id: '10', name: 'Toy Car', price: 50, icon: '🚗' },
  { id: '11', name: 'Ball', price: 45, icon: '⚽' },
  { id: '12', name: 'Stickers', price: 8, icon: '⭐' },
  { id: '13', name: 'Crayons', price: 40, icon: '🖍️' },
  { id: '14', name: 'Sandwich', price: 60, icon: '🥪' },
  { id: '15', name: 'Apple', price: 12, icon: '🍎' },
  { id: '16', name: 'Banana', price: 6, icon: '🍌' },
  { id: '17', name: 'Chocolate', price: 25, icon: '🍫' },
  { id: '18', name: 'Cake Slice', price: 80, icon: '🍰' },
  { id: '19', name: 'Pizza Slice', price: 90, icon: '🍕' },
  { id: '20', name: 'Burger', price: 120, icon: '🍔' }
];

export const getRandomItem = (level) => {
  // Filter items based on level to gradually increase complexity
  const maxPrice = Math.min(20 + level * 20, 150);
  const availableItems = STORE_ITEMS.filter(item => item.price <= maxPrice);
  
  return availableItems[Math.floor(Math.random() * availableItems.length)];
};
