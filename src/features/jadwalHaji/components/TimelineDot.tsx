interface TimelineDotProps {
  isLast: boolean
}

export function TimelineDot({ isLast }: TimelineDotProps) {
  return (
    <>
      <span className="timeline-dot" aria-hidden="true" />
      {!isLast ? <span className="timeline-line" aria-hidden="true" /> : null}
    </>
  )
}
