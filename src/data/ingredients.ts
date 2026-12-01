export type IngredientCategory =
  | 'All'
  | 'Dals & Legumes'
  | 'Dairy & Paneer'
  | 'Soy & High-Protein'
  | 'Grains & Millets'
  | 'Nuts & Seeds';

export const INGREDIENT_CATEGORIES: IngredientCategory[] = [
  'All',
  'Dals & Legumes',
  'Dairy & Paneer',
  'Soy & High-Protein',
  'Grains & Millets',
  'Nuts & Seeds',
];

export interface IngredientItem {
  id: string;
  name: string;
  category: Exclude<IngredientCategory, 'All'>;
  serve: string;
  protein: string;
  kcal: string;
  carbs: string;
  fats: string;
  pantry: boolean;
}

export const INITIAL_INGREDIENTS: IngredientItem[] = [
  { id: 'soya-chunks', name: 'Soya Chunks (Nutrela)', category: 'Soy & High-Protein', serve: '100g dry', protein: '52g', kcal: '345', carbs: '33g', fats: '0.5g', pantry: true },
  { id: 'soya-granules', name: 'Soya Granules', category: 'Soy & High-Protein', serve: '100g dry', protein: '50g', kcal: '340', carbs: '32g', fats: '0.8g', pantry: false },
  { id: 'pumpkin-seeds', name: 'Pumpkin Seeds (Kaddu Beej)', category: 'Nuts & Seeds', serve: '100g', protein: '30g', kcal: '559', carbs: '11g', fats: '49g', pantry: false },
  { id: 'roasted-peanuts', name: 'Roasted Peanuts', category: 'Nuts & Seeds', serve: '100g', protein: '26g', kcal: '567', carbs: '16g', fats: '49g', pantry: false },
  { id: 'masoor-dal', name: 'Masoor Dal (Red Lentils)', category: 'Dals & Legumes', serve: '100g dry', protein: '25g', kcal: '343', carbs: '60g', fats: '1.1g', pantry: true },
  { id: 'urad-dal', name: 'Urad Dal (Black Gram)', category: 'Dals & Legumes', serve: '100g dry', protein: '25g', kcal: '341', carbs: '59g', fats: '1.4g', pantry: false },
  { id: 'green-moong-dal', name: 'Green Moong Dal (Whole)', category: 'Dals & Legumes', serve: '100g dry', protein: '24g', kcal: '347', carbs: '60g', fats: '1.2g', pantry: true },
  { id: 'rajma', name: 'Rajma (Red Kidney Beans)', category: 'Dals & Legumes', serve: '100g dry', protein: '23g', kcal: '333', carbs: '60g', fats: '0.8g', pantry: true },
  { id: 'matki', name: 'Matki (Moth Beans)', category: 'Dals & Legumes', serve: '100g dry', protein: '23g', kcal: '343', carbs: '61g', fats: '1.6g', pantry: false },
  { id: 'besan', name: 'Besan (Chickpea Flour)', category: 'Dals & Legumes', serve: '100g', protein: '22g', kcal: '387', carbs: '58g', fats: '6.7g', pantry: true },
  { id: 'toor-dal', name: 'Toor Dal (Arhar)', category: 'Dals & Legumes', serve: '100g dry', protein: '22g', kcal: '343', carbs: '62g', fats: '1.5g', pantry: true },
  { id: 'chana-dal', name: 'Chana Dal (Split Gram)', category: 'Dals & Legumes', serve: '100g dry', protein: '22g', kcal: '372', carbs: '59g', fats: '5.3g', pantry: false },
  { id: 'almonds', name: 'Almonds (Badam)', category: 'Nuts & Seeds', serve: '100g', protein: '21g', kcal: '579', carbs: '22g', fats: '50g', pantry: false },
  { id: 'kala-chana', name: 'Kala Chana (Black Chickpeas)', category: 'Dals & Legumes', serve: '100g dry', protein: '20g', kcal: '360', carbs: '61g', fats: '5.3g', pantry: false },
  { id: 'kabuli-chana', name: 'Kabuli Chana (White Chickpeas)', category: 'Dals & Legumes', serve: '100g dry', protein: '19g', kcal: '364', carbs: '61g', fats: '6g', pantry: false },
  { id: 'low-fat-paneer', name: 'Low-Fat Homemade Paneer', category: 'Dairy & Paneer', serve: '100g', protein: '18g', kcal: '265', carbs: '3.5g', fats: '20g', pantry: true },
  { id: 'firm-tofu', name: 'Firm Tofu (Soya Paneer)', category: 'Soy & High-Protein', serve: '100g', protein: '14g', kcal: '144', carbs: '2.8g', fats: '8.7g', pantry: false },
  { id: 'rajgira', name: 'Rajgira / Amaranth Grain', category: 'Grains & Millets', serve: '100g dry', protein: '14g', kcal: '371', carbs: '65g', fats: '7g', pantry: false },
  { id: 'rolled-oats', name: 'Rolled Oats / Dalia', category: 'Grains & Millets', serve: '100g dry', protein: '13g', kcal: '379', carbs: '67g', fats: '6.5g', pantry: false },
  { id: 'bajra', name: 'Bajra (Pearl Millet) Flour', category: 'Grains & Millets', serve: '100g', protein: '11.6g', kcal: '361', carbs: '67g', fats: '5g', pantry: false },
  { id: 'hung-curd', name: 'Hung Curd (Chakka Dahi)', category: 'Dairy & Paneer', serve: '100g', protein: '11g', kcal: '130', carbs: '6g', fats: '7g', pantry: false },
  { id: 'jowar', name: 'Jowar (Sorghum) Flour', category: 'Grains & Millets', serve: '100g', protein: '10.4g', kcal: '349', carbs: '72g', fats: '1.9g', pantry: false },
  { id: 'ragi', name: 'Ragi (Finger Millet) Flour', category: 'Grains & Millets', serve: '100g', protein: '7.3g', kcal: '328', carbs: '72g', fats: '1.3g', pantry: false },
  { id: 'green-peas', name: 'Green Peas (Matar, fresh)', category: 'Dals & Legumes', serve: '100g', protein: '5.4g', kcal: '81', carbs: '14g', fats: '0.4g', pantry: true },
];
