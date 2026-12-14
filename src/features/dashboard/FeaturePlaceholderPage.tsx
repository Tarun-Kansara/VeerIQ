import { ArrowLeft, Construction } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardShell } from './components/DashboardShell'

interface FeaturePlaceholderPageProps {
  title: string
  description: string
  note?: string
}

export function FeaturePlaceholderPage({
  description,
  note = 'This area is a navigation placeholder. The feature is not active yet.',
  title,
}: FeaturePlaceholderPageProps) {
  const navigate = useNavigate()

  return (
    <DashboardShell>
      <section className="mx-auto max-w-2xl">
        <Badge className="mb-6" tone="cyan">
          COMING NEXT
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-copy sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">{description}</p>
        <Card as="div" className="mt-8">
          <Construction
            aria-hidden="true"
            className="mb-4 text-lime"
            size={24}
          />
          <h2 className="font-semibold text-copy">Not connected yet</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{note}</p>
        </Card>
        <Button className="mt-6" onClick={() => navigate('/home')} variant="secondary">
          <ArrowLeft aria-hidden="true" className="mr-2" size={16} />
          Back to dashboard
        </Button>
      </section>
    </DashboardShell>
  )
}
