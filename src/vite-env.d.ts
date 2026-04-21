/// <reference types="vite/client" />

declare global {
  interface Window {
    showSaveFilePicker?: (options?: {
      suggestedName?: string
      types?: Array<{
        description?: string
        accept: Record<string, string[]>
      }>
    }) => Promise<{
      createWritable: () => Promise<{
        write: (data: Blob | string) => Promise<void>
        close: () => Promise<void>
      }>
    }>
  }
}

export {}
