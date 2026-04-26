import { useEffect } from 'react'

import { AMALAN_LIST } from '../constants/amalanList'
import { useAmalanStore } from '../store/useAmalanStore'

export function useAmalanSession() {
  const checked = useAmalanStore((state) => state.checked)
  const toggle = useAmalanStore((state) => state.toggle)
  const resetIfNewDay = useAmalanStore((state) => state.resetIfNewDay)

  useEffect(() => {
    resetIfNewDay()
  }, [resetIfNewDay])

  const total = AMALAN_LIST.length
  const completed = checked.length
  const progress = total > 0 ? completed / total : 0

  return {
    items: AMALAN_LIST,
    checked,
    toggle,
    total,
    completed,
    progress,
  }
}
