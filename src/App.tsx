import { useState, Suspense, lazy } from 'react'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { SplashScreen } from '@/features/splash/SplashScreen'
import { ToastProvider } from '@/components/shared/Toast'
import { InstallPrompt } from '@/components/shared/InstallPrompt'
import { useProfile } from '@/lib/hooks/useProfile'
import { useSettings } from '@/lib/hooks/useSettings'
import { useReminders } from '@/lib/hooks/useReminders'

const OnboardingPage = lazy(() => import('@/features/onboarding/OnboardingPage'))
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage'))
const MealsPage = lazy(() => import('@/features/meals/MealsPage'))
const ShoppingPage = lazy(() => import('@/features/shopping/ShoppingPage'))
const WorkoutPage = lazy(() => import('@/features/workout/WorkoutPage'))
const TrackerPage = lazy(() => import('@/features/tracker/TrackerPage'))
const ProgressPhotosPage = lazy(() => import('@/features/progress-photos/ProgressPhotosPage'))
const ReportsPage = lazy(() => import('@/features/reports/ReportsPage'))
const AchievementsPage = lazy(() => import('@/features/achievements/AchievementsPage'))
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage'))
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage'))

function PageFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="w-8 h-8 rounded-full border-[3px] border-(--color-surface-muted) border-t-(--color-primary) animate-spin" />
    </div>
  )
}

function RequireOnboarding({ children }: { children: React.ReactNode }) {
  const { profile, isLoading } = useProfile()
  if (isLoading) return null
  if (!profile || !profile.onboardingComplete) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

function AppRoutes() {
  const { settings } = useSettings()
  useReminders(settings)

  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route
          path="/"
          element={
            <RequireOnboarding>
              <AppShell />
            </RequireOnboarding>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="meals" element={<MealsPage />} />
          <Route path="shopping" element={<ShoppingPage />} />
          <Route path="workout" element={<WorkoutPage />} />
          <Route path="tracker" element={<TrackerPage />} />
          <Route path="progress-photos" element={<ProgressPhotosPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <ToastProvider>
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}
      <HashRouter>
        <AppRoutes />
      </HashRouter>
      <InstallPrompt />
    </ToastProvider>
  )
}
