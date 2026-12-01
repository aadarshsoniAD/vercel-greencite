export type MealSlotName = 'Breakfast' | 'Lunch' | 'Evening Snack' | 'Dinner';

export interface LoggedMealItem {
  id: string;
  name: string;
  portion: string;
  protein: number;
  kcal: number;
  carbs: number;
  fats: number;
}

export interface MealSlotLog {
  slot: MealSlotName;
  time: string;
  items: LoggedMealItem[];
}

export interface QuickAddStaple {
  id: string;
  label: string;
  compactLabel: string;
  itemName: string;
  protein: number;
  kcal: number;
  carbs: number;
  fats: number;
}

export const INITIAL_TODAY_LOG: MealSlotLog[] = [
  {
    slot: 'Breakfast',
    time: '8:30 AM',
    items: [
      { id: 't-b-1', name: 'Paneer-Stuffed Moong Chilla', portion: '2 chillas', protein: 22, kcal: 340, carbs: 36, fats: 11 },
      { id: 't-b-2', name: 'Homemade Curd (Dahi)', portion: '1 katori (150g)', protein: 6, kcal: 95, carbs: 7, fats: 5 },
    ],
  },
  {
    slot: 'Lunch',
    time: '1:15 PM',
    items: [
      { id: 't-l-1', name: 'Rajma Masala', portion: '1.5 katori (240g)', protein: 18, kcal: 310, carbs: 46, fats: 6 },
      { id: 't-l-2', name: 'Jeera Brown Rice', portion: '1 bowl (160g)', protein: 5, kcal: 215, carbs: 44, fats: 2 },
      { id: 't-l-3', name: 'Multigrain Phulka', portion: '2 rotis', protein: 7, kcal: 210, carbs: 34, fats: 4 },
    ],
  },
  {
    slot: 'Evening Snack',
    time: '5:00 PM',
    items: [
      { id: 't-e-1', name: 'Sprouted Green Moong Chaat', portion: '1 bowl (120g)', protein: 12, kcal: 200, carbs: 27, fats: 10 },
    ],
  },
  {
    slot: 'Dinner',
    time: '8:30 PM',
    items: [],
  },
];

export const INITIAL_YESTERDAY_LOG: MealSlotLog[] = [
  {
    slot: 'Breakfast',
    time: '8:15 AM',
    items: [
      { id: 'y-b-1', name: 'Besan Cheela with Coriander Chutney', portion: '2 cheelas', protein: 18, kcal: 310, carbs: 34, fats: 10 },
      { id: 'y-b-2', name: 'Toned Milk Chai (no sugar)', portion: '1 cup', protein: 4, kcal: 65, carbs: 6, fats: 2 },
    ],
  },
  {
    slot: 'Lunch',
    time: '1:30 PM',
    items: [
      { id: 'y-l-1', name: 'Yellow Moong Dal Tadka', portion: '1.5 katori', protein: 14, kcal: 230, carbs: 32, fats: 5 },
      { id: 'y-l-2', name: 'Palak Paneer', portion: '1 katori', protein: 16, kcal: 290, carbs: 10, fats: 20 },
      { id: 'y-l-3', name: 'Whole Wheat Roti', portion: '2 rotis', protein: 6, kcal: 190, carbs: 36, fats: 2 },
    ],
  },
  {
    slot: 'Evening Snack',
    time: '5:30 PM',
    items: [
      { id: 'y-e-1', name: 'Roasted Peanuts & Makhana', portion: '1 handful (35g)', protein: 8, kcal: 190, carbs: 14, fats: 12 },
    ],
  },
  {
    slot: 'Dinner',
    time: '8:45 PM',
    items: [
      { id: 'y-d-1', name: 'Soya & Rajma Masala Bowl', portion: '1 bowl', protein: 32, kcal: 490, carbs: 60, fats: 9 },
    ],
  },
];

export const QUICK_ADD_STAPLES: QuickAddStaple[] = [
  {
    id: 'qa-soya',
    label: 'Roasted Soya Chunks (30g)',
    compactLabel: '+15g Soya',
    itemName: 'Roasted Soya Chunks (30g)',
    protein: 15,
    kcal: 104,
    carbs: 10,
    fats: 1,
  },
  {
    id: 'qa-curd',
    label: 'Hung Curd / Dahi (1 katori)',
    compactLabel: '+10g Curd',
    itemName: 'Homemade Hung Curd (1 katori)',
    protein: 10,
    kcal: 115,
    carbs: 6,
    fats: 5,
  },
  {
    id: 'qa-chana',
    label: 'Roasted Kala Chana (1/2 cup)',
    compactLabel: '+8g Chana',
    itemName: 'Roasted Kala Chana (1/2 cup)',
    protein: 8,
    kcal: 135,
    carbs: 22,
    fats: 2,
  },
  {
    id: 'qa-chaas',
    label: 'Spiced Chaas (1 glass)',
    compactLabel: '+4g Chaas',
    itemName: 'Spiced Chaas / Buttermilk (1 glass)',
    protein: 4,
    kcal: 68,
    carbs: 6,
    fats: 3,
  },
];

export interface DetectedDishItem {
  name: string;
  unit: string;
  p: number;
  k: number;
  c: number;
  f: number;
  mult: number;
}

export const PHOTO_DETECTED_ITEMS: DetectedDishItem[] = [
  { name: 'Paneer Tikka', unit: '120g', p: 21, k: 240, c: 6, f: 14, mult: 1 },
  { name: 'Yellow Moong Dal Tadka', unit: '1 katori', p: 7.5, k: 125, c: 18, f: 2.5, mult: 1 },
  { name: 'Sprouted Chana Salad', unit: '1/2 bowl', p: 4, k: 75, c: 12, f: 1, mult: 1 },
  { name: 'Multigrain Roti', unit: '2 rotis', p: 6, k: 170, c: 32, f: 0.5, mult: 1 },
];

export const VOICE_PRESETS = {
  rajma: {
    label: 'Rajma + Roti + Dahi',
    prompt: '2 whole wheat rotis, 1.5 katori rajma masala, and 1 katori homemade dahi',
    items: [
      { name: 'Whole Wheat Roti', unit: '2 rotis', p: 6, k: 190, c: 36, f: 2, mult: 1 },
      { name: 'Rajma Masala', unit: '1.5 katori', p: 18, k: 310, c: 46, f: 6, mult: 1 },
      { name: 'Homemade Curd (Dahi)', unit: '1 katori', p: 6, k: 95, c: 7, f: 5, mult: 1 },
    ] as DetectedDishItem[],
  },
  chilla: {
    label: 'Moong Chilla + Chaas',
    prompt: '2 paneer moong chillas with mint chutney and 1 glass chaas',
    items: [
      { name: 'Paneer Moong Chilla', unit: '2 chillas', p: 22, k: 340, c: 36, f: 11, mult: 1 },
      { name: 'Spiced Chaas', unit: '1 glass', p: 4, k: 68, c: 6, f: 3, mult: 1 },
    ] as DetectedDishItem[],
  },
};
