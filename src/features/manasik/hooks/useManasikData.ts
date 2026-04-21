import { useMemo } from 'react'

import { useJsonCache } from '@/hooks/useJsonCache'

import type {
  BukuItem,
  ManasikData,
  RawBukuItem,
  RawManasikEntry,
  RawVideoItem,
  RawVideoSubCategory,
  VideoItem,
  VideoSubCategory,
} from '../types/manasik.types'

export function extractYouTubeId(url: string): string {
  const regex =
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/
  const match = url.match(regex)

  return match?.[1] ?? ''
}

export function toEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`
}

export function toThumbnailUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
}

export function toDriveDownloadUrl(shareUrl: string): string {
  const match = shareUrl.match(/\/file\/d\/([^/]+)/)
  const fileId = match?.[1] ?? ''

  return `https://drive.google.com/uc?export=download&id=${fileId}`
}

export function formatSubCategoryLabel(id: string): string {
  return id
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(' ')
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1))
    .join(' ')
}

function normalizeVideoItem(item: RawVideoItem, index: number): VideoItem {
  const videoId = extractYouTubeId(item.url)

  return {
    index,
    judul: item.judul,
    youtubeUrl: item.url,
    embedUrl: toEmbedUrl(videoId),
    videoId,
    thumbnailUrl: toThumbnailUrl(videoId),
  }
}

function normalizeVideoSubCategory(entry: RawVideoSubCategory): VideoSubCategory | null {
  const [subCategoryId, rawItems] = Object.entries(entry)[0] ?? []

  if (!subCategoryId || !Array.isArray(rawItems)) {
    return null
  }

  const items = rawItems.map((item, index) => normalizeVideoItem(item, index))

  return {
    id: subCategoryId,
    label: formatSubCategoryLabel(subCategoryId),
    videoCount: items.length,
    items,
  }
}

function normalizeBukuItem(item: RawBukuItem, index: number): BukuItem {
  return {
    index,
    judul: item.judul,
    driveShareUrl: item.url,
    downloadUrl: toDriveDownloadUrl(item.url),
  }
}

function normalizeManasikData(rawData: RawManasikEntry[] | null): ManasikData | null {
  const root = rawData?.[0]

  if (!root) {
    return null
  }

  return {
    videoSubCategories: (root.video ?? [])
      .map((entry) => normalizeVideoSubCategory(entry))
      .filter((entry): entry is VideoSubCategory => entry !== null),
    bukuItems: (root.buku ?? []).map((item, index) => normalizeBukuItem(item, index)),
  }
}

interface UseManasikDataReturn {
  data: ManasikData | null
  isLoading: boolean
  error: 'offline-no-cache' | 'fetch-failed' | null
  isOffline: boolean
  refresh: () => Promise<void>
}

export function useManasikData(): UseManasikDataReturn {
  const { data, isLoading, error, isOffline, refresh } = useJsonCache<RawManasikEntry[]>(
    'manasik',
    '/data/manasik.json'
  )

  const normalizedData = useMemo(() => normalizeManasikData(data), [data])

  return {
    data: normalizedData,
    isLoading,
    error,
    isOffline,
    refresh,
  }
}
