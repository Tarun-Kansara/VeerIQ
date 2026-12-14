import {
  Activity,
  Bot,
  CheckCircle2,
  Dumbbell,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardShell } from '../dashboard/components/DashboardShell'
import {
  suggestedQuestions,
  welcomeMessage,
} from './data'
import type { AssistantMessage, AssistantMessageRole } from './data'
import { mockAssistantService } from './assistantService'

function getTimestamp() {
  return new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date())
}

function TypingIndicator() {
  return (
    <div
      aria-label="VeerIQ demo coach is typing"
      className="flex items-center gap-3"
      role="status"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-cyan/20 bg-cyan/10 text-cyan">
        <Bot aria-hidden="true" size={16} />
      </span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-line bg-ink-950/60 px-4 py-3">
        <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
        <span className="size-1.5 animate-pulse rounded-full bg-cyan [animation-delay:150ms]" />
        <span className="size-1.5 animate-pulse rounded-full bg-cyan [animation-delay:300ms]" />
        <span className="sr-only">Preparing a predefined demo reply</span>
      </div>
    </div>
  )
}

export function AssistantPage() {
  const [messages, setMessages] = useState<AssistantMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: welcomeMessage,
      timestamp: getTimestamp(),
    },
  ])
  const [draft, setDraft] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [requestError, setRequestError] = useState('')
  const transcriptRef = useRef<HTMLDivElement>(null)
  const messageSequence = useRef(0)
  const activeRequest = useRef(0)

  useEffect(() => {
    const transcript = transcriptRef.current
    if (transcript) {
      transcript.scrollTo({
        top: transcript.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [isTyping, messages])

  function createMessage(
    role: AssistantMessageRole,
    content: string,
  ): AssistantMessage {
    messageSequence.current += 1
    return {
      id: `message-${Date.now()}-${messageSequence.current}`,
      role,
      content,
      timestamp: getTimestamp(),
    }
  }

  async function sendMessage(content = draft) {
    const trimmedMessage = content.trim()
    if (!trimmedMessage || isTyping) {
      return
    }

    const userMessage = createMessage('user', trimmedMessage)
    const conversation = [...messages, userMessage]
    const requestId = activeRequest.current + 1
    activeRequest.current = requestId

    setMessages(conversation)
    setDraft('')
    setRequestError('')
    setIsTyping(true)

    try {
      const reply = await mockAssistantService.sendMessage({
        message: trimmedMessage,
        conversation,
      })
      if (requestId !== activeRequest.current) {
        return
      }
      setMessages((current) => [...current, createMessage('assistant', reply)])
    } catch (error) {
      if (requestId !== activeRequest.current) {
        return
      }
      setRequestError(
        error instanceof Error
          ? `The demo response could not be loaded: ${error.message}`
          : 'The demo response could not be loaded. Please try again.',
      )
    } finally {
      if (requestId === activeRequest.current) {
        setIsTyping(false)
      }
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage()
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage()
    }
  }

  function clearConversation() {
    activeRequest.current += 1
    setIsTyping(false)
    setRequestError('')
    setDraft('')
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: welcomeMessage,
        timestamp: getTimestamp(),
      },
    ])
  }

  return (
    <DashboardShell>
      <div className="space-y-6 sm:space-y-8">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-cyan">
              AI FITNESS ASSISTANT
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-copy sm:text-4xl">
              VeerIQ AI Coach
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Explore general fitness topics with a conversational demo
              interface.
            </p>
          </div>
          <Badge className="gap-1.5" tone="cyan">
            <Sparkles aria-hidden="true" size={13} />
            MOCK REPLIES · NO AI CONNECTED
          </Badge>
        </section>

        <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(17rem,0.75fr)]">
          <Card
            as="section"
            aria-label="Conversation history"
            className="flex min-h-[38rem] min-w-0 flex-col p-0"
          >
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
                  <MessageCircle aria-hidden="true" size={19} />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-semibold text-copy">
                    Conversation history
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    {messages.length} {messages.length === 1 ? 'message' : 'messages'} in this session
                  </p>
                </div>
              </div>
              <Button
                aria-label="Clear conversation"
                className="min-h-9 shrink-0 gap-1.5 px-2.5 text-xs"
                onClick={clearConversation}
                variant="ghost"
              >
                <RotateCcw aria-hidden="true" size={14} />
                <span className="hidden sm:inline">New chat</span>
              </Button>
            </div>

            <div
              aria-live="polite"
              aria-relevant="additions text"
              className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6"
              ref={transcriptRef}
              role="log"
              tabIndex={0}
            >
              {messages.map((message) => {
                const isAssistant = message.role === 'assistant'

                return (
                  <div
                    className={`flex items-end gap-2.5 ${
                      isAssistant ? 'justify-start' : 'justify-end'
                    }`}
                    key={message.id}
                  >
                    {isAssistant ? (
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-cyan/20 bg-cyan/10 text-cyan">
                        <Bot aria-hidden="true" size={16} />
                      </span>
                    ) : null}
                    <div
                      className={`max-w-[min(88%,38rem)] rounded-2xl px-4 py-3 ${
                        isAssistant
                          ? 'rounded-bl-md border border-line bg-ink-950/60 text-copy'
                          : 'rounded-br-md bg-lime text-ink-950'
                      }`}
                    >
                      <p className="whitespace-pre-wrap break-words text-sm leading-6">
                        {message.content}
                      </p>
                      <p
                        className={`mt-2 text-[10px] ${
                          isAssistant ? 'text-muted' : 'text-ink-950/70'
                        }`}
                      >
                        {isAssistant ? 'VeerIQ demo coach' : 'You'} ·{' '}
                        {message.timestamp}
                      </p>
                    </div>
                    {!isAssistant ? (
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line bg-surface-raised text-muted">
                        <UserRound aria-hidden="true" size={16} />
                      </span>
                    ) : null}
                  </div>
                )
              })}
              {isTyping ? <TypingIndicator /> : null}
            </div>

            <form
              className="border-t border-line p-4 sm:p-5"
              onSubmit={handleSubmit}
            >
              <label className="sr-only" htmlFor="assistant-message">
                Ask the VeerIQ demo coach a question
              </label>
              <div className="flex items-end gap-2 rounded-2xl border border-line bg-ink-950/60 p-2 focus-within:border-cyan/60">
                <textarea
                  className="max-h-36 min-h-11 flex-1 resize-y bg-transparent px-2 py-2 text-sm leading-5 text-copy outline-none placeholder:text-muted"
                  id="assistant-message"
                  maxLength={500}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Ask about training, exercise, nutrition, or progress…"
                  rows={1}
                  value={draft}
                />
                <Button
                  aria-label="Send message"
                  className="min-h-10 size-10 shrink-0 p-0"
                  disabled={!draft.trim() || isTyping}
                  type="submit"
                >
                  <Send aria-hidden="true" size={17} />
                </Button>
              </div>
              {requestError ? (
                <p className="mt-2 text-xs text-red-300" role="alert">
                  {requestError}
                </p>
              ) : null}
              <p className="mt-2 text-[11px] leading-5 text-muted">
                Mock replies only. Chat history stays in this page session and
                clears when you leave or reload.
              </p>
            </form>
          </Card>

          <aside className="space-y-4">
            <Card as="section" aria-label="Suggested questions">
              <div className="flex items-center gap-2">
                <Sparkles aria-hidden="true" className="text-lime" size={18} />
                <h2 className="font-semibold text-copy">Suggested questions</h2>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">
                Select a prompt to add it to the conversation.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {suggestedQuestions.map((question) => (
                  <Button
                    className="min-h-11 justify-start whitespace-normal px-3 py-2 text-left text-xs leading-5"
                    disabled={isTyping}
                    key={question}
                    onClick={() => void sendMessage(question)}
                    variant="secondary"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </Card>

            <Card as="section" aria-label="Topics and limitations">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  aria-hidden="true"
                  className="text-cyan"
                  size={18}
                />
                <h2 className="font-semibold text-copy">Topics in this demo</h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <Dumbbell
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-lime"
                    size={15}
                  />
                  Workout ideas and exercise guidance
                </li>
                <li className="flex items-start gap-2">
                  <Activity
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-lime"
                    size={15}
                  />
                  General nutrition and progress explanations
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-lime"
                    size={15}
                  />
                  Sample assessment-result explanations
                </li>
              </ul>
              <p className="mt-4 border-t border-line pt-4 text-xs leading-5 text-muted">
                Replies are fixed mock examples selected from your message.
                They are not AI-generated, personalized, or medical advice.
              </p>
            </Card>
          </aside>
        </div>
      </div>
    </DashboardShell>
  )
}
