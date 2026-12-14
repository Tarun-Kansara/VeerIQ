import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ForgotPasswordPage } from '../features/auth/ForgotPasswordPage'
import { LoginPage } from '../features/auth/LoginPage'
import { OtpVerificationPage } from '../features/auth/OtpVerificationPage'
import { SignupPage } from '../features/auth/SignupPage'
import { OnboardingFlow } from '../features/onboarding/OnboardingFlow'
import { FoundationPage } from '../features/foundation/FoundationPage'
import { SplashScreen } from '../features/onboarding/SplashScreen'
import { ProfileSetupPage } from '../features/profile/ProfileSetupPage'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { AssessmentPage } from '../features/assessment/AssessmentPage'
import { CameraAssessmentPage } from '../features/assessment/CameraAssessmentPage'
import { WorkoutPlanPage } from '../features/workout/WorkoutPlanPage'

const AssessmentResultsPage = lazy(() =>
  import('../features/assessment/AssessmentResultsPage').then((module) => ({
    default: module.AssessmentResultsPage,
  })),
)

const NutritionPage = lazy(() =>
  import('../features/nutrition/NutritionPage').then((module) => ({
    default: module.NutritionPage,
  })),
)

const ProgressDashboardPage = lazy(() =>
  import('../features/progress/ProgressDashboardPage').then((module) => ({
    default: module.ProgressDashboardPage,
  })),
)

const ProfilePage = lazy(() =>
  import('../features/profile/ProfilePage').then((module) => ({
    default: module.ProfilePage,
  })),
)

const AssistantPage = lazy(() =>
  import('../features/assistant/AssistantPage').then((module) => ({
    default: module.AssistantPage,
  })),
)

const SettingsPage = lazy(() =>
  import('../features/settings/SettingsPage').then((module) => ({
    default: module.SettingsPage,
  })),
)

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/onboarding" element={<OnboardingFlow />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/verify-otp" element={<OtpVerificationPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/profile/setup" element={<ProfileSetupPage />} />
      <Route
        path="/settings"
        element={
          <Suspense
            fallback={
              <div
                aria-label="Loading settings"
                className="p-6 text-sm text-muted"
                role="status"
              >
                Loading settings…
              </div>
            }
          >
            <SettingsPage />
          </Suspense>
        }
      />
      <Route
        path="/profile"
        element={
          <Suspense
            fallback={
              <div
                aria-label="Loading athlete profile"
                className="p-6 text-sm text-muted"
                role="status"
              >
                Loading athlete profile…
              </div>
            }
          >
            <ProfilePage />
          </Suspense>
        }
      />
      <Route path="/home" element={<DashboardPage />} />
      <Route
        path="/foundation"
        element={<FoundationPage />}
      />
      <Route
        path="/assessment"
        element={<AssessmentPage />}
      />
      <Route
        path="/assessment/results"
        element={
          <Suspense
            fallback={
              <div
                aria-label="Loading assessment results"
                className="p-6 text-sm text-muted"
                role="status"
              >
                Loading assessment results…
              </div>
            }
          >
            <AssessmentResultsPage />
          </Suspense>
        }
      />
      <Route
        path="/assessment/camera/:testId"
        element={<CameraAssessmentPage />}
      />
      <Route
        path="/workout-plan"
        element={<WorkoutPlanPage />}
      />
      <Route
        path="/nutrition"
        element={
          <Suspense
            fallback={
              <div
                aria-label="Loading nutrition dashboard"
                className="p-6 text-sm text-muted"
                role="status"
              >
                Loading nutrition dashboard…
              </div>
            }
          >
            <NutritionPage />
          </Suspense>
        }
      />
      <Route
        path="/assistant"
        element={
          <Suspense
            fallback={
              <div
                aria-label="Loading VeerIQ AI Coach"
                className="p-6 text-sm text-muted"
                role="status"
              >
                Loading VeerIQ AI Coach…
              </div>
            }
          >
            <AssistantPage />
          </Suspense>
        }
      />
      <Route
        path="/progress"
        element={
          <Suspense
            fallback={
              <div
                aria-label="Loading progress dashboard"
                className="p-6 text-sm text-muted"
                role="status"
              >
                Loading progress dashboard…
              </div>
            }
          >
            <ProgressDashboardPage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
