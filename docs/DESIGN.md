# DESIGN.md — GreenBite Design System

> **Source:** Google Stitch Project `projects/10384141902778417604` (`GreenBite`)
> **Design System Asset:** `Poshan Design System` (`assets/canvas_node_node_11115973972734252956`) — rebranded to **GreenBite** for implementation

---

## 1. Visual Identity & Overview

**GreenBite** (originally prototyped as *Poshan* in Stitch) is a personalized Indian vegetarian protein and nutrition tracking web application built around everyday Indian household staples (*moong dal*, *paneer*, *besan*, *soya chunks*, *rajma*, *kala chana*, *curd/dahi*, *millets*).

* **Aesthetic Direction:** Warm editorial cookbook meets precision nutrition tracker—grounded, appetizing, and quietly technical.
* **Theme Mode:** Light-first (`bg-light-surface text-light-on-surface`), with complete `dark-*` color tokens defined in the Tailwind configuration (`darkMode: 'class'`). All 16 Stitch screens currently render in the light theme.
* **Voice & Content Rules:**
  * Warm, encouraging, practical tone; avoid clinical jargon and generic wellness buzzwords.
  * Sentence case for headings, buttons, and navigation labels.
  * Action-oriented CTA verbs (`Create my personalized plan`, `Build my personalized plan`, `Log to Today’s Dinner`, `Explore Indian ingredients`).
  * Familiar Indian measurements (`katori`, `roti`, `phulka`, `bowl`, `glass`) paired with exact gram/calorie metrics using `tabular-nums` (`34.5g`, `1,370`, `510 kcal`).

---

## 2. Color Palette

### Semantic Status & Brand Accents
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `accent` | `#C86D18` | Brand warm saffron accent |
| `success` | `#1F5E3B` | Positive state / goal-hit confirmation |
| `warning` | `#B76005` | Attention / below-target warning |

### Light Theme Tokens (Active across all 16 screens)
| Token | Hex | Role / Usage |
| :--- | :--- | :--- |
| `light-primary` | `#004626` | Deep curry-leaf green; primary buttons, active tabs/chips, brand badge, protein metrics |
| `light-on-primary` | `#FFFFFF` | Text/icons on `light-primary` |
| `light-primary-container` | `#1F5E3B` | Primary hover background (`hover:bg-light-primary-container`) |
| `light-on-primary-container` | `#95D5A9` | Muted mint text/icons on dark green containers (e.g., signup banner subcopy) |
| `light-secondary` | `#934B00` | Warm roasted-saffron; category/cuisine tags, meal slot labels, calorie/carb highlights, below-target chart bars |
| `light-on-secondary` | `#FFFFFF` | Text on `light-secondary` |
| `light-secondary-container` | `#FE9742` | Secondary container highlight |
| `light-on-secondary-container` | `#6B3500` | Text on `light-secondary-container` |
| `light-tertiary` | `#652931` | Deep berry tertiary accent |
| `light-on-tertiary` | `#FFFFFF` | Text on `light-tertiary` |
| `light-tertiary-container` | `#813F47` | Tertiary container |
| `light-on-tertiary-container` | `#FFB4BA` | Text on `light-tertiary-container` |
| `light-error` | `#BA1A1A` | Error states |
| `light-on-error` | `#FFFFFF` | Text on `light-error` |
| `light-error-container` | `#FFDAD6` | Error container fill |
| `light-on-error-container` | `#93000A` | Text on `light-error-container` |
| `light-background` | `#F8FAF5` | Page background |
| `light-on-background` | `#191C19` | Primary text on background |
| `light-surface` | `#F8FAF5` | Default sage-tinted parchment page surface & sticky header/nav |
| `light-surface-dim` | `#D8DBD5` | Dimmed surface |
| `light-surface-bright` | `#F8FAF5` | Bright surface |
| `light-surface-container-lowest` | `#FFFFFF` | Elevated crisp white cards, inputs, secondary buttons, segmented controls |
| `light-surface-container-low` | `#F2F4EF` | Alternating section bands, footers, inset summary/insight boxes, unselected row buttons |
| `light-surface-container` | `#ECEFE9` | Progress bar tracks, user pill badge, hover surface on secondary buttons, image placeholder fill |
| `light-surface-container-high` | `#E6E9E3` | High tonal container |
| `light-surface-container-highest` | `#E1E3DE` | Highest tonal container |
| `light-on-surface` | `#191C19` | Primary headings and body text |
| `light-surface-variant` | `#DCE5DB` | Soft sage pill badges (`96g protein`, `4 dishes detected`, `Pantry match`, numbered step circles) |
| `light-on-surface-variant` | `#404942` | Secondary copy, inactive nav links, metadata labels |
| `light-outline` | `#707971` | Input icons, placeholder text, secondary progress bar fill (carbs/fats) |
| `light-outline-variant` | `#C0C9BF` | `1px` structural borders on cards, dividers, sticky headers, footers, inputs |
| `light-inverse-surface` | `#2E312E` | Inverse surface |
| `light-inverse-on-surface` | `#EFF1EC` | Text on inverse surface |
| `light-inverse-primary` | `#95D5A8` | Inverse primary |
| `light-shadow` | `#000000` | Shadow base |
| `light-scrim` | `#000000` | Scrim base |

