import { useEffect, useState } from 'react'

import { sendChatMessage } from '@/features/chat/services/chatService'
import type { ChatMessage } from '@/features/chat/types/chat.types'

const OFFLINE_MESSAGE =
  'Tidak ada koneksi internet. Fitur ini memerlukan koneksi aktif untuk menjawab pertanyaan Anda.'

const WELCOME_MESSAGE =
  "Assalamu'alaikum! Saya asisten ibadah haji Anda\n\nSilakan tanyakan seputar doa, dzikir, tata cara, atau panduan ibadah haji dan umrah berdasarkan buku resmi Kemenag RI 1447H/2026M."

interface UseChatSessionReturn {
  messages: ChatMessage[]
  isLoading: boolean
  isOffline: boolean
  sendMessage: (text: string) => Promise<void>
  clearSession: () => void
}

function createMessage(role: ChatMessage['role'], content: string, isError = false): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    timestamp: Date.now(),
    ...(isError ? { isError: true } : {}),
  }
}

function createWelcomeMessage() {
  return createMessage('assistant', WELCOME_MESSAGE)
}

function getInitialOfflineState() {
  return typeof navigator !== 'undefined' ? !navigator.onLine : false
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Gagal mendapatkan jawaban. Silakan coba lagi.'
}

export function useChatSession(): UseChatSessionReturn {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()])
  const [isLoading, setIsLoading] = useState(false)
  const [isOffline, setIsOffline] = useState(getInitialOfflineState)

  useEffect(() => {
    const onOnline = () => setIsOffline(false)
    const onOffline = () => setIsOffline(true)

    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)

    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  const sendMessage = async (text: string) => {
    const trimmedText = text.trim()

    if (!trimmedText || isLoading) {
      return
    }

    if (isOffline) {
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage('assistant', OFFLINE_MESSAGE, true),
      ])
      return
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      createMessage('user', trimmedText),
    ])
    setIsLoading(true)

    try {
      const response = await sendChatMessage(trimmedText)
      const assistantText =
        response.trim() || 'Maaf, Teman Haji belum menerima jawaban yang bisa ditampilkan.'

      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage('assistant', assistantText),
      ])
    } catch (error) {
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage('assistant', getErrorMessage(error), true),
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const clearSession = () => {
    setMessages([createWelcomeMessage()])
    setIsLoading(false)
  }

  return {
    messages,
    isLoading,
    isOffline,
    sendMessage,
    clearSession,
  }
}
