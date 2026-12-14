# VeerIQ

VeerIQ is an AI-powered fitness assessment and training guidance platform. This
repository contains the frontend foundation, onboarding, profile setup,
prototype authentication, and a sample-data dashboard. There is no backend or
working AI functionality.

## Development

- `npm install` installs dependencies.
- `npm run dev` starts the Vite development server.
- `npm run build` runs the TypeScript build and creates a production bundle.
- `npm run lint` runs Oxlint.

## Frontend structure

```text
src/
  app/                 Application entry and route definitions
  components/
    layout/            Shared application shell
    ui/                Reusable buttons, cards, and badges
  features/
    assessment/        Test selection, camera preview, safety, and simulated sessions
    auth/              Login, signup, demo verification, and password recovery
    assistant/         Chat interface and isolated predefined mock-reply service
    dashboard/         Main dashboard, analytics, and navigation placeholders
    foundation/        Current foundation preview
    nutrition/         Estimated meal planner, macro dashboard, and hydration state
    onboarding/        Splash screen and onboarding flow
    profile/           Five-step setup, athlete performance profile, and in-memory state
    progress/          Demo fitness history, measurement trends, and achievements
    settings/          Account preferences, membership preview, and mock logout
    workout/           Sample workout planner, exercise library, and session state
  services/
    auth/              Mock authentication and browser session storage
    api/               Reserved for future API integration
    preferences/       Locally saved appearance preference
  types/               Shared application types
  index.css            Global theme and base styles
  main.tsx             React bootstrap
```

The app uses React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React,
and Recharts.

## Prototype authentication

- `/login`, `/signup`, `/verify-otp`, and `/forgot-password` are client-side
  prototype routes.
- Login accepts any valid email and password of at least 8 characters. The
  password is never persisted.
- Remembered demo sessions use `localStorage`; other demo sessions use
  `sessionStorage`.
- Signup stores only temporary profile details in `sessionStorage`. OTP
  verification accepts any six digits; no code is sent and no real account is
  created.
- Password recovery does not send an email or change a password.

Successful demo login or signup continues to `/profile/setup`. The five-step
profile form stores its result in React application state only; profile details
are not written to browser storage or uploaded. Profile image previews use a
local object URL and stay in memory.

The `/profile` route presents the athlete profile, profile details, performance
score, sample assessment history and records, workout history, and achievement
badges. It uses saved profile details when available and an explicitly labeled
demo profile otherwise. Workout history reflects session completions when
present and sample entries otherwise. The performance report downloads as a
local text file; assessment scores, records, and badges are illustrative demo
data.

The `/assistant` route provides a conversational interface with suggested
prompts, a typing indicator, and in-session conversation history. Replies are
predefined mock examples selected from the message text; no AI model or backend
is connected. Chat history is held in page memory and clears when leaving the
route or reloading.

The `/settings` route provides profile links, local notification preference
controls, privacy and camera-permission information, dark/light themes, help,
membership comparison, and mock logout. Pro pricing and features are
placeholders; no payment processing or plan changes are connected. Theme choice
is saved locally in the browser, while notification controls are session-only.

The `/assessment` route provides six self-guided test cards, preparation and
safety instructions, individual or complete-session progress, and illustrative
history. Completing a test is a manual prototype action; no test timing or AI
score calculation is implemented. `/assessment/results` is a separate
analytics view populated entirely with clearly labeled demo data. Its charts,
strengths, improvement areas, comparison, and recommendation preview are not
personalized or generated from completed tests.

The `/assessment/camera/:testId` route requests browser camera access only after
the user selects **Enable camera**. It supports a local video preview and
recording when the browser provides `MediaRecorder`; clips are not uploaded and
camera tracks are stopped when the user leaves the screen. The pose skeleton,
rep counter, and movement feedback are placeholders, not actual tracking or
analysis.

The `/workout-plan` route provides a sample weekly schedule, exercise library
and details, set/rep tracking, pause/resume, rest timers, and a completion
summary. Completed workouts are held in application state for the current app
session and clear on reload. Plans are illustrative and are not generated from
profile or assessment data.

The `/nutrition` route shows estimated sample calories and macros, a meal
planner, food details, and hydration tracking. Logged meals and water additions
are held in application state for the current app session and clear on reload.
Nutrition targets and general ideas are illustrative only, not personalized or
medical advice.

The `/progress` route presents fitness score history, body measurement history,
weight and fitness-test trends, workout statistics, personal records, and
achievements. Weekly and monthly filters update the responsive Recharts views,
measurement history, and workout statistics. All progress information is
illustrative demo data and is not connected to assessments, accounts, or
activity sensors.

Dashboard metrics, charts, and assessment history entries are illustrative
sample data. The charts support metric/range selection and hover tooltips, but
are not connected to assessments or activity sensors.
