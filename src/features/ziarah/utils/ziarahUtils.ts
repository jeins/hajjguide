import type { ZiarahPlaceType } from '../types/ziarah.types'

export interface InlinePart {
  type: 'text' | 'bold' | 'italic'
  content: string
}

export interface DescriptionSegment {
  type: 'paragraph' | 'arabic'
  content: string
  parts?: InlinePart[]
}

const ARABIC_PARAGRAPH_PATTERN = /^[\u0600-\u06FF]/
const INLINE_MARKUP_PATTERN = /(\*\*[^*]+\*\*|\*[^*]+\*)/g

function normalizePlaceName(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['\u2019`]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function inferPlaceType(placeName: string): ZiarahPlaceType {
  const normalized = normalizePlaceName(placeName)

  // Specific miqat names are checked before generic "masjid" so they keep their own icon.
  if (
    normalized.includes('masjid aisyah') ||
    normalized.includes('masjid jiranah') ||
    normalized.includes('ji ranah') ||
    normalized.includes('tan im') ||
    normalized.includes('tanim')
  ) {
    return 'miqat'
  }

  if (normalized.includes('masjid')) {
    return 'masjid'
  }

  if (normalized.includes('jabal')) {
    return 'jabal'
  }

  if (
    normalized.includes('makam') ||
    normalized.includes('maqbarah') ||
    normalized.includes('maqbarat')
  ) {
    return 'makam'
  }

  if (normalized.includes('gua')) {
    return 'gua'
  }

  if (
    normalized.includes('makkah al mukarramah') ||
    normalized.includes('madinah al munawwarah')
  ) {
    return 'kota'
  }

  if (
    ['hudaibiyah', 'muzdalifah', 'mina', 'arafah', 'raudhah'].some((keyword) =>
      normalized.includes(keyword)
    )
  ) {
    return 'padang'
  }

  if (normalized.includes('rumah')) {
    return 'rumah'
  }

  return 'other'
}

export function generateZiarahId(placeName: string, index: number): string {
  const slug = placeName
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 40)

  return `${slug}-${index}`
}

function parseInlineParts(content: string): InlinePart[] {
  const parts: InlinePart[] = []
  let lastIndex = 0

  for (const match of content.matchAll(INLINE_MARKUP_PATTERN)) {
    const token = match[0]
    const start = match.index ?? 0

    if (start > lastIndex) {
      parts.push({
        type: 'text',
        content: content.slice(lastIndex, start),
      })
    }

    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push({
        type: 'bold',
        content: token.slice(2, -2),
      })
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push({
        type: 'italic',
        content: token.slice(1, -1),
      })
    }

    lastIndex = start + token.length
  }

  if (lastIndex < content.length) {
    parts.push({
      type: 'text',
      content: content.slice(lastIndex),
    })
  }

  return parts.length > 0 ? parts : [{ type: 'text', content }]
}

export function parseDescription(raw: string): DescriptionSegment[] {
  return raw
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) =>
      ARABIC_PARAGRAPH_PATTERN.test(paragraph)
        ? {
            type: 'arabic' as const,
            content: paragraph,
          }
        : {
            type: 'paragraph' as const,
            content: paragraph,
            parts: parseInlineParts(paragraph),
          }
    )
}

export function getDescriptionPreview(raw: string, maxLength = 80): string {
  const compact = raw.replace(/\s+/g, ' ').trim()

  if (compact.length <= maxLength) {
    return compact
  }

  return `${compact.slice(0, maxLength).trimEnd()}...`
}
