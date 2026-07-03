import type { FoodItem, MealSlot, MealType } from '@/types'

export const BREAKFAST_FOODS: FoodItem[] = [
  { id: 'b1', name: 'Oatmeal with Banana & Honey', calories: 320, protein: 10, carbs: 58, fat: 6, price: 12000, howToCook: 'Cook oats with water or milk, top with sliced banana and a drizzle of honey.' },
  { id: 'b2', name: 'Scrambled Eggs & Whole Wheat Toast', calories: 380, protein: 24, carbs: 30, fat: 16, price: 15000, howToCook: 'Scramble 3 eggs with a little olive oil, serve with 2 slices of toast.' },
  { id: 'b3', name: 'Greek Yogurt with Granola & Berries', calories: 300, protein: 18, carbs: 40, fat: 8, price: 18000, howToCook: 'Layer yogurt, granola, and mixed berries in a bowl.' },
  { id: 'b4', name: 'Nasi Goreng Telur (light)', calories: 420, protein: 16, carbs: 55, fat: 14, price: 15000, howToCook: 'Stir fry day-old rice with garlic, egg, and vegetables in minimal oil.' },
  { id: 'b5', name: 'Protein Smoothie Bowl', calories: 350, protein: 25, carbs: 42, fat: 8, price: 20000, howToCook: 'Blend protein powder, frozen banana, milk; top with granola and seeds.' },
  { id: 'b6', name: 'Bubur Ayam (lean)', calories: 340, protein: 20, carbs: 45, fat: 8, price: 15000, howToCook: 'Rice porridge topped with shredded chicken breast and minimal oil crackers.' },
]

export const LUNCH_FOODS: FoodItem[] = [
  { id: 'l1', name: 'Grilled Chicken Breast & Brown Rice', calories: 520, protein: 42, carbs: 55, fat: 12, price: 28000, howToCook: 'Grill seasoned chicken breast, serve with brown rice and steamed greens.' },
  { id: 'l2', name: 'Beef & Vegetable Stir Fry', calories: 480, protein: 36, carbs: 40, fat: 18, price: 32000, howToCook: 'Stir fry lean beef strips with broccoli, carrot, and bell pepper.' },
  { id: 'l3', name: 'Salmon with Quinoa', calories: 540, protein: 38, carbs: 45, fat: 20, price: 45000, howToCook: 'Pan-sear salmon fillet, serve with cooked quinoa and asparagus.' },
  { id: 'l4', name: 'Tofu & Tempeh Buddha Bowl', calories: 460, protein: 28, carbs: 52, fat: 14, price: 20000, howToCook: 'Combine grilled tofu, tempeh, brown rice, and mixed vegetables.' },
  { id: 'l5', name: 'Ayam Bakar & Nasi Merah', calories: 500, protein: 40, carbs: 50, fat: 12, price: 25000, howToCook: 'Grill marinated chicken, serve with red rice and lalapan (fresh vegetables).' },
  { id: 'l6', name: 'Tuna Salad with Sweet Potato', calories: 450, protein: 34, carbs: 42, fat: 14, price: 24000, howToCook: 'Mix canned tuna with greens, olive oil dressing; serve with roasted sweet potato.' },
  { id: 'l7', name: 'Gado-Gado (light dressing)', calories: 420, protein: 18, carbs: 48, fat: 16, price: 18000, howToCook: 'Steamed vegetables and tofu/tempeh with a light peanut dressing.' },
]

