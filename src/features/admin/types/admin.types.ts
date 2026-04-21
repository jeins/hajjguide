export type JsonPath = Array<string | number>

export type JsonNodeType = 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null'

export interface DataFile {
  key: string
  filename: string
  path: string
  itemCount: number | null
}

export interface AdminNotice {
  tone: 'success' | 'error' | 'info'
  message: string
}

export interface UseDataFilesReturn {
  files: DataFile[]
  activeFile: DataFile | null
  activeData: unknown
  isLoading: boolean
  isSaving: boolean
  error: string | null
  isDirty: boolean
  loadedRevision: number
  notice: AdminNotice | null
  clearNotice: () => void
  selectFile: (key: string) => Promise<void>
  loadFile: (key: string) => Promise<void>
  saveFile: (key: string, data: unknown) => Promise<void>
  updateActiveData: (newData: unknown) => void
}
