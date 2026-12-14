import { Activity, ArrowUpRight, Layers3, Palette } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export function FoundationPage() {
  return (
    <AppShell>
      <section className="mx-auto w-full max-w-5xl">
        <Badge className="mb-6" tone="lime">
          <span className="mr-2 size-1.5 rounded-full bg-lime" />
          PRODUCT FOUNDATION
        </Badge>

        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-copy sm:text-6xl">
          Built for the work between{' '}
          <span className="text-lime">goals.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          VeerIQ brings fitness assessment, training, and progress into one
          focused space. The shared platform foundation is ready; product
          experiences will be built next.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Button aria-label="Primary button preview">
            Primary action
            <ArrowUpRight aria-hidden="true" className="ml-2" size={16} />
          </Button>
          <Button aria-label="Secondary button preview" variant="secondary">
            Secondary action
          </Button>
          <Badge tone="cyan">Cyan accent</Badge>
        </div>

        <div className="mt-16">
          <div className="mb-5 flex items-center gap-3">
            <Layers3 aria-hidden="true" className="text-cyan" size={18} />
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-copy">
              Shared UI foundations
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="min-h-44">
              <Palette aria-hidden="true" className="mb-5 text-lime" size={20} />
              <h3 className="font-medium text-copy">Design tokens</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Dark surfaces, electric lime, cyan, and consistent spacing.
              </p>
            </Card>
            <Card className="min-h-44">
              <Activity aria-hidden="true" className="mb-5 text-cyan" size={20} />
              <h3 className="font-medium text-copy">Reusable components</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Buttons, cards, and status badges with typed variants.
              </p>
            </Card>
            <Card className="min-h-44">
              <ArrowUpRight
                aria-hidden="true"
                className="mb-5 text-lime"
                size={20}
              />
              <h3 className="font-medium text-copy">Ready to extend</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Routing and feature boundaries are in place for future screens
                and API integration.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </AppShell>
  )
}
