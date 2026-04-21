import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react'

import { Button, Card } from '@/components/ui'
import { cn } from '@/utils/cn'
import { PrimitiveEditor } from '@/features/admin/components/JsonEditor/PrimitiveEditor'
import { TypeBadge } from '@/features/admin/components/JsonEditor/TypeBadge'
import {
  countNodeItems,
  getType,
  getValueAtPath,
  isArabicField,
  isArabicText,
} from '@/features/admin/components/JsonEditor/editorUtils'
import type { JsonNodeType, JsonPath } from '@/features/admin/types/admin.types'

interface NodeRendererProps {
  label: string
  value: unknown
  path: JsonPath
  rootValue: unknown
  isRoot?: boolean
  isCollapsed: (path: JsonPath) => boolean
  toggleCollapsed: (path: JsonPath) => void
  updateValueAtPath: (path: JsonPath, nextValue: unknown) => void
  removeValueAtPath: (path: JsonPath) => void
  renameKey: (path: JsonPath, nextKey: string) => void
  reorderItems: (parentPath: JsonPath, fromIndex: number, toIndex: number) => void
  addChild: (path: JsonPath, key: string | null, type: JsonNodeType) => void
  changeNodeType: (path: JsonPath, nextType: JsonNodeType) => void
}

const editableTypes: JsonNodeType[] = ['string', 'number', 'boolean', 'object', 'array', 'null']

function AddChildBar({
  mode,
  onAdd,
}: {
  mode: 'object' | 'array'
  onAdd: (key: string | null, type: JsonNodeType) => void
}) {
  const [keyName, setKeyName] = useState('')
  const [type, setType] = useState<JsonNodeType>('string')

  return (
    <div className="mt-3 rounded-[18px] border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] p-3">
      <div className="grid gap-2 md:grid-cols-[1fr_140px_auto]">
        {mode === 'object' ? (
          <input
            value={keyName}
            onChange={(event) => setKeyName(event.target.value)}
            placeholder="Nama key baru"
            className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          />
        ) : (
          <div className="flex items-center rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-text-muted)]">
            Tambah item array baru
          </div>
        )}

        <select
          value={type}
          onChange={(event) => setType(event.target.value as JsonNodeType)}
          className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
        >
          {editableTypes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <Button
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => {
            onAdd(mode === 'object' ? keyName : null, type)
            setKeyName('')
          }}
        >
          Tambah
        </Button>
      </div>
    </div>
  )
}

