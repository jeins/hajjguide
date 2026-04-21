import type { JsonNodeType, JsonPath } from '@/features/admin/types/admin.types'

export function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function getType(value: unknown): JsonNodeType {
  if (Array.isArray(value)) {
    return 'array'
  }

  if (value === null) {
    return 'null'
  }

  if (isObject(value)) {
    return 'object'
  }

  if (typeof value === 'number') {
    return 'number'
  }

  if (typeof value === 'boolean') {
    return 'boolean'
  }

  return 'string'
}

export function createDefaultValue(type: string): unknown {
  switch (type) {
    case 'object':
      return {}
    case 'array':
      return []
    case 'number':
      return 0
    case 'boolean':
      return false
    case 'null':
      return null
    default:
      return ''
  }
}

export function pathToString(path: JsonPath): string {
  return path.join('.')
}

export function getValueAtPath(root: unknown, path: JsonPath): unknown {
  let current = root

  for (const segment of path) {
    if (Array.isArray(current) && typeof segment === 'number') {
      current = current[segment]
      continue
    }

    if (isObject(current) && typeof segment === 'string') {
      current = current[segment]
      continue
    }

    return undefined
  }

  return current
}

export function setValueAtPath(root: unknown, path: JsonPath, newValue: unknown): unknown {
  if (path.length === 0) {
    return newValue
  }

  const nextRoot = deepClone(root)
  let current = nextRoot as unknown

  for (let index = 0; index < path.length - 1; index += 1) {
    const segment = path[index]

    if (Array.isArray(current) && typeof segment === 'number') {
      current = current[segment]
      continue
    }

    if (isObject(current) && typeof segment === 'string') {
      current = current[segment]
      continue
    }

    return root
  }

  const lastSegment = path[path.length - 1]

  if (Array.isArray(current) && typeof lastSegment === 'number') {
    current[lastSegment] = newValue
    return nextRoot
  }

  if (isObject(current) && typeof lastSegment === 'string') {
    current[lastSegment] = newValue
    return nextRoot
  }

  return root
}

export function deleteAtPath(root: unknown, path: JsonPath): unknown {
  if (path.length === 0) {
    return root
  }

  const nextRoot = deepClone(root)
  const parentPath = path.slice(0, -1)
  const lastSegment = path[path.length - 1]
  const parentValue = parentPath.length === 0 ? nextRoot : getValueAtPath(nextRoot, parentPath)

  if (Array.isArray(parentValue) && typeof lastSegment === 'number') {
    parentValue.splice(lastSegment, 1)
    return nextRoot
  }

  if (isObject(parentValue) && typeof lastSegment === 'string') {
    delete parentValue[lastSegment]
    return nextRoot
  }

  return root
}

export function renameKeyAtPath(root: unknown, path: JsonPath, newKey: string): unknown {
  if (path.length === 0) {
    return root
  }

  const nextRoot = deepClone(root)
  const parentPath = path.slice(0, -1)
  const oldKey = path[path.length - 1]
  const trimmedKey = newKey.trim()
  const parentValue = parentPath.length === 0 ? nextRoot : getValueAtPath(nextRoot, parentPath)

  if (!isObject(parentValue) || typeof oldKey !== 'string') {
    return root
  }

  if (
    !trimmedKey ||
    trimmedKey === oldKey ||
    Object.prototype.hasOwnProperty.call(parentValue, trimmedKey)
  ) {
    return root
  }

  const reordered: Record<string, unknown> = {}

  for (const key of Object.keys(parentValue)) {
    reordered[key === oldKey ? trimmedKey : key] = parentValue[key]
  }

  if (parentPath.length === 0) {
    return reordered
  }

  return setValueAtPath(nextRoot, parentPath, reordered)
}

export function reorderInParent(
  root: unknown,
  parentPath: JsonPath,
  fromIndex: number,
  toIndex: number
): unknown {
  const nextRoot = deepClone(root)
  const parentValue = parentPath.length === 0 ? nextRoot : getValueAtPath(nextRoot, parentPath)

  if (Array.isArray(parentValue)) {
    const [movedValue] = parentValue.splice(fromIndex, 1)

    if (movedValue === undefined) {
      return root
    }

    parentValue.splice(toIndex, 0, movedValue)
    return nextRoot
  }

  if (isObject(parentValue)) {
    const entries = Object.entries(parentValue)
    const [movedEntry] = entries.splice(fromIndex, 1)

    if (!movedEntry) {
      return root
    }

    entries.splice(toIndex, 0, movedEntry)
    const reordered = Object.fromEntries(entries)

    if (parentPath.length === 0) {
      return reordered
    }

    return setValueAtPath(nextRoot, parentPath, reordered)
  }

  return root
}

export function collectCollapsiblePaths(
  value: unknown,
  currentPath: JsonPath = [],
  result: Record<string, boolean> = {}
): Record<string, boolean> {
  const type = getType(value)

  if ((type === 'object' || type === 'array') && currentPath.length > 0) {
    result[pathToString(currentPath)] = true
  }

  if (isObject(value)) {
    for (const [key, childValue] of Object.entries(value)) {
      collectCollapsiblePaths(childValue, [...currentPath, key], result)
    }
  }

  if (Array.isArray(value)) {
    value.forEach((childValue, index) => {
      collectCollapsiblePaths(childValue, [...currentPath, index], result)
    })
  }

  return result
}

export function isArabicText(text: unknown): boolean {
  return /[\u0600-\u06FF]/.test(String(text ?? ''))
}

export function isArabicField(label: unknown, path: JsonPath = []): boolean {
  const inferredKey = String(label ?? path[path.length - 1] ?? '').toLowerCase()

  return inferredKey === 'ar' || inferredKey.includes('arab')
}

export function countNodeItems(value: unknown): number {
  if (Array.isArray(value)) {
    return value.length
  }

  if (isObject(value)) {
    return Object.keys(value).length
  }

  return 1
}
