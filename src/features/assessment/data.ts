export const assessmentTests = [
  {
    id: 'vertical-jump',
    name: 'Vertical Jump Test',
    description:
      'A simple field test for lower-body explosive movement. Record your result manually.',
    duration: '5 min',
    durationMinutes: 5,
    equipment: 'Clear wall space and a tape measure',
    instructions: [
      'Warm up and stand on a clear, nonslip surface beside a marked wall.',
      'Reach up to mark your standing height, then jump and mark your highest touch.',
      'Measure the difference and record it yourself; no result is calculated here.',
    ],
  },
  {
    id: 'shuttle-run',
    name: 'Shuttle Run Test',
    description:
      'A short change-of-direction run between markers on a flat, clear surface.',
    duration: '8 min',
    durationMinutes: 8,
    equipment: 'Two markers and a flat 20 m lane',
    instructions: [
      'Set two visible markers 20 m apart with a clear path between them.',
      'Run between the markers at a controlled pace that feels appropriate for you.',
      'Stop when needed and record your own time or repetitions.',
    ],
  },
  {
    id: 'push-up',
    name: 'Push-up Test',
    description:
      'A bodyweight upper-body movement check using a range of motion you can control.',
    duration: '3 min',
    durationMinutes: 3,
    equipment: 'A clear floor surface',
    instructions: [
      'Set up in a stable plank position, or use a modified position if preferred.',
      'Lower and press up with controlled movement, keeping a comfortable range.',
      'Count only repetitions you complete comfortably; stop if form changes or pain starts.',
    ],
  },
  {
    id: 'sit-up',
    name: 'Sit-up Test',
    description:
      'A short core endurance check. Use controlled movement and stop if uncomfortable.',
    duration: '3 min',
    durationMinutes: 3,
    equipment: 'Exercise mat or other comfortable surface',
    instructions: [
      'Lie on a mat with knees bent and feet supported comfortably.',
      'Perform controlled repetitions without pulling on your neck.',
      'Count repetitions yourself and stop if you feel pain or dizziness.',
    ],
  },
  {
    id: 'endurance-run',
    name: 'Endurance Run Test',
    description:
      'A self-paced run or run/walk on a familiar, measured route.',
    duration: '15 min',
    durationMinutes: 15,
    equipment: 'A safe, measured route or treadmill',
    instructions: [
      'Choose a flat, familiar route or treadmill and begin with an easy warm-up.',
      'Run or walk at a sustainable pace for the time you choose.',
      'Record your own distance and duration; this prototype does not score the result.',
    ],
  },
  {
    id: 'height-weight',
    name: 'Height and Weight Measurement',
    description:
      'Capture basic measurements for your profile using appropriate equipment.',
    duration: '4 min',
    durationMinutes: 4,
    equipment: 'A flat floor, scale, and wall-mounted measuring tape',
    instructions: [
      'Use a level floor and a reliable scale; remove shoes for height measurement.',
      'Stand upright against a wall and note your height in centimetres.',
      'Record your weight in kilograms. Measurements stay with you in this demo.',
    ],
  },
] as const

export type AssessmentTestId = (typeof assessmentTests)[number]['id']

export interface AssessmentHistoryItem {
  id: string
  date: string
  name: string
  result: string
  sample: boolean
}

export const sampleAssessmentHistory: AssessmentHistoryItem[] = [
  {
    id: 'sample-complete-1',
    date: 'Dec 06, 2026',
    name: 'Complete assessment',
    result: '78 / 100',
    sample: true,
  },
  {
    id: 'sample-jump-1',
    date: 'Nov 29, 2026',
    name: 'Vertical Jump Test',
    result: '42 cm',
    sample: true,
  },
  {
    id: 'sample-pushup-1',
    date: 'Nov 22, 2026',
    name: 'Push-up Test',
    result: '24 reps',
    sample: true,
  },
]

export const safetyGuidelines = [
  'Use a clear, stable surface and suitable footwear for movement tests.',
  'Warm up first, work at a comfortable pace, and take breaks as needed.',
  'Stop immediately if you feel pain, dizziness, or unusual shortness of breath.',
  'Skip a test if you feel unwell or have a concern about exercising safely.',
]