### Dark Theme Tokens (Defined in `Poshan Design System` & Tailwind Config)
| Token | Hex | Token | Hex |
| :--- | :--- | :--- | :--- |
| `dark-primary` | `#95D5A8` | `dark-background` | `#111411` |
| `dark-on-primary` | `#00391E` | `dark-on-background` | `#E1E3DE` |
| `dark-primary-container` | `#1F5E3B` | `dark-surface` | `#111411` |
| `dark-on-primary-container` | `#95D5A9` | `dark-surface-dim` | `#111411` |
| `dark-secondary` | `#FFB782` | `dark-surface-bright` | `#363A36` |
| `dark-on-secondary` | `#4F2500` | `dark-surface-container-lowest` | `#0C0F0C` |
| `dark-secondary-container` | `#B05B00` | `dark-surface-container-low` | `#191C19` |
| `dark-on-secondary-container` | `#FFF7F3` | `dark-surface-container` | `#1D201D` |
| `dark-tertiary` | `#FFB2B9` | `dark-surface-container-high` | `#272B27` |
| `dark-on-tertiary` | `#561D26` | `dark-surface-container-highest` | `#323632` |
| `dark-tertiary-container` | `#813F47` | `dark-on-surface` | `#E1E3DE` |
| `dark-on-tertiary-container` | `#FFB4BA` | `dark-surface-variant` | `#404942` |
| `dark-error` | `#FFB4AB` | `dark-on-surface-variant` | `#C0C9BF` |
| `dark-on-error` | `#690005` | `dark-outline` | `#8A938A` |
| `dark-error-container` | `#93000A` | `dark-outline-variant` | `#404942` |
| `dark-on-error-container` | `#FFDAD6` | `dark-inverse-surface` | `#E1E3DE` |
| `dark-inverse-primary` | `#2C6A46` | `dark-inverse-on-surface` | `#2E312E` |

---

## 3. Typography

### Font Families (Google Fonts)
Loaded via Google Fonts across all screens:
```
https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=Lato:wght@400;700&family=Source+Code+Pro:wght@500;600&display=swap
```
* **Display / Headline (`font-display`, `font-headline`):** `"Crimson Pro", sans-serif` — editorial serif for hero statements, page headings, and the `GreenBite` brand wordmark.
* **Title / Body / Label (`font-title`, `font-body`, `font-label`):** `"Lato", sans-serif` — clean sans-serif for card titles, body copy, navigation, buttons, and chips.
* **Monospace (`font-mono`):** `"Source Code Pro", monospace` — paired with `tabular-nums` for all gram measurements, calorie counts, percentages, and nutrition badges.

### Type Scale
| Token | Font Family | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Crimson Pro | `56px` | `600` | `62px` | `-0.75px` |
| `display-lg-mobile` | Crimson Pro | `32px` | `600` | `38px` | `-0.25px` |
| `display-md` | Crimson Pro | `44px` | `600` | `50px` | `-0.5px` |
| `display-md-mobile` | Crimson Pro | `28px` | `600` | `34px` | `-0.25px` |
| `headline-lg` | Crimson Pro | `36px` | `600` | `42px` | `-0.25px` |
| `headline-lg-mobile` | Crimson Pro | `26px` | `600` | `32px` | `0px` |
| `headline-md` | Crimson Pro | `28px` | `600` | `34px` | `0px` |
| `headline-sm` | Lato | `20px` | `700` | `28px` | `0px` |
| `title-lg` | Lato | `18px` | `700` | `26px` | `0px` |
| `title-md` | Lato | `16px` | `700` | `24px` | `0px` |
| `body-lg` | Lato | `17px` | `400` | `26px` | `0px` |
| `body-md` | Lato | `15px` | `400` | `22px` | `0px` |
| `body-sm` | Lato | `13px` | `400` | `18px` | `0.1px` |
| `label-lg` | Lato | `14px` | `700` | `20px` | `0.1px` |
| `label-md` | Lato | `12px` | `700` | `16px` | `0.25px` |
| `label-sm` | Lato | `11px` | `700` | `14px` | `0.4px` |
| `mono-md` | Source Code Pro | `14px` | `600` | `20px` | `0px` |
| `mono-sm` | Source Code Pro | `12px` | `500` | `16px` | `0px` |

