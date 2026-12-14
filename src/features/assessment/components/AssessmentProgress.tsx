import { Check } from 'lucide-react'
import { assessmentTests } from '../data'
import type { AssessmentTestId } from '../data'

interface AssessmentProgressProps {
  testIds: AssessmentTestId[]
  currentIndex: number
  completedTestIds: AssessmentTestId[]
}

export function AssessmentProgress({
  completedTestIds,
  currentIndex,
  testIds,
}: AssessmentProgressProps) {
  const percent = (completedTestIds.length / testIds.length) * 100

  return (
    <section aria-label="Assessment progress" className="space-y-3">
      <div className="flex items-center justify-between gap-3 text-xs">
        <p className="font-medium text-copy">
          {completedTestIds.length} of {testIds.length} tests complete
        </p>
        <p className="tabular-nums text-muted">{Math.round(percent)}%</p>
      </div>
      <div
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percent}
        className="h-1.5 overflow-hidden rounded-full bg-line"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-lime transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <ol className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {testIds.map((testId, index) => {
          const test = assessmentTests.find((item) => item.id === testId)
          const isComplete = completedTestIds.includes(testId)
          const isCurrent = currentIndex === index
          return (
            <li
              className={`flex min-w-0 items-center gap-1.5 text-[10px] sm:text-xs ${
                isComplete
                  ? 'text-lime'
                  : isCurrent
                    ? 'text-copy'
                    : 'text-muted'
              }`}
              key={testId}
            >
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                  isComplete
                    ? 'border-lime bg-lime/10'
                    : isCurrent
                      ? 'border-cyan/50 bg-cyan/10'
                      : 'border-line'
                }`}
              >
                {isComplete ? (
                  <Check aria-hidden="true" size={12} />
                ) : (
                  index + 1
                )}
              </span>
              <span className="truncate">{test?.name.replace(' Test', '')}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
