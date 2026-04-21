import { Bookmark, BookmarkCheck } from 'lucide-react'
import { useState } from 'react'

import { useAppStore } from '@/store/useAppStore'

const MIN_FONT_SIZE = 24
const MAX_FONT_SIZE = 48

export function FontSizeControl() {
  const doaFontSize = useAppStore((state) => state.doaFontSize)
  const setDoaFontSize = useAppStore((state) => state.setDoaFontSize)
  const [isBookmarked, setIsBookmarked] = useState(false)

  return (
    <div className="sticky top-[42%] z-10 ml-auto -mr-4 w-fit overflow-hidden rounded-l-[var(--radius-md)] bg-[rgba(1,105,111,0.85)] text-white shadow-[var(--shadow-modal)] backdrop-blur-md">
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center border-b border-white/15 text-sm font-semibold active:bg-white/10"
        onClick={() => setDoaFontSize(Math.min(doaFontSize + 2, MAX_FONT_SIZE))}
        aria-label="Perbesar tulisan Arab"
      >
        A+
      </button>
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center border-b border-white/15 text-sm font-semibold active:bg-white/10"
        onClick={() => setDoaFontSize(Math.max(doaFontSize - 2, MIN_FONT_SIZE))}
        aria-label="Perkecil tulisan Arab"
      >
        A-
      </button>
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center active:bg-white/10"
        onClick={() => setIsBookmarked((current) => !current)}
        aria-label="Simpan bookmark visual"
      >
        {isBookmarked ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
      </button>
    </div>
  )
}
