export type FoodOption = {
  id: string;
  name: string;
  healthScore: number;
  tags: string[];
  priceRange: "$" | "$$" | "$$$";
  prepTime: string;
  calories: number;
  description: string;
  isVeg: boolean;
  imageUrl: string;
};

export type UserContext = {
  time: string;
  location: string;
  hunger: "Low" | "Medium" | "High";
  budget: "Low" | "Medium" | "High";
  craving: string;
  dietType?: "veg" | "nonveg" | "any";
};

export const MOCK_FOODS: FoodOption[] = [
  // ===== VEG OPTIONS =====
  {
    id: "f1",
    name: "Paneer Tikka Wrap",
    healthScore: 78,
    tags: ["protein", "spicy", "salty", "quick"],
    priceRange: "$",
    prepTime: "8m",
    calories: 420,
    description: "Grilled paneer with mint chutney in a whole wheat wrap — protein-rich and satisfying.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200&h=200&fit=crop",
  },
  {
    id: "f2",
    name: "Greek Yogurt with Honey & Berries",
    healthScore: 85,
    tags: ["sweet", "protein", "cooling", "quick"],
    priceRange: "$",
    prepTime: "2m",
    calories: 200,
    description: "Sweet, creamy, and packed with probiotics and protein.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop",
  },
  {
    id: "f3",
    name: "Baked Pita Chips & Hummus",
    healthScore: 80,
    tags: ["salty", "quick", "snack"],
    priceRange: "$",
    prepTime: "0m",
    calories: 250,
    description: "Crunchy and salty like chips, but with fiber and protein from chickpeas.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200&h=200&fit=crop",
  },
  {
    id: "f4",
    name: "Veggie Buddha Bowl",
    healthScore: 92,
    tags: ["fresh", "light", "protein", "filling"],
    priceRange: "$$",
    prepTime: "12m",
    calories: 380,
    description: "Quinoa, roasted veggies, avocado, and tahini — a complete balanced meal.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop",
  },
  {
    id: "f5",
    name: "Masala Dosa with Sambar",
    healthScore: 70,
    tags: ["spicy", "salty", "heavy", "filling"],
    priceRange: "$",
    prepTime: "10m",
    calories: 450,
    description: "Crispy fermented crepe with spiced potato filling — a South Indian classic.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1668236543090-82eb5eace6d2?w=200&h=200&fit=crop",
  },
  {
    id: "f6",
    name: "Late-Night Diner Pizza (Margherita)",
    healthScore: 22,
    tags: ["junk", "greasy", "salty", "heavy"],
    priceRange: "$$",
    prepTime: "15m",
    calories: 800,
    description: "Greasy, cheesy, and heavy. Likely to cause a food coma.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop",
  },
  {
    id: "f7",
    name: "Vending Machine Chips",
    healthScore: 10,
    tags: ["quick", "salty", "junk"],
    priceRange: "$",
    prepTime: "1m",
    calories: 300,
    description: "Empty calories that won't keep you full.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&h=200&fit=crop",
  },
  {
    id: "f8",
    name: "Ice Cream Pint",
    healthScore: 15,
    tags: ["sweet", "junk", "cooling"],
    priceRange: "$$",
    prepTime: "0m",
    calories: 1000,
    description: "A sugar bomb that will leave you feeling sluggish.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&h=200&fit=crop",
  },
  {
    id: "f9",
    name: "Fresh Fruit Smoothie Bowl",
    healthScore: 88,
    tags: ["sweet", "fresh", "light", "quick"],
    priceRange: "$",
    prepTime: "5m",
    calories: 280,
    description: "Blended fruits with granola and chia — naturally sweet and energizing.",
    isVeg: true,
    imageUrl: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200&h=200&fit=crop",
  },

  // ===== NON-VEG OPTIONS =====
  {
    id: "f10",
    name: "Grilled Chicken Salad Bowl",
    healthScore: 90,
    tags: ["fresh", "protein", "light"],
    priceRange: "$$",
    prepTime: "10m",
    calories: 400,
    description: "Filling, nutritious, and won't weigh you down.",
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop",
  },
  {
    id: "f11",
    name: "Campus Deli Turkey Wrap",
    healthScore: 75,
    tags: ["protein", "salty", "quick"],
    priceRange: "$",
    prepTime: "5m",
    calories: 450,
    description: "Satisfies the savory desire with lean protein and veggies.",
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=200&h=200&fit=crop",
  },
  {
    id: "f12",
    name: "Tandoori Chicken with Rice",
    healthScore: 76,
    tags: ["spicy", "protein", "heavy", "filling"],
    priceRange: "$$",
    prepTime: "15m",
    calories: 520,
    description: "Smoky spiced chicken with fragrant basmati — high protein, deeply satisfying.",
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop",
  },
  {
    id: "f13",
    name: "Fast Food Burger & Fries",
    healthScore: 20,
    tags: ["greasy", "heavy", "salty", "junk"],
    priceRange: "$$",
    prepTime: "10m",
    calories: 1100,
    description: "Classic fast food craving, high in sodium and saturated fats.",
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop",
  },
  {
    id: "f14",
    name: "Egg White Omelette with Veggies",
    healthScore: 88,
    tags: ["protein", "light", "fresh", "quick"],
    priceRange: "$",
    prepTime: "7m",
    calories: 220,
    description: "Low cal, high protein — perfect smart swap for any craving.",
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=200&h=200&fit=crop",
  },
  {
    id: "f15",
    name: "Salmon Poke Bowl",
    healthScore: 93,
    tags: ["fresh", "protein", "light"],
    priceRange: "$$$",
    prepTime: "8m",
    calories: 450,
    description: "Omega-3 rich salmon on sushi rice with fresh veggies — premium and healthy.",
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop",
  },
  {
    id: "f16",
    name: "Chicken Tikka Bowl",
    healthScore: 82,
    tags: ["spicy", "protein", "salty", "filling"],
    priceRange: "$$",
    prepTime: "12m",
    calories: 480,
    description: "Spiced grilled chicken on rice with raita — satisfying without the guilt.",
    isVeg: false,
    imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&h=200&fit=crop",
  },
];

// In-memory user state (for MVP demo purposes)
export let userState = {
  id: "u1",
  name: "Harshit",
  habitScore: 78,
  currentStreak: 3,
  history: [] as any[]
};

export const updateStreak = (goodChoice: boolean) => {
  if (goodChoice) {
    userState.currentStreak += 1;
    userState.habitScore = Math.min(100, userState.habitScore + 2);
  } else {
    userState.currentStreak = 0;
    userState.habitScore = Math.max(0, userState.habitScore - 5);
  }
  return userState;
};
