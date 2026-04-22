import { AlertTriangle } from 'lucide-react'

interface DendaBlockProps {
  denda: string
}

export function DendaBlock({ denda }: DendaBlockProps) {
  return (
    <div className="denda-block">
      <p className="denda-label">
        <AlertTriangle className="h-4 w-4" />
        Denda
      </p>
      <p className="text-sm leading-6 text-[var(--color-text)]">{denda}</p>
    </div>
  )
}
