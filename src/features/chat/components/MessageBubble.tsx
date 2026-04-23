import { Bot, User } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

import type { ChatMessage } from '@/features/chat/types/chat.types'
import { cn } from '@/utils/cn'

interface MessageBubbleProps {
  message: ChatMessage
}

function formatTimestamp(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex items-end gap-2', isUser && 'flex-row-reverse')}>
      <div
        className={cn(
          'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-white shadow-[var(--shadow-card)]',
          isUser
            ? 'bg-[#0a8a91]'
            : 'bg-[linear-gradient(135deg,var(--color-primary)_0%,#0a8a91_100%)]'
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      <div className={cn('max-w-[78%] space-y-1', isUser && 'items-end text-right')}>
        <div
          className={cn(
            'rounded-[var(--radius-lg)] px-4 py-3 text-sm leading-6',
            isUser
              ? 'rounded-br-[var(--radius-sm)] bg-[var(--color-primary)] text-white'
              : 'rounded-bl-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] shadow-[var(--shadow-card)]',
            message.isError &&
              'border-[#ffdddd] bg-[#fff5f5] text-[var(--color-error)] shadow-none'
          )}
        >
          {isUser ? (
            <p className="bubble__text m-0 whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className={cn('bubble__markdown', message.isError && 'bubble__markdown--error')}>
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>
        <p
          className={cn(
            'px-1 text-[11px] text-[var(--color-text-faint)]',
            isUser && 'text-right'
          )}
        >
          {formatTimestamp(message.timestamp)}
        </p>
      </div>
    </div>
  )
}
