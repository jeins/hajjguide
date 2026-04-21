import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { isObject } from '@/features/admin/components/JsonEditor/editorUtils'
import { useAdminStore } from '@/features/admin/store/useAdminStore'
import type { AdminNotice, DataFile, UseDataFilesReturn } from '@/features/admin/types/admin.types'

type WritableHandle = {
  createWritable: () => Promise<{
    write: (data: Blob | string) => Promise<void>
    close: () => Promise<void>
  }>
}

async function saveDirectlyToSelectedFile(filename: string, data: unknown): Promise<boolean> {
  try {
    const response = await fetch('/__admin/save-json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        filename,
        data,
      }),
    })

    return response.ok
  } catch {
    return false
  }
}

const JSON_FILE_MANIFEST = import.meta.glob('/public/data/*.json', {
  eager: false,
  query: '?url',
  import: 'default',
})

function buildFileList(): DataFile[] {
  return Object.keys(JSON_FILE_MANIFEST)
    .map((sourcePath) => {
      const filename = sourcePath.split('/').pop() ?? 'unknown.json'
      const key = filename.replace(/\.json$/i, '')

      return {
        key,
        filename,
        path: sourcePath.replace(/^\/public/, ''),
        itemCount: null,
      }
    })
    .sort((left, right) => left.filename.localeCompare(right.filename))
}

function countItems(value: unknown): number {
  if (Array.isArray(value)) {
    return value.length
  }

  if (isObject(value)) {
    return Object.keys(value).length
  }

  return 1
}

export function useDataFiles(): UseDataFilesReturn {
  const activeFileKey = useAdminStore((state) => state.activeFileKey)
  const setActiveFileKey = useAdminStore((state) => state.setActiveFileKey)
  const [files, setFiles] = useState<DataFile[]>(() => buildFileList())
  const [activeData, setActiveData] = useState<unknown>(null)
  const [loadedFileKey, setLoadedFileKey] = useState<string | null>(null)
  const [loadedRevision, setLoadedRevision] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDirty, setIsDirty] = useState(false)
  const [notice, setNotice] = useState<AdminNotice | null>(null)
  const fileHandleMapRef = useRef<Record<string, WritableHandle>>({})

  useEffect(() => {
    setFiles(buildFileList())
  }, [])

  const activeFile = useMemo(
    () => files.find((file) => file.key === activeFileKey) ?? null,
    [activeFileKey, files]
  )

  const selectFile = useCallback(
    async (key: string) => {
      setActiveFileKey(key)
      setLoadedFileKey(null)
      setActiveData(null)
      setError(null)
      setIsDirty(false)
      setNotice(null)
    },
    [setActiveFileKey]
  )

  const loadFile = useCallback(
    async (key: string) => {
      const file = files.find((item) => item.key === key)

      if (!file) {
        setError('File data tidak ditemukan.')
        return
      }

      setIsLoading(true)
      setError(null)

      try {
        const bypassedResponse = await fetch(`${file.path}?admin=1`, {
          cache: 'no-store',
          headers: {
            Accept: 'application/json',
          },
        })

        if (!bypassedResponse.ok) {
          throw new Error('Gagal memuat file. Coba lagi.')
        }

        const json = (await bypassedResponse.json()) as unknown

        setActiveFileKey(key)
        setLoadedFileKey(key)
        setActiveData(json)
        setIsDirty(false)
        setLoadedRevision((current) => current + 1)
        setFiles((currentFiles) =>
          currentFiles.map((currentFile) =>
            currentFile.key === key
              ? {
                  ...currentFile,
                  itemCount: countItems(json),
                }
              : currentFile
          )
        )
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Gagal memuat file. Coba lagi.')
        setNotice({
          tone: 'error',
          message: 'Gagal memuat file. Coba lagi.',
        })
      } finally {
        setIsLoading(false)
      }
    },
    [files, setActiveFileKey]
  )

  const saveFile = useCallback(
    async (key: string, data: unknown) => {
      const file = files.find((item) => item.key === key)

      if (!file) {
        setError('File data tidak ditemukan.')
        return
      }

      const jsonString = JSON.stringify(data, null, 2)
      const blob = new Blob([jsonString], { type: 'application/json' })

      setIsSaving(true)
      setError(null)

      try {
        const directSaveSucceeded = await saveDirectlyToSelectedFile(file.filename, data)

        if (directSaveSucceeded) {
          setIsDirty(false)
          setNotice({
            tone: 'success',
            message: `✓ ${file.filename} berhasil disimpan langsung`,
          })
          return
        }

        const existingHandle = fileHandleMapRef.current[key]

        if (existingHandle) {
          const writable = await existingHandle.createWritable()
          await writable.write(blob)
          await writable.close()
          setIsDirty(false)
          setNotice({
            tone: 'success',
            message: `✓ ${file.filename} berhasil disimpan`,
          })
          return
        }

        if (window.showSaveFilePicker) {
          try {
            const fileHandle = await window.showSaveFilePicker({
              suggestedName: file.filename,
              types: [
                {
                  description: 'JSON File',
                  accept: {
                    'application/json': ['.json'],
                  },
                },
              ],
            })

            fileHandleMapRef.current[key] = fileHandle
            const writable = await fileHandle.createWritable()
            await writable.write(blob)
            await writable.close()
            setIsDirty(false)
            setNotice({
              tone: 'success',
              message: `✓ ${file.filename} berhasil disimpan`,
            })
            return
          } catch (saveError) {
            if (saveError instanceof Error && saveError.name === 'AbortError') {
              return
            }
          }
        }

        const url = URL.createObjectURL(blob)
        const anchor = document.createElement('a')
        anchor.href = url
        anchor.download = file.filename
        anchor.click()
        URL.revokeObjectURL(url)
        setNotice({
          tone: 'info',
          message: 'File diunduh. Letakkan ke public/data/ lalu klik Load untuk memperbarui.',
        })
      } catch (saveError) {
        setError(saveError instanceof Error ? saveError.message : 'Gagal menyimpan file.')
        setNotice({
          tone: 'error',
          message: 'Gagal menyimpan file.',
        })
      } finally {
        setFiles((currentFiles) =>
          currentFiles.map((currentFile) =>
            currentFile.key === key
              ? {
                  ...currentFile,
                  itemCount: countItems(data),
                }
              : currentFile
          )
        )
        setIsSaving(false)
      }
    },
    [files]
  )

  const updateActiveData = useCallback(
    (newData: unknown) => {
      setActiveData(newData)
      if (loadedFileKey) {
        setIsDirty(true)
      }
    },
    [loadedFileKey]
  )

  return {
    files,
    activeFile,
    activeData,
    isLoading,
    isSaving,
    error,
    isDirty,
    loadedRevision,
    notice,
    clearNotice: () => setNotice(null),
    selectFile,
    loadFile,
    saveFile,
    updateActiveData,
  }
}
