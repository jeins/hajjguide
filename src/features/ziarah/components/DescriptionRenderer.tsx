import { Fragment } from 'react'

import { formatArabic } from '@/utils/formatArabic'

import type { DescriptionSegment } from '../utils/ziarahUtils'

interface DescriptionRendererProps {
  segments: DescriptionSegment[]
}

export function DescriptionRenderer({ segments }: DescriptionRendererProps) {
  return (
    <div className="space-y-4">
      {segments.map((segment, index) => {
        if (segment.type === 'arabic') {
          const formatted = formatArabic(segment.content)

          return (
            <p
              key={`${segment.type}-${index}`}
              dir={formatted.dir}
              lang={formatted.lang}
              className={`${formatted.className} text-center text-[17px] leading-[2.2] text-[var(--color-text)]`}
            >
              {formatted.text}
            </p>
          )
        }

        return (
          <p
            key={`${segment.type}-${index}`}
            className="text-[15px] leading-[1.75] text-[var(--color-text)]"
          >
            {segment.parts?.map((part, partIndex) => {
              if (part.type === 'bold') {
                return (
                  <strong key={partIndex} className="font-bold text-[var(--color-text)]">
                    {part.content}
                  </strong>
                )
              }

              if (part.type === 'italic') {
                return (
                  <em key={partIndex} className="text-[var(--color-text-muted)] italic">
                    {part.content}
                  </em>
                )
              }

              return <Fragment key={partIndex}>{part.content}</Fragment>
            })}
          </p>
        )
      })}
    </div>
  )
}
