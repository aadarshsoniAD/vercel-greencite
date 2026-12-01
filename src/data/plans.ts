export type HomeGoalKey = 'muscle' | 'fatloss' | 'family';
export type HomeRegionKey = 'north' | 'south' | 'west';

export interface HomeMealPreview {
  slot: string;
  name: string;
  macro: string;
}

export interface HomePlanPreset {
  title: string;
  kcal: string;
  protein: string;
  proteinPct: string;
  carbs: string;
  fats: string;
  bars: [number, number, number];
  meals: Record<HomeRegionKey, HomeMealPreview[]>;
}

export const HOME_REGION_LABELS: Record<HomeRegionKey, string> = {
  north: 'North Indian home meals',
  south: 'South Indian home meals',
  west: 'Gujarati & Jain home meals',
};

export const HOME_PLANS: Record<HomeGoalKey, HomePlanPreset> = {
  muscle: {
    title: 'Muscle & Strength',
    kcal: '2,150 kcal',
    protein: '96g',
    proteinPct: '24%',
    carbs: '245g (48%)',
    fats: '62g (28%)',
    bars: [82, 65, 48],
    meals: {
      north: [
        { slot: 'Breakfast', name: 'Paneer-Stuffed Moong Chilla + Curd', macro: '26g protein • 440 kcal' },
        { slot: 'Lunch', name: 'Rajma Masala, Jeera Rice & Dahi', macro: '24g protein • 620 kcal' },
        { slot: 'Evening', name: 'Roasted Soya Chunks & Sprout Chaat', macro: '24g protein • 310 kcal' },
        { slot: 'Dinner', name: 'Palak Paneer & 2 Multigrain Rotis', macro: '22g protein • 560 kcal' },
      ],
      south: [
        { slot: 'Breakfast', name: '3 Pesarattu Dosas + Peanut Chutney', macro: '24g protein • 460 kcal' },
        { slot: 'Lunch', name: 'Soya & Toor Sambar, Red Rice & Curd', macro: '26g protein • 610 kcal' },
        { slot: 'Evening', name: 'Sundal (Kala Chana) + Buttermilk', macro: '18g protein • 290 kcal' },
        { slot: 'Dinner', name: 'Paneer Pepper Fry & 2 Ragi Rotis', macro: '28g protein • 580 kcal' },
      ],
      west: [
        { slot: 'Breakfast', name: 'Besan Pudla + Masala Spiced Dahi', macro: '22g protein • 430 kcal' },
        { slot: 'Lunch', name: 'Tuvar Dal, Methi Thepla & Paneer', macro: '26g protein • 610 kcal' },
        { slot: 'Evening', name: 'Roasted Makhana, Peanuts & Sprouts', macro: '20g protein • 320 kcal' },
        { slot: 'Dinner', name: 'Moong Khichdi with Tofu & Kadhi', macro: '28g protein • 550 kcal' },
      ],
    },
  },
  fatloss: {
    title: 'Fat Loss & Tone',
    kcal: '1,650 kcal',
    protein: '84g',
    proteinPct: '28%',
    carbs: '175g (42%)',
    fats: '54g (30%)',
    bars: [74, 50, 40],
    meals: {
      north: [
        { slot: 'Breakfast', name: '2 Besan Cheelas with Mint Chutney', macro: '18g protein • 310 kcal' },
        { slot: 'Lunch', name: 'Kala Chana Curry, Salad & 1 Roti', macro: '22g protein • 460 kcal' },
        { slot: 'Evening', name: 'Spiced Greek Curd & Roasted Chana', macro: '20g protein • 240 kcal' },
        { slot: 'Dinner', name: 'Grilled Paneer Tikka & Dal Soup', macro: '24g protein • 450 kcal' },
      ],
      south: [
        { slot: 'Breakfast', name: '2 Ragi Idlis + High-Protein Sambar', macro: '16g protein • 300 kcal' },
        { slot: 'Lunch', name: 'Moong Dal Rasam, Poriyal & Curd', macro: '22g protein • 450 kcal' },
        { slot: 'Evening', name: 'Sprouted Green Moong Sundal', macro: '18g protein • 230 kcal' },
        { slot: 'Dinner', name: 'Soya Keema Stir-Fry & 2 Appams', macro: '28g protein • 470 kcal' },
      ],
      west: [
        { slot: 'Breakfast', name: 'Steamed Moong Handvo + Curd', macro: '18g protein • 320 kcal' },
        { slot: 'Lunch', name: 'Sprouted Matki Usal & 1 Jowar Bhakri', macro: '22g protein • 440 kcal' },
        { slot: 'Evening', name: 'Buttermilk & Roasted Chana Jor', macro: '16g protein • 210 kcal' },
        { slot: 'Dinner', name: 'Tofu Bhurji & Clear Vegetable Dal', macro: '28g protein • 440 kcal' },
      ],
    },
  },
  family: {
    title: 'Balanced Family',
    kcal: '1,900 kcal',
    protein: '74g',
    proteinPct: '21%',
    carbs: '230g (49%)',
    fats: '62g (30%)',
    bars: [68, 60, 48],
    meals: {
      north: [
        { slot: 'Breakfast', name: 'Paneer Paratha + Homemade Curd', macro: '19g protein • 460 kcal' },
        { slot: 'Lunch', name: 'Yellow Tadka Dal, Sabzi & 2 Rotis', macro: '18g protein • 540 kcal' },
        { slot: 'Evening', name: 'Roasted Peanut & Corn Chaat', macro: '14g protein • 260 kcal' },
        { slot: 'Dinner', name: 'Matar Paneer & Jeera Rice', macro: '23g protein • 520 kcal' },
      ],
      south: [
        { slot: 'Breakfast', name: 'Adai Dosa with Avial & Chutney', macro: '20g protein • 450 kcal' },
        { slot: 'Lunch', name: 'Toor Dal Sambar, Beans & Curd Rice', macro: '18g protein • 530 kcal' },
        { slot: 'Evening', name: 'Boiled Kabuli Chana Chaat', macro: '14g protein • 250 kcal' },
        { slot: 'Dinner', name: 'Vegetable Kurma with Paneer & Chapati', macro: '22g protein • 540 kcal' },
      ],
      west: [
        { slot: 'Breakfast', name: 'Methi Thepla + Spiced Dahi', macro: '16g protein • 410 kcal' },
        { slot: 'Lunch', name: 'Gujarati Dal, Bhindi & 2 Phulkas', macro: '18g protein • 520 kcal' },
        { slot: 'Evening', name: 'Moong Dal Dhokla & Chutney', macro: '16g protein • 280 kcal' },
        { slot: 'Dinner', name: 'Paneer Bhurji & Moong Khichdi', macro: '24g protein • 530 kcal' },
      ],
    },
  },
};