export function NodeRenderer({
  label,
  value,
  path,
  rootValue,
  isRoot = false,
  isCollapsed,
  toggleCollapsed,
  updateValueAtPath,
  removeValueAtPath,
  renameKey,
  reorderItems,
  addChild,
  changeNodeType,
}: NodeRendererProps) {
  const [isRenaming, setIsRenaming] = useState(false)
  const [draftKey, setDraftKey] = useState(label)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const type = getType(value)
  const collapsed = isCollapsed(path)
  const parentPath = path.slice(0, -1)
  const parentValue = useMemo(() => getValueAtPath(rootValue, parentPath), [parentPath, rootValue])
  const isArrayItem = Array.isArray(parentValue) && typeof path[path.length - 1] === 'number'
  const itemIndex = isArrayItem ? Number(path[path.length - 1]) : -1
  const totalSiblings = Array.isArray(parentValue) ? parentValue.length : 0
  const wrapperEntries = type === 'object' ? Object.entries(value as Record<string, unknown>) : []
  const singleWrapperEntry = wrapperEntries.length === 1 ? wrapperEntries[0] : null
  const singleKeyArrayWrapper =
    isArrayItem && singleWrapperEntry
      ? {
          childKey: singleWrapperEntry[0],
          childValue: singleWrapperEntry[1],
          childPath: [...path, singleWrapperEntry[0]] as JsonPath,
        }
      : null
  const displayLabel = singleKeyArrayWrapper?.childKey ?? label
  const displayValue = singleKeyArrayWrapper?.childValue ?? value
  const displayType = getType(displayValue)
  const renamePath = singleKeyArrayWrapper?.childPath ?? path
  const contentPath = singleKeyArrayWrapper?.childPath ?? path
  const isArabic =
    typeof displayValue === 'string' &&
    (isArabicText(displayValue) || isArabicField(displayLabel, contentPath))

  useEffect(() => {
    setDraftKey(displayLabel)
  }, [displayLabel])

  const commitRename = () => {
    renameKey(renamePath, draftKey)
    setIsRenaming(false)
  }

  const renderNodeHeader = () => (
    <div className="flex items-start gap-2 rounded-[18px] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-[var(--shadow-card)]">
      <div className="flex min-w-0 flex-1 items-start gap-2">
        {displayType === 'object' || displayType === 'array' ? (
          <button
            type="button"
            className="mt-0.5 rounded-md p-1 text-[var(--color-text-muted)] hover:bg-[var(--color-surface-2)]"
            onClick={() => toggleCollapsed(path)}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        ) : (
          <span className="mt-0.5 h-6 w-6" />
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {isRoot ? (
              <span className="json-key">root</span>
            ) : isArrayItem && !singleKeyArrayWrapper ? (
              <span className="json-key">[{itemIndex}]</span>
            ) : isRenaming ? (
              <input
                value={draftKey}
                onChange={(event) => setDraftKey(event.target.value)}
                onBlur={commitRename}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    commitRename()
                  }

                  if (event.key === 'Escape') {
                    setDraftKey(displayLabel)
                    setIsRenaming(false)
                  }
                }}
                autoFocus
                className="json-key min-w-[160px] rounded-md border border-[var(--color-primary)]/30 bg-[var(--color-primary-light)] px-2 py-1 outline-none"
              />
            ) : (
              <button
                type="button"
                className="json-key rounded-md px-1 py-0.5 text-left hover:bg-[var(--color-primary-light)]"
                onDoubleClick={() => setIsRenaming(true)}
              >
                {displayLabel}
              </button>
            )}

            <TypeBadge type={displayType} />

            {(displayType === 'object' || displayType === 'array') && (
              <span className="text-xs text-[var(--color-text-muted)]">
                {countNodeItems(displayValue)} items
              </span>
            )}

            {isArabic ? (
              <span className="rounded-full bg-[var(--color-gold-light)] px-2 py-1 text-xs font-semibold text-[var(--color-gold)]">
                RTL
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {!isRoot && !isArrayItem ? (
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 rounded-full px-0"
            onClick={() => setIsRenaming(true)}
            aria-label="Rename key"
          >
            <Pencil className="h-4 w-4" />
          </Button>
        ) : null}

        {isArrayItem ? (
          <>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 rounded-full px-0"
              onClick={() => reorderItems(parentPath, itemIndex, Math.max(0, itemIndex - 1))}
              disabled={itemIndex <= 0}
              aria-label="Geser ke atas"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 rounded-full px-0"
              onClick={() =>
                reorderItems(parentPath, itemIndex, Math.min(totalSiblings - 1, itemIndex + 1))
              }
              disabled={itemIndex < 0 || itemIndex >= totalSiblings - 1}
              aria-label="Geser ke bawah"
            >
              <ArrowDown className="h-4 w-4" />
            </Button>
          </>
        ) : null}

        {!isRoot ? (
          confirmDelete ? (
            <div className="flex items-center gap-1 rounded-full bg-[var(--color-gold-light)] px-2 py-1 text-xs">
              <span>Hapus?</span>
              <button
                type="button"
                className="font-semibold text-[var(--color-error)]"
                onClick={() => removeValueAtPath(path)}
              >
                Ya
              </button>
              <button
                type="button"
                className="font-semibold"
                onClick={() => setConfirmDelete(false)}
              >
                Tidak
              </button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 rounded-full px-0 text-[var(--color-text-muted)] hover:text-[var(--color-error)]"
              onClick={() => setConfirmDelete(true)}
              aria-label="Hapus node"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )
        ) : null}
      </div>
    </div>
  )

  if (singleKeyArrayWrapper) {
    if (displayType === 'object') {
      const childEntries = Object.entries(displayValue as Record<string, unknown>)

      return (
        <div className="space-y-2">
          {renderNodeHeader()}
          {!collapsed ? (
            <div className="ml-7 space-y-2 border-l border-[var(--color-border)] pl-4">
              {childEntries.map(([childKey, childValue]) => (
                <NodeRenderer
                  key={`${contentPath.join('.')}.${childKey}`}
                  label={childKey}
                  value={childValue}
                  path={[...contentPath, childKey]}
                  rootValue={rootValue}
                  isCollapsed={isCollapsed}
                  toggleCollapsed={toggleCollapsed}
                  updateValueAtPath={updateValueAtPath}
                  removeValueAtPath={removeValueAtPath}
                  renameKey={renameKey}
                  reorderItems={reorderItems}
                  addChild={addChild}
                  changeNodeType={changeNodeType}
                />
              ))}
              <AddChildBar
                mode="object"
                onAdd={(key, nodeType) => addChild(contentPath, key, nodeType)}
              />
            </div>
          ) : null}
        </div>
      )
    }

    if (displayType === 'array') {
      return (
        <div className="space-y-2">
          {renderNodeHeader()}
          {!collapsed ? (
            <div className="ml-7 space-y-2 border-l border-[var(--color-border)] pl-4">
              {(displayValue as unknown[]).map((childValue, index) => (
                <NodeRenderer
                  key={`${contentPath.join('.')}.${index}`}
                  label={String(index)}
                  value={childValue}
                  path={[...contentPath, index]}
                  rootValue={rootValue}
                  isCollapsed={isCollapsed}
                  toggleCollapsed={toggleCollapsed}
                  updateValueAtPath={updateValueAtPath}
                  removeValueAtPath={removeValueAtPath}
                  renameKey={renameKey}
                  reorderItems={reorderItems}
                  addChild={addChild}
                  changeNodeType={changeNodeType}
                />
              ))}
              <AddChildBar
                mode="array"
                onAdd={(key, nodeType) => addChild(contentPath, key, nodeType)}
              />
            </div>
          ) : null}
        </div>
      )
    }

    return (
      <div className="space-y-2">
        {renderNodeHeader()}
        <Card
          className={cn(
            'ml-7 space-y-3 bg-[var(--color-surface-2)] p-3',
            isArabic && 'border-[var(--color-gold)]/20 bg-[var(--color-gold-light)]/50'
          )}
        >
          <PrimitiveEditor
            value={displayValue as string | number | boolean | null}
            label={displayLabel}
            path={contentPath}
            onChange={(nextValue) => updateValueAtPath(contentPath, nextValue)}
          />

          <div className="flex flex-wrap gap-2">
            {editableTypes.map((nextType) => (
              <button
                key={nextType}
                type="button"
                onClick={() => changeNodeType(contentPath, nextType)}
                className={cn(
                  'rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors',
                  displayType === nextType
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]'
                )}
              >
                {nextType}
              </button>
            ))}
          </div>
        </Card>
      </div>
    )
  }

  if (type === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)

    return (
      <div className="space-y-2">
        {renderNodeHeader()}
        {!collapsed ? (
          <div className="ml-7 space-y-2 border-l border-[var(--color-border)] pl-4">
            {entries.map(([childKey, childValue]) => (
              <NodeRenderer
                key={`${path.join('.')}.${childKey}`}
                label={childKey}
                value={childValue}
                path={[...path, childKey]}
                rootValue={rootValue}
                isCollapsed={isCollapsed}
                toggleCollapsed={toggleCollapsed}
                updateValueAtPath={updateValueAtPath}
                removeValueAtPath={removeValueAtPath}
                renameKey={renameKey}
                reorderItems={reorderItems}
                addChild={addChild}
                changeNodeType={changeNodeType}
              />
            ))}
            <AddChildBar mode="object" onAdd={(key, nodeType) => addChild(path, key, nodeType)} />
          </div>
        ) : null}
      </div>
    )
  }

  if (type === 'array') {
    return (
      <div className="space-y-2">
        {renderNodeHeader()}
        {!collapsed ? (
          <div className="ml-7 space-y-2 border-l border-[var(--color-border)] pl-4">
            {(value as unknown[]).map((childValue, index) => (
              <NodeRenderer
                key={`${path.join('.')}.${index}`}
                label={String(index)}
                value={childValue}
                path={[...path, index]}
                rootValue={rootValue}
                isCollapsed={isCollapsed}
                toggleCollapsed={toggleCollapsed}
                updateValueAtPath={updateValueAtPath}
                removeValueAtPath={removeValueAtPath}
                renameKey={renameKey}
                reorderItems={reorderItems}
                addChild={addChild}
                changeNodeType={changeNodeType}
              />
            ))}
            <AddChildBar mode="array" onAdd={(key, nodeType) => addChild(path, key, nodeType)} />
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {renderNodeHeader()}
      <Card
        className={cn(
          'ml-7 space-y-3 bg-[var(--color-surface-2)] p-3',
          isArabic && 'border-[var(--color-gold)]/20 bg-[var(--color-gold-light)]/50'
        )}
      >
        <PrimitiveEditor
          value={value as string | number | boolean | null}
          label={label}
          path={path}
          onChange={(nextValue) => updateValueAtPath(path, nextValue)}
        />

        <div className="flex flex-wrap gap-2">
          {editableTypes.map((nextType) => (
            <button
              key={nextType}
              type="button"
              onClick={() => changeNodeType(path, nextType)}
              className={cn(
                'rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors',
                type === nextType
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]'
              )}
            >
              {nextType}
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}
