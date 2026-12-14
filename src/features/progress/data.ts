export type ProgressRange = 'weekly' | 'monthly'

export interface ProgressPoint {
  period: string
  value: number
}

export interface ProgressMetric {
  id: string
  title: string
  unit: string
  color: string
  weekly: ProgressPoint[]
  monthly: ProgressPoint[]
}

export interface BodyMeasurement {
  date: string
  heightCm: number
  weightKg: number
  waistCm: number
}

export const demoFitnessScoreHistory: Record<
  ProgressRange,
  { period: string; score: number }[]
> = {
  weekly: [
    { period: 'Nov 02', score: 68 },
    { period: 'Nov 09', score: 69 },
    { period: 'Nov 16', score: 70 },
    { period: 'Nov 23', score: 71 },
    { period: 'Nov 30', score: 73 },
    { period: 'Dec 06', score: 78 },
  ],
  monthly: [
    { period: 'Jul', score: 60 },
    { period: 'Aug', score: 64 },
    { period: 'Sep', score: 67 },
    { period: 'Oct', score: 70 },
    { period: 'Nov', score: 73 },
    { period: 'Dec', score: 78 },
  ],
}

export const demoProgressMetrics: ProgressMetric[] = [
  {
    id: 'weight',
    title: 'Weight progress',
    unit: 'kg',
    color: '#62d7e5',
    weekly: [
      { period: 'Nov 02', value: 74.0 },
      { period: 'Nov 09', value: 73.6 },
      { period: 'Nov 16', value: 73.2 },
      { period: 'Nov 23', value: 72.8 },
      { period: 'Nov 30', value: 72.4 },
      { period: 'Dec 06', value: 72.0 },
    ],
    monthly: [
      { period: 'Jul', value: 77.0 },
      { period: 'Aug', value: 76.0 },
      { period: 'Sep', value: 75.0 },
      { period: 'Oct', value: 74.0 },
      { period: 'Nov', value: 73.0 },
      { period: 'Dec', value: 72.0 },
    ],
  },
  {
    id: 'vertical-jump',
    title: 'Vertical jump',
    unit: 'cm',
    color: '#c4f34b',
    weekly: [
      { period: 'Nov 02', value: 34 },
      { period: 'Nov 09', value: 35 },
      { period: 'Nov 16', value: 37 },
      { period: 'Nov 23', value: 38 },
      { period: 'Nov 30', value: 40 },
      { period: 'Dec 06', value: 42 },
    ],
    monthly: [
      { period: 'Jul', value: 34 },
      { period: 'Aug', value: 35 },
      { period: 'Sep', value: 37 },
      { period: 'Oct', value: 38 },
      { period: 'Nov', value: 40 },
      { period: 'Dec', value: 42 },
    ],
  },
  {
    id: 'push-ups',
    title: 'Push-ups',
    unit: 'reps',
    color: '#a78bfa',
    weekly: [
      { period: 'Nov 02', value: 16 },
      { period: 'Nov 09', value: 18 },
      { period: 'Nov 16', value: 19 },
      { period: 'Nov 23', value: 21 },
      { period: 'Nov 30', value: 23 },
      { period: 'Dec 06', value: 24 },
    ],
    monthly: [
      { period: 'Jul', value: 16 },
      { period: 'Aug', value: 18 },
      { period: 'Sep', value: 19 },
      { period: 'Oct', value: 21 },
      { period: 'Nov', value: 23 },
      { period: 'Dec', value: 24 },
    ],
  },
  {
    id: 'sit-ups',
    title: 'Sit-ups',
    unit: 'reps',
    color: '#fb923c',
    weekly: [
      { period: 'Nov 02', value: 20 },
      { period: 'Nov 09', value: 22 },
      { period: 'Nov 16', value: 25 },
      { period: 'Nov 23', value: 27 },
      { period: 'Nov 30', value: 30 },
      { period: 'Dec 06', value: 32 },
    ],
    monthly: [
      { period: 'Jul', value: 20 },
      { period: 'Aug', value: 22 },
      { period: 'Sep', value: 25 },
      { period: 'Oct', value: 27 },
      { period: 'Nov', value: 30 },
      { period: 'Dec', value: 32 },
    ],
  },
  {
    id: 'endurance',
    title: 'Endurance distance',
    unit: 'km',
    color: '#38bdf8',
    weekly: [
      { period: 'Nov 02', value: 1.5 },
      { period: 'Nov 09', value: 1.7 },
      { period: 'Nov 16', value: 1.9 },
      { period: 'Nov 23', value: 2.0 },
      { period: 'Nov 30', value: 2.2 },
      { period: 'Dec 06', value: 2.4 },
    ],
    monthly: [
      { period: 'Jul', value: 1.5 },
      { period: 'Aug', value: 1.7 },
      { period: 'Sep', value: 1.9 },
      { period: 'Oct', value: 2.0 },
      { period: 'Nov', value: 2.2 },
      { period: 'Dec', value: 2.4 },
    ],
  },
]

