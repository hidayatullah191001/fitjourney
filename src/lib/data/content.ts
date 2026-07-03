import type { Achievement } from '@/types'

export const MOTIVATIONAL_QUOTES = [
  "Discipline beats motivation when motivation runs out.",
  "Small daily progress adds up to big transformation.",
  "Your body can do it. It's your mind you have to convince.",
  "Every workout is a deposit into a stronger you.",
  "Consistency is what transforms average into excellence.",
  "The pain of discipline weighs ounces; the pain of regret weighs tons.",
  "You don't have to be extreme, just consistent.",
  "Progress, not perfection.",
  "Show up for yourself today — future you will thank you.",
  "Strong is the new goal.",
  "One more rep, one more day, one step closer.",
  "Sweat is just fat crying.",
  "The only bad workout is the one that didn't happen.",
  "Your future self is watching you right now through memories.",
  "Champions train, losers complain.",
  "Better than yesterday — that's the only competition.",
  "Fall in love with the process, and the results will follow.",
  "A little progress each day adds up to big results.",
  "Believe you can, and you're halfway there.",
  "Rest when you're tired, not when you're lazy.",
]

export const HEALTHY_TIPS = [
  "Drink a glass of water first thing in the morning to kickstart your metabolism.",
  "Prioritize protein at every meal to preserve muscle while losing fat.",
  "Sleep 7-9 hours — recovery is when your muscles actually grow.",
  "Walk 10 minutes after meals to help regulate blood sugar.",
  "Stretch daily to support the posture improvements you're working toward.",
  "Meal prep on Sundays to stay consistent during busy work days.",
  "Track your weight at the same time each day for consistency.",
  "Progressive overload — slightly increase reps or sets each week.",
  "Don't skip warm-ups; they reduce injury risk significantly.",
  "Fiber-rich vegetables help you feel full on fewer calories.",
  "Limit sugary drinks; they add calories without nutrition.",
  "Take progress photos in the same lighting and pose for accurate comparison.",
  "Mind-muscle connection: focus on the muscle you're training, not just the motion.",
  "A short walk break every hour at work supports posture and circulation.",
  "Celebrate non-scale victories — energy, mood, and strength all matter.",
]

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'workout-7-days',
    title: 'Workout Warrior',
    description: 'Complete workouts on 7 different days',
    icon: 'dumbbell',
    check: (ctx) => new Set(ctx.workoutLogs.filter((w) => w.completed).map((w) => w.day)).size >= 7,
  },
  {
    id: 'protein-king',
    title: 'Protein King',
    description: 'Hit your protein target 5 days in a row',
    icon: 'drumstick',
    check: (ctx) => ctx.mealLogs.filter((m) => m.completed).length >= 20,
  },
  {
    id: 'hydration-hero',
    title: 'Hydration Hero',
    description: 'Log 2L+ water on 5 different days',
    icon: 'droplets',
    check: (ctx) => ctx.dailyLogs.filter((d) => d.waterMl >= 2000).length >= 5,
  },
  {
    id: 'consistency-master',
    title: 'Consistency Master',
    description: 'Complete all daily habits on 3 different days',
    icon: 'flame',
    check: (ctx) =>
      ctx.habitLogs.filter((h) => h.water && h.protein && h.workout && h.stretching && h.sleep && h.walking)
        .length >= 3,
  },
  {
    id: 'perfect-week',
    title: 'Perfect Week',
    description: 'Log activity for 7 consecutive days',
    icon: 'calendar-check',
    check: (ctx) => new Set(ctx.dailyLogs.map((d) => d.day)).size >= 7,
  },
  {
    id: '30-days-complete',
    title: '30 Days Complete',
    description: 'Reach day 30 of your transformation',
    icon: 'trophy',
    check: (ctx) => ctx.currentDay >= 30,
  },
]

export function quoteOfDay(day: number) {
  return MOTIVATIONAL_QUOTES[day % MOTIVATIONAL_QUOTES.length]
}

export function tipOfDay(day: number) {
  return HEALTHY_TIPS[day % HEALTHY_TIPS.length]
}
