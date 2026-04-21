import { Badge } from '@/components/ui'
import type { JsonNodeType } from '@/features/admin/types/admin.types'

interface TypeBadgeProps {
  type: JsonNodeType
}

const typeClasses: Record<JsonNodeType, string> = {
  object: 'border-slate-200 bg-slate-100 text-slate-700',
  array: 'border-blue-200 bg-blue-50 text-blue-700',
  string: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  number: 'border-amber-200 bg-amber-50 text-amber-700',
  boolean: 'border-violet-200 bg-violet-50 text-violet-700',
  null: 'border-rose-200 bg-rose-50 text-rose-700',
}

export function TypeBadge({ type }: TypeBadgeProps) {
  return <Badge className={typeClasses[type]}>{type}</Badge>
}
