import type { RefObject } from 'react'
import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useScrollReset(containerRef: RefObject<HTMLElement | null>) {
  const location = useLocation()

  useLayoutEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: 'auto' })
  }, [containerRef, location.pathname])
}
