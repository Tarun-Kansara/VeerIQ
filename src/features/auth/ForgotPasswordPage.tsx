import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { TextField } from '../../components/ui/TextField'
import { checkDemoPasswordResetAvailability } from '../../services/auth/mockAuth'
import { AuthLayout } from './components/AuthLayout'
import { DemoNotice } from './components/DemoNotice'
import { isValidEmail } from './validation'

export function ForgotPasswordPage() {
  const [emailError, setEmailError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmailError('')
    setSubmitError('')
    setMessage('')

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    if (!isValidEmail(email)) {
      setEmailError('Enter a valid email address.')
      return
    }

    setIsLoading(true)
    try {
      await checkDemoPasswordResetAvailability()
      setMessage(
        'Password reset is not connected in this demo. No reset email was sent.',
      )
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to check password reset options. Please try again.',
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
            ACCOUNT ACCESS
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-copy">
            Forgot password?
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Enter your email to check the available recovery options.
          </p>
        </div>

        <DemoNotice>
          Password recovery is not connected in this prototype. Submitting this
          form does not send an email or change a password.
        </DemoNotice>

        <Card as="div">
          <form className="space-y-5" noValidate onSubmit={handleSubmit}>
            <TextField
              autoComplete="email"
              error={emailError}
              id="recovery-email"
              label="Email"
              name="email"
              placeholder="you@example.com"
              type="email"
            />

            {message ? (
              <p className="text-sm leading-6 text-cyan" role="status">
                {message}
              </p>
            ) : null}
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
              {isLoading ? 'Checking options…' : 'Check reset options'}
            </Button>
          </form>
        </Card>

        <p className="text-center text-sm text-muted">
          Remembered your password?{' '}
          <Link
            className="font-semibold text-lime underline-offset-4 hover:underline"
            to="/login"
          >
            Back to login
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
