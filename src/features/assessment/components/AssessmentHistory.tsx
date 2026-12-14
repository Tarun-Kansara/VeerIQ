import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import type { AssessmentHistoryItem } from '../data'

interface AssessmentHistoryProps {
  history: AssessmentHistoryItem[]
}

export function AssessmentHistory({ history }: AssessmentHistoryProps) {
  return (
    <Card as="section">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            YOUR RECORDS
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            Assessment history
          </h2>
        </div>
        <CalendarDays aria-hidden="true" className="text-cyan" size={19} />
      </div>

      {history.length === 0 ? (
        <p className="mt-5 text-sm text-muted">
          Completed assessments will appear here.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-line">
          {history.map((item) => (
            <li
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1"
              key={item.id}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-copy">
                  {item.name}
                </p>
                <p className="mt-1 text-xs text-muted">{item.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-right text-xs text-muted">
                  {item.result}
                </span>
                <Badge tone={item.sample ? 'neutral' : 'lime'}>
                  {item.sample ? 'Sample' : 'Prototype'}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 flex items-center gap-1 text-[11px] text-muted">
        <ArrowUpRight aria-hidden="true" size={13} />
        Sample records are illustrative, not personalized results.
      </p>
    </Card>
  )
}
