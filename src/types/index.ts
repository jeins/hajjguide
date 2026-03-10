// Global type definitions

export interface Doa {
    _id: string;
    title: string;
    arabic: string;
    latin: string;
    translation: string;
    category: DoaCategory;
    order: number;
    createdAt: Date;
    updatedAt: Date;
}

export type DoaCategory =
    | 'ihram'
    | 'tawaf'
    | 'sai'
    | 'arafah'
    | 'muzdalifah'
    | 'mina'
    | 'umum';

export interface Location {
    _id: string;
    name: string;
    nameArabic?: string;
    description: string;
    category: LocationCategory;
    city: 'makkah' | 'madinah' | 'jeddah';
    coordinates?: {
        lat: number;
        lng: number;
    };
    address?: string;
    distance?: string;
    createdAt: Date;
    updatedAt: Date;
}

export type LocationCategory =
    | 'hotel'
    | 'historic'
    | 'restaurant'
    | 'mosque'
    | 'other';

export interface Activity {
    _id: string;
    title: string;
    description: string;
    day: number;
    order: number;
    type: ActivityType;
    createdAt: Date;
    updatedAt: Date;
}

export type ActivityType = 'preparation' | 'ibadah' | 'travel' | 'rest';

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// Form types
export interface DoaFormData {
    title: string;
    arabic: string;
    latin: string;
    translation: string;
    category: DoaCategory;
    order: number;
}

export interface LocationFormData {
    name: string;
    nameArabic?: string;
    description: string;
    category: LocationCategory;
    city: 'makkah' | 'madinah' | 'jeddah';
    coordinates?: {
        lat: number;
        lng: number;
    };
    address?: string;
    distance?: string;
}
