import { useState } from 'react'
import { readDemoSession } from '../../services/auth/mockAuth'
import { useUserProfile } from '../profile/useUserProfile'

export function useDashboardIdentity() {
  const { profile } = useUserProfile()
  const [demoSession] = useState(() => readDemoSession())
  const name = profile?.fullName || demoSession?.user.fullName || 'Athlete'

  return {
    name,
    firstName: name.trim().split(/\s+/)[0] || 'Athlete',
    image: profile?.profileImage ?? null,
  }
}
