import { FileJson } from 'lucide-react'

import { Card, EmptyState } from '@/components/ui'
import { NodeRenderer } from '@/features/admin/components/JsonEditor/NodeRenderer'
import { useJsonEditor } from '@/features/admin/hooks/useJsonEditor'

interface JsonEditorProps {
  value: unknown
  onChange: (value: unknown) => void
  documentKey: string
}

export function JsonEditor({ value, onChange, documentKey }: JsonEditorProps) {
  const editor = useJsonEditor({
    value,
    onChange,
    resetKey: documentKey,
  })

  if (value === null || value === undefined) {
    return (
      <Card>
        <EmptyState
          icon={<FileJson className="h-6 w-6" />}
          title="Belum ada file dimuat"
          description="Pilih file dari sidebar lalu klik Load untuk mengambil JSON terbaru dari `public/data/`."
        />
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={editor.collapseAll}
          className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-muted)]"
        >
          Collapse all
        </button>
        <button
          type="button"
          onClick={editor.expandAll}
          className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-muted)]"
        >
          Expand all
        </button>
      </div>

      <NodeRenderer
        label="root"
        value={value}
        path={[]}
        rootValue={value}
        isRoot
        isCollapsed={editor.isCollapsed}
        toggleCollapsed={editor.toggleCollapsed}
        updateValueAtPath={editor.updateValueAtPath}
        removeValueAtPath={editor.removeValueAtPath}
        renameKey={editor.renameKey}
        reorderItems={editor.reorderItems}
        addChild={editor.addChild}
        changeNodeType={editor.changeNodeType}
      />
    </div>
  )
}
