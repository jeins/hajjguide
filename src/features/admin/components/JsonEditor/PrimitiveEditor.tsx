import type { ChangeEvent } from 'react'

import { Badge } from '@/components/ui'
import { cn } from '@/utils/cn'
import { isArabicField, isArabicText } from '@/features/admin/components/JsonEditor/editorUtils'
import type { JsonPath } from '@/features/admin/types/admin.types'

interface PrimitiveEditorProps {
  value: string | number | boolean | null
  label: string
  path: JsonPath
  onChange: (value: string | number | boolean | null) => void
}

export function PrimitiveEditor({ value, label, path, onChange }: PrimitiveEditorProps) {
  if (typeof value === 'boolean') {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={cn(
          'relative inline-flex h-9 w-16 items-center rounded-full border px-1 transition-colors',
          value
            ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
            : 'border-[var(--color-border)] bg-[var(--color-surface-2)]'
        )}
      >
        <span
          className={cn(
            'h-7 w-7 rounded-full bg-white shadow-sm transition-transform',
            value ? 'translate-x-7' : 'translate-x-0'
          )}
        />
      </button>
    )
  }

  if (typeof value === 'number') {
    return (
      <input
        type="number"
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(event.target.value === '' ? 0 : Number(event.target.value))
        }
        className="w-full rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
      />
    )
  }

  if (value === null) {
    return <Badge className="bg-slate-100 text-slate-600">null</Badge>
  }

  const isArabic = isArabicText(value) || isArabicField(label, path)
  const isMultiline = value.length >= 80 || value.includes('\n') || isArabic

  if (isArabic) {
    return (
      <div className="space-y-4">
        <textarea
          rows={5}
          value={value}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}
          dir="rtl"
          lang="ar"
          spellCheck={false}
          className="arabic-text min-h-[190px] w-full resize-y rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-right text-[1.85rem] leading-[2.05] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 md:text-[2.15rem]"
          placeholder="Masukkan teks Arab"
        />

        <div className="rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-right text-sm text-[var(--color-text-muted)]">
          Tampilan edit Arab dibuat lebih besar agar huruf dan harakat tetap jelas saat diedit.
        </div>
      </div>
    )
  }

  if (isMultiline) {
    return (
      <textarea
        rows={3}
        value={value}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}
        className="w-full rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
      />
    )
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
      dir={isArabic ? 'rtl' : 'ltr'}
      lang={isArabic ? 'ar' : undefined}
      className={cn(
        'w-full rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]',
        isArabic && 'arabic-text'
      )}
    />
  )
}
