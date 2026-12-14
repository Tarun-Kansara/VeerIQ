import { useCallback, useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { ProfileSetupContext } from './ProfileSetupContext'
import type { ProfileSetupContextValue } from './ProfileSetupContext'
import type { SavedUserProfile } from './types'

export function ProfileSetupProvider({ children }: PropsWithChildren) {
  const [profile, setProfile] = useState<SavedUserProfile | null>(null)
  const saveProfile = useCallback((nextProfile: SavedUserProfile) => {
    setProfile(nextProfile)
  }, [])
  const value: ProfileSetupContextValue = useMemo(
    () => ({ profile, saveProfile }),
    [profile, saveProfile],
  )

  return (
    <ProfileSetupContext.Provider value={value}>
      {children}
    </ProfileSetupContext.Provider>
  )
}
