export interface RawDoaItem {
  doaName: string
  latin: string
  ar: string
  arti?: string
  referensi?: string
}

export interface RawDoaEntry {
  [doaId: string]: RawDoaItem
}

export interface RawCategoryEntry {
  [categoryId: string]: RawDoaEntry[]
}

export interface DoaItem {
  id: string
  index: number
  doaName: string
  latin: string
  ar: string
  arti?: string
  referensi?: string
}

export interface DoaCategory {
  id: string
  label: string
  icon: string
  items: DoaItem[]
  totalCount: number
}

export interface DoaSearchResult {
  categoryId: string
  categoryLabel: string
  doa: DoaItem
}
