export type CuisineType = 'North Indian' | 'South Indian' | 'Gujarati & Jain' | 'Maharashtrian';

export interface RecipeIngredient {
  name: string;
  qty: number;
  unit: string;
  inPantry: boolean;
}

export interface RecipeStep {
  title: string;
  body: string;
}

export interface RecipeItem {
  slug: string;
  title: string;
  cuisine: CuisineType;
  categoryTag: string;
  mins: number;
  protein: number;
  kcal: number;
  carbs: number;
  fats: number;
  pantryMatch: boolean;
  imgKey: 'hero_thali' | 'recipe_paneer_bhurji' | 'recipe_moong_chilla' | 'recipe_soya_bowl';
  desc: string;
  detailDesc: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
}

export const RECIPE_IMAGES = {
  hero_thali: {
    local: '/images/hero_thali.jpg',
    fallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrCl-eruRAxhNa60PuD2z3bkd98KiXKYUDb9kpAcTG6xANZXIcu5aQ1zZLitJ4NxFS1R1C5uZHbrArv_L3Fn3rX8oBnlHWuTxnfPBgLYR5rmyZFnkQEmI7y5rfwUwU5CCWyFQb3_42VoiUKOpAMi-aynD3qQ4ArWjSuSQ-SOf7rylWPWQsXcm9SuVnQ_7_H6PuFAirS8_eD73MsCe2Z0ZDTLnigPYxXLl9n1APlVWDOO7YKZzw',
  },
  recipe_paneer_bhurji: {
    local: '/images/recipe_paneer_bhurji.jpg',
    fallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrDnrIeqim1sopLWNkOquUZ9Kpk9eTVESKEVHieK2L9D4FMsQAU4tyJE1lZquPxWTtuyPCEDkachrazD8QbbhmmQDVgWE0wX6EOocLjqjm0IS8aSJNLe-8ja48nehAi6P1b9uewElUV-Jl7PnDZTHnfftaCesgi2xhcYPrcdkPF7TPuYcXcBaRGaR0W3gXFcRPiWZCsVU9OoYZOuNepR4J1OAwXrGkXe6AbxW37LoSE6GBUIsAAzgqeYfsWwF9xg',
  },
  recipe_moong_chilla: {
    local: '/images/recipe_moong_chilla.jpg',
    fallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrDuHhMzkK3goy71SUhqH5YUDwtB3z_2Psk3FVwzAGTj330GHToptfbtnOzWt5VgcfgL_EIYe2IbsahdsoimMvmHdm0-uodQge9AF_kmqgI0115nec1aQ4uylNJI5NQcdQfDA67PBVLHKawGCUAria9CkcfnHr5XGLxLFnbtd0DR0r3y9WyAkp-lPb3-TthJ4zy3TSo-Cdfqh9CU3fdZVVYPKBxwkHzr8_P1mjUMs6dcClYwTh4GTIkg94umTA8',
  },
  recipe_soya_bowl: {
    local: '/images/recipe_soya_bowl.jpg',
    fallback:
      'https://lh3.googleusercontent.com/aida/ALJJyrB0Y1Na69fMtqVhM8SpkCCPMWxX94bpsOrJB7ufsVjwzwzDDQXxXuJGWj4EwAQnJ1WENr8C0WMT8kaikeT8h_dqL0Q5iiB5412TdNF5ed3QEneEJye3WBeCIBPmqHYfEp76A6nAXh45_gwRMrAZ5Vd99fdoAeze_WkK5xzTb9QHRYp6ge0Fj73FG6RO0H_hVAwXdwnx0WG8ogn2Ohy7LG5NhmesyHNu0vW-_b-n3JPGPGFwp6FWvVG4kg',
  },
} as const;

