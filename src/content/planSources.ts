/**
 * Where each rule in the plan comes from. Shown in the plan and on the sales page.
 * Links checked 2026-11-25 (search results / already cited on the site's guides).
 */
export const PLAN_SOURCES: { topic: string; items: { label: string; url: string }[] }[] = [
  {
    topic: 'Daily target (about 14 g per 1,000 kcal; 25 g women, 38 g men aged 19–50)',
    items: [
      { label: 'National Academies, Dietary Reference Intakes for Energy, Carbohydrate, Fiber (2005)', url: 'https://nap.nationalacademies.org/catalog/10490/dietary-reference-intakes-for-energy-carbohydrate-fiber-fat-fatty-acids-cholesterol-protein-and-amino-acids' },
    ],
  },
  {
    topic: 'Gram counts for every food',
    items: [{ label: 'USDA FoodData Central (SR Legacy)', url: 'https://fdc.nal.usda.gov/' }],
  },
]
