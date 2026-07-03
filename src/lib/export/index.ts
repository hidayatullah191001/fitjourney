import { exportAllData } from '@/lib/db'
import type { UserProfile, WeightEntry, WorkoutLog, MealLog } from '@/types'

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export async function exportJSON() {
  const data = await exportAllData()
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  download(blob, `fitjourney-backup-${Date.now()}.json`)
}

export function exportWeightCSV(entries: WeightEntry[]) {
  const rows = [['Date', 'Weight (kg)'], ...entries.map((e) => [e.date, String(e.weightKg)])]
  const csv = rows.map((r) => r.join(',')).join('\n')
  download(new Blob([csv], { type: 'text/csv' }), `weight-log-${Date.now()}.csv`)
}

export async function exportExcel() {
  const XLSX = await import('xlsx')
  const data = await exportAllData()
  const wb = XLSX.utils.book_new()

  if (data.weightEntries.length) {
    const ws = XLSX.utils.json_to_sheet(data.weightEntries)
    XLSX.utils.book_append_sheet(wb, ws, 'Weight')
  }
  if (data.dailyLogs.length) {
    const ws = XLSX.utils.json_to_sheet(data.dailyLogs)
    XLSX.utils.book_append_sheet(wb, ws, 'Daily Logs')
  }
  if (data.mealLogs.length) {
    const ws = XLSX.utils.json_to_sheet(data.mealLogs)
    XLSX.utils.book_append_sheet(wb, ws, 'Meal Logs')
  }
  if (data.workoutLogs.length) {
    const ws = XLSX.utils.json_to_sheet(data.workoutLogs)
    XLSX.utils.book_append_sheet(wb, ws, 'Workout Logs')
  }
  if (data.measurements.length) {
    const ws = XLSX.utils.json_to_sheet(data.measurements)
    XLSX.utils.book_append_sheet(wb, ws, 'Measurements')
  }
  if (wb.SheetNames.length === 0) {
    const ws = XLSX.utils.json_to_sheet([{ note: 'No data logged yet' }])
    XLSX.utils.book_append_sheet(wb, ws, 'Summary')
  }

  const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
  download(new Blob([buf], { type: 'application/octet-stream' }), `fitjourney-report-${Date.now()}.xlsx`)
}

export async function exportPDFReport(params: {
  profile: UserProfile
  currentDay: number
  weightEntries: WeightEntry[]
  workoutLogs: WorkoutLog[]
  mealLogs: MealLog[]
  stats: { bmi: number; bmr: number; tdee: number; calorieTarget: number }
}) {
  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')])
  const { profile, currentDay, weightEntries, workoutLogs, mealLogs, stats } = params
  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.setTextColor(37, 99, 235)
  doc.text('FitJourney — 30 Days Progress Report', 14, 18)

  doc.setFontSize(10)
  doc.setTextColor(80)
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 25)

  doc.setFontSize(12)
  doc.setTextColor(20)
  doc.text(`${profile.name} — Day ${currentDay} of 30`, 14, 35)

  autoTable(doc, {
    startY: 42,
    head: [['Metric', 'Value']],
    body: [
      ['BMI', String(stats.bmi)],
      ['BMR', `${stats.bmr} kcal`],
      ['TDEE', `${stats.tdee} kcal`],
      ['Daily Calorie Target', `${stats.calorieTarget} kcal`],
      ['Starting Weight', `${profile.weightKg} kg`],
      ['Target Weight', `${profile.targetWeightKg} kg`],
    ],
    headStyles: { fillColor: [37, 99, 235] },
  })

  if (weightEntries.length) {
    autoTable(doc, {
      startY: (doc as any).lastAutoTable.finalY + 8,
      head: [['Date', 'Weight (kg)']],
      body: weightEntries.map((e) => [e.date, String(e.weightKg)]),
      headStyles: { fillColor: [16, 185, 129] },
    })
  }

  const completedWorkouts = workoutLogs.filter((w) => w.completed).length
  const completedMeals = mealLogs.filter((m) => m.completed).length

  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 8,
    head: [['Summary', 'Count']],
    body: [
      ['Exercises Completed', String(completedWorkouts)],
      ['Meals Logged', String(completedMeals)],
    ],
    headStyles: { fillColor: [249, 115, 22] },
  })

  doc.save(`fitjourney-report-day${currentDay}.pdf`)
}