export const DINNER_FOODS: FoodItem[] = [
  { id: 'd1', name: 'Grilled Fish & Steamed Vegetables', calories: 400, protein: 36, carbs: 25, fat: 14, price: 26000, howToCook: 'Grill white fish with lemon and herbs, serve with steamed broccoli and carrots.' },
  { id: 'd2', name: 'Chicken Soup with Vegetables', calories: 320, protein: 30, carbs: 22, fat: 10, price: 20000, howToCook: 'Simmer chicken breast with carrots, celery, and a light broth.' },
  { id: 'd3', name: 'Egg White Omelette & Salad', calories: 280, protein: 26, carbs: 12, fat: 12, price: 15000, howToCook: 'Cook egg whites with spinach and tomato, serve with a side salad.' },
  { id: 'd4', name: 'Shrimp Stir Fry with Zucchini Noodles', calories: 360, protein: 32, carbs: 18, fat: 16, price: 30000, howToCook: 'Stir fry shrimp with garlic and zucchini noodles in light oil.' },
  { id: 'd5', name: 'Sup Bening Bayam & Tahu', calories: 260, protein: 16, carbs: 20, fat: 10, price: 14000, howToCook: 'Clear spinach and tofu soup with garlic and shallots.' },
  { id: 'd6', name: 'Turkey Lettuce Wraps', calories: 340, protein: 30, carbs: 15, fat: 16, price: 28000, howToCook: 'Wrap seasoned ground turkey and vegetables in lettuce leaves.' },
]

export const SNACK_FOODS: FoodItem[] = [
  { id: 's1', name: 'Mixed Nuts (30g)', calories: 180, protein: 6, carbs: 6, fat: 15, price: 8000, howToCook: 'Portion a small handful of unsalted mixed nuts.' },
  { id: 's2', name: 'Apple with Peanut Butter', calories: 220, protein: 6, carbs: 28, fat: 10, price: 10000, howToCook: 'Slice an apple, serve with 1 tablespoon of natural peanut butter.' },
  { id: 's3', name: 'Protein Shake', calories: 160, protein: 25, carbs: 8, fat: 3, price: 15000, howToCook: 'Shake protein powder with water or almond milk.' },
  { id: 's4', name: 'Greek Yogurt (plain)', calories: 130, protein: 15, carbs: 10, fat: 3, price: 12000, howToCook: 'Serve chilled, optionally with a dash of cinnamon.' },
  { id: 's5', name: 'Rebusan (Boiled Sweet Potato & Egg)', calories: 200, protein: 10, carbs: 30, fat: 5, price: 8000, howToCook: 'Boil sweet potato and egg until tender.' },
  { id: 's6', name: 'Edamame (1 cup)', calories: 150, protein: 12, carbs: 12, fat: 6, price: 10000, howToCook: 'Steam edamame pods, sprinkle with a pinch of sea salt.' },
]

const POOLS: Record<MealType, FoodItem[]> = {
  breakfast: BREAKFAST_FOODS,
  lunch: LUNCH_FOODS,
  dinner: DINNER_FOODS,
  snack: SNACK_FOODS,
}

export function foodById(id: string): FoodItem | undefined {
  return [...BREAKFAST_FOODS, ...LUNCH_FOODS, ...DINNER_FOODS, ...SNACK_FOODS].find((f) => f.id === id)
}

/** Deterministically generates a 30-day meal plan by rotating through each pool. */
export function generateMealPlan(): MealSlot[] {
  const slots: MealSlot[] = []
  const types: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']
  for (let day = 1; day <= 30; day++) {
    for (const type of types) {
      const pool = POOLS[type]
      const food = pool[(day - 1) % pool.length]
      slots.push({ day, type, food })
    }
  }
  return slots
}

export const MEAL_PLAN = generateMealPlan()

export function mealsForDay(day: number) {
  return MEAL_PLAN.filter((m) => m.day === day)
}

/** Weekly shopping list estimate: unique foods appearing in a given 7-day window. */
export function shoppingListForWeek(weekNumber: number) {
  const startDay = (weekNumber - 1) * 7 + 1
  const endDay = Math.min(weekNumber * 7, 30)
  const seen = new Map<string, FoodItem>()
  for (const slot of MEAL_PLAN) {
    if (slot.day >= startDay && slot.day <= endDay) {
      seen.set(slot.food.id, slot.food)
    }
  }
  return Array.from(seen.values())
}
