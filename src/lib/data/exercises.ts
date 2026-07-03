import type { Exercise, WorkoutCategory } from '@/types'

export const EXERCISES: Exercise[] = [
  // Upper body
  { id: 'pushup', name: 'Push Up', category: 'upper_body', targetMuscle: 'Chest, Triceps', sets: 3, reps: '12-15', restSeconds: 45, description: 'Keep your core tight and lower your chest until it nearly touches the floor.', icon: 'dumbbell' },
  { id: 'pike-pushup', name: 'Pike Push Up', category: 'upper_body', targetMuscle: 'Shoulders', sets: 3, reps: '10-12', restSeconds: 45, description: 'Form an inverted V with your body, lower your head toward the floor.', icon: 'triangle' },
  { id: 'diamond-pushup', name: 'Diamond Push Up', category: 'upper_body', targetMuscle: 'Triceps, Chest', sets: 3, reps: '8-12', restSeconds: 45, description: 'Hands form a diamond shape under your chest for triceps emphasis.', icon: 'diamond' },
  { id: 'plank-row', name: 'Plank Shoulder Tap', category: 'upper_body', targetMuscle: 'Shoulders, Core', sets: 3, reps: '16 taps', restSeconds: 40, description: 'From plank, alternate tapping the opposite shoulder while keeping hips still.', icon: 'hand' },
  { id: 'tricep-dip', name: 'Chair Tricep Dip', category: 'upper_body', targetMuscle: 'Triceps', sets: 3, reps: '12-15', restSeconds: 45, description: 'Use a sturdy chair or bench, lower your hips straight down.', icon: 'arrow-down' },
  { id: 'superman', name: 'Superman Hold', category: 'upper_body', targetMuscle: 'Back, Shoulders', sets: 3, reps: '20-30s', restSeconds: 30, description: 'Lie face down, lift arms and legs simultaneously, squeeze your back.', icon: 'person-standing' },
  { id: 'band-row', name: 'Resistance Band Row', category: 'upper_body', targetMuscle: 'Back, Biceps', sets: 3, reps: '15', restSeconds: 40, description: 'Anchor the band, pull elbows back while squeezing shoulder blades.', icon: 'waves' },
  { id: 'wall-pushup', name: 'Incline Push Up', category: 'upper_body', targetMuscle: 'Chest', sets: 3, reps: '15-20', restSeconds: 40, description: 'Hands on an elevated surface for an easier chest press variation.', icon: 'square' },

  // Lower body
  { id: 'squat', name: 'Bodyweight Squat', category: 'lower_body', targetMuscle: 'Quads, Glutes', sets: 4, reps: '15-20', restSeconds: 45, description: 'Sit your hips back and down, chest up, knees tracking over toes.', icon: 'chevrons-down' },
  { id: 'lunge', name: 'Walking Lunge', category: 'lower_body', targetMuscle: 'Quads, Glutes', sets: 3, reps: '12 each leg', restSeconds: 45, description: 'Step forward, lower until both knees are near 90 degrees.', icon: 'footprints' },
  { id: 'glute-bridge', name: 'Glute Bridge', category: 'lower_body', targetMuscle: 'Glutes, Hamstrings', sets: 4, reps: '15-20', restSeconds: 40, description: 'Drive through your heels and squeeze your glutes at the top.', icon: 'arrow-up-from-line' },
  { id: 'calf-raise', name: 'Calf Raise', category: 'lower_body', targetMuscle: 'Calves', sets: 3, reps: '20', restSeconds: 30, description: 'Rise onto your toes slowly, pause, then lower with control.', icon: 'arrow-up' },
  { id: 'jump-squat', name: 'Jump Squat', category: 'lower_body', targetMuscle: 'Quads, Glutes, Power', sets: 3, reps: '10-12', restSeconds: 50, description: 'Explode upward from a squat, land softly and reset.', icon: 'zap' },
  { id: 'side-lunge', name: 'Side Lunge', category: 'lower_body', targetMuscle: 'Inner/Outer Thigh', sets: 3, reps: '12 each side', restSeconds: 40, description: 'Step wide to one side, sit back into that hip, keep the other leg straight.', icon: 'move-horizontal' },
  { id: 'wall-sit', name: 'Wall Sit', category: 'lower_body', targetMuscle: 'Quads', sets: 3, reps: '30-45s', restSeconds: 40, description: 'Back flat on the wall, thighs parallel to the floor, hold.', icon: 'timer' },
  { id: 'step-up', name: 'Step Up', category: 'lower_body', targetMuscle: 'Quads, Glutes', sets: 3, reps: '12 each leg', restSeconds: 40, description: 'Step onto a sturdy platform, drive through the lead heel.', icon: 'trending-up' },

  // Full body
  { id: 'burpee', name: 'Burpee', category: 'full_body', targetMuscle: 'Full Body, Cardio', sets: 3, reps: '10-12', restSeconds: 50, description: 'Squat, kick back to a plank, push up, jump feet in, jump up.', icon: 'flame' },
  { id: 'mountain-climber', name: 'Mountain Climber', category: 'full_body', targetMuscle: 'Core, Cardio', sets: 3, reps: '30s', restSeconds: 35, description: 'Drive knees toward your chest rapidly while holding plank position.', icon: 'activity' },
  { id: 'jumping-jack', name: 'Jumping Jack', category: 'full_body', targetMuscle: 'Cardio', sets: 3, reps: '40', restSeconds: 30, description: 'Classic full-body cardio warm-up movement.', icon: 'sparkles' },
  { id: 'bear-crawl', name: 'Bear Crawl', category: 'full_body', targetMuscle: 'Core, Shoulders', sets: 3, reps: '30s', restSeconds: 40, description: 'Crawl forward on hands and feet, hips low, core braced.', icon: 'compass' },
  { id: 'plank', name: 'Plank Hold', category: 'full_body', targetMuscle: 'Core', sets: 3, reps: '30-60s', restSeconds: 40, description: 'Straight line from head to heels, brace your abs.', icon: 'anchor' },
  { id: 'high-knees', name: 'High Knees', category: 'full_body', targetMuscle: 'Cardio, Core', sets: 3, reps: '30s', restSeconds: 30, description: 'Drive knees up to hip height rapidly in place.', icon: 'refresh-cw' },

  // Stretching
  { id: 'cat-cow', name: 'Cat-Cow Stretch', category: 'stretching', targetMuscle: 'Spine', sets: 1, reps: '10 reps', restSeconds: 0, description: 'Alternate arching and rounding your spine on hands and knees.', icon: 'rotate-ccw' },
  { id: 'hamstring-stretch', name: 'Standing Hamstring Stretch', category: 'stretching', targetMuscle: 'Hamstrings', sets: 1, reps: '30s each leg', restSeconds: 0, description: 'Hinge at the hips, reach toward your toes, keep back flat.', icon: 'move-vertical' },
  { id: 'hip-flexor-stretch', name: 'Hip Flexor Stretch', category: 'stretching', targetMuscle: 'Hip Flexors', sets: 1, reps: '30s each side', restSeconds: 0, description: 'Kneeling lunge, push hips forward gently to open the front hip.', icon: 'wind' },
  { id: 'shoulder-stretch', name: 'Cross-Body Shoulder Stretch', category: 'stretching', targetMuscle: 'Shoulders', sets: 1, reps: '30s each side', restSeconds: 0, description: 'Pull one arm across your chest, hold with the opposite arm.', icon: 'repeat' },
  { id: 'child-pose', name: "Child's Pose", category: 'stretching', targetMuscle: 'Back, Hips', sets: 1, reps: '45s', restSeconds: 0, description: 'Sit hips back to heels, reach arms forward, relax your back.', icon: 'heart-pulse' },

  // Posture
  { id: 'wall-angel', name: 'Wall Angel', category: 'posture', targetMuscle: 'Upper Back, Posture', sets: 3, reps: '12', restSeconds: 30, description: 'Back flat on a wall, slide arms up and down like a snow angel.', icon: 'shuffle' },
  { id: 'chin-tuck', name: 'Chin Tuck', category: 'posture', targetMuscle: 'Neck, Posture', sets: 3, reps: '12', restSeconds: 20, description: 'Draw your chin straight back to align your ears over your shoulders.', icon: 'target' },
  { id: 'band-pull-apart', name: 'Band Pull-Apart', category: 'posture', targetMuscle: 'Upper Back, Posture', sets: 3, reps: '15', restSeconds: 30, description: 'Pull a resistance band apart at chest height, squeeze shoulder blades.', icon: 'navigation' },
  { id: 'thoracic-extension', name: 'Thoracic Extension', category: 'posture', targetMuscle: 'Upper Spine', sets: 3, reps: '10', restSeconds: 30, description: 'Over a chair or foam roller, extend your upper back gently.', icon: 'chevrons-up' },
  { id: 'prone-y-raise', name: 'Prone Y-Raise', category: 'posture', targetMuscle: 'Lower Traps, Posture', sets: 3, reps: '12', restSeconds: 30, description: 'Lying face down, raise arms in a Y shape, squeeze shoulder blades down.', icon: 'star' },
]

