export const CUSTOMER_NAMES = [
  'Arjun', 'Priya', 'Rohan', 'Kavya', 'Aarav', 'Diya',
  'Vikram', 'Shreya', 'Arun', 'Meera', 'Kiran', 'Anjali',
  'Rahul', 'Sita', 'Dev', 'Riya', 'Aditya', 'Pooja'
];

export const CUSTOMER_AVATARS = [
  '👦🏻', '👧🏻', '👦🏽', '👧🏽', '🧒🏻', '👶🏽',
  '👦🏾', '👧🏾', '🧒🏽', '👶🏻', '👦🏿', '👧🏿'
];

export const getRandomCustomer = () => {
  const name = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
  const avatar = CUSTOMER_AVATARS[Math.floor(Math.random() * CUSTOMER_AVATARS.length)];

  return { name, avatar };
};
