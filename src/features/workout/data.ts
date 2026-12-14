export type ExerciseTrackingUnit = 'reps' | 'seconds'

export interface WorkoutExercise {
  id: string
  name: string
  category: string
  description: string
  targetMuscles: string[]
  sets: number
  targetReps: number
  trackingUnit: ExerciseTrackingUnit
  trackingValueLabel: string
  repetitionLabel: string
  inputLabel: string
  restSeconds: number
  equipment: string
  instructions: string[]
  commonMistakes: string[]
}

export const exerciseLibrary: WorkoutExercise[] = [
  {
    id: 'bodyweight-squat',
    name: 'Bodyweight Squat',
    category: 'Strength',
    description:
      'A controlled squat pattern that builds lower-body strength without equipment.',
    targetMuscles: ['Quadriceps', 'Glutes', 'Core'],
    sets: 3,
    targetReps: 12,
    trackingUnit: 'reps',
    trackingValueLabel: 'reps per set',
    repetitionLabel: '12 reps',
    inputLabel: 'Reps completed',
    restSeconds: 45,
    equipment: 'None',
    instructions: [
      'Stand with feet about shoulder-width apart and brace your midsection.',
      'Send your hips back and bend your knees, lowering only as far as comfortable.',
      'Press through your whole foot to return to standing with control.',
    ],
    commonMistakes: [
      'Letting the knees collapse inward.',
      'Rushing the descent or bouncing at the bottom.',
      'Lifting the heels or forcing a depth that feels uncomfortable.',
    ],
  },
  {
    id: 'push-up',
    name: 'Push-up',
    category: 'Strength',
    description:
      'A scalable upper-body press. Use a wall, bench, or knees if that helps maintain control.',
    targetMuscles: ['Chest', 'Shoulders', 'Triceps', 'Core'],
    sets: 3,
    targetReps: 10,
    trackingUnit: 'reps',
    trackingValueLabel: 'reps per set',
    repetitionLabel: '10 reps',
    inputLabel: 'Reps completed',
    restSeconds: 45,
    equipment: 'Floor or stable elevated surface',
    instructions: [
      'Set your hands just wider than shoulder-width and brace your body.',
      'Lower your chest with elbows angled slightly back, using a comfortable range.',
      'Press away from the floor while keeping your body aligned.',
    ],
    commonMistakes: [
      'Allowing the lower back to sag.',
      'Flaring elbows straight out to the sides.',
      'Forcing full floor push-ups when an incline variation is more suitable.',
    ],
  },
  {
    id: 'reverse-lunge',
    name: 'Reverse Lunge',
    category: 'Strength',
    description:
      'A single-leg strength movement with a backward step to support balance and control.',
    targetMuscles: ['Glutes', 'Quadriceps', 'Hamstrings'],
    sets: 3,
    targetReps: 10,
    trackingUnit: 'reps',
    trackingValueLabel: 'reps per side',
    repetitionLabel: '10 reps per side',
    inputLabel: 'Reps per side completed',
    restSeconds: 45,
    equipment: 'None',
    instructions: [
      'Stand tall with feet hip-width apart and keep your gaze steady.',
      'Step one foot back and lower both knees only as far as comfortable.',
      'Press through the front foot to return, then alternate sides.',
    ],
    commonMistakes: [
      'Taking a step so narrow that balance is difficult.',
      'Letting the front knee collapse inward.',
      'Dropping quickly instead of controlling the lowering phase.',
    ],
  },
  {
    id: 'glute-bridge',
    name: 'Glute Bridge',
    category: 'Strength',
    description:
      'A floor-based hip extension exercise focused on glute engagement and trunk control.',
    targetMuscles: ['Glutes', 'Hamstrings', 'Core'],
    sets: 3,
    targetReps: 15,
    trackingUnit: 'reps',
    trackingValueLabel: 'reps per set',
    repetitionLabel: '15 reps',
    inputLabel: 'Reps completed',
    restSeconds: 30,
    equipment: 'Exercise mat or comfortable floor',
    instructions: [
      'Lie on your back with knees bent and feet flat about hip-width apart.',
      'Brace gently and press through your feet to lift your hips.',
      'Pause briefly at a comfortable height, then lower with control.',
    ],
    commonMistakes: [
      'Overarching the lower back at the top.',
      'Pushing through the toes instead of the whole foot.',
      'Rushing through the lowering phase.',
    ],
  },
  {
    id: 'plank-hold',
    name: 'Forearm Plank Hold',
    category: 'Core',
    description:
      'A static trunk stability hold. Shorten the hold or use an elevated surface as needed.',
    targetMuscles: ['Core', 'Shoulders', 'Glutes'],
    sets: 3,
    targetReps: 30,
    trackingUnit: 'seconds',
    trackingValueLabel: 'seconds per set',
    repetitionLabel: '30-second hold',
    inputLabel: 'Seconds held',
    restSeconds: 30,
    equipment: 'Exercise mat or comfortable floor',
    instructions: [
      'Place your forearms on the floor with elbows under your shoulders.',
      'Step back or lower your knees and keep your head, hips, and torso aligned.',
      'Breathe steadily and stop the hold if your position becomes uncomfortable.',
    ],
    commonMistakes: [
      'Holding your breath.',
      'Letting the hips sag or rise too high.',
      'Continuing after you can no longer maintain a comfortable position.',
    ],
  },
  {
    id: 'jumping-jack',
    name: 'Jumping Jack',
    category: 'Conditioning',
    description:
      'A light rhythmic movement to raise activity. Step side-to-side instead of jumping if preferred.',
    targetMuscles: ['Calves', 'Shoulders', 'Core'],
    sets: 3,
    targetReps: 30,
    trackingUnit: 'seconds',
    trackingValueLabel: 'seconds per set',
    repetitionLabel: '30 seconds',
    inputLabel: 'Seconds completed',
    restSeconds: 30,
    equipment: 'Clear floor space',
    instructions: [
      'Stand with a clear area around you and begin at an easy pace.',
      'Step or hop your feet apart as your arms move overhead.',
      'Return to the start position softly and keep the pace comfortable.',
    ],
    commonMistakes: [
      'Landing heavily or on an unstable surface.',
      'Moving faster than you can control.',
      'Continuing if impact or breathing becomes uncomfortable.',
    ],
  },
  {
    id: 'dead-bug',
    name: 'Dead Bug',
    category: 'Core',
    description:
      'A controlled floor exercise for practicing trunk stability while moving opposite limbs.',
    targetMuscles: ['Core', 'Hip flexors'],
    sets: 3,
    targetReps: 10,
    trackingUnit: 'reps',
    trackingValueLabel: 'reps per side',
    repetitionLabel: '10 reps per side',
    inputLabel: 'Reps per side completed',
    restSeconds: 30,
    equipment: 'Exercise mat or comfortable floor',
    instructions: [
      'Lie on your back with knees above your hips and arms reaching upward.',
      'Brace gently, then lower one arm and the opposite leg within a comfortable range.',
      'Return to the start and alternate sides without arching your lower back.',
    ],
    commonMistakes: [
      'Arching the lower back as the leg lowers.',
      'Moving too quickly to control the limbs.',
      'Using a range that causes discomfort.',
    ],
  },
]

