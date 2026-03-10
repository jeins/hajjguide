// Application configuration and static data

export const APP_CONFIG = {
    name: 'Haji Guide 2026',
    description: 'Panduan lengkap ibadah haji 2026',
    version: '1.0.0',
    year: 2026,
} as const;

export const DOA_CATEGORIES = [
    { value: 'ihram', label: 'Ihram' },
    { value: 'tawaf', label: 'Tawaf' },
    { value: 'sai', label: "Sa'i" },
    { value: 'arafah', label: 'Arafah' },
    { value: 'muzdalifah', label: 'Muzdalifah' },
    { value: 'mina', label: 'Mina' },
    { value: 'umum', label: 'Doa Umum' },
] as const;

export const LOCATION_CATEGORIES = [
    { value: 'hotel', label: 'Hotel' },
    { value: 'historic', label: 'Tempat Bersejarah' },
    { value: 'restaurant', label: 'Restoran' },
    { value: 'mosque', label: 'Masjid' },
    { value: 'other', label: 'Lainnya' },
] as const;

export const CITIES = [
    { value: 'makkah', label: 'Makkah' },
    { value: 'madinah', label: 'Madinah' },
    { value: 'jeddah', label: 'Jeddah' },
] as const;

export const ACTIVITY_TYPES = [
    { value: 'preparation', label: 'Persiapan' },
    { value: 'ibadah', label: 'Ibadah' },
    { value: 'travel', label: 'Perjalanan' },
    { value: 'rest', label: 'Istirahat' },
] as const;

// Navigation items
export const PUBLIC_NAV_ITEMS = [
    { href: '/', label: 'Beranda' },
    { href: '/doa', label: 'Doa' },
    { href: '/todo', label: 'Checklist' },
    { href: '/lokasi', label: 'Lokasi' },
] as const;

export const ADMIN_NAV_ITEMS = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/dashboard/doa', label: 'Doa' },
    { href: '/dashboard/lokasi', label: 'Lokasi' },
    { href: '/dashboard/settings', label: 'Pengaturan' },
] as const;

// Default todo items for Haji preparation
export const DEFAULT_TODO_ITEMS = [
    'Paspor',
    'Visa Haji',
    'Tiket Pesawat',
    'Kain Ihram (2 lembar)',
    'Sandal/Selop',
    'Mukena',
    'Sajadah',
    'Al-Quran',
    'Buku Panduan Manasik',
    'Obat-obatan Pribadi',
    'Kacamata Hitam',
    'Payung',
    'Tas Pinggang',
    'Botol Minum',
    'Perlengkapan Mandi',
    'Pakaian Ganti',
    'Charger HP',
    'Power Bank',
] as const;
