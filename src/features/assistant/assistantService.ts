import type {
  AssistantRequest,
  AssistantService,
} from './data'
import { demoAssessmentSummary } from '../assessment/resultsData'

function includesAny(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term))
}

function createMockReply(message: string) {
  const prompt = message.toLowerCase()

  if (includesAny(prompt, ['pain', 'injury', 'injured', 'medical'])) {
    return 'I can only provide general demo information, not medical advice. If you have pain, an injury, or a health concern, pause the activity and check with a qualified healthcare professional before continuing.'
  }

  if (includesAny(prompt, ['real ai', 'connected', 'are you ai', 'model'])) {
    return 'This prototype is not connected to an AI model. Replies are predefined examples selected from your message, and they are not personalized.'
  }

  if (includesAny(prompt, ['assessment', 'score', 'result'])) {
    return `The sample assessment shows ${demoAssessmentSummary.score}/100 with a “${demoAssessmentSummary.fitnessLevel}” label, dated ${demoAssessmentSummary.lastAssessmentDate}. These are illustrative demo values, not measurements from you, and no AI analysis was generated. You can open Assessment to review the sample test breakdown.`
  }

  if (includesAny(prompt, ['vertical jump', 'jump'])) {
    return 'A general way to work on a vertical jump is to build lower-body strength and practice controlled take-offs and soft, balanced landings. Start with low-impact movements that feel comfortable, allow recovery between sessions, and increase difficulty gradually. The coach does not assess your form.'
  }

  if (includesAny(prompt, ['endurance', 'stamina', 'cardio'])) {
    return 'For a general endurance routine, begin with a comfortable walk, cycle, or run/walk session and keep the effort conversational. Add time or distance gradually, include easier recovery days, and adjust the plan to how you feel. This is general demo guidance, not a personalized training plan.'
  }

  if (includesAny(prompt, ['nutrition', 'food', 'diet', 'protein', 'meal', 'water'])) {
    return 'A general meal-planning idea is to include a protein source, a carbohydrate source, and fruit or vegetables when that suits your preferences. Drink regularly and use food labels for product-specific values. VeerIQ’s nutrition examples are estimates, not personalized requirements or medical advice.'
  }

  if (includesAny(prompt, ['progress', 'history', 'trend', 'improve'])) {
    return 'The Progress page uses illustrative sample histories for fitness score, measurements, workout totals, and test results. Its weekly and monthly filters change the sample view only; the charts are not connected to sensors or your completed assessments.'
  }

  if (includesAny(prompt, ['routine', 'daily', 'every day'])) {
    return 'A balanced sample day could include a few minutes of comfortable warm-up, a short strength or mobility session, and an easy walk if it suits you. Rotate harder and easier days through the week and allow time for recovery. This example is not personalized to your schedule or fitness level.'
  }

  if (includesAny(prompt, ['beginner', 'workout', 'exercise', 'routine', 'training'])) {
    return 'Here is a simple sample beginner session: warm up with easy movement, then try comfortable sets of chair squats, wall push-ups, glute bridges, and a short walk. Rest as needed and stop if something feels painful. This example is not tailored to your profile; the Workout Plan page has more demo exercises.'
  }

  return 'I can share predefined examples about workouts, exercise guidance, nutrition basics, progress charts, and assessment results. Try one of the suggested questions. Replies are mock examples, not AI-generated or personalized.'
}

export const mockAssistantService: AssistantService = {
  async sendMessage({ message }: AssistantRequest) {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 650)
    })
    return createMockReply(message)
  },
}
