import { z } from 'zod'

export const onboardingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(40),
  age: z.number().min(13, 'Must be 13 or older').max(90),
  gender: z.enum(['male', 'female']),
  heightCm: z.number().min(100).max(250),
  weightKg: z.number().min(30).max(250),
  targetWeightKg: z.number().min(30).max(250),
  mealBudgetPerDay: z.number().min(10000, 'Minimum Rp 10.000').max(1000000),
  workoutDaysPerWeek: z.number().min(1).max(7),
  workHoursPerDay: z.number().min(0).max(16),
  goal: z.enum(['lose_fat', 'build_muscle', 'improve_posture', 'recomposition']),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active']),
})

export type OnboardingFormData = z.infer<typeof onboardingSchema>

export const onboardingDefaults: OnboardingFormData = {
  name: '',
  age: 25,
  gender: 'male',
  heightCm: 170,
  weightKg: 70,
  targetWeightKg: 65,
  mealBudgetPerDay: 75000,
  workoutDaysPerWeek: 4,
  workHoursPerDay: 8,
  goal: 'recomposition',
  activityLevel: 'moderate',
}