export const RECIPES: RecipeItem[] = [
  {
    slug: 'masala-paneer-pea-bhurji',
    title: 'Masala Paneer & Pea Bhurji',
    cuisine: 'North Indian',
    categoryTag: 'North Indian',
    mins: 15,
    protein: 28,
    kcal: 415,
    carbs: 38,
    fats: 14,
    pantryMatch: true,
    imgKey: 'recipe_paneer_bhurji',
    desc: 'Crumbled homemade paneer sautéed with green peas, ginger, and jeera, paired with two phulkas.',
    detailDesc:
      'Crumbled homemade paneer sautéed with green peas, ginger, and jeera, paired with whole-wheat phulkas. Portion-scaled to fit your Muscle & Strength dinner target.',
    ingredients: [
      { name: 'Low-Fat Homemade Paneer', qty: 130, unit: 'g', inPantry: true },
      { name: 'Green Peas (Matar)', qty: 50, unit: 'g', inPantry: true },
      { name: 'Whole-Wheat Phulka', qty: 2, unit: 'rotis', inPantry: true },
      { name: 'Onion & Tomato (chopped)', qty: 120, unit: 'g', inPantry: true },
      { name: 'Cow Ghee', qty: 1, unit: 'tsp', inPantry: true },
      { name: 'Cumin, Turmeric & Coriander', qty: 1, unit: 'tsp', inPantry: true },
      { name: 'Fresh Coriander Leaves', qty: 15, unit: 'g', inPantry: false },
    ],
    steps: [
      {
        title: 'Temper the spices',
        body: 'Warm ghee in a heavy kadai over medium heat. Add cumin seeds and let them crackle, then sauté finely chopped onion, ginger, and green chilli until translucent.',
      },
      {
        title: 'Simmer tomatoes & green peas',
        body: 'Stir in chopped tomatoes, turmeric, coriander powder, and green peas. Cook covered for 4 minutes until the peas are tender and tomatoes soften.',
      },
      {
        title: 'Fold in crumbled paneer',
        body: 'Add freshly crumbled low-fat paneer and salt. Toss gently for 2 minutes so the paneer stays soft and absorbs the masala. Finish with fresh coriander and serve hot with phulkas.',
      },
    ],
  },
  {
    slug: 'paneer-stuffed-moong-chilla',
    title: 'Paneer-Stuffed Moong Chilla',
    cuisine: 'North Indian',
    categoryTag: 'Breakfast',
    mins: 20,
    protein: 22,
    kcal: 340,
    carbs: 36,
    fats: 11,
    pantryMatch: true,
    imgKey: 'recipe_moong_chilla',
    desc: 'Crisp whole green moong crepes filled with grated paneer, coriander, and roasted cumin.',
    detailDesc:
      'High-protein breakfast crepes made from soaked green moong dal, stuffed with spiced grated paneer and served with fresh mint-coriander chutney.',
    ingredients: [
      { name: 'Green Moong Dal (soaked)', qty: 80, unit: 'g', inPantry: true },
      { name: 'Low-Fat Homemade Paneer', qty: 75, unit: 'g', inPantry: true },
      { name: 'Ginger & Green Chilli', qty: 10, unit: 'g', inPantry: true },
      { name: 'Cold-Pressed Oil / Ghee', qty: 1, unit: 'tsp', inPantry: true },
      { name: 'Fresh Mint & Coriander Chutney', qty: 30, unit: 'g', inPantry: false },
    ],
    steps: [
      {
        title: 'Blend the moong batter',
        body: 'Grind soaked green moong dal with ginger, green chilli, and a splash of water into a smooth, pourable dosa-style batter.',
      },
      {
        title: 'Prepare paneer filling',
        body: 'Mix grated paneer with chopped coriander, roasted cumin powder, black pepper, and a pinch of salt.',
      },
      {
        title: 'Cook and fold crisp chillas',
        body: 'Spread ladlefuls on a hot cast-iron tawa with a few drops of ghee, top with the paneer mix, and fold once golden.',
      },
    ],
  },
  {
    slug: 'soya-rajma-masala-bowl',
    title: 'Soya & Rajma Masala Bowl',
    cuisine: 'North Indian',
    categoryTag: 'Lunch Bowl',
    mins: 25,
    protein: 36,
    kcal: 520,
    carbs: 64,
    fats: 10,
    pantryMatch: true,
    imgKey: 'recipe_soya_bowl',
    desc: 'Spiced soya chunks simmered with rajma over jeera brown rice and cooling cucumber raita.',
    detailDesc:
      'A complete amino-acid lunch bowl combining boiled soya chunks and slow-simmered red kidney beans over aromatic jeera rice and cucumber raita.',
    ingredients: [
      { name: 'Soya Chunks (Nutrela)', qty: 35, unit: 'g dry', inPantry: true },
      { name: 'Rajma (Red Kidney Beans)', qty: 60, unit: 'g dry', inPantry: true },
      { name: 'Jeera Brown Rice (cooked)', qty: 160, unit: 'g', inPantry: true },
      { name: 'Homemade Curd (for raita)', qty: 100, unit: 'g', inPantry: false },
      { name: 'Tomato-Onion Masala Base', qty: 100, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Hydrate & squeeze soya chunks',
        body: 'Boil soya chunks in salted water for 5 minutes, drain, rinse in cold water, and squeeze dry.',
      },
      {
        title: 'Simmer with rajma masala',
        body: 'Sauté onion-tomato masala with Kashmiri chilli and garam masala, then fold in cooked rajma and soya chunks for 6 minutes.',
      },
      {
        title: 'Assemble bowl with raita',
        body: 'Serve hot over steamed jeera brown rice with chilled grated-cucumber raita on the side.',
      },
    ],
  },
  {
    slug: 'pesarattu-peanut-chutney',
    title: 'Pesarattu & Peanut Chutney',
    cuisine: 'South Indian',
    categoryTag: 'South Indian',
    mins: 18,
    protein: 24,
    kcal: 460,
    carbs: 56,
    fats: 14,
    pantryMatch: true,
    imgKey: 'recipe_moong_chilla',
    desc: 'Three crisp green moong dosas served with roasted peanut and chana dal chutney.',
    detailDesc:
      'Andhra-style whole green moong crepes laced with cumin and ginger, paired with protein-rich roasted peanut chutney.',
    ingredients: [
      { name: 'Green Moong Dal (Whole)', qty: 90, unit: 'g dry', inPantry: true },
      { name: 'Roasted Peanuts', qty: 30, unit: 'g', inPantry: false },
      { name: 'Chana Dal (for chutney)', qty: 15, unit: 'g', inPantry: false },
      { name: 'Onion & Curry Leaves', qty: 40, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Grind coarse moong batter',
        body: 'Blend soaked green moong with cumin seeds, ginger, and green chillies without fermenting.',
      },
      {
        title: 'Whizz peanut chutney',
        body: 'Grind roasted peanuts, sautéed chana dal, tamarind, and garlic into a creamy chutney with mustard tempering.',
      },
      {
        title: 'Crisp on hot tawa',
        body: 'Spread thin pesarattus, sprinkle chopped onions, and serve immediately with chutney.',
      },
    ],
  },
  {
    slug: 'soya-toor-dal-sambar-bowl',
    title: 'Soya & Toor Dal Sambar Bowl',
    cuisine: 'South Indian',
    categoryTag: 'South Indian',
    mins: 25,
    protein: 27,
    kcal: 495,
    carbs: 68,
    fats: 9,
    pantryMatch: false,
    imgKey: 'hero_thali',
    desc: 'Protein-boosted sambar with drumsticks and soya chunks, served with matta rice and curd.',
    detailDesc:
      'Traditional South Indian sambar fortified with protein-dense soya chunks, served with nutty Kerala matta rice and homemade curd.',
    ingredients: [
      { name: 'Toor Dal (Arhar)', qty: 50, unit: 'g dry', inPantry: true },
      { name: 'Soya Chunks (Nutrela)', qty: 30, unit: 'g dry', inPantry: true },
      { name: 'Matta / Red Rice (cooked)', qty: 180, unit: 'g', inPantry: false },
      { name: 'Drumstick & Shallots', qty: 90, unit: 'g', inPantry: false },
    ],
    steps: [
      {
        title: 'Pressure cook toor dal',
        body: 'Cook toor dal with turmeric until soft and whisk smooth.',
      },
      {
        title: 'Simmer sambar with soya',
        body: 'Simmer vegetables and hydrated soya chunks in tamarind water and sambar powder, then combine with cooked dal.',
      },
      {
        title: 'Temper & plate',
        body: 'Finish with mustard seeds, curry leaves, and hing tadka; serve over warm matta rice.',
      },
    ],
  },
  {
    slug: 'besan-pudla-spiced-dahi',
    title: 'Besan Pudla & Spiced Dahi',
    cuisine: 'Gujarati & Jain',
    categoryTag: 'Gujarati & Jain',
    mins: 15,
    protein: 21,
    kcal: 380,
    carbs: 42,
    fats: 12,
    pantryMatch: true,
    imgKey: 'recipe_paneer_bhurji',
    desc: 'Savory chickpea-flour crepes with ajwain and coriander, paired with hung curd.',
    detailDesc:
      'Quick Gujarati besan pudla spiced with ajwain, turmeric, and fresh coriander, served alongside cool hung curd.',
    ingredients: [
      { name: 'Besan (Chickpea Flour)', qty: 75, unit: 'g', inPantry: true },
      { name: 'Hung Curd (Chakka Dahi)', qty: 120, unit: 'g', inPantry: false },
      { name: 'Ajwain & Turmeric', qty: 1, unit: 'tsp', inPantry: true },
      { name: 'Fresh Coriander & Tomato', qty: 50, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Whisk lump-free batter',
        body: 'Combine besan, ajwain, turmeric, coriander, and water into a smooth batter and rest 5 minutes.',
      },
      {
        title: 'Pan-sear golden pudlas',
        body: 'Cook thin crepes on a lightly oiled tawa for 2 minutes per side until crisp.',
      },
      {
        title: 'Pair with spiced dahi',
        body: 'Dust hung curd with roasted cumin and black salt and serve on the side.',
      },
    ],
  },
  {
    slug: 'palak-paneer-multigrain-roti',
    title: 'Palak Paneer & Multigrain Roti',
    cuisine: 'North Indian',
    categoryTag: 'North Indian',
    mins: 25,
    protein: 26,
    kcal: 480,
    carbs: 42,
    fats: 20,
    pantryMatch: true,
    imgKey: 'hero_thali',
    desc: 'Velvety spinach puree simmered with soft paneer cubes and served with two multigrain rotis.',
    detailDesc:
      'Iron- and protein-rich North Indian classic made with blanched spinach, garlic-cumin tempering, low-fat paneer, and multigrain rotis.',
    ingredients: [
      { name: 'Low-Fat Homemade Paneer', qty: 120, unit: 'g', inPantry: true },
      { name: 'Fresh Spinach (Palak)', qty: 200, unit: 'g', inPantry: false },
      { name: 'Multigrain Roti', qty: 2, unit: 'rotis', inPantry: true },
      { name: 'Garlic, Ginger & Cumin', qty: 15, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Blanch & puree spinach',
        body: 'Blanch palak leaves for 2 minutes, shock in cold water, and blend into a bright green puree.',
      },
      {
        title: 'Cook masala base',
        body: 'Sauté cumin, garlic, ginger, and onions; stir in spinach puree and simmer 4 minutes.',
      },
      {
        title: 'Fold in paneer',
        body: 'Add paneer cubes and garam masala, simmer 2 minutes, and serve with warm rotis.',
      },
    ],
  },
  {
    slug: 'kala-chana-sundal-buttermilk',
    title: 'Kala Chana Sundal & Buttermilk',
    cuisine: 'South Indian',
    categoryTag: 'South Indian',
    mins: 15,
    protein: 19,
    kcal: 290,
    carbs: 38,
    fats: 6,
    pantryMatch: false,
    imgKey: 'recipe_soya_bowl',
    desc: 'Tempered black chickpeas tossed with mustard seeds, curry leaves, and fresh coconut.',
    detailDesc:
      'Light evening protein snack combining boiled kala chana tempered South Indian style with a tall glass of spiced chaas.',
    ingredients: [
      { name: 'Kala Chana (boiled)', qty: 160, unit: 'g', inPantry: false },
      { name: 'Fresh Grated Coconut', qty: 15, unit: 'g', inPantry: false },
      { name: 'Spiced Buttermilk (Chaas)', qty: 250, unit: 'ml', inPantry: false },
      { name: 'Mustard Seeds & Curry Leaves', qty: 1, unit: 'tsp', inPantry: true },
    ],
    steps: [
      {
        title: 'Crackle tempering',
        body: 'Heat 1 tsp oil, splutter mustard seeds, urad dal, curry leaves, and dry red chilli.',
      },
      {
        title: 'Toss kala chana',
        body: 'Add boiled kala chana and salt; toss 3 minutes and finish with fresh grated coconut.',
      },
      {
        title: 'Serve with chaas',
        body: 'Whisk curd with cold water, roasted jeera, and coriander for cooling buttermilk.',
      },
    ],
  },
  {
    slug: 'moong-khichdi-tofu-kadhi',
    title: 'Moong Khichdi with Tofu & Kadhi',
    cuisine: 'Gujarati & Jain',
    categoryTag: 'Gujarati & Jain',
    mins: 25,
    protein: 28,
    kcal: 510,
    carbs: 62,
    fats: 13,
    pantryMatch: false,
    imgKey: 'hero_thali',
    desc: 'Comforting yellow moong dal khichdi fortified with seared tofu cubes and spiced kadhi.',
    detailDesc:
      'Gentle weeknight dinner elevating classic Gujarati moong khichdi with pan-seared firm tofu and sweet-tangy besan kadhi.',
    ingredients: [
      { name: 'Yellow Moong Dal', qty: 50, unit: 'g dry', inPantry: true },
      { name: 'Firm Tofu (Soya Paneer)', qty: 100, unit: 'g', inPantry: false },
      { name: 'Curd & Besan (for kadhi)', qty: 120, unit: 'g', inPantry: true },
      { name: 'Rice', qty: 50, unit: 'g dry', inPantry: true },
    ],
    steps: [
      {
        title: 'Pressure cook khichdi',
        body: 'Cook washed moong dal and rice with turmeric and salt until soft and comforting.',
      },
      {
        title: 'Pan-sear tofu cubes',
        body: 'Sear cubed firm tofu with cumin and black pepper until golden edges form.',
      },
      {
        title: 'Simmer Gujarati kadhi',
        body: 'Whisk curd and besan with water, boil with ginger and curry leaves, and serve alongside.',
      },
    ],
  },
  {
    slug: 'matki-usal-jowar-bhakri',
    title: 'Matki Usal & Jowar Bhakri',
    cuisine: 'Maharashtrian',
    categoryTag: 'Maharashtrian',
    mins: 25,
    protein: 22,
    kcal: 440,
    carbs: 64,
    fats: 9,
    pantryMatch: false,
    imgKey: 'recipe_soya_bowl',
    desc: 'Sprouted moth beans cooked in goda masala and served with two hand-patted jowar bhakris.',
    detailDesc:
      'Wholesome Maharashtrian lunch featuring sprouted matki usal simmered in aromatic goda masala with gluten-free jowar bhakris.',
    ingredients: [
      { name: 'Sprouted Matki (Moth Beans)', qty: 150, unit: 'g', inPantry: false },
      { name: 'Jowar (Sorghum) Flour', qty: 80, unit: 'g', inPantry: false },
      { name: 'Goda Masala & Onion', qty: 60, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Simmer sprouted matki',
        body: 'Sauté onion, garlic, and goda masala; add sprouted matki and simmer 10 minutes until tender.',
      },
      {
        title: 'Pat jowar bhakris',
        body: 'Knead jowar flour with warm water, pat into rounds, and roast on an iron tawa until puffed.',
      },
      {
        title: 'Garnish & serve',
        body: 'Top usal with fresh coriander and lemon wedge alongside hot bhakris.',
      },
    ],
  },
  {
    slug: 'thalipeeth-hung-curd',
    title: 'Thalipeeth with Hung Curd',
    cuisine: 'Maharashtrian',
    categoryTag: 'Maharashtrian',
    mins: 20,
    protein: 20,
    kcal: 420,
    carbs: 54,
    fats: 12,
    pantryMatch: true,
    imgKey: 'recipe_moong_chilla',
    desc: 'Multigrain besan-jowar flatbreads speckled with sesame and served with thick chakka dahi.',
    detailDesc:
      'Traditional bhajani-style spiced flatbreads blending besan, jowar, and wheat flour with sesame seeds and thick hung curd.',
    ingredients: [
      { name: 'Besan & Jowar Flour Mix', qty: 80, unit: 'g', inPantry: true },
      { name: 'Hung Curd (Chakka Dahi)', qty: 100, unit: 'g', inPantry: false },
      { name: 'Sesame Seeds & Onion', qty: 40, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Knead spiced dough',
        body: 'Mix flours with chopped onion, coriander, turmeric, ajwain, and sesame seeds using warm water.',
      },
      {
        title: 'Pat & poke on tawa',
        body: 'Pat flatbreads directly on a damp cloth, transfer to tawa, make small steam holes, and roast crisp.',
      },
      {
        title: 'Serve with chakka dahi',
        body: 'Serve hot topped with a dollop of cool hung curd.',
      },
    ],
  },
  {
    slug: 'sprouted-green-moong-chaat',
    title: 'Sprouted Green Moong Chaat',
    cuisine: 'North Indian',
    categoryTag: 'North Indian',
    mins: 10,
    protein: 18,
    kcal: 260,
    carbs: 38,
    fats: 4,
    pantryMatch: true,
    imgKey: 'hero_thali',
    desc: 'Crunchy steamed moong sprouts tossed with tomato, cucumber, roasted jeera, and lemon.',
    detailDesc:
      'Zero-oil, 10-minute high-protein evening chaat bursting with crunchy steamed moong sprouts, fresh vegetables, and chaat masala.',
    ingredients: [
      { name: 'Sprouted Green Moong', qty: 160, unit: 'g', inPantry: true },
      { name: 'Cucumber, Tomato & Onion', qty: 100, unit: 'g', inPantry: true },
      { name: 'Roasted Cumin & Lemon Juice', qty: 1, unit: 'tbsp', inPantry: true },
    ],
    steps: [
      {
        title: 'Lightly steam sprouts',
        body: 'Steam green moong sprouts for 4 minutes so they stay crunchy yet easy to digest.',
      },
      {
        title: 'Toss with fresh veggies',
        body: 'Fold in finely diced cucumber, tomato, onion, green chilli, and fresh coriander.',
      },
      {
        title: 'Season & serve',
        body: 'Finish with roasted jeera powder, black salt, and fresh lemon juice.',
      },
    ],
  },
  {
    slug: 'paneer-pepper-fry-ragi-roti',
    title: 'Paneer Pepper Fry & Ragi Roti',
    cuisine: 'South Indian',
    categoryTag: 'South Indian',
    mins: 20,
    protein: 29,
    kcal: 530,
    carbs: 48,
    fats: 22,
    pantryMatch: true,
    imgKey: 'recipe_paneer_bhurji',
    desc: 'Cracked black pepper and curry-leaf paneer stir-fry paired with two warm ragi rotis.',
    detailDesc:
      'Bold Chettinad-inspired black pepper paneer roast balanced with calcium-rich finger millet rotis.',
    ingredients: [
      { name: 'Low-Fat Homemade Paneer', qty: 130, unit: 'g', inPantry: true },
      { name: 'Ragi (Finger Millet) Flour', qty: 75, unit: 'g', inPantry: false },
      { name: 'Cracked Black Pepper & Fennel', qty: 1.5, unit: 'tsp', inPantry: true },
      { name: 'Curry Leaves & Shallots', qty: 45, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Prepare ragi rotis',
        body: 'Scald ragi flour with boiling water, knead smooth, roll between parchment, and roast on tawa.',
      },
      {
        title: 'Roast pepper masala',
        body: 'Sauté shallots, curry leaves, fennel, and crushed black pepper until aromatic.',
      },
      {
        title: 'Sear paneer cubes',
        body: 'Toss paneer cubes on high heat for 3 minutes until seared and coated in pepper masala.',
      },
    ],
  },
  {
    slug: 'adai-dosa-mixed-avial',
    title: 'Adai Dosa with Mixed Dal Avial',
    cuisine: 'South Indian',
    categoryTag: 'South Indian',
    mins: 20,
    protein: 23,
    kcal: 450,
    carbs: 60,
    fats: 11,
    pantryMatch: true,
    imgKey: 'recipe_moong_chilla',
    desc: 'Protein-dense four-lentil dosa served alongside coconut-yogurt vegetable avial.',
    detailDesc:
      'Hearty multi-lentil South Indian crepe pairing toor, chana, urad, and moong dals with comforting yogurt-coconut avial.',
    ingredients: [
      { name: 'Mixed Lentils (Toor, Chana, Moong, Urad)', qty: 85, unit: 'g dry', inPantry: true },
      { name: 'Mixed Seasonal Vegetables', qty: 150, unit: 'g', inPantry: true },
      { name: 'Curd & Coconut Paste', qty: 60, unit: 'g', inPantry: false },
    ],
    steps: [
      {
        title: 'Grind coarse adai batter',
        body: 'Blend soaked lentils with red chillies and asafoetida into a coarse batter.',
      },
      {
        title: 'Simmer quick avial',
        body: 'Cook vegetables until tender, fold in coconut-cumin paste, turn off heat, and stir in curd.',
      },
      {
        title: 'Crisp adai dosas',
        body: 'Cook golden lentil dosas with a touch of ghee and serve hot with avial.',
      },
    ],
  },
  {
    slug: 'soya-keema-matar-phulka',
    title: 'Soya Keema Matar & Phulka',
    cuisine: 'North Indian',
    categoryTag: 'North Indian',
    mins: 20,
    protein: 34,
    kcal: 470,
    carbs: 52,
    fats: 10,
    pantryMatch: true,
    imgKey: 'recipe_soya_bowl',
    desc: 'Minced soya granules simmered with green peas and garam masala, served with two phulkas.',
    detailDesc:
      'Lean, ultra-high-protein North Indian dinner using finely textured soya granules, sweet green peas, and aromatic whole spices.',
    ingredients: [
      { name: 'Soya Granules', qty: 55, unit: 'g dry', inPantry: true },
      { name: 'Green Peas (Matar)', qty: 60, unit: 'g', inPantry: true },
      { name: 'Whole-Wheat Phulka', qty: 2, unit: 'rotis', inPantry: true },
      { name: 'Onion, Tomato & Ginger-Garlic', qty: 110, unit: 'g', inPantry: true },
    ],
    steps: [
      {
        title: 'Soak & drain soya granules',
        body: 'Steep soya granules in hot salted water for 5 minutes and press out excess moisture.',
      },
      {
        title: 'Cook keema masala',
        body: 'Sauté onion, ginger-garlic, and tomatoes with coriander and garam masala until glossy.',
      },
      {
        title: 'Simmer with matar',
        body: 'Fold in soya granules and green peas, cook 5 minutes, and serve hot with phulkas.',
      },
    ],
  },
];
