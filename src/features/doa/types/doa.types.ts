export interface RawDoaItem {
  doaName: string
  latin: string
  ar: string
  arti?: string
  terjemahan?: string
  referensi?: string
}

export interface RawDoaEntry {
  [doaId: string]: RawDoaItem
}

export interface RawDoaSubCategoryEntry {
  [subCategoryId: string]: RawDoaEntry[]
}

export interface RawCategoryEntry {
  [categoryId: string]: Array<RawDoaEntry | RawDoaSubCategoryEntry | RawDoaItem>
}

export interface DoaItem {
  id: string
  index: number
  categoryId: string
  categoryLabel: string
  subCategoryId: string | null
  subCategoryLabel: string | null
  doaName: string
  latin: string
  ar: string
  arti?: string
  referensi?: string
}

export interface DoaSubCategory {
  id: string
  label: string
  items: DoaItem[]
  totalCount: number
  isDefault?: boolean
}

export interface DoaCategory {
  id: string
  label: string
  icon: string
  items: DoaItem[]
  subCategories: DoaSubCategory[]
  totalCount: number
  hasStructuredSections: boolean
  opensDirectly: boolean
}

export interface DoaSearchResult {
  categoryId: string
  categoryLabel: string
  subCategoryLabel?: string | null
  doa: DoaItem
}
