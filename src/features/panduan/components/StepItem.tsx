interface StepItemProps {
  index: number
  title: string
  description: string
}

export function StepItem({ index, title, description }: StepItemProps) {
  return (
    <div className="flex gap-3">
      <div className="ritual-step-number mt-0.5">{index + 1}</div>
      <div className="min-w-0 space-y-1">
        <p className="text-sm font-semibold text-[var(--color-text)]">{title}</p>
        <p className="text-sm leading-6 text-[var(--color-text-muted)]">{description}</p>
      </div>
    </div>
  )
}
