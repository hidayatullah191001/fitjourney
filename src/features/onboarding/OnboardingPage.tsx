import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Flame, ChevronRight, ChevronLeft, User, Ruler, Wallet, Target } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useProfile } from '@/lib/hooks/useProfile'
import { onboardingSchema, onboardingDefaults, type OnboardingFormData } from './schema'
import { todayISO } from '@/lib/utils/date'

const STEPS = [
  { key: 'intro', title: 'Welcome', icon: Flame },
  { key: 'basics', title: 'About You', icon: User },
  { key: 'body', title: 'Body Metrics', icon: Ruler },
  { key: 'lifestyle', title: 'Your Lifestyle', icon: Wallet },
  { key: 'goal', title: 'Your Goal', icon: Target },
] as const

const GOALS = [
  { value: 'lose_fat', label: 'Lose Fat', desc: 'Trim down and reveal muscle definition' },
  { value: 'build_muscle', label: 'Build Muscle', desc: 'Gain strength and lean mass' },
  { value: 'improve_posture', label: 'Improve Posture', desc: 'Stand taller, reduce slouching' },
  { value: 'recomposition', label: 'Recomposition', desc: 'Lose fat and build muscle together' },
] as const

const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sedentary', desc: 'Desk job, little exercise' },
  { value: 'light', label: 'Lightly Active', desc: 'Light exercise 1-3 days/week' },
  { value: 'moderate', label: 'Moderately Active', desc: 'Exercise 3-5 days/week' },
  { value: 'active', label: 'Very Active', desc: 'Hard exercise 6-7 days/week' },
] as const

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const { saveProfile } = useProfile()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: onboardingDefaults,
    mode: 'onChange',
  })

  const values = watch()

  const goNext = async () => {
    const fieldsByStep: (keyof OnboardingFormData)[][] = [
      [],
      ['name', 'age', 'gender'],
      ['heightCm', 'weightKg', 'targetWeightKg'],
      ['mealBudgetPerDay', 'workoutDaysPerWeek', 'workHoursPerDay'],
      ['goal', 'activityLevel'],
    ]
    const fields = fieldsByStep[step]
    if (fields.length) {
      const valid = await trigger(fields)
      if (!valid) return
    }
    if (step < STEPS.length - 1) {
      setDirection(1)
      setStep((s) => s + 1)
    }
  }

  const goBack = () => {
    if (step > 0) {
      setDirection(-1)
      setStep((s) => s - 1)
    }
  }

  const onSubmit = async (data: OnboardingFormData) => {
    await saveProfile({ ...data, startDate: todayISO() })
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen bg-(--color-bg) flex flex-col">
      {/* Progress dots */}
      <div className="flex items-center gap-2 px-6 pt-8 pb-4 safe-top">
        {STEPS.map((s, i) => (
          <div
            key={s.key}
            className="h-1.5 flex-1 rounded-full transition-colors duration-300"
            style={{ backgroundColor: i <= step ? 'var(--color-primary)' : 'var(--color-surface-muted)' }}
          />
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col px-6 pb-6">
        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ x: direction > 0 ? 60 : -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -60 : 60, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="h-full"
            >
              {step === 0 && <IntroStep />}
              {step === 1 && <BasicsStep register={register} errors={errors} values={values} setValue={setValue} />}
              {step === 2 && <BodyStep register={register} errors={errors} />}
              {step === 3 && <LifestyleStep register={register} errors={errors} values={values} />}
              {step === 4 && <GoalStep values={values} setValue={setValue} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-3 mt-6">
          {step > 0 && (
            <Button type="button" variant="outline" size="lg" onClick={goBack} className="px-4">
              <ChevronLeft size={20} />
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button type="button" size="lg" onClick={goNext} className="flex-1">
              {step === 0 ? "Let's Start" : 'Continue'} <ChevronRight size={18} />
            </Button>
          ) : (
            <Button type="submit" size="lg" variant="secondary" className="flex-1">
              Start My 30 Days <Flame size={18} />
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}

function IntroStep() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center gap-4">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="w-20 h-20 rounded-3xl bg-(--color-primary) flex items-center justify-center mb-2"
      >
        <Flame size={36} color="white" />
      </motion.div>
      <h1 className="text-2xl font-extrabold text-(--color-ink)">FitJourney</h1>
      <p className="text-(--color-ink-muted) max-w-xs">
        A 30-day program to build muscle, lose fat, and improve your posture — fully offline, fully personalized.
      </p>
      <div className="flex gap-2 mt-2">
        {['🏋️ Workouts', '🍽️ Meals', '📊 Progress'].map((t) => (
          <span key={t} className="text-xs font-medium bg-(--color-surface-muted) px-3 py-1.5 rounded-full">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-(--color-ink) mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  )
}

const inputClass =
  'w-full rounded-2xl border border-(--color-border) bg-(--color-surface) px-4 py-3 text-(--color-ink) outline-none focus:border-(--color-primary) transition-colors'

function BasicsStep({ register, errors, values, setValue }: any) {
  return (
    <div>
      <h2 className="text-xl font-bold text-(--color-ink) mb-1">About You</h2>
      <p className="text-sm text-(--color-ink-muted) mb-5">Tell us who's transforming.</p>
      <Field label="Your Name" error={errors.name?.message}>
        <input {...register('name')} className={inputClass} placeholder="e.g. Andi Pratama" />
      </Field>
      <Field label="Age" error={errors.age?.message}>
        <input type="number" {...register('age', { valueAsNumber: true })} className={inputClass} placeholder="25" />
      </Field>
      <Field label="Gender">
        <div className="grid grid-cols-2 gap-3">
          {(['male', 'female'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setValue('gender', g, { shouldValidate: true })}
              className={`rounded-2xl border px-4 py-3 font-medium capitalize transition-colors ${
                values.gender === g
                  ? 'border-(--color-primary) bg-blue-50 text-(--color-primary) dark:bg-blue-950/40'
                  : 'border-(--color-border) text-(--color-ink-muted)'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </Field>
    </div>
  )
}

function BodyStep({ register, errors }: any) {
  return (
    <div>
      <h2 className="text-xl font-bold text-(--color-ink) mb-1">Body Metrics</h2>
      <p className="text-sm text-(--color-ink-muted) mb-5">This helps us calculate your calorie and macro targets.</p>
      <Field label="Height (cm)" error={errors.heightCm?.message}>
        <input type="number" {...register('heightCm', { valueAsNumber: true })} className={inputClass} placeholder="170" />
      </Field>
      <Field label="Current Weight (kg)" error={errors.weightKg?.message}>
        <input type="number" step="0.1" {...register('weightKg', { valueAsNumber: true })} className={inputClass} placeholder="70" />
      </Field>
      <Field label="Target Weight (kg)" error={errors.targetWeightKg?.message}>
        <input type="number" step="0.1" {...register('targetWeightKg', { valueAsNumber: true })} className={inputClass} placeholder="65" />
      </Field>
    </div>
  )
}

function LifestyleStep({ register, errors, values }: any) {
  return (
    <div>
      <h2 className="text-xl font-bold text-(--color-ink) mb-1">Your Lifestyle</h2>
      <p className="text-sm text-(--color-ink-muted) mb-5">We'll fit the program around your schedule and budget.</p>
      <Field label={`Meal Budget / Day: Rp ${Number(values.mealBudgetPerDay || 0).toLocaleString('id-ID')}`} error={errors.mealBudgetPerDay?.message}>
        <input type="range" min={10000} max={300000} step={5000} {...register('mealBudgetPerDay', { valueAsNumber: true })} className="w-full accent-(--color-primary)" />
      </Field>
      <Field label={`Workout Days / Week: ${values.workoutDaysPerWeek}`} error={errors.workoutDaysPerWeek?.message}>
        <input type="range" min={1} max={7} step={1} {...register('workoutDaysPerWeek', { valueAsNumber: true })} className="w-full accent-(--color-secondary)" />
      </Field>
      <Field label={`Work Hours / Day: ${values.workHoursPerDay}`} error={errors.workHoursPerDay?.message}>
        <input type="range" min={0} max={16} step={1} {...register('workHoursPerDay', { valueAsNumber: true })} className="w-full accent-(--color-accent)" />
      </Field>
    </div>
  )
}

function GoalStep({ values, setValue }: any) {
  return (
    <div>
      <h2 className="text-xl font-bold text-(--color-ink) mb-1">Your Goal</h2>
      <p className="text-sm text-(--color-ink-muted) mb-4">What matters most for your 30 days?</p>
      <div className="grid grid-cols-1 gap-2.5 mb-5">
        {GOALS.map((g) => (
          <button
            key={g.value}
            type="button"
            onClick={() => setValue('goal', g.value, { shouldValidate: true })}
            className={`text-left rounded-2xl border px-4 py-3 transition-colors ${
              values.goal === g.value
                ? 'border-(--color-primary) bg-blue-50 dark:bg-blue-950/40'
                : 'border-(--color-border)'
            }`}
          >
            <p className="font-semibold text-(--color-ink) text-sm">{g.label}</p>
            <p className="text-xs text-(--color-ink-muted)">{g.desc}</p>
          </button>
        ))}
      </div>
      <p className="text-sm font-semibold text-(--color-ink) mb-2">Activity Level</p>
      <div className="grid grid-cols-1 gap-2.5">
        {ACTIVITY_LEVELS.map((a) => (
          <button
            key={a.value}
            type="button"
            onClick={() => setValue('activityLevel', a.value, { shouldValidate: true })}
            className={`text-left rounded-2xl border px-4 py-3 transition-colors ${
              values.activityLevel === a.value
                ? 'border-(--color-secondary) bg-emerald-50 dark:bg-emerald-950/30'
                : 'border-(--color-border)'
            }`}
          >
            <p className="font-semibold text-(--color-ink) text-sm">{a.label}</p>
            <p className="text-xs text-(--color-ink-muted)">{a.desc}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
