import {
  Bell,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  ExternalLink,
  Info,
  LogOut,
  Moon,
  ShieldCheck,
  Sun,
  UserRound,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardShell } from '../dashboard/components/DashboardShell'
import { clearDemoSession, readDemoSession } from '../../services/auth/mockAuth'
import { useUserProfile } from '../profile/useUserProfile'
import {
  applyThemePreference,
  readThemePreference,
} from '../../services/preferences/themePreference'

interface NotificationPreferences {
  workoutReminders: boolean
  assessmentUpdates: boolean
  progressMilestones: boolean
}

const initialNotificationPreferences: NotificationPreferences = {
  workoutReminders: true,
  assessmentUpdates: true,
  progressMilestones: false,
}

const notificationOptions: {
  key: keyof NotificationPreferences
  label: string
  description: string
}[] = [
  {
    key: 'workoutReminders',
    label: 'Workout reminders',
    description: 'A preview preference for planned training sessions.',
  },
  {
    key: 'assessmentUpdates',
    label: 'Assessment updates',
    description: 'A preview preference for assessment activity.',
  },
  {
    key: 'progressMilestones',
    label: 'Progress milestones',
    description: 'A preview preference for progress and records.',
  },
]

const membershipFeatures = [
  {
    name: 'Fitness profile',
    free: 'Basic profile',
    pro: 'Advanced profile insights',
  },
  {
    name: 'Fitness assessments',
    free: 'Limited assessments',
    pro: 'Advanced analytics',
  },
  {
    name: 'Workout recommendations',
    free: 'Basic recommendations',
    pro: 'Personalized workout plans',
  },
  {
    name: 'Performance reports',
    free: 'Summary view',
    pro: 'Detailed performance reports',
  },
  {
    name: 'AI Fitness Assistant',
    free: 'Not included',
    pro: 'Pro feature preview',
  },
  {
    name: 'Progress tracking',
    free: 'Basic progress',
    pro: 'Advanced progress tracking',
  },
] as const

