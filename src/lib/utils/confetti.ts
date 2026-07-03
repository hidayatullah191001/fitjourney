import confetti from 'canvas-confetti'

export function celebrate() {
  const colors = ['#2563EB', '#10B981', '#F97316']
  confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors })
  setTimeout(() => confetti({ particleCount: 60, spread: 100, origin: { y: 0.4 }, colors }), 200)
}
