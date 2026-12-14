export type AssistantMessageRole = 'assistant' | 'user'

export interface AssistantMessage {
  id: string
  role: AssistantMessageRole
  content: string
  timestamp: string
}

export interface AssistantRequest {
  message: string
  conversation: readonly AssistantMessage[]
}

export interface AssistantService {
  sendMessage(request: AssistantRequest): Promise<string>
}

export const welcomeMessage =
  "Hi, I'm the VeerIQ demo coach. I use predefined mock replies, not a connected AI model. Ask a general question about training, exercise, nutrition, progress, or assessment results."

export const suggestedQuestions = [
  'How can I improve my endurance?',
  'Suggest a beginner workout.',
  'Explain my fitness assessment.',
  'How can I improve my vertical jump?',
  'Suggest a daily fitness routine.',
] as const
