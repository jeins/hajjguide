export interface PanduanStep {
  title: string
  description: string
}

export interface PanduanRitual {
  id: string
  index: number
  title: string
  subtitle: string
  description: string
  steps: PanduanStep[]
  arabicTitle?: string
  tips?: string[]
  location?: string
}

export type LaranganTarget = 'Semua' | 'Pria' | 'Wanita'

export interface LaranganItem {
  index: number
  title: string
  target: LaranganTarget
  description: string
  arabicTitle?: string
  denda?: string
}

export interface BarangItem {
  index: number
  title: string
  description: string
}

export interface PanduanData {
  panduanUmrah: PanduanRitual[]
  laranganIhram: LaranganItem[]
  barangKoperBesar: BarangItem[]
  barangKoperKecil: BarangItem[]
}

export interface PanduanCategory {
  id: 'umrah' | 'larangan' | 'koper-besar' | 'koper-kecil'
  label: string
  description: string
  icon: string
  route: string
  count: number
  accentClassName: string
  badgeVariant?: 'primary' | 'gold' | 'muted'
}

export interface RawPanduanStep {
  title: string
  description: string
}

export interface RawPanduanRitualContent {
  title: string
  subtitle: string
  description: string
  steps: RawPanduanStep[]
  arabicTitle?: string
  tips?: string[]
  location?: string
}

export interface RawPanduanRitualEntry {
  [ritualId: string]: RawPanduanRitualContent
}

export interface RawLaranganItem {
  title: string
  target: LaranganTarget
  description: string
  arabicTitle?: string
  denda?: string
}

export interface RawBarangItem {
  title: string
  description: string
}

export interface RawPanduanCategoryEntry {
  panduanUmrah?: RawPanduanRitualEntry[]
  laranganIhram?: RawLaranganItem[]
  barangKoperBesar?: RawBarangItem[]
  barangKoperKecil?: RawBarangItem[]
}
