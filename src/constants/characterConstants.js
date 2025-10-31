export const BODY_PROPORTIONS = {
  head: {
    radius: 0.15,
    position: [0, 1.6, 0]
  },
  torso: {
    size: [0.4, 0.6, 0.2],
    position: [0, 1, 0]
  },
  arms: {
    size: [0.1, 0.5, 0.1],
    leftPosition: [-0.3, 1.1, 0],
    rightPosition: [0.3, 1.1, 0]
  },
  legs: {
    size: [0.12, 0.6, 0.12],
    leftPosition: [-0.1, 0.3, 0],
    rightPosition: [0.1, 0.3, 0]
  }
}

export const CLOTHING_OFFSETS = {
  shirt: {
    size: [0.42, 0.62, 0.22],
    position: [0, 1, 0.01]
  },
  pants: {
    size: [0.35, 0.6, 0.2],
    position: [0, 0.4, 0.01]
  },
  shoes: {
    size: [0.15, 0.1, 0.25],
    leftPosition: [-0.1, 0.05, 0.1],
    rightPosition: [0.1, 0.05, 0.1]
  },
  hat: {
    radius: 0.18,
    height: 0.1,
    position: [0, 1.85, 0]
  }
}

export const HAIR_STYLES = {
  short: {
    type: 'sphere',
    radius: 0.16,
    position: [0, 1.75, 0]
  },
  long: {
    type: 'box',
    size: [0.32, 0.4, 0.2],
    position: [0, 1.65, -0.05]
  },
  curly: {
    type: 'sphere',
    radius: 0.18,
    position: [0, 1.75, 0],
    scale: [1, 0.8, 1.2]
  },
  spiky: {
    type: 'cone',
    radiusTop: 0.02,
    radiusBottom: 0.16,
    height: 0.2,
    position: [0, 1.85, 0]
  },
  bald: null
}

export const FACE_FEATURES = {
  nose: {
    size: [0.02, 0.03, 0.04],
    position: [0, 1.6, 0.13]
  },
  mouth: {
    size: [0.06, 0.01, 0.02],
    position: [0, 1.55, 0.12]
  }
}

export const ANIMATION_SPEEDS = {
  idle: 2,
  celebrate: 8,
  walking: 4
}

export const CLOTHING_COLORS = {
  'basic-tshirt': '#4A90E2',
  'basic-jeans': '#2E4A6B',
  'basic-sneakers': '#FFFFFF',
  'polo': '#228B22',
  'hoodie': '#8B0000',
  'suit-jacket': '#2F2F2F',
  'royal-robe': '#800080',
  'shorts': '#F4A460',
  'khakis': '#C3B091',
  'suit-pants': '#2F2F2F',
  'royal-pants': '#4B0082',
  'sandals': '#D2691E',
  'boots': '#8B4513',
  'dress-shoes': '#000000',
  'golden-boots': '#FFD700',
  'cap': '#FF6347',
  'beanie': '#708090',
  'fedora': '#2F4F4F',
  'crown': '#FFD700'
}

export const BODY_TYPE_MODIFIERS = {
  thin: { scale: 0.8, armOffset: 0.25 },
  medium: { scale: 1, armOffset: 0.3 },
  wide: { scale: 1.2, armOffset: 0.35 }
}