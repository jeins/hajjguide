import { type KeyboardEvent, useEffect, useRef } from 'react'
import { Loader2, Send } from 'lucide-react'

import { cn } from '@/utils/cn'

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSend: (text: string) => void
  isLoading: boolean
  isOffline: boolean
}

export function ChatInput({
  value,
  onChange,
  onSend,
  isLoading,
  isOffline,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const trimmedValue = value.trim()
  const isDisabled = isLoading || isOffline
  const isSendDisabled = !trimmedValue || isDisabled

  useEffect(() => {
    const textarea = textareaRef.current

    if (!textarea) {
      return
    }

    textarea.style.height = '0px'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`
  }, [value])

  const handleSend = () => {
    if (isSendDisabled) {
      return
    }

    onSend(trimmedValue)
    onChange('')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey) {
      return
    }

    event.preventDefault()
    handleSend()
  }

  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-[0_12px_34px_rgba(15,23,42,0.12)]">
      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          value={value}
          disabled={isDisabled}
          rows={1}
          placeholder={
            isOffline ? 'Tidak ada koneksi internet...' : 'Tanyakan seputar ibadah haji...'
          }
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          className={cn(
            'max-h-[120px] min-h-11 flex-1 resize-none overflow-y-auto rounded-[18px] border border-transparent bg-[var(--color-surface-2)] px-4 py-3 text-sm leading-5 text-[var(--color-text)] outline-none transition-colors duration-200 placeholder:text-[var(--color-text-faint)] disabled:cursor-not-allowed disabled:opacity-70',
            !isOffline && 'focus:border-[var(--color-primary)]'
          )}
        />
        <button
          type="button"
          aria-label="Kirim pesan"
          disabled={isSendDisabled}
          onClick={handleSend}
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white transition-all duration-200 active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        </button>
      </div>
    </div>
  )
}