export const demoBodyMeasurements: Record<
  ProgressRange,
  BodyMeasurement[]
> = {
  weekly: [
    { date: 'Nov 02', heightCm: 175, weightKg: 74.0, waistCm: 87.0 },
    { date: 'Nov 09', heightCm: 175, weightKg: 73.6, waistCm: 86.4 },
    { date: 'Nov 16', heightCm: 175, weightKg: 73.2, waistCm: 86.1 },
    { date: 'Nov 23', heightCm: 175, weightKg: 72.8, waistCm: 85.8 },
    { date: 'Nov 30', heightCm: 175, weightKg: 72.4, waistCm: 85.4 },
    { date: 'Dec 06', heightCm: 175, weightKg: 72.0, waistCm: 85.0 },
  ],
  monthly: [
    { date: 'Jul 06', heightCm: 175, weightKg: 77.0, waistCm: 88.0 },
    { date: 'Aug 06', heightCm: 175, weightKg: 76.0, waistCm: 87.6 },
    { date: 'Sep 06', heightCm: 175, weightKg: 75.0, waistCm: 87.0 },
    { date: 'Oct 06', heightCm: 175, weightKg: 74.0, waistCm: 86.4 },
    { date: 'Nov 06', heightCm: 175, weightKg: 73.0, waistCm: 85.8 },
    { date: 'Dec 06', heightCm: 175, weightKg: 72.0, waistCm: 85.0 },
  ],
}

export const demoWorkoutStatistics: Record<
  ProgressRange,
  { label: string; value: string; note: string }[]
> = {
  weekly: [
    { label: 'Sessions completed', value: '26', note: 'six-week sample' },
    { label: 'Training time', value: '16h 25m', note: 'estimated total' },
    { label: 'Average frequency', value: '4.3 / wk', note: 'sample average' },
    { label: 'Current streak', value: '5 weeks', note: 'demo streak' },
  ],
  monthly: [
    { label: 'Sessions completed', value: '102', note: 'six-month sample' },
    { label: 'Training time', value: '64h 10m', note: 'estimated total' },
    { label: 'Average frequency', value: '3.9 / wk', note: 'sample average' },
    { label: 'Current streak', value: '5 weeks', note: 'demo streak' },
  ],
}

export const demoPersonalRecords = [
  { label: 'Vertical jump', value: '42 cm', date: 'Dec 06, 2026' },
  { label: 'Push-ups', value: '24 reps', date: 'Dec 06, 2026' },
  { label: 'Sit-ups', value: '32 reps', date: 'Dec 06, 2026' },
  { label: 'Endurance distance', value: '2.4 km', date: 'Dec 06, 2026' },
] as const

export const demoAchievements = [
  {
    title: 'Consistency builder',
    description: 'Recorded activity across five sample weeks.',
    badge: '5-week streak',
  },
  {
    title: 'Jump milestone',
    description: 'Reached the sample vertical-jump personal record.',
    badge: '42 cm',
  },
  {
    title: 'Strength habit',
    description: 'Completed the sample push-up benchmark.',
    badge: '24 reps',
  },
] as const
