import { createContext } from 'react'
import type { SavedUserProfile } from './types'

export interface ProfileSetupContextValue {
  profile: SavedUserProfile | null
  saveProfile: (profile: SavedUserProfile) => void
}

export const ProfileSetupContext = createContext<ProfileSetupContextValue | null>(
  null,
)
