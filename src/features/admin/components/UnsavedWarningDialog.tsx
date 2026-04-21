import { AlertTriangle } from 'lucide-react'

import { Button, Card } from '@/components/ui'

interface UnsavedWarningDialogProps {
  isOpen: boolean
  filename: string | null
  onCancel: () => void
  onConfirm: () => void
}

export function UnsavedWarningDialog({
  isOpen,
  filename,
  onCancel,
  onConfirm,
}: UnsavedWarningDialogProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/35 px-4 backdrop-blur-sm">
      <Card className="w-full max-w-md p-0">
        <div className="space-y-4 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-gold-light)] text-[var(--color-gold)]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold">Perubahan Belum Disimpan</h2>
              <p className="text-sm leading-6 text-[var(--color-text-muted)]">
                File "{filename ?? 'data.json'}" memiliki perubahan yang belum disimpan. Lanjutkan
                tanpa menyimpan?
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={onCancel}>
              Batal
            </Button>
            <Button variant="danger" onClick={onConfirm}>
              Lanjut Tanpa Save
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
