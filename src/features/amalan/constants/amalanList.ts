import type { AmalanItem } from '../types/amalan.types'

export const AMALAN_LIST: AmalanItem[] = [
  { id: 'shalat-taubat', label: 'Shalat Taubat', icon: 'HeartHandshake', category: 'shalat' },
  { id: 'shalat-tahajud', label: 'Shalat Tahajud', icon: 'Moon', category: 'shalat' },
  { id: 'shalat-hajat', label: 'Shalat Hajat', icon: 'Star', category: 'shalat' },
  { id: 'shalat-dhuha', label: 'Shalat Dhuha', icon: 'Sunrise', category: 'shalat' },
  { id: 'dzikir-pagi', label: 'Dzikir Pagi', icon: 'Sun', category: 'dzikir' },
  { id: 'tilawah', label: 'Tilawah 2 Juz', icon: 'BookOpen', category: 'ibadah' },
  { id: 'infaq', label: 'Infaq', icon: 'HandCoins', category: 'ibadah' },
  { id: 'dzikir-petang', label: 'Dzikir Petang', icon: 'Sunset', category: 'dzikir' },
  { id: 'sunnah-rawatib', label: 'Sunnah Rawatib', icon: 'Repeat', category: 'shalat' },
  {
    id: 'tahiyatul-masjid',
    label: 'Shalat Tahiyatul Masjid',
    icon: 'Building2',
    category: 'shalat',
  },
]
