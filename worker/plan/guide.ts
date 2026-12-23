/** Week-by-week guidance for the paid plan. Served with the plan content, never in the public bundle. */
import type { Track } from './library'
import { PLAN_SOURCES } from '../../src/content/planSources'

export type WeekGuide = { title: string; focus: string; tips: string[] }

const COMMON: WeekGuide[] = [
  {
    title: 'Start where you are',
    focus: 'One high-fiber breakfast every day. Notice which foods you enjoy most.',
    tips: [
      'Keep oats, chia or whole-grain bread where you can see them.',
      'If breakfast is already high in fiber, keep it and move on to lunch early.',
      'Prep two breakfasts the night before so busy mornings still count.',
    ],
  },
  {
    title: 'Fix lunch',
    focus: 'Make lunch the second high-fiber meal of the day: a whole grain, beans or lentils, or a big vegetable side.',
    tips: [
      'Cook one pot of grains or lentils on Sunday and use it for 3–4 lunches.',
      'Canned beans count. Rinse them to cut the salt.',
      'Going too fast? Stay at last week’s goal for 3 more days before moving up.',
    ],
  },
  {
    title: 'Close the gap',
    focus: 'Half the plate at dinner is vegetables, and one snack a day is fiber.',
    tips: [
      'Keep fruit you can grab without prep: pears, apples, kiwis, oranges.',
      'Frozen vegetables and berries are as high in fiber as fresh.',
      'Spread fiber across the day instead of one huge meal.',
    ],
  },
  {
    title: 'Make it automatic',
    focus: 'Hold your target. Pick the meals you liked most; they become your default week.',
    tips: [
      'Write down your 5 favorite meals from this plan. That list is your shopping list from now on.',
      'Eating out? Pick the dish with beans, lentils or vegetables as the base.',
      'Check one normal day in the free calculator to see how far you have come.',
    ],
  },
]

const TRACK_NOTES: Record<Track, { intro: string; step: number; weekFocus: Partial<Record<number, string>>; extraTips: string[] }> = {
  std: {
    intro: 'Steps up about 5 g a week until you reach your target.',
    step: 5,
    weekFocus: {},
    extraTips: [],
  },
  glp1: {
    intro: 'For smaller appetites. Steps up about 3 g a week, with smaller plates and fiber spread over 4–5 small meals.',
    step: 3,
    weekFocus: {
      1: 'Eat protein first, then the fiber part of the meal. Small portions, spread across the day.',
      2: 'Add a small fiber food to lunch. If lunch is already big enough, move it to a snack instead.',
    },
    extraTips: [
      'Use small bowls and plates; the menus in this version are built around smaller portions.',
      'Missed a day? Skip it and pick up the plan tomorrow.',
      'Leftover half portions make an easy snack or next-day lunch.',
    ],
  },
  gentle: {
    intro: 'For a slower ramp. Steps up about 3 g a week, starting with oats, chia, kiwi and cooked vegetables. Beans and lentils start in week 3, in small portions.',
    step: 3,
    weekFocus: {
      1: 'Start simple: oats, chia, kiwi, cooked carrots and potatoes with skin. No beans yet.',
      2: 'Add a whole grain at lunch. Still no beans; keep vegetables cooked if you prefer them that way.',
      3: 'Try a small portion of canned, rinsed chickpeas. If you like it, keep it; if not, stay with week 2 foods.',
    },
    extraTips: [
      'Cooked vegetables shrink, so a cup of cooked holds more fiber than a cup of raw.',
      'Kiwis and oats are easy to repeat: no cooking for one, five minutes for the other.',
      'Repeat a week if you want more time. The menus stay the same.',
    ],
  },
}

export function buildGuide() {
  return {
    weeks: COMMON,
    tracks: TRACK_NOTES,
    days2930: {
      title: 'Keep it going',
      focus: 'Days 29–30: repeat your two favorite days from week 4, then check one normal day in the free calculator.',
      tips: [
        'If you reached your target, keep it. Going higher is optional; more is not always better.',
        'If you did not reach it, stay at your current level for another week. Slow is fine.',
      ],
    },
    slowDown: 'Stay on last week’s goal for 3 more days, then move up. There is no deadline: a slower ramp gets you to the same target.',
    sources: PLAN_SOURCES,
    disclaimer: 'A general eating plan for healthy adults, not medical advice. Gram counts from USDA FoodData Central (SR Legacy) and typical U.S. nutrition labels.',
  }
}
