export type ZiarahCity = 'makkah' | 'madinah'

export type ZiarahPlaceType =
  | 'masjid'
  | 'jabal'
  | 'makam'
  | 'gua'
  | 'kota'
  | 'miqat'
  | 'padang'
  | 'rumah'
  | 'other'

export interface ZiarahPlace {
  id: string
  index: number
  city: ZiarahCity
  placeName: string
  direction: string
  hasDirection: boolean
  description: string
  placeType: ZiarahPlaceType
}

export interface ZiarahData {
  makkah: ZiarahPlace[]
  madinah: ZiarahPlace[]
  totalMakkah: number
  totalMadinah: number
}

export interface RawZiarahPlace {
  placeName: string
  direction: string
  description: string
}

export interface RawZiarahResponse {
  makkah: unknown
  madinah: unknown
}