---

## 4. Spacing, Layout & Grids

### Spacing Scale (`8px` Base Rhythm, `4px` Half-Step)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `gutter-xs` | `4px` | Tight segmented control padding / micro-gaps |
| `gutter-sm` | `8px` | Chip groups, icon-label pairs, mobile KPI grid gaps |
| `gutter-md` | `16px` | Standard card grids, mobile horizontal page padding (`px-gutter-md`), vertical gaps |
| `gutter-lg` | `24px` | Desktop 3-column recipe grid gaps, two-column splits |
| `gutter-xl` | `32px` | Hero/workspace column gaps, primary nav link spacing, section stack spacing |
| `section` | `64px` | Vertical padding between major page sections (`py-16` / `md:py-20` = `80px`) |
| `page-margin` | `24px` | Desktop container horizontal padding (`md:px-page-margin`) |

### Grid Architecture
* **Desktop Container:** Fixed max-width `1200px` (`max-w-[1200px] mx-auto px-gutter-md md:px-page-margin`).
* **Desktop Grid:** 12-column responsive layout (`lg:grid-cols-12`) with `24px`–`32px` gaps:
  * Hero / AI Scanner / Recipe Hero splits: `6 + 6` columns (`lg:col-span-6`)
  * Plan Preview / Daily Nutrition Log: `4 + 8` or `8 + 4` columns (`lg:col-span-4` / `lg:col-span-8`)
  * Ingredients & Steps / Goal Setup / Weekly Insights: `5 + 7` or `7 + 5` columns (`lg:col-span-5` / `lg:col-span-7`)
  * KPI summaries: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
  * Card browsers (Recipes & Ingredients): `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
* **Mobile Container:** `390px` reference frame (`max-w-[390px] mx-auto`) collapsing to a single-column fluid stack (`px-gutter-md`, `16px` margins) with `grid-cols-2` for compact KPI pairs and `grid-cols-4` for compact macro bars.

---

## 5. Borders, Elevation, Radii & Motion

### Elevation & Borders
* **No heavy drop shadows or glassmorphism.** Hierarchy is achieved strictly through **tonal surface layering** (`#F8FAF5` ground -> `#F2F4EF` low section bands -> `#FFFFFF` cards) and **`1px` low-contrast borders** (`border border-light-outline-variant`, `#C0C9BF`).
* Active/selected interactive states switch to `border-light-primary` (`#004626`).
* Keyboard accessibility uses `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary`.

### Border Radius Tokens
| Token | Value | Usage |
| :--- | :--- | :--- |
| `sm` | `4px` | Focus rings, chart legend swatches, mobile bar tops (`rounded-t-sm`) |
| `DEFAULT` | `8px` | Standard utility radius |
| `md` | `12px` | Form inputs (`input`, `textarea`, `select`), quick-add list rows, pantry toggles, setup option tiles, desktop chart bar tops (`rounded-t-md`), mobile recipe thumbnails |
| `lg` | `16px` | Content cards (`article`), inset summary panels, filter bars, signup form card |
| `xl` | `24px` | Hero image frame, large feature CTA banner |
| `full` | `9999px` | Primary/secondary buttons, filter/portion/mode chips, segmented tab pills, progress bars, brand badge, user avatar |

### Motion Tokens
| Token | Duration | Delay | Timing Function | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `state-change` | `120ms` | `0ms` | `ease-out` | Button/chip/link hover & active color transitions (`transition-colors duration-state-change ease-state-change`) |
| `surface-enter` | `220ms` | `0ms` | `cubic-bezier(0.2, 0, 0, 1)` | Panel/tab entrance transitions |
| `surface-exit` | `150ms` | `0ms` | `cubic-bezier(0.3, 0, 1, 1)` | Surface exit transitions |