export interface HomePantryStaple {
  id: string;
  name: string;
  protein: string;
  selected: boolean;
}

export const INITIAL_HOME_PANTRY_STAPLES: HomePantryStaple[] = [
  { id: 'soya-chunks', name: 'Soya Chunks', protein: '52g', selected: true },
  { id: 'moong-dal', name: 'Moong Dal', protein: '24g', selected: true },
  { id: 'paneer', name: 'Paneer', protein: '18g', selected: true },
  { id: 'kala-chana', name: 'Kala Chana', protein: '20g', selected: true },
  { id: 'besan', name: 'Besan (Gram Flour)', protein: '22g', selected: true },
  { id: 'rajma', name: 'Rajma (Kidney Beans)', protein: '23g', selected: false },
  { id: 'peanuts', name: 'Roasted Peanuts', protein: '26g', selected: false },
  { id: 'dahi', name: 'Dahi / Hung Curd', protein: '11g', selected: false },
];

export type SetupGoalKey = 'muscle' | 'maintain' | 'fatloss';
export type SetupRegionKey = 'north' | 'south' | 'west' | 'maharashtrian';
export type ActivityFactor = 1.25 | 1.45 | 1.65;
export type ProteinPerKg = 0.9 | 1.3 | 1.6;

export const GOAL_OFFSETS: Record<SetupGoalKey, number> = {
  muscle: 250,
  maintain: 0,
  fatloss: -350,
};

export const SETUP_GOAL_LABELS: Record<SetupGoalKey, string> = {
  muscle: 'Muscle gain',
  maintain: 'Balanced',
  fatloss: 'Fat loss',
};

export const SETUP_REGION_NAMES: Record<SetupRegionKey, string> = {
  north: 'North Indian',
  south: 'South Indian',
  west: 'Gujarati & Jain',
  maharashtrian: 'Maharashtrian',
};

export const ACTIVITY_OPTIONS: Array<{ value: ActivityFactor; label: string; detail: string }> = [
  { value: 1.25, label: 'Lightly active', detail: 'Desk job, 1–2 walks/wk' },
  { value: 1.45, label: 'Moderately active', detail: '3–4 workouts/wk' },
  { value: 1.65, label: 'Very active', detail: '5–6 intense sessions/wk' },
];

export const PROTEIN_OPTIONS: Array<{ value: ProteinPerKg; label: string; compactLabel: string }> = [
  { value: 0.9, label: '0.9g / kg', compactLabel: '0.9g/kg' },
  { value: 1.3, label: '1.3g / kg', compactLabel: '1.3g/kg' },
  { value: 1.6, label: '1.6g / kg', compactLabel: '1.6g/kg' },
];

