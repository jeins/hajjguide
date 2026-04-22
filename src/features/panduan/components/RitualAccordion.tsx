import { ChevronDown, MapPin } from 'lucide-react'

import { Card } from '@/components/ui'
import { cn } from '@/utils/cn'

import { StepItem } from './StepItem'
import type { PanduanRitual } from '../types/panduan.types'

interface RitualAccordionProps {
  ritual: PanduanRitual
  isOpen: boolean
  onToggle: () => void
}

export function RitualAccordion({ ritual, isOpen, onToggle }: RitualAccordionProps) {
  return (
    <Card className={cn('ritual-accordion p-0', isOpen && 'ritual-accordion--open')}>
      <button
        type="button"
        onClick={onToggle}
        className="ritual-accordion-header w-full text-left"
      >
        <div className="ritual-step-number">{ritual.index + 1}</div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-semibold text-[var(--color-text)]">{ritual.title}</p>
            <ChevronDown
              className={cn(
                'mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-text-faint)] transition-transform duration-200',
                isOpen && 'rotate-180'
              )}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--color-primary-light)] px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
              {ritual.subtitle}
            </span>
            {ritual.location ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-muted)]">
                <MapPin className="h-3.5 w-3.5" />
                {ritual.location}
              </span>
            ) : null}
          </div>
        </div>
      </button>

      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-200 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-4 border-t border-[var(--color-divider)] px-4 pb-4 pt-1">
            {ritual.arabicTitle ? (
              <div className="rounded-[var(--radius-md)] bg-[var(--color-primary-light)] px-4 py-3">
                <p className="arabic-text text-center text-2xl leading-[2.2] text-[var(--color-text)]">
                  {ritual.arabicTitle}
                </p>
              </div>
            ) : null}

            <p className="text-sm leading-7 text-[var(--color-text-muted)]">{ritual.description}</p>

            <div className="steps-container">
              <p className="steps-container-header">Panduan langkah demi langkah</p>
              <div className="space-y-4">
                {ritual.steps.map((step, index) => (
                  <StepItem
                    key={`${ritual.id}-${index}`}
                    index={index}
                    title={step.title}
                    description={step.description}
                  />
                ))}
              </div>
            </div>

            {ritual.tips && ritual.tips.length > 0 ? (
              <div className="rounded-[var(--radius-md)] bg-[rgba(245,158,11,0.08)] px-4 py-3">
                <p className="mb-2 text-sm font-semibold text-[#b45309]">Tips</p>
                <div className="space-y-2">
                  {ritual.tips.map((tip, index) => (
                    <p
                      key={`${ritual.id}-tip-${index}`}
                      className="text-sm leading-6 text-[var(--color-text-muted)]"
                    >
                      {tip}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  )
}
