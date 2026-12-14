import type { AssessmentTestId } from './data'

export interface DemoAssessmentResult {
  testId: AssessmentTestId
  name: string
  chartLabel: string
  result: string
  score: number | null
  note: string
}

export const demoAssessmentSummary = {
  score: 78,
  fitnessLevel: 'Strong foundation',
  previousScore: 73,
  lastAssessmentDate: 'Dec 06, 2026',
  previousAssessmentDate: 'Nov 29, 2026',
} as const

export const demoTestResults: DemoAssessmentResult[] = [
  {
    testId: 'vertical-jump',
    name: 'Vertical Jump Test',
    chartLabel: 'Jump',
    result: '42 cm',
    score: 78,
    note: 'Explosive lower-body movement',
  },
  {
    testId: 'shuttle-run',
    name: 'Shuttle Run Test',
    chartLabel: 'Shuttle',
    result: '10.8 sec',
    score: 72,
    note: 'Change-of-direction sample index',
  },
  {
    testId: 'push-up',
    name: 'Push-up Test',
    chartLabel: 'Push-ups',
    result: '24 reps',
    score: 86,
    note: 'Upper-body endurance sample index',
  },
  {
    testId: 'sit-up',
    name: 'Sit-up Test',
    chartLabel: 'Sit-ups',
    result: '32 reps',
    score: 79,
    note: 'Core endurance sample index',
  },
  {
    testId: 'endurance-run',
    name: 'Endurance Run Test',
    chartLabel: 'Endurance',
    result: '2.4 km',
    score: 68,
    note: 'Aerobic capacity sample index',
  },
  {
    testId: 'height-weight',
    name: 'Height & Weight',
    chartLabel: 'Measurements',
    result: '175 cm · 72 kg',
    score: null,
    note: 'Demo measurements · not a scored test',
  },
]

export const demoPerformanceBreakdown = [
  { area: 'Strength', score: 86 },
  { area: 'Power', score: 78 },
  { area: 'Endurance', score: 68 },
  { area: 'Agility', score: 72 },
  { area: 'Core', score: 79 },
] as const

export const demoStrengths = [
  { label: 'Upper-body endurance', score: 86 },
  { label: 'Core endurance', score: 79 },
] as const

export const demoImprovementAreas = [
  { label: 'Aerobic capacity', score: 68 },
  { label: 'Change-of-direction', score: 72 },
] as const

export function createDemoAssessmentReport() {
  const scoredResults = demoTestResults
    .filter((result) => result.score !== null)
    .map(
      (result) =>
        `- ${result.name}: ${result.result} · demo index ${result.score}/100`,
    )
  const measurement = demoTestResults.find(
    (result) => result.testId === 'height-weight',
  )
  if (!measurement) {
    throw new Error('Demo assessment data is missing height and weight.')
  }

  return [
    'VEERIQ ASSESSMENT RESULTS — DEMO DATA',
    `Assessment date: ${demoAssessmentSummary.lastAssessmentDate}`,
    `Overall fitness score: ${demoAssessmentSummary.score}/100`,
    `Fitness level: ${demoAssessmentSummary.fitnessLevel}`,
    `Previous demo score: ${demoAssessmentSummary.previousScore}/100`,
    '',
    'INDIVIDUAL TEST RESULTS',
    ...scoredResults,
    `- ${measurement.name}: ${measurement.result} · not scored`,
    '',
    'PERFORMANCE BREAKDOWN — DEMO INDEX',
    ...demoPerformanceBreakdown.map(
      (item) => `- ${item.area}: ${item.score}/100`,
    ),
    '',
    'SAMPLE STRENGTHS',
    ...demoStrengths.map((item) => `- ${item.label}: ${item.score}/100`),
    '',
    'SAMPLE IMPROVEMENT AREAS',
    ...demoImprovementAreas.map(
      (item) => `- ${item.label}: ${item.score}/100`,
    ),
    '',
    'AI recommendation: not connected; no recommendation was generated.',
    'All values are illustrative sample data, not personalized or AI-generated.',
    'No real assessment measurements are included in this report.',
  ].join('\n')
}
