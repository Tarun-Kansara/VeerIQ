import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BrandLogo } from '../../components/layout/BrandLogo'

const SPLASH_DURATION_MS = 2200

export function SplashScreen() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/onboarding', { replace: true })
    }, SPLASH_DURATION_MS)

    return () => window.clearTimeout(timer)
  }, [navigate])

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/5 blur-[100px]" />
        <div className="absolute left-1/2 top-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/70" />
        <div className="splash-orbit absolute left-1/2 top-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-transparent border-t-lime/60" />
      </div>

      <div className="relative flex flex-col items-center text-center">
        <div className="splash-mark">
          <BrandLogo size="large" />
        </div>
        <p className="mt-6 text-sm font-medium tracking-[0.24em] text-muted sm:text-base">
          Measure. Improve. Perform.
        </p>

        <div
          aria-label="Loading VeerIQ"
          className="mt-16 flex items-center gap-3 text-xs tracking-[0.16em] text-muted"
          role="status"
        >
          <span aria-hidden="true" className="splash-loader" />
          PREPARING YOUR PERFORMANCE SPACE
        </div>
      </div>
    </main>
  )
}
