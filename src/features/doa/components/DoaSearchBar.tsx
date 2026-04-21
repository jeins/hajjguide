import { Search, X } from 'lucide-react'
import type { RefObject } from 'react'

interface DoaSearchBarProps {
  value: string
  inputRef: RefObject<HTMLInputElement | null>
  onChange: (value: string) => void
  onClear: () => void
}

export function DoaSearchBar({ value, inputRef, onChange, onClear }: DoaSearchBarProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--color-text-faint)]" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari doa atau dzikir..."
        className="h-13 w-full rounded-[18px] border border-[var(--color-border)] bg-[var(--color-surface)] pr-12 pl-11 text-sm text-[var(--color-text)] shadow-[var(--shadow-card)] outline-none transition-colors duration-200 placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-primary)]"
      />
      {value ? (
        <button
          type="button"
          onClick={onClear}
          className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[var(--color-text-muted)] active:bg-[var(--color-surface-2)]"
          aria-label="Bersihkan pencarian"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  )
}
