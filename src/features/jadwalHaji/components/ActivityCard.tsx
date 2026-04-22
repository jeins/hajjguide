import { ChevronDown, Clock3, MapPin } from 'lucide-react'

import { cn } from '@/utils/cn'

import { TimelineDot } from './TimelineDot'
import type { JadwalStep } from '../types/jadwalHaji.types'

interface ActivityCardProps {
  step: JadwalStep
  isOpen: boolean
  isLast: boolean
  onToggle: () => void
}

export function ActivityCard({ step, isOpen, isLast, onToggle }: ActivityCardProps) {
  return (
    <div className="timeline-item timeline-container relative">
      <TimelineDot isLast={isLast} />
      <div
        className={cn(
          'activity-card ml-2 overflow-hidden border border-[var(--color-border)]',
          isOpen && 'activity-card--open'
        )}
      >
        <button
          type="button"
          onClick={onToggle}
          className="activity-card-header w-full text-left"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="activity-title">{step.title}</p>
            <ChevronDown
              className={cn(
                'mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-text-faint)] transition-transform duration-200',
                isOpen && 'rotate-180'
              )}
            />
          </div>
          <div className="activity-meta">
            <span className="activity-meta-item">
              <Clock3 className="h-3.5 w-3.5" />
              {step.time}
            </span>
            <span className="activity-meta-item">
              <MapPin className="h-3.5 w-3.5" />
              {step.place}
            </span>
          </div>
        </button>

        <div
          className={cn(
            'grid transition-[grid-template-rows] duration-300 ease-out',
            isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          )}
        >
          <div className="overflow-hidden">
            <div className="border-t border-[var(--color-divider)] px-4 py-4">
              <p className="text-sm leading-7 text-[var(--color-text-muted)]">{step.details}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
