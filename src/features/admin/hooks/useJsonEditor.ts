import { useCallback, useEffect, useState } from 'react'

import {
  collectCollapsiblePaths,
  createDefaultValue,
  deleteAtPath,
  getType,
  isObject,
  pathToString,
  renameKeyAtPath,
  reorderInParent,
  setValueAtPath,
} from '@/features/admin/components/JsonEditor/editorUtils'
import type { JsonNodeType, JsonPath } from '@/features/admin/types/admin.types'

interface UseJsonEditorArgs {
  value: unknown
  onChange: (value: unknown) => void
  resetKey: string
}

export function useJsonEditor({ value, onChange, resetKey }: UseJsonEditorArgs) {
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setCollapsedMap({})
  }, [resetKey])

  const toggleCollapsed = useCallback((path: JsonPath) => {
    const key = pathToString(path)

    setCollapsedMap((current) => ({
      ...current,
      [key]: !(current[key] ?? false),
    }))
  }, [])

  const collapseAll = useCallback(() => {
    setCollapsedMap(collectCollapsiblePaths(value))
  }, [value])

  const expandAll = useCallback(() => {
    setCollapsedMap({})
  }, [])

  const updateValueAtPath = useCallback(
    (path: JsonPath, nextValue: unknown) => {
      onChange(setValueAtPath(value, path, nextValue))
    },
    [onChange, value]
  )

  const removeValueAtPath = useCallback(
    (path: JsonPath) => {
      onChange(deleteAtPath(value, path))
    },
    [onChange, value]
  )

  const renameKey = useCallback(
    (path: JsonPath, nextKey: string) => {
      onChange(renameKeyAtPath(value, path, nextKey))
    },
    [onChange, value]
  )

  const reorderItems = useCallback(
    (parentPath: JsonPath, fromIndex: number, toIndex: number) => {
      onChange(reorderInParent(value, parentPath, fromIndex, toIndex))
    },
    [onChange, value]
  )

  const addChild = useCallback(
    (path: JsonPath, key: string | null, type: JsonNodeType) => {
      const parentValue =
        path.length === 0
          ? value
          : path.reduce<unknown>((current, segment) => {
              if (Array.isArray(current) && typeof segment === 'number') {
                return current[segment]
              }

              if (isObject(current) && typeof segment === 'string') {
                return current[segment]
              }

              return undefined
            }, value)
      const defaultValue = createDefaultValue(type)

      if (Array.isArray(parentValue)) {
        onChange(setValueAtPath(value, path, [...parentValue, defaultValue]))
        return
      }

      if (isObject(parentValue) && key) {
        const trimmedKey = key.trim()

        if (!trimmedKey || Object.prototype.hasOwnProperty.call(parentValue, trimmedKey)) {
          return
        }

        onChange(
          setValueAtPath(value, path, {
            ...parentValue,
            [trimmedKey]: defaultValue,
          })
        )
      }
    },
    [onChange, value]
  )

  const changeNodeType = useCallback(
    (path: JsonPath, nextType: JsonNodeType) => {
      onChange(setValueAtPath(value, path, createDefaultValue(nextType)))
    },
    [onChange, value]
  )

  return {
    collapsedMap,
    isCollapsed: (path: JsonPath) => collapsedMap[pathToString(path)] ?? false,
    toggleCollapsed,
    collapseAll,
    expandAll,
    updateValueAtPath,
    removeValueAtPath,
    renameKey,
    reorderItems,
    addChild,
    changeNodeType,
    rootType: getType(value),
  }
}
