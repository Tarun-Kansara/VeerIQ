import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { TextField } from '../../components/ui/TextField'
import { verifyDemoSignup } from '../../services/auth/mockAuth'
import { AuthLayout } from './components/AuthLayout'
import { DemoNotice } from './components/DemoNotice'
import { validateOtp } from './validation'
import type { AuthErrors } from './validation'

export function OtpVerificationPage() {
  const [code, setCode] = useState('')
  const [errors, setErrors] = useState<AuthErrors>({})
  const [isLoading, setIsLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')

    const nextErrors = validateOtp(code)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsLoading(true)
    try {
      await verifyDemoSignup(code)
      navigate('/profile/setup', { replace: true })
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to verify this demo signup. Please try again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-cyan">
            DEMO VERIFICATION
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-copy">
            Verify your email
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Enter a demo code to continue to your local VeerIQ session.
          </p>
        </div>

        <DemoNotice>
          No OTP was sent. Enter any 6 digits to complete this simulated
          verification; no real account will be created.
        </DemoNotice>

        <Card as="div">
          <form className="space-y-5" noValidate onSubmit={handleSubmit}>
            <TextField
              autoComplete="one-time-code"
              error={errors.code}
              id="verification-code"
              inputMode="numeric"
              label="6-digit demo code"
              maxLength={6}
              name="code"
              onChange={(event) => {
                setCode(event.target.value.replace(/\D/g, '').slice(0, 6))
                setErrors({})
              }}
              pattern="[0-9]{6}"
              placeholder="000000"
              type="text"
              value={code}
            />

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
              {isLoading ? 'Verifying demo code…' : 'Verify code'}
            </Button>
          </form>
        </Card>

        <p className="text-center text-sm text-muted">
          Need to change your details?{' '}
          <Link
            className="font-semibold text-lime underline-offset-4 hover:underline"
            to="/signup"
          >
            Back to signup
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
