import { ShieldCheck } from 'lucide-react'
import { Card } from '../../../components/ui/Card'
import { safetyGuidelines } from '../data'

export function SafetyGuidelines() {
  return (
    <Card
      as="section"
      className="border-cyan/20 bg-gradient-to-br from-cyan/[0.05] to-surface"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
          <ShieldCheck aria-hidden="true" size={20} />
        </span>
        <div>
          <h2 className="font-semibold text-copy">Before you begin</h2>
          <p className="mt-1 text-sm leading-6 text-muted">
            These self-guided tests are optional. Choose a safe setting and
            follow your own limits.
          </p>
        </div>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {safetyGuidelines.map((guideline) => (
          <li
            className="flex gap-2.5 text-xs leading-5 text-muted"
            key={guideline}
          >
            <span
              aria-hidden="true"
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan"
            />
            {guideline}
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">
        VeerIQ does not monitor movement or provide medical advice. This
        prototype does not calculate AI scores.
      </p>
    </Card>
  )
}
