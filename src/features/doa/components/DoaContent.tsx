import type { DoaItem } from '../types/doa.types'

interface DoaContentProps {
  item: DoaItem
  fontSize: number
}

export function DoaContent({ item, fontSize }: DoaContentProps) {
  const latinFontSize = Number((fontSize * 0.52).toFixed(1))

  return (
    <article className="space-y-5 rounded-[var(--radius-xl)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
      <div className="doa-arabic-block">
        <p className="doa-arabic-text" lang="ar" style={{ fontSize: `${fontSize}px` }}>
          {item.ar}
        </p>
      </div>

      <div className="space-y-4">
        <p className="doa-latin-text" style={{ fontSize: `${latinFontSize}px` }}>
          {item.latin}
        </p>

        {item.arti ? (
          <section className="border-t border-[var(--color-divider)] pt-4">
            <p className="doa-section-label">Artinya</p>
            <p className="text-sm leading-7 text-[var(--color-text)]">{item.arti}</p>
          </section>
        ) : null}

        {item.referensi ? (
          <section className="border-t border-[var(--color-divider)] pt-4">
            <p className="doa-section-label">Referensi</p>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">{item.referensi}</p>
          </section>
        ) : null}
      </div>
    </article>
  )
}
