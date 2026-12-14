import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { TextField } from '../../components/ui/TextField'
import { beginDemoSignup } from '../../services/auth/mockAuth'
import { AuthLayout } from './components/AuthLayout'
import { DemoNotice } from './components/DemoNotice'
import { PasswordField } from './components/PasswordField'
import { validateSignup } from './validation'
import type { AuthErrors } from './validation'

export function SignupPage() {
  const [errors, setErrors] = useState<AuthErrors>({})
  const [isLoading, setIsLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')

    const formData = new FormData(event.currentTarget)
    const signup = {
      fullName: String(formData.get('fullName') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      mobile: String(formData.get('mobile') ?? '').trim(),
      password: String(formData.get('password') ?? ''),
      confirmPassword: String(formData.get('confirmPassword') ?? ''),
      termsAccepted: formData.get('termsAccepted') === 'on',
    }
    const nextErrors = validateSignup(signup)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsLoading(true)
    try {
      await beginDemoSignup({
        fullName: signup.fullName,
        email: signup.email,
        mobile: signup.mobile,
      })
      navigate('/verify-otp')
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to continue with demo signup. Please try again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout>
      <div className="space-y-5">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-cyan">
            START YOUR JOURNEY
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-copy">
            Create your profile
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Set up a demo profile to continue.
          </p>
        </div>

        <DemoNotice>
          Prototype only: no real account is created and no OTP is sent. The
          next step accepts any 6-digit code for this demo.
        </DemoNotice>

        <Card as="div">
          <form className="space-y-4" noValidate onSubmit={handleSubmit}>
            <TextField
              autoComplete="name"
              error={errors.fullName}
              id="signup-name"
              label="Full name"
              name="fullName"
              placeholder="Your name"
              type="text"
            />
            <TextField
              autoComplete="email"
              error={errors.email}
              id="signup-email"
              label="Email"
              name="email"
              placeholder="you@example.com"
              type="email"
            />
            <TextField
              autoComplete="tel"
              error={errors.mobile}
              id="signup-mobile"
              label="Mobile number"
              name="mobile"
              placeholder="+1 555 010 1234"
              type="tel"
            />
            <PasswordField
              autoComplete="new-password"
              error={errors.password}
              id="signup-password"
              label="Password"
              name="password"
              placeholder="At least 8 characters"
            />
            <PasswordField
              autoComplete="new-password"
              error={errors.confirmPassword}
              id="signup-confirm-password"
              label="Confirm password"
              name="confirmPassword"
              placeholder="Enter your password again"
            />

            <div className="space-y-2 pt-1">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-5 text-muted">
                <input
                  className="mt-0.5 size-4 shrink-0 accent-lime"
                  name="termsAccepted"
                  type="checkbox"
                />
                <span>
                  I accept the terms of service and privacy policy.
                </span>
              </label>
              {errors.terms ? (
                <p className="text-xs text-red-300" role="alert">
                  {errors.terms}
                </p>
              ) : null}
            </div>

            {submitError ? (
              <p className="text-sm text-red-300" role="alert">
                {submitError}
              </p>
            ) : null}

            <Button className="w-full" disabled={isLoading} type="submit">
              {isLoading ? (
                <LoaderCircle
                  aria-hidden="true"
                  className="mr-2 animate-spin"
                  size={17}
                />
              ) : null}
              {isLoading ? 'Preparing demo verification…' : 'Create account'}
            </Button>
          </form>
        </Card>

        <p className="text-center text-sm text-muted">
          Already have an account?{' '}
          <Link
            className="font-semibold text-lime underline-offset-4 hover:underline"
            to="/login"
          >
            Log in
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