function PreferenceSwitch({
  checked,
  description,
  label,
  onChange,
}: {
  checked: boolean
  description: string
  label: string
  onChange: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-copy">{label}</p>
        <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
      </div>
      <button
        aria-checked={checked}
        aria-label={label}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
          checked
            ? 'border-lime bg-lime'
            : 'border-line bg-ink-950/60'
        }`}
        onClick={onChange}
        role="switch"
        type="button"
      >
        <span
          className={`inline-block size-4 rounded-full bg-copy transition-transform ${
            checked ? 'translate-x-5 bg-ink-950' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}

function PersonalInformation() {
  const { profile } = useUserProfile()
  const [demoSession] = useState(() => readDemoSession())
  const name = profile?.fullName ?? demoSession?.user.fullName ?? 'Demo Athlete'
  const email = demoSession?.user.email ?? 'No demo email saved'

  return (
    <Card as="section" aria-label="Personal information">
      <div className="flex items-center gap-2">
        <UserRound aria-hidden="true" className="text-cyan" size={18} />
        <h2 className="text-lg font-semibold text-copy">Personal information</h2>
      </div>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted">Full name</dt>
          <dd className="mt-1 text-sm font-medium text-copy">{name}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Email</dt>
          <dd className="mt-1 break-all text-sm font-medium text-copy">
            {email}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Fitness category</dt>
          <dd className="mt-1 text-sm font-medium text-copy">
            {profile?.fitnessCategory ?? 'Not set'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Account type</dt>
          <dd className="mt-1 text-sm font-medium text-copy">Demo account</dd>
        </div>
      </dl>
      <Link
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition hover:text-copy"
        to="/profile/setup"
      >
        Edit profile <ExternalLink aria-hidden="true" size={14} />
      </Link>
    </Card>
  )
}

function NotificationSettings() {
  const [preferences, setPreferences] = useState(initialNotificationPreferences)

  function togglePreference(key: keyof NotificationPreferences) {
    setPreferences((current) => ({ ...current, [key]: !current[key] }))
  }

  return (
    <Card as="section" aria-label="Notification preferences">
      <div className="flex items-center gap-2">
        <Bell aria-hidden="true" className="text-cyan" size={18} />
        <h2 className="text-lg font-semibold text-copy">
          Notification preferences
        </h2>
      </div>
      <div className="mt-3 divide-y divide-line">
        {notificationOptions.map((option) => (
          <PreferenceSwitch
            checked={preferences[option.key]}
            description={option.description}
            key={option.key}
            label={option.label}
            onChange={() => togglePreference(option.key)}
          />
        ))}
      </div>
      <p className="mt-3 text-[11px] leading-5 text-muted">
        These controls are a local prototype preview. Notifications are not
        sent, and preferences reset when the app reloads.
      </p>
    </Card>
  )
}

function PrivacySettings() {
  return (
    <Card as="section" aria-label="Privacy settings">
      <div className="flex items-center gap-2">
        <ShieldCheck aria-hidden="true" className="text-lime" size={18} />
        <h2 className="text-lg font-semibold text-copy">Privacy settings</h2>
      </div>
      <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
        <li className="flex items-start gap-2.5">
          <CheckCircle2
            aria-hidden="true"
            className="mt-1 shrink-0 text-lime"
            size={15}
          />
          Profile information is held in application memory and is not uploaded.
        </li>
        <li className="flex items-start gap-2.5">
          <CheckCircle2
            aria-hidden="true"
            className="mt-1 shrink-0 text-lime"
            size={15}
          />
          The demo coach uses predefined replies; no AI service receives your
          messages.
        </li>
        <li className="flex items-start gap-2.5">
          <CheckCircle2
            aria-hidden="true"
            className="mt-1 shrink-0 text-lime"
            size={15}
          />
          No analytics or third-party tracking service is connected.
        </li>
      </ul>
    </Card>
  )
}

function CameraPermissions() {
  return (
    <Card as="section" aria-label="Camera permissions">
      <div className="flex items-center gap-2">
        <Camera aria-hidden="true" className="text-cyan" size={18} />
        <h2 className="text-lg font-semibold text-copy">Camera permissions</h2>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">
        VeerIQ requests camera access only after you choose to enable it for a
        camera assessment. Permission is controlled by your browser and can be
        changed in its site settings.
      </p>
      <Link
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition hover:text-copy"
        to="/assessment"
      >
        Open assessment tests <ExternalLink aria-hidden="true" size={14} />
      </Link>
    </Card>
  )
}

function ThemePreferences() {
  const [theme, setTheme] = useState(readThemePreference)

  useEffect(() => {
    applyThemePreference(theme)
  }, [theme])

  return (
    <Card as="section" aria-label="Theme preferences">
      <div className="flex items-center gap-2">
        <Moon aria-hidden="true" className="text-cyan" size={18} />
        <h2 className="text-lg font-semibold text-copy">Theme preferences</h2>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">
        Choose the appearance for this browser.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {([
          { value: 'dark', label: 'Dark', icon: Moon },
          { value: 'light', label: 'Light', icon: Sun },
        ] as const).map(({ icon: Icon, label, value }) => (
          <button
            aria-pressed={theme === value}
            className={`flex min-h-12 items-center justify-between gap-2 rounded-xl border px-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
              theme === value
                ? 'border-lime/50 bg-lime/10 text-copy'
                : 'border-line bg-ink-950/40 text-muted hover:text-copy'
            }`}
            key={value}
            onClick={() => setTheme(value)}
            type="button"
          >
            <span className="flex items-center gap-2">
              <Icon aria-hidden="true" size={16} />
              {label}
            </span>
            {theme === value ? (
              <Check aria-hidden="true" className="text-lime" size={15} />
            ) : null}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-muted">
        Theme preference is saved locally in this browser.
      </p>
    </Card>
  )
}

function MembershipSection() {
  const [showUpgradePreview, setShowUpgradePreview] = useState(false)

  return (
    <section aria-label="Membership comparison" id="membership">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-muted">
            MEMBERSHIP
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">
            Choose your training tier
          </h2>
        </div>
        <Badge tone="lime">CURRENT PLAN · FREE</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card as="article" className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-muted">
                STARTER
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-copy">Free</h3>
            </div>
            <Badge tone="cyan">CURRENT PLAN</Badge>
          </div>
          <p className="mt-4 text-3xl font-semibold text-copy">
            $0<span className="ml-1 text-sm font-medium text-muted">/ month</span>
          </p>
          <ul className="mt-5 space-y-3">
            {[
              'Basic fitness profile',
              'Limited fitness assessments',
              'Basic workout recommendations',
            ].map((feature) => (
              <li
                className="flex items-start gap-2 text-sm text-muted"
                key={feature}
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-lime"
                  size={16}
                />
                {feature}
              </li>
            ))}
          </ul>
        </Card>

        <Card
          as="article"
          className="border-lime/30 bg-gradient-to-br from-lime/5 via-surface to-cyan/5"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-lime">
                PERFORMANCE
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-copy">Pro</h3>
            </div>
            <Badge tone="lime">PREVIEW</Badge>
          </div>
          <p className="mt-4 text-3xl font-semibold text-copy">
            $9.99
            <span className="ml-1 text-sm font-medium text-muted">
              / month · placeholder
            </span>
          </p>
          <ul className="mt-5 space-y-3">
            {[
              'Advanced fitness analytics',
              'Personalized workout plans',
              'Detailed performance reports',
              'AI Fitness Assistant',
              'Advanced progress tracking',
            ].map((feature) => (
              <li
                className="flex items-start gap-2 text-sm text-muted"
                key={feature}
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-lime"
                  size={16}
                />
                {feature}
              </li>
            ))}
          </ul>
          <Button
            className="mt-6 w-full"
            onClick={() => setShowUpgradePreview(true)}
          >
            <CreditCard aria-hidden="true" className="mr-2" size={16} />
            Upgrade to Pro
          </Button>
          {showUpgradePreview ? (
            <p className="mt-3 rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-xs leading-5 text-cyan" role="status">
              Pro upgrade preview only. Payments are not connected, and your
              plan remains Free.
            </p>
          ) : null}
        </Card>
      </div>

      <Card as="div" className="mt-4 overflow-hidden p-0">
        <div className="border-b border-line px-5 py-4">
          <h3 className="font-semibold text-copy">Feature comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs text-muted">
                <th className="px-5 py-3 font-medium">Feature</th>
                <th className="px-5 py-3 font-medium">Free</th>
                <th className="px-5 py-3 font-medium">Pro preview</th>
              </tr>
            </thead>
            <tbody>
              {membershipFeatures.map((feature) => (
                <tr
                  className="border-b border-line/70 last:border-0"
                  key={feature.name}
                >
                  <th className="px-5 py-3 font-medium text-copy" scope="row">
                    {feature.name}
                  </th>
                  <td className="px-5 py-3 text-muted">{feature.free}</td>
                  <td className="px-5 py-3 text-copy">{feature.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <p className="mt-3 text-xs leading-5 text-muted">
        Pro features and pricing are placeholders for comparison only. No
        membership is sold or changed here; no payment processing is connected.
      </p>
    </section>
  )
}

function HelpAndAbout() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card as="section" aria-label="Help and support">
        <div className="flex items-center gap-2">
          <Info aria-hidden="true" className="text-cyan" size={18} />
          <h2 className="text-lg font-semibold text-copy">Help and support</h2>
        </div>
        <div className="mt-4 divide-y divide-line">
          <details className="group py-3 first:pt-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-copy">
              How do I update my profile?
              <ChevronDown
                aria-hidden="true"
                className="shrink-0 text-muted transition group-open:rotate-180"
                size={16}
              />
            </summary>
            <p className="mt-2 text-xs leading-5 text-muted">
              Use the Edit Profile link to open the existing profile setup
              steps.
            </p>
          </details>
          <details className="group py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-copy">
              Is the AI Coach connected?
              <ChevronDown
                aria-hidden="true"
                className="shrink-0 text-muted transition group-open:rotate-180"
                size={16}
              />
            </summary>
            <p className="mt-2 text-xs leading-5 text-muted">
              No. The Assistant uses predefined mock replies and does not
              connect to an AI model.
            </p>
          </details>
        </div>
        <p className="mt-2 text-xs leading-5 text-muted">
          A customer support channel is not configured in this prototype.
        </p>
        <Link
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition hover:text-copy"
          to="/assistant"
        >
          Open demo coach <ExternalLink aria-hidden="true" size={14} />
        </Link>
      </Card>

      <Card as="section" aria-label="About VeerIQ">
        <div className="flex items-center gap-2">
          <Info aria-hidden="true" className="text-lime" size={18} />
          <h2 className="text-lg font-semibold text-copy">About VeerIQ</h2>
        </div>
        <p className="mt-4 text-xl font-semibold tracking-wide text-copy">
          Measure. Improve. Perform.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted">
          VeerIQ is a fitness assessment and training guidance prototype for
          athletes and everyday fitness users.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge tone="neutral">Frontend prototype</Badge>
          <Badge tone="neutral">No backend connected</Badge>
        </div>
      </Card>
    </div>
  )
}

export function SettingsPage() {
  function handleLogout() {
    clearDemoSession()
    window.location.assign('/login')
  }

  return (
    <DashboardShell>
      <div className="space-y-8 sm:space-y-10">
        <section>
          <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-cyan">
            ACCOUNT
          </p>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-copy sm:text-4xl">
            Settings & membership
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Manage your profile, prototype preferences, privacy information,
            and membership options.
          </p>
        </section>

        <section
          aria-label="Account and application settings"
          className="grid gap-4 lg:grid-cols-2"
        >
          <PersonalInformation />
          <NotificationSettings />
          <PrivacySettings />
          <CameraPermissions />
          <ThemePreferences />
          <HelpAndAbout />
        </section>

        <MembershipSection />

        <Card
          as="section"
          aria-label="Log out"
          className="flex flex-wrap items-center justify-between gap-4 border-red-400/20"
        >
          <div>
            <h2 className="font-semibold text-copy">Log out</h2>
            <p className="mt-1 text-xs leading-5 text-muted">
              Clear the mock authentication session and return to the login
              screen.
            </p>
          </div>
          <Button
            className="border-red-400/30 text-red-300 hover:bg-red-400/10"
            onClick={handleLogout}
            variant="secondary"
          >
            <LogOut aria-hidden="true" className="mr-2" size={16} />
            Log out
          </Button>
        </Card>
      </div>
    </DashboardShell>
  )
}
