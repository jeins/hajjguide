import { useEffect } from 'react'

import { ChatView } from '@/features/chat'
import { useAppStore } from '@/store/useAppStore'

export function ChatPage() {
  const setLayoutState = useAppStore((state) => state.setLayoutState)
  const resetLayoutState = useAppStore((state) => state.resetLayoutState)

  useEffect(() => {
    setLayoutState({
      title: 'Teman Haji',
      showBack: true,
      backPath: '/',
      actions: [],
      hideBottomNav: true,
    })
  }, [setLayoutState])

  useEffect(() => resetLayoutState, [resetLayoutState])

  return <ChatView />
}
