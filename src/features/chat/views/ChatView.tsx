import { useEffect, useRef, useState } from 'react'
import { WifiOff } from 'lucide-react'

import { ChatInput } from '@/features/chat/components/ChatInput'
import { MessageBubble } from '@/features/chat/components/MessageBubble'
import { SuggestionChips } from '@/features/chat/components/SuggestionChips'
import { TypingIndicator } from '@/features/chat/components/TypingIndicator'
import { useChatSession } from '@/features/chat/hooks/useChatSession'
import { cn } from '@/utils/cn'

export function ChatView() {
  const { messages, isLoading, isOffline, sendMessage } = useChatSession()
  const [inputValue, setInputValue] = useState('')
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const handleSend = (text: string) => {
    void sendMessage(text)
  }

  return (
    <div className="relative -mx-4 flex h-[calc(100dvh-var(--top-bar-height)-var(--safe-area-top)-1rem)] flex-col md:-mx-6 lg:-mx-8">
      <div
        className={cn(
          'flex-1 space-y-4 overflow-y-auto px-4 pt-1 md:px-6 lg:px-8',
          isOffline
            ? 'pb-[calc(178px+var(--safe-area-bottom))]'
            : 'pb-[calc(116px+var(--safe-area-bottom))]'
        )}
      >
        {messages.map((message, index) => (
          <div key={message.id} className="space-y-1.5">
            <MessageBubble message={message} />
            {message.isError && index === messages.length - 1 ? (
              <p className="pl-11 text-xs leading-5 text-[var(--color-error)]">
                Gagal mendapatkan jawaban. Periksa koneksi dan coba lagi.
              </p>
            ) : null}
          </div>
        ))}

        {isLoading ? <TypingIndicator /> : null}

        {messages.length === 1 && !isOffline ? (
          <div className="pt-2">
            <SuggestionChips onSelect={handleSend} />
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>

      <div className="fixed inset-x-0 bottom-0 left-1/2 z-30 w-full max-w-5xl -translate-x-1/2 px-4 pb-[calc(var(--safe-area-bottom)+0.75rem)] md:px-6 lg:px-8">
        {isOffline ? (
          <div className="-mx-4 mb-3 border-t border-[#ffdddd] bg-[#fff5f5] px-4 py-2.5 text-[var(--color-error)] md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
            <div className="mx-auto flex max-w-5xl items-start gap-2 text-[13px] leading-5">
              <WifiOff className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <div>
                <p className="font-semibold">Tidak ada koneksi internet</p>
                <p>Hubungkan perangkat untuk menggunakan Teman Haji</p>
              </div>
            </div>
          </div>
        ) : null}

        <ChatInput
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSend}
          isLoading={isLoading}
          isOffline={isOffline}
        />
      </div>
    </div>
  )
}
