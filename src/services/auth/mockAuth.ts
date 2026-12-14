export interface DemoProfile {
  fullName: string
  email: string
  mobile?: string
}

interface StoredDemoSession {
  mode: 'demo'
  user: DemoProfile
  createdAt: string
}

const SESSION_KEY = 'veeriq:demo-session'
const PENDING_SIGNUP_KEY = 'veeriq:pending-signup'
const MOCK_DELAY_MS = 550

function waitForMockResponse() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, MOCK_DELAY_MS)
  })
}

function storeDemoSession(profile: DemoProfile, rememberMe: boolean) {
  const persistentStorage = rememberMe ? localStorage : sessionStorage
  const otherStorage = rememberMe ? sessionStorage : localStorage
  const session: StoredDemoSession = {
    mode: 'demo',
    user: profile,
    createdAt: new Date().toISOString(),
  }

  otherStorage.removeItem(SESSION_KEY)
  persistentStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

function isDemoProfile(value: unknown): value is DemoProfile {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const profile = value as Record<string, unknown>
  return (
    typeof profile.fullName === 'string' &&
    typeof profile.email === 'string' &&
    (profile.mobile === undefined || typeof profile.mobile === 'string')
  )
}

export async function loginWithDemoCredentials(input: {
  email: string
  rememberMe: boolean
}) {
  await waitForMockResponse()
  const profile: DemoProfile = {
    fullName: input.email.split('@')[0] || 'VeerIQ athlete',
    email: input.email,
  }

  storeDemoSession(profile, input.rememberMe)
  return profile
}

export async function beginDemoSignup(profile: DemoProfile) {
  await waitForMockResponse()
  sessionStorage.setItem(PENDING_SIGNUP_KEY, JSON.stringify(profile))
}

export async function verifyDemoSignup(code: string) {
  if (!/^\d{6}$/.test(code)) {
    throw new Error('Enter the 6-digit demo verification code.')
  }

  const serializedProfile = sessionStorage.getItem(PENDING_SIGNUP_KEY)
  if (!serializedProfile) {
    throw new Error('No signup is pending. Start on the create-account page.')
  }

  let parsedProfile: unknown
  try {
    parsedProfile = JSON.parse(serializedProfile)
  } catch {
    sessionStorage.removeItem(PENDING_SIGNUP_KEY)
    throw new Error('The pending demo signup could not be read. Please sign up again.')
  }

  if (!isDemoProfile(parsedProfile)) {
    sessionStorage.removeItem(PENDING_SIGNUP_KEY)
    throw new Error('The pending demo signup is invalid. Please sign up again.')
  }

  await waitForMockResponse()
  storeDemoSession(parsedProfile, false)
  sessionStorage.removeItem(PENDING_SIGNUP_KEY)
  return parsedProfile
}

export async function checkDemoPasswordResetAvailability() {
  await waitForMockResponse()
}

export function readDemoSession(): StoredDemoSession | null {
  const serializedSession =
    localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY)
  if (!serializedSession) {
    return null
  }

  try {
    const parsed: unknown = JSON.parse(serializedSession)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'mode' in parsed &&
      parsed.mode === 'demo' &&
      'user' in parsed &&
      isDemoProfile(parsed.user)
    ) {
      return parsed as StoredDemoSession
    }
  } catch {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
  }

  return null
}

export function clearDemoSession() {
  localStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem(SESSION_KEY)
}
