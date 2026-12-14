import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ProfileSetupProvider } from './features/profile/ProfileSetupProvider'
import { NutritionProvider } from './features/nutrition/NutritionProvider'
import { WorkoutProvider } from './features/workout/WorkoutProvider'
import {
  applyThemePreference,
  readThemePreference,
} from './services/preferences/themePreference'
import './index.css'
import App from './app/App'

applyThemePreference(readThemePreference())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProfileSetupProvider>
      <WorkoutProvider>
        <NutritionProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </NutritionProvider>
      </WorkoutProvider>
    </ProfileSetupProvider>
  </StrictMode>,
)
