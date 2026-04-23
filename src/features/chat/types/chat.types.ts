export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: number
  isError?: boolean
}

export interface ChatSession {
  messages: ChatMessage[]
  isLoading: boolean
  error: string | null
  isOffline: boolean
}

export interface SendMessagePayload {
  chatInput: string
}

export interface ChatApiResponse {
  output?: string
  reply?: string
}
