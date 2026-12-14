import { ArrowRight, Clock3, Dumbbell } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import type { assessmentTests } from '../data'
import type { AssessmentTestId } from '../data'

type AssessmentTest = (typeof assessmentTests)[number]

interface AssessmentTestCardProps {
  test: AssessmentTest
  onStart: (testId: AssessmentTestId) => void
}

export function AssessmentTestCard({
  onStart,
  test,
}: AssessmentTestCardProps) {
  return (
    <Card
      as="article"
      className="flex h-full flex-col transition duration-200 hover:-translate-y-0.5 hover:border-lime/25"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-lime/15 bg-lime/10 text-lime">
          <Dumbbell aria-hidden="true" size={18} />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-950/40 px-2.5 py-1 text-[11px] text-muted">
          <Clock3 aria-hidden="true" size={13} />
          {test.duration}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-copy">{test.name}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{test.description}</p>

      <div className="mt-5 flex-1 border-t border-line pt-4">
        <p className="text-xs font-semibold tracking-[0.12em] text-copy">
          INSTRUCTIONS
        </p>
        <ol className="mt-3 space-y-2.5 pl-4 text-xs leading-5 text-muted">
          {test.instructions.map((instruction) => (
            <li className="list-decimal marker:text-lime" key={instruction}>
              {instruction}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[11px] text-muted">
          <span className="font-medium text-copy">Equipment:</span>{' '}
          {test.equipment}
        </p>
      </div>

      <Button
        className="mt-5 w-full"
        onClick={() => onStart(test.id)}
        variant="secondary"
      >
        Start test
        <ArrowRight aria-hidden="true" className="ml-2" size={15} />
      </Button>
    </Card>
  )
}
