import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { TextField } from '../../components/ui/TextField'
import { loginWithDemoCredentials } from '../../services/auth/mockAuth'
import { AuthLayout } from './components/AuthLayout'
import { DemoNotice } from './components/DemoNotice'
import { PasswordField } from './components/PasswordField'
import { validateLogin } from './validation'
import type { AuthErrors } from './validation'

export function LoginPage() {
  const [errors, setErrors] = useState<AuthErrors>({})
  const [isLoading, setIsLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const rememberMe = formData.get('rememberMe') === 'on'
    const nextErrors = validateLogin(email, password)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsLoading(true)
    try {
      await loginWithDemoCredentials({ email, rememberMe })
      navigate('/profile/setup', { replace: true })
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to start a demo session. Please try again.',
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
            WELCOME BACK
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-copy">
            Sign in to VeerIQ
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Pick up where your training journey left off.
          </p>
        </div>

        <DemoNotice>
          Demo sign-in only. Any valid email and password with 8 or more
          characters starts a local demo session; no password is stored.
        </DemoNotice>

        <Card as="div">
          <form className="space-y-5" noValidate onSubmit={handleSubmit}>
            <TextField
              autoComplete="email"
              error={errors.email}
              id="login-email"
              label="Email"
              name="email"
              placeholder="you@example.com"
              type="email"
            />
            <PasswordField
              autoComplete="current-password"
              error={errors.password}
              id="login-password"
              label="Password"
              name="password"
              placeholder="Enter your password"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-muted">
                <input
                  className="size-4 accent-lime"
                  name="rememberMe"
                  type="checkbox"
                />
                Remember me
              </label>
              <Link
                className="font-medium text-lime underline-offset-4 hover:underline"
                to="/forgot-password"
              >
                Forgot password?
              </Link>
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
              {isLoading ? 'Starting demo session…' : 'Log in'}
            </Button>
          </form>
        </Card>

        <p className="text-center text-sm text-muted">
          New to VeerIQ?{' '}
          <Link
            className="font-semibold text-lime underline-offset-4 hover:underline"
            to="/signup"
          >
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