---

## 6. Iconography

* **Icon Library:** Google **Material Symbols Outlined** (`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block`).
* **Filled Variant:** Used for active states (e.g., brand logo `eco` icon and active mobile bottom tab icons) via `style="font-variation-settings: 'FILL' 1;"`.
* **Exact Icons Used Across Screens:**
  * `eco` — Brand mark (`GreenBite`, filled inside circular `bg-light-primary` badge)
  * `restaurant_menu` — Primary CTA & Recipes tab
  * `monitoring` — Thali balance bar & Nutrition Log tab
  * `kitchen` — Pantry / Ingredients Library counter & tab
  * `photo_camera` — AI Thali photo mode & AI Scan tab
  * `mic` — Voice / Text logging mode
  * `graphic_eq` — Voice description card header
  * `auto_awesome` — Estimate macros AI action button
  * `search` — Leading icon in Recipe & Ingredient search inputs
  * `add_task` — Quick add Indian staple card header
  * `add_circle` / `add_circle_outline` / `add` — Log action & unselected pantry toggle
  * `check_circle` — Selected pantry item & plan checklist items
  * `arrow_back` — Contextual back link on Recipe Details
  * `lightbulb` — Weekly insight callout card
  * `bar_chart` — Mobile Weekly Insights tab
  * `mail` — Leading icon in Email address input

---

## 7. Core Reusable Components

*(Note: Stitch's `designMd` references `@components/*.html`, which are not exposed as standalone downloadable files via MCP; however, exact component classes and `data-component-id` markers are present inside the 16 screen HTML files.)*

1. **Buttons**
   * `button-primary`: `rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container px-6 py-3 font-label text-label-lg`
   * `button-secondary`: `rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container px-6 py-3 font-label text-label-lg`
   * `button-with-icon`: `button-primary` with leading `18px` Material Symbol icon and `gap-2`
2. **Cards**
   * `card-elevated`: `bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden` (4:3 image top + padded content + hairline macro footer)
   * `card-action` / KPI / Meal cards: `bg-light-surface-container-lowest` or `bg-light-surface-container-low` with `rounded-lg border border-light-outline-variant p-5` or `p-6`
   * `card-interactive`: `card-elevated` wrapped in `<a>` with `hover:border-light-primary` and `group-hover:text-light-primary`
3. **Chips & Segmented Tabs**
   * Filter chips / portion buttons / cuisine pills: `rounded-full px-4 py-2 font-label text-label-md`; active uses `bg-light-primary text-light-on-primary` (or `bg-light-surface-variant text-light-primary` for secondary cuisine row), inactive uses `bg-light-surface-container-low` or `lowest` with `border-light-outline-variant`.
   * Segmented tab container: `inline-flex gap-1 p-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant`.
4. **Inputs & Form Controls**
   * `input-field-text`: `rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary`
   * `input-field-icon`: Same input with `pl-10` and `18px` leading `text-light-outline` icon
   * Range slider (`weight-input`), `<select>` meal slot dropdown, and `<textarea>` voice/meal input.
5. **Navigation Bars**
   * **Desktop Sticky Header (`h-16`):** Brand (`eco` + `GreenBite`), horizontal `nav` links (`border-b-2 border-light-primary py-1` on active item), and user goal pill (`RK` avatar + `Rohan • 96g goal`) on logged-in app views.
   * **Mobile App Bar (`h-14`):** Compact brand/page title + status pill (`96g goal`, `6 recipes`, `5 in kitchen`, `5/7 hit`) or `Skip` / `Done` / `Back` action.
   * **Mobile Bottom Tab Bar (`h-16`):** Sticky bottom bar (`grid-cols-3` or `grid-cols-4`) with `20px` Material Symbols and `label-sm` text.
6. **Data Visualization Patterns**
   * **Horizontal Macro Progress Bars:** `h-2` (or `h-1.5`) `rounded-full bg-light-surface-container` with `bg-light-primary` (protein), `bg-light-secondary` (calories/carbs), and `bg-light-outline` (carbs/fats).
   * **7-Day Protein Bar Chart:** 7-column `grid-cols-7 items-end` vertical bar chart with `bg-light-primary` (`>= 91g`, target hit) vs `bg-light-secondary` (`< 91g`, below target).
