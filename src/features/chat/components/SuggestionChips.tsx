const SUGGESTIONS = [
  'Apa bacaan talbiyah?',
  'Apa saja larangan ihram?',
  'Rukun haji ada berapa?',
  'Apa itu haji mabrur?',
]

interface SuggestionChipsProps {
  onSelect: (text: string) => void
}

export function SuggestionChips({ onSelect }: SuggestionChipsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 px-2">
      {SUGGESTIONS.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          onClick={() => onSelect(suggestion)}
          className="rounded-[var(--radius-full)] border border-[var(--color-primary-light)] bg-[var(--color-surface)] px-[14px] py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary-light)] active:bg-[var(--color-primary-light)]"
        >
          {suggestion}
        </button>
      ))}
    </div>
  )
}
