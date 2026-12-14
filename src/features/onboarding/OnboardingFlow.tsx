import { Activity, Dumbbell, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BrandLogo } from '../../components/layout/BrandLogo'
import { Button } from '../../components/ui/Button'

interface OnboardingSlide {
  title: string
  description: string
  eyebrow: string
  visualLabel: string
  icon: LucideIcon
}

const slides: OnboardingSlide[] = [
  {
    title: 'Know Your Fitness Level.',
    description:
      'Understand your physical performance with AI-powered fitness assessments.',
    eyebrow: 'START WITH A BASELINE',
    visualLabel: 'ASSESSMENT',
    icon: Activity,
  },
  {
    title: 'Train Smarter with AI.',
    description: 'Get personalized workout recommendations.',
    eyebrow: 'MAKE EVERY SESSION COUNT',
    visualLabel: 'YOUR TRAINING',
    icon: Dumbbell,
  },
  {
    title: 'Your Fitness. Your Progress.',
    description: 'Track your fitness improvements.',
    eyebrow: 'SEE HOW FAR YOU HAVE COME',
    visualLabel: 'YOUR PROGRESS',
    icon: TrendingUp,
  },
]

function OnboardingArtwork({ slide }: { slide: OnboardingSlide }) {
  const Icon = slide.icon

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[25rem]"
    >
      <div className="absolute inset-[8%] rounded-full border border-line/80" />
      <div className="absolute inset-[18%] rounded-full border border-dashed border-lime/20" />
      <div className="absolute inset-[27%] rounded-full bg-lime/5 blur-2xl" />

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative grid size-36 place-items-center rounded-[2rem] border border-lime/20 bg-surface shadow-card sm:size-44">
          <div className="absolute inset-3 rounded-[1.4rem] border border-white/5" />
          <Icon className="text-lime" size={54} strokeWidth={1.5} />
          <span className="absolute -right-2 -top-2 size-3 rounded-full border-2 border-ink-950 bg-cyan shadow-[0_0_20px_rgb(98_215_229_/_55%)]" />
        </div>
      </div>

      <div className="absolute left-[3%] top-[24%] rounded-full border border-line bg-surface/90 px-3 py-2 text-[10px] font-medium tracking-[0.18em] text-muted shadow-card sm:left-[7%]">
        {slide.visualLabel}
      </div>
      <div className="absolute bottom-[20%] right-[2%] rounded-full border border-lime/20 bg-surface/90 px-3 py-2 text-[10px] font-medium tracking-[0.18em] text-lime shadow-card sm:right-[6%]">
        VEERIQ
      </div>
    </div>
  )
}

export function OnboardingFlow() {
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()
  const activeSlide = slides[activeIndex]
  const isLastSlide = activeIndex === slides.length - 1

  function finishOnboarding() {
    navigate('/login', { replace: true })
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 top-1/4 size-[30rem] rounded-full bg-lime/5 blur-[110px]" />
        <div className="absolute -right-48 -top-44 size-[30rem] rounded-full bg-cyan/5 blur-[110px]" />
      </div>

      <header className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 sm:py-7 lg:px-12">
        <BrandLogo />
        <Button
          className="min-h-10 px-3 text-xs sm:text-sm"
          onClick={finishOnboarding}
          variant="ghost"
        >
          Skip
        </Button>
      </header>

      <main
        aria-live="polite"
        className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-5 pb-8 pt-2 sm:px-8 sm:pb-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-12"
      >
        <OnboardingArtwork slide={activeSlide} />

        <section className="mx-auto w-full max-w-xl lg:mx-0">
          <p className="mb-5 text-xs font-semibold tracking-[0.22em] text-cyan">
            {activeSlide.eyebrow}
          </p>
          <h1 className="max-w-lg text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-copy sm:text-5xl">
            {activeSlide.title}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {activeSlide.description}
          </p>
        </section>
      </main>

      <footer className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 pb-7 sm:px-8 sm:pb-9 lg:px-12">
        <nav aria-label="Onboarding progress" className="flex justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              aria-current={index === activeIndex ? 'step' : undefined}
              aria-label={`Go to step ${index + 1}: ${slide.title}`}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${
                index === activeIndex
                  ? 'w-8 bg-lime'
                  : 'w-2 bg-line hover:bg-muted'
              }`}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </nav>

        <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-4">
          <Button
            className="min-w-28"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((index) => Math.max(index - 1, 0))}
            variant="secondary"
          >
            Previous
          </Button>
          {isLastSlide ? (
            <Button className="min-w-36" onClick={finishOnboarding}>
              Get Started
            </Button>
          ) : (
            <Button
              className="min-w-28"
              onClick={() =>
                setActiveIndex((index) => Math.min(index + 1, slides.length - 1))
              }
            >
              Next
            </Button>
          )}
        </div>
      </footer>
    </div>
  )
}
