import { useContext } from 'react'
import { ProfileSetupContext } from './ProfileSetupContext'

export function useUserProfile() {
  const context = useContext(ProfileSetupContext)
  if (!context) {
    throw new Error('useUserProfile must be used within ProfileSetupProvider.')
  }

  return context
}
