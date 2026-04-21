import { Database, FileJson } from 'lucide-react'

import { Badge, Button, Card, EmptyState } from '@/components/ui'
import { cn } from '@/utils/cn'
import type { DataFile } from '@/features/admin/types/admin.types'

interface AdminSidebarProps {
  files: DataFile[]
  activeFileKey: string | null
  isDirty: boolean
  onSelect: (key: string) => void
}

export function AdminSidebar({ files, activeFileKey, isDirty, onSelect }: AdminSidebarProps) {
  return (
    <aside className="admin-sidebar w-full shrink-0 md:w-[260px]">
      <div className="border-b border-[var(--color-border)] px-4 py-4 md:border-b-0">
        <div className="mb-3 flex items-center gap-2">
          <Database className="h-4 w-4 text-[var(--color-primary)]" />
          <p className="text-sm font-semibold">Data Files</p>
        </div>

        {files.length === 0 ? (
          <Card className="bg-transparent p-0 shadow-none">
            <EmptyState
              icon={<FileJson className="h-6 w-6" />}
              title="Folder data kosong"
              description="Tambahkan file `.json` ke `public/data/` lalu refresh halaman admin."
            />
          </Card>
        ) : (
          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible">
            {files.map((file) => {
              const isActive = file.key === activeFileKey

              return (
                <Button
                  key={file.key}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'min-h-[74px] min-w-[200px] items-start justify-start rounded-[18px] border border-transparent px-3 py-3 text-left md:w-full',
                    isActive
                      ? 'border-[var(--color-primary)]/20 bg-[var(--color-primary-light)] text-[var(--color-primary)]'
                      : 'bg-[var(--color-surface)] text-[var(--color-text)]'
                  )}
                  onClick={() => onSelect(file.key)}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'h-2.5 w-2.5 rounded-full',
                            isActive ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-text-faint)]'
                          )}
                        />
                        <span className="truncate text-sm font-semibold">{file.filename}</span>
                        {isActive && isDirty ? (
                          <span className="text-sm font-bold text-[var(--color-warning)]">●</span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                        {file.itemCount === null ? 'Belum dimuat' : `${file.itemCount} items`}
                      </p>
                    </div>
                    {file.itemCount !== null ? (
                      <Badge variant="muted">{file.itemCount}</Badge>
                    ) : null}
                  </div>
                </Button>
              )
            })}
          </div>
        )}
      </div>
    </aside>
  )
}
