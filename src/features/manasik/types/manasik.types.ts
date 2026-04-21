export interface RawVideoItem {
  judul: string
  url: string
}

export interface RawVideoSubCategory {
  [subCategoryId: string]: RawVideoItem[]
}

export interface RawBukuItem {
  judul: string
  url: string
}

export interface RawManasikEntry {
  video?: RawVideoSubCategory[]
  buku?: RawBukuItem[]
}

export interface VideoItem {
  index: number
  judul: string
  youtubeUrl: string
  embedUrl: string
  videoId: string
  thumbnailUrl: string
}

export interface VideoSubCategory {
  id: string
  label: string
  videoCount: number
  items: VideoItem[]
}

export interface BukuItem {
  index: number
  judul: string
  driveShareUrl: string
  downloadUrl: string
}

export interface ManasikData {
  videoSubCategories: VideoSubCategory[]
  bukuItems: BukuItem[]
}