export function exerciseById(id: string) {
  return EXERCISES.find((e) => e.id === id)
}

export function exercisesByCategory(category: WorkoutCategory) {
  return EXERCISES.filter((e) => e.category === category)
}

const CATEGORY_ROTATION: WorkoutCategory[] = [
  'upper_body',
  'lower_body',
  'full_body',
  'stretching',
  'upper_body',
  'lower_body',
  'posture',
]

const CATEGORY_LABEL: Record<WorkoutCategory, string> = {
  upper_body: 'Upper Body Strength',
  lower_body: 'Lower Body Power',
  full_body: 'Full Body Burn',
  stretching: 'Recovery & Stretching',
  posture: 'Posture Correction',
}

/** Generates a 30-day workout program by rotating through categories, with day 7/14/21/28 as rest/light stretching. */
export function generateWorkoutProgram() {
  const program: { day: number; category: WorkoutCategory; title: string; exerciseIds: string[] }[] = []
  for (let day = 1; day <= 30; day++) {
    const isRestDay = day % 7 === 0
    const category = isRestDay ? 'stretching' : CATEGORY_ROTATION[day % CATEGORY_ROTATION.length]
    const pool = exercisesByCategory(category)
    const count = category === 'stretching' ? pool.length : Math.min(5, pool.length)
    const exerciseIds = pool.slice(0, count).map((e) => e.id)
    program.push({
      day,
      category,
      title: isRestDay ? 'Active Recovery Day' : CATEGORY_LABEL[category],
      exerciseIds,
    })
  }
  return program
}

export const WORKOUT_PROGRAM = generateWorkoutProgram()

export function workoutForDay(day: number) {
  return WORKOUT_PROGRAM.find((w) => w.day === day) ?? WORKOUT_PROGRAM[0]
}