export const sampleWorkoutPlan = {
  id: 'tempo-strength-circuit',
  name: 'Tempo Strength Circuit',
  focus: 'Foundational strength',
  goal: 'General fitness',
  durationMinutes: 42,
  difficulty: 'Intermediate',
  description: 'A balanced full-body session with controlled intervals.',
  exerciseIds: [
    'bodyweight-squat',
    'push-up',
    'reverse-lunge',
    'glute-bridge',
    'plank-hold',
  ],
} as const

export const weeklyTrainingSchedule = [
  { day: 'Monday', focus: 'Lower-body strength', duration: '35 min' },
  { day: 'Tuesday', focus: 'Easy cardio', duration: '25 min' },
  { day: 'Wednesday', focus: 'Upper-body strength', duration: '35 min' },
  { day: 'Thursday', focus: 'Mobility & core', duration: '20 min' },
  { day: 'Friday', focus: 'Tempo Strength Circuit', duration: '42 min' },
  { day: 'Saturday', focus: 'Conditioning', duration: '30 min' },
  { day: 'Sunday', focus: 'Rest & recovery', duration: 'Recovery' },
] as const

export function getExercise(exerciseId: string) {
  const exercise = exerciseLibrary.find((item) => item.id === exerciseId)
  if (!exercise) {
    throw new Error(`Unknown workout exercise: ${exerciseId}`)
  }
  return exercise
}

export const plannedExercises = sampleWorkoutPlan.exerciseIds.map(getExercise)
