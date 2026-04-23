import { Bot } from 'lucide-react'

export function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-primary)_0%,#0a8a91_100%)] text-white shadow-[var(--shadow-card)]">
        <Bot className="h-4 w-4" />
      </div>
      <div className="rounded-[var(--radius-lg)] rounded-bl-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-1.5">
          <span className="chat-typing-dot" />
          <span className="chat-typing-dot [animation-delay:150ms]" />
          <span className="chat-typing-dot [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  )
}