export interface MealSplit {
  key: 'breakfast' | 'lunch' | 'snack' | 'dinner';
  title: string;
  share: number;
}

export const MEAL_SPLITS: MealSplit[] = [
  { key: 'breakfast', title: 'Breakfast', share: 0.25 },
  { key: 'lunch', title: 'Lunch', share: 0.35 },
  { key: 'snack', title: 'Evening Snack', share: 0.15 },
  { key: 'dinner', title: 'Dinner', share: 0.25 },
];

export interface MealSuggestion {
  dish: string;
  detail: string;
  recipeSlug: string;
}

export const MEAL_SUGGESTIONS: Record<SetupRegionKey, Record<MealSplit['key'], MealSuggestion>> = {
  north: {
    breakfast: {
      dish: 'Paneer-Stuffed Moong Chilla + Curd',
      detail: '2 crisp chillas with grated paneer & 1 katori dahi',
      recipeSlug: 'paneer-stuffed-moong-chilla',
    },
    lunch: {
      dish: 'Rajma Masala, Jeera Rice & Boondi Raita',
      detail: '1.5 katori rajma, 1 bowl brown rice & cucumber raita',
      recipeSlug: 'soya-rajma-masala-bowl',
    },
    snack: {
      dish: 'Roasted Soya Chunks & Sprouted Chana Chaat',
      detail: '30g spiced soya chunks with lemon & coriander',
      recipeSlug: 'sprouted-green-moong-chaat',
    },
    dinner: {
      dish: 'Masala Paneer & Pea Bhurji + 2 Phulkas',
      detail: '130g low-fat paneer bhurji with whole-wheat rotis',
      recipeSlug: 'masala-paneer-pea-bhurji',
    },
  },
  south: {
    breakfast: {
      dish: 'Pesarattu (Green Moong Dosa) + Peanut Chutney',
      detail: '3 crisp dosas with roasted peanut-chana chutney',
      recipeSlug: 'pesarattu-peanut-chutney',
    },
    lunch: {
      dish: 'Soya & Toor Dal Sambar, Red Rice & Curd',
      detail: 'Protein-boosted sambar with matta rice & buttermilk',
      recipeSlug: 'soya-toor-dal-sambar-bowl',
    },
    snack: {
      dish: 'Kala Chana Sundal & Spiced Buttermilk',
      detail: '1 bowl tempered black chickpeas with curry leaves',
      recipeSlug: 'kala-chana-sundal-buttermilk',
    },
    dinner: {
      dish: 'Paneer Pepper Fry + 2 Ragi Rotis',
      detail: '120g paneer tossed with black pepper & millet rotis',
      recipeSlug: 'paneer-pepper-fry-ragi-roti',
    },
  },
  west: {
    breakfast: {
      dish: 'Besan Pudla + Masala Spiced Dahi',
      detail: '2 savoury gram-flour crepes with hung curd',
      recipeSlug: 'besan-pudla-spiced-dahi',
    },
    lunch: {
      dish: 'Gujarati Tuvar Dal, Methi Thepla & Paneer',
      detail: '1.5 katori dal, 2 theplas & 80g paneer sabzi',
      recipeSlug: 'palak-paneer-multigrain-roti',
    },
    snack: {
      dish: 'Roasted Makhana, Peanuts & Moong Sprouts',
      detail: 'Crunchy high-protein bowl with rock salt',
      recipeSlug: 'sprouted-green-moong-chaat',
    },
    dinner: {
      dish: 'Moong Dal Khichdi with Tofu & Kadhi',
      detail: 'Comforting lentil khichdi fortified with firm tofu',
      recipeSlug: 'moong-khichdi-tofu-kadhi',
    },
  },
  maharashtrian: {
    breakfast: {
      dish: 'Thalipeeth with Hung Curd & Peanut Chutney',
      detail: '2 multigrain-besan thalipeeth with fresh dahi',
      recipeSlug: 'thalipeeth-hung-curd',
    },
    lunch: {
      dish: 'Matki Usal, Varan-Bhat & 2 Jowar Bhakris',
      detail: 'Sprouted moth bean curry with dal & millet bhakri',
      recipeSlug: 'matki-usal-jowar-bhakri',
    },
    snack: {
      dish: 'Kothimbir Vadi & Roasted Chana',
      detail: 'Steamed besan-coriander squares with spiced chana',
      recipeSlug: 'kala-chana-sundal-buttermilk',
    },
    dinner: {
      dish: 'Pithla, Paneer Bhurji & 2 Chapattis',
      detail: 'Gram-flour pithla paired with spiced crumbled paneer',
      recipeSlug: 'masala-paneer-pea-bhurji',
    },
  },
};
