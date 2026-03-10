import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateId } from '@/lib/utils';

export interface TodoItem {
    id: string;
    text: string;
    completed: boolean;
    createdAt: Date;
}

interface TodoStore {
    items: TodoItem[];
    addItem: (text: string) => void;
    toggleItem: (id: string) => void;
    removeItem: (id: string) => void;
    clearCompleted: () => void;
    reset: () => void;
}

// Default items for Haji preparation
const defaultItems: TodoItem[] = [
    {
        id: generateId(),
        text: 'Paspor',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Visa Haji',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Tiket Pesawat',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Kain Ihram (2 lembar)',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Sandal/Selop',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Mukena',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Sajadah',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Al-Quran',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Buku Panduan Manasik',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Obat-obatan Pribadi',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Kacamata Hitam',
        completed: false,
        createdAt: new Date(),
    },
    {
        id: generateId(),
        text: 'Payung',
        completed: false,
        createdAt: new Date(),
    },
];

export const useTodoStore = create<TodoStore>()(
    persist(
        (set) => ({
            items: defaultItems,

            addItem: (text: string) =>
                set((state) => ({
                    items: [
                        ...state.items,
                        {
                            id: generateId(),
                            text,
                            completed: false,
                            createdAt: new Date(),
                        },
                    ],
                })),

            toggleItem: (id: string) =>
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === id
                            ? { ...item, completed: !item.completed }
                            : item,
                    ),
                })),

            removeItem: (id: string) =>
                set((state) => ({
                    items: state.items.filter((item) => item.id !== id),
                })),

            clearCompleted: () =>
                set((state) => ({
                    items: state.items.filter((item) => !item.completed),
                })),

            reset: () =>
                set({
                    items: defaultItems,
                }),
        }),
        {
            name: 'hajiguide-todo-storage',
        },
    ),
);
