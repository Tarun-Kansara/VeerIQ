export type AuthField =
  | 'fullName'
  | 'email'
  | 'mobile'
  | 'password'
  | 'confirmPassword'
  | 'terms'
  | 'code'

export type AuthErrors = Partial<Record<AuthField, string>>

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidPassword(password: string) {
  return password.length >= 8
}

export function validateLogin(email: string, password: string): AuthErrors {
  const errors: AuthErrors = {}

  if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!isValidPassword(password)) {
    errors.password = 'Password must be at least 8 characters.'
  }

  return errors
}

export function validateSignup(input: {
  fullName: string
  email: string
  mobile: string
  password: string
  confirmPassword: string
  termsAccepted: boolean
}): AuthErrors {
  const errors: AuthErrors = {}
  const mobileDigits = input.mobile.replace(/\D/g, '')

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.'
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (mobileDigits.length < 7 || mobileDigits.length > 15) {
    errors.mobile = 'Enter a valid mobile number.'
  }
  if (!isValidPassword(input.password)) {
    errors.password = 'Use at least 8 characters.'
  }
  if (input.confirmPassword !== input.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }
  if (!input.termsAccepted) {
    errors.terms = 'Accept the terms to continue.'
  }

  return errors
}

export function validateOtp(code: string): AuthErrors {
  return /^\d{6}$/.test(code)
    ? {}
    : { code: 'Enter the 6-digit demo verification code.' }
}
