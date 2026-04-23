import type { ChatApiResponse, SendMessagePayload } from '@/features/chat/types/chat.types'

const REQUEST_TIMEOUT_MS = 30_000

export class ChatServiceError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ChatServiceError'
    this.status = status
  }
}

function parseChatResponse(data: unknown): string {
  if (!data || typeof data !== 'object') {
    return ''
  }

  const response = data as ChatApiResponse

  return response.output ?? response.reply ?? ''
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message
  }

  return 'Gagal menghubungi Teman Haji. Silakan coba lagi.'
}

export async function sendChatMessage(userInput: string): Promise<string> {
  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL
  const apiKey = import.meta.env.VITE_N8N_API_KEY

  if (!webhookUrl || !apiKey) {
    throw new ChatServiceError('Konfigurasi Teman Haji belum lengkap.')
  }

  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  const payload: SendMessagePayload = {
    chatInput: userInput,
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new ChatServiceError(
        'Gagal mendapatkan jawaban. Silakan coba lagi.',
        response.status
      )
    }

    const data: unknown = await response.json()

    return parseChatResponse(data)
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ChatServiceError('Request timeout. Silakan coba lagi.')
    }

    if (error instanceof ChatServiceError) {
      throw error
    }

    throw new ChatServiceError(getErrorMessage(error))
  } finally {
    window.clearTimeout(timeoutId)
  }
}
