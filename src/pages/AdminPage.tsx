import { useEffect, useMemo, useState } from 'react'
import { FileJson, RefreshCw, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Badge, Button, Card, EmptyState, LoadingSpinner } from '@/components/ui'
import { AdminShell } from '@/features/admin/components/AdminShell'
import { AdminSidebar } from '@/features/admin/components/AdminSidebar'
import { JsonEditor } from '@/features/admin/components/JsonEditor'
import { UnsavedWarningDialog } from '@/features/admin/components/UnsavedWarningDialog'
import { countNodeItems } from '@/features/admin/components/JsonEditor/editorUtils'
import { useAdminAuth } from '@/features/admin/hooks/useAdminAuth'
import { useDataFiles } from '@/features/admin/hooks/useDataFiles'

type PendingAction =
  | { type: 'select-file'; key: string }
  | { type: 'load-file'; key: string }
  | { type: 'logout' }
  | { type: 'back' }
  | null

export function AdminPage() {
  const navigate = useNavigate()
  const { logout } = useAdminAuth()
  const {
    files,
    activeFile,
    activeData,
    isLoading,
    isSaving,
    error,
    isDirty,
    loadedRevision,
    notice,
    clearNotice,
    selectFile,
    loadFile,
    saveFile,
    updateActiveData,
  } = useDataFiles()
  const [pendingAction, setPendingAction] = useState<PendingAction>(null)

  useEffect(() => {
    const firstFile = files[0]

    if (!activeFile && firstFile) {
      void selectFile(firstFile.key)
    }
  }, [activeFile, files, selectFile])

  useEffect(() => {
    if (!notice) {
      return
    }

    const timeout = window.setTimeout(() => {
      clearNotice()
    }, 3600)

    return () => window.clearTimeout(timeout)
  }, [clearNotice, notice])

  const loadedItemCount = useMemo(() => {
    if (activeData === null || activeData === undefined) {
      return null
    }

    return countNodeItems(activeData)
  }, [activeData])

  const runAction = async (action: PendingAction) => {
    if (!action) {
      return
    }

    if (action.type === 'select-file') {
      await selectFile(action.key)
      return
    }

    if (action.type === 'load-file') {
      await loadFile(action.key)
      return
    }

    if (action.type === 'logout') {
      logout()
      navigate('/admin/login', { replace: true })
      return
    }

    navigate('/', { replace: true })
  }

  const guardAction = (action: PendingAction) => {
    if (isDirty) {
      setPendingAction(action)
      return
    }

    void runAction(action)
  }

  const headerSubtitle = isDirty
    ? '● Perubahan belum disimpan'
    : activeData === null
      ? 'File belum dimuat. Klik Load untuk mengambil versi terbaru dari disk.'
      : 'Editor sinkron dengan data yang terakhir dimuat.'

  return (
    <>
      <AdminShell
        sidebar={
          <AdminSidebar
            files={files}
            activeFileKey={activeFile?.key ?? null}
            isDirty={isDirty}
            onSelect={(key) => guardAction({ type: 'select-file', key })}
          />
        }
        onBackToApp={() => guardAction({ type: 'back' })}
        onLogout={() => guardAction({ type: 'logout' })}
      >
        <div className="space-y-4 px-4 py-4 md:px-6">
          {notice ? (
            <div className="fixed top-20 right-4 z-[70]">
              <div
                className={`rounded-[16px] px-4 py-3 text-sm font-semibold shadow-[var(--shadow-modal)] ${
                  notice.tone === 'success'
                    ? 'bg-emerald-600 text-white'
                    : notice.tone === 'error'
                      ? 'bg-rose-600 text-white'
                      : 'bg-[var(--color-text)] text-white'
                }`}
              >
                {notice.message}
              </div>
            </div>
          ) : null}

          <Card>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <FileJson className="h-4 w-4 text-[var(--color-primary)]" />
                  <h1 className="text-lg font-bold tracking-[-0.02em]">
                    {activeFile?.filename ?? 'Pilih file data'}
                  </h1>
                  {loadedItemCount !== null ? <Badge>{loadedItemCount} items</Badge> : null}
                </div>
                <p
                  className={`text-sm ${
                    isDirty
                      ? 'font-semibold text-[var(--color-warning)]'
                      : 'text-[var(--color-text-muted)]'
                  }`}
                >
                  {headerSubtitle}
                </p>
                {error ? <p className="text-sm text-[var(--color-error)]">{error}</p> : null}
              </div>

              <div className="flex items-center gap-2 self-start">
                <Button
                  variant="secondary"
                  leftIcon={isLoading ? undefined : <RefreshCw className="h-4 w-4" />}
                  isLoading={isLoading}
                  onClick={() =>
                    activeFile && guardAction({ type: 'load-file', key: activeFile.key })
                  }
                  disabled={!activeFile}
                >
                  Load
                </Button>
                <Button
                  variant={isDirty ? 'primary' : 'secondary'}
                  leftIcon={isSaving ? undefined : <Save className="h-4 w-4" />}
                  isLoading={isSaving}
                  onClick={() => activeFile && saveFile(activeFile.key, activeData)}
                  disabled={!activeFile || activeData === null || !isDirty || isSaving}
                >
                  {isSaving ? 'Menyimpan...' : 'Save'}
                </Button>
              </div>
            </div>
          </Card>

          {files.length === 0 ? (
            <Card>
              <EmptyState
                icon={<FileJson className="h-6 w-6" />}
                title="Belum ada file JSON"
                description="Tambahkan file `.json` ke `public/data/` untuk mulai mengelola konten."
              />
            </Card>
          ) : activeData === null || activeData === undefined ? (
            <Card>
              <EmptyState
                icon={<RefreshCw className="h-6 w-6" />}
                title={
                  activeFile ? `${activeFile.filename} belum dimuat` : 'Pilih file terlebih dahulu'
                }
                description="Pemilihan file tidak otomatis memuat data. Klik Load untuk mengambil versi terbaru dengan `cache: no-store`."
                action={
                  activeFile
                    ? {
                        label: 'Load Sekarang',
                        onClick: () => guardAction({ type: 'load-file', key: activeFile.key }),
                      }
                    : undefined
                }
              />
            </Card>
          ) : (
            <div className="space-y-4">
              {isLoading ? (
                <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                  <LoadingSpinner size="sm" />
                  <span>Memuat file terbaru...</span>
                </div>
              ) : null}

              <JsonEditor
                value={activeData}
                onChange={updateActiveData}
                documentKey={`${activeFile?.key ?? 'none'}:${loadedRevision}`}
              />

              <Card>
                <h2 className="mb-3 text-sm font-semibold text-[var(--color-text-muted)]">
                  Preview JSON
                </h2>
                <pre className="overflow-x-auto rounded-[16px] bg-[#111827] p-4 text-xs leading-6 text-slate-100">
                  {JSON.stringify(activeData, null, 2)}
                </pre>
              </Card>
            </div>
          )}
        </div>
      </AdminShell>

      <UnsavedWarningDialog
        isOpen={pendingAction !== null}
        filename={activeFile?.filename ?? null}
        onCancel={() => setPendingAction(null)}
        onConfirm={() => {
          const nextAction = pendingAction
          setPendingAction(null)
          void runAction(nextAction)
        }}
      />
    </>
  )
}
