import {
  Croissant,
  Cake,
  Fish,
  Beef,
  Salad,
  Sandwich,
  Soup,
  Cookie,
  CupSoda,
  ChefHat,
  Pizza,
  UtensilsCrossed,
  ListTodo,
  CheckCircle2,
  Star
} from 'lucide-react'

export const CATEGORIES = {
  breakfast: { label: 'Breakfast', icon: Croissant, accent: 'mango' },
  dessert: { label: 'Dessert', icon: Cake, accent: 'raspberry' },
  seafood: { label: 'Seafood', icon: Fish, accent: 'basil' },
  meat_bbq: { label: 'Meat & BBQ', icon: Beef, accent: 'tomato' },
  vegetarian: { label: 'Vegetarian', icon: Salad, accent: 'basil' },
  street_food: { label: 'Street Food', icon: Sandwich, accent: 'mango' },
  soup_noodles: { label: 'Soup & Noodles', icon: Soup, accent: 'tomato' },
  bakery: { label: 'Bakery', icon: Cookie, accent: 'mango' },
  drinks: { label: 'Drinks', icon: CupSoda, accent: 'basil' },
  fine_dining: { label: 'Fine Dining', icon: ChefHat, accent: 'raspberry' },
  fast_food: { label: 'Fast Food', icon: Pizza, accent: 'tomato' },
  other: { label: 'Other', icon: UtensilsCrossed, accent: 'ink' }
}

export const CATEGORY_OPTIONS = Object.entries(CATEGORIES).map(([value, meta]) => ({
  value,
  ...meta
}))

export const STATUSES = {
  to_eat: { label: 'To Eat', icon: ListTodo, accent: 'tomato' },
  eaten: { label: 'Eaten', icon: CheckCircle2, accent: 'basil' },
  favorite: { label: 'Favorite', icon: Star, accent: 'raspberry' }
}

export const STATUS_OPTIONS = Object.entries(STATUSES).map(([value, meta]) => ({
  value,
  ...meta
}))

export const ACCENT_CLASSES = {
  tomato: {
    bg: 'bg-tomato',
    bgLight: 'bg-tomato-light',
    text: 'text-tomato',
    textDark: 'text-tomato-dark',
    border: 'border-tomato'
  },
  mango: {
    bg: 'bg-mango',
    bgLight: 'bg-mango-light',
    text: 'text-mango-dark',
    textDark: 'text-mango-dark',
    border: 'border-mango'
  },
  basil: {
    bg: 'bg-basil',
    bgLight: 'bg-basil-light',
    text: 'text-basil',
    textDark: 'text-basil-dark',
    border: 'border-basil'
  },
  raspberry: {
    bg: 'bg-raspberry',
    bgLight: 'bg-raspberry-light',
    text: 'text-raspberry',
    textDark: 'text-raspberry-dark',
    border: 'border-raspberry'
  },
  ink: {
    bg: 'bg-ink-soft',
    bgLight: 'bg-cream-200',
    text: 'text-ink-soft',
    textDark: 'text-ink',
    border: 'border-ink-soft'
  }
}

export const FOODS_PAGE_SIZE = 12
export const LIVE_FEED_CAP = 1000
